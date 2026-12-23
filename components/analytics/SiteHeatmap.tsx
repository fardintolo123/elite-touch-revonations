'use client'

import { useEffect } from 'react'
import { isAnalyticsAllowed, subscribeToConsentSignals } from '@/lib/consent'
import { SCROLL_DEPTH_MILESTONES, type HeatmapEventInput } from '@/lib/heatmap/types'

const MAX_BATCH_SIZE = 24
const FLUSH_INTERVAL_MS = 12_000

function isPrivatePath(pathname: string): boolean {
  return /^\/(?:admin|api|mcp|heatmap|portal)(?:\/|$)/i.test(pathname)
}

function getSafePath(pathname: string): string {
  return pathname
    .replace(/\/[^/]*%40[^/]*(?=\/|$)/gi, '/[redacted]')
    .replace(/\/[^/]*@[^/]*(?=\/|$)/g, '/[redacted]')
    .replace(/\/(?:[0-9]{5,}|[0-9a-f]{8}-[0-9a-f-]{27,}|[a-zA-Z0-9_-]{40,})(?=\/|$)/gi, '/[id]')
    .slice(0, 200)
}

function getDevice(): HeatmapEventInput['device'] {
  if (window.innerWidth < 640) return 'mobile'
  if (window.innerWidth < 1024) return 'tablet'
  return 'desktop'
}

function clampRatio(value: number): number {
  return Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0))
}

/**
 * First-party page, click and scroll-depth measurement. It starts only after the
 * site's analytics permission is granted and never stores visitor identifiers or
 * typed content.
 */
export function SiteHeatmap() {
  useEffect(() => {
    let analyticsAllowed = false
    let collecting = false
    let disposed = false
    let flushTimer: number | undefined
    let lastPageViewPath: string | null = null
    let pendingEvents: HeatmapEventInput[] = []
    let scrollFrame: number | undefined
    let scrollSettleTimer: number | undefined
    let reachedScrollMilestones = new Set<number>()

    const currentPath = () => getSafePath(window.location.pathname)
    const canCollectCurrentPath = () => !isPrivatePath(window.location.pathname)
    // Re-read the shared cookie as well as the in-memory flag: another tab can
    // withdraw permission, and that must stop the next batch before it is sent.
    const permissionNow = () =>
      analyticsAllowed && isAnalyticsAllowed() && canCollectCurrentPath()

    const flush = (useBeacon = false) => {
      if (!permissionNow()) {
        pendingEvents = []
        return
      }
      if (pendingEvents.length === 0) return

      const events = pendingEvents.splice(0, MAX_BATCH_SIZE)
      const body = JSON.stringify({ events })
      if (
        useBeacon &&
        typeof navigator.sendBeacon === 'function' &&
        navigator.sendBeacon('/api/heatmap/', new Blob([body], { type: 'application/json' }))
      ) {
        if (pendingEvents.length > 0) flushTimer = window.setTimeout(() => flush(true), 0)
        return
      }

      void fetch('/api/heatmap/', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {
        // Analytics is optional. A failed report request must not affect the page.
      })

      if (pendingEvents.length > 0) flushTimer = window.setTimeout(() => flush(useBeacon), 0)
    }

    const queue = (event: HeatmapEventInput) => {
      if (!permissionNow() || !collecting) return

      pendingEvents.push(event)
      if (pendingEvents.length >= MAX_BATCH_SIZE) {
        flush()
      } else if (flushTimer === undefined) {
        flushTimer = window.setTimeout(() => {
          flushTimer = undefined
          flush()
        }, FLUSH_INTERVAL_MS)
      }
    }

    const recordScrollDepth = () => {
      if (!collecting || !canCollectCurrentPath()) return
      const documentElement = document.documentElement
      const pageHeight = Math.max(
        documentElement.scrollHeight,
        document.body.scrollHeight,
        window.innerHeight,
        1,
      )
      const visibleBottom = window.scrollY + window.innerHeight
      const percentSeen = Math.min(100, Math.floor((visibleBottom / pageHeight) * 100))
      const path = currentPath()
      SCROLL_DEPTH_MILESTONES.forEach((depth) => {
        if (percentSeen < depth || reachedScrollMilestones.has(depth)) return
        reachedScrollMilestones.add(depth)
        queue({ event: 'scroll', path, device: getDevice(), depth })
      })
    }

    const onScroll = () => {
      if (!collecting || scrollFrame !== undefined) return
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = undefined
        recordScrollDepth()
      })
    }

    const recordPageView = () => {
      if (!collecting || !canCollectCurrentPath()) return
      const path = currentPath()
      if (lastPageViewPath === path) return
      lastPageViewPath = path
      reachedScrollMilestones = new Set()
      queue({ event: 'page_view', path, device: getDevice() })
      if (scrollSettleTimer !== undefined) window.clearTimeout(scrollSettleTimer)
      scrollSettleTimer = window.setTimeout(() => {
        scrollSettleTimer = undefined
        if (lastPageViewPath === path) recordScrollDepth()
      }, 300)
    }

    const onDocumentClick = (event: MouseEvent) => {
      if (!collecting || !(event.target instanceof Element)) return
      if (event.target.closest('input, textarea, select, option, label, [contenteditable]')) return

      const documentElement = document.documentElement
      const pageWidth = Math.max(
        documentElement.scrollWidth,
        document.body.scrollWidth,
        window.innerWidth,
        1,
      )
      const pageHeight = Math.max(
        documentElement.scrollHeight,
        document.body.scrollHeight,
        window.innerHeight,
        1,
      )
      const labelledControl = event.target.closest('[data-heatmap-label]')
      const rawLabel = labelledControl?.getAttribute('data-heatmap-label')?.trim()
      const label = rawLabel ? rawLabel.replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 80) : null

      queue({
        event: 'click',
        path: currentPath(),
        device: getDevice(),
        x: clampRatio(event.pageX / pageWidth),
        y: clampRatio(event.pageY / pageHeight),
        label,
      })
    }

    const stop = () => {
      if (collecting) {
        document.removeEventListener('click', onDocumentClick, true)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
      collecting = false
      lastPageViewPath = null
      reachedScrollMilestones = new Set()
      pendingEvents = []
      if (scrollFrame !== undefined) {
        window.cancelAnimationFrame(scrollFrame)
        scrollFrame = undefined
      }
      if (scrollSettleTimer !== undefined) {
        window.clearTimeout(scrollSettleTimer)
        scrollSettleTimer = undefined
      }
      if (flushTimer !== undefined) {
        window.clearTimeout(flushTimer)
        flushTimer = undefined
      }
    }

    const start = () => {
      if (disposed || !permissionNow()) {
        stop()
        return
      }

      if (!collecting) {
        collecting = true
        document.addEventListener('click', onDocumentClick, true)
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll, { passive: true })
      }
      recordPageView()
    }

    const sync = () => {
      if (analyticsAllowed) start()
      else stop()
    }

    const setAnalyticsPermission = (nextValue: boolean) => {
      if (analyticsAllowed === nextValue) return
      analyticsAllowed = nextValue
      sync()
    }

    const onConsentChange = () => setAnalyticsPermission(isAnalyticsAllowed())
    const unsubscribeConsent = subscribeToConsentSignals(onConsentChange)

    const routeBeforeHistoryChange = (url: string | URL | null | undefined) => {
      if (url == null) return
      try {
        const next = new URL(url.toString(), window.location.href)
        if (next.origin === window.location.origin && isPrivatePath(next.pathname)) {
          flush(true)
          stop()
        }
      } catch {
        // Invalid history URLs are rejected by the browser's native method.
      }
    }

    const originalPushState = window.history.pushState
    const originalReplaceState = window.history.replaceState
    const wrappedPushState: History['pushState'] = function (this: History, ...args) {
      routeBeforeHistoryChange(args[2])
      const result = originalPushState.apply(this, args)
      sync()
      return result
    }
    const wrappedReplaceState: History['replaceState'] = function (this: History, ...args) {
      routeBeforeHistoryChange(args[2])
      const result = originalReplaceState.apply(this, args)
      sync()
      return result
    }
    window.history.pushState = wrappedPushState
    window.history.replaceState = wrappedReplaceState

    const onPopState = () => sync()
    const onPageHide = () => {
      recordScrollDepth()
      flush(true)
    }
    window.addEventListener('popstate', onPopState, true)
    window.addEventListener('pagehide', onPageHide, true)
    setAnalyticsPermission(isAnalyticsAllowed())

    return () => {
      disposed = true
      stop()
      unsubscribeConsent()
      window.removeEventListener('popstate', onPopState, true)
      window.removeEventListener('pagehide', onPageHide, true)
      if (window.history.pushState === wrappedPushState) {
        window.history.pushState = originalPushState
      }
      if (window.history.replaceState === wrappedReplaceState) {
        window.history.replaceState = originalReplaceState
      }
    }
  }, [])

  return null
}
