'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

/**
 * App Router navigation should start a normal page at its top. Next's native
 * scroll handling can otherwise retain the position from the page we left,
 * especially when the header is sticky. Hash links keep their browser target.
 */
export function ScrollToTop() {
  const pathname = usePathname()
  const previousPathRef = useRef<string | null>(null)
  const [routeAnnouncement, setRouteAnnouncement] = useState('')

  useEffect(() => {
    const previousPath = previousPathRef.current
    previousPathRef.current = pathname

    /* Route live region (#167): announce the new page title after a
       client-side navigation, but never on first load or when only the hash
       changes. */
    let announcementFrame = 0
    if (previousPath !== null && previousPath !== pathname) {
      announcementFrame = window.requestAnimationFrame(() =>
        setRouteAnnouncement(document.title)
      )
    }

    if (window.location.hash) {
      return () => window.cancelAnimationFrame(announcementFrame)
    }

    // The site keeps smooth scrolling for intentional in-page anchors. Next's
    // route scroll should be immediate, otherwise the new page visibly sweeps
    // up from the old page's position before it reaches the top.
    const root = document.documentElement
    const body = document.body
    const previousRootBehavior = root.style.scrollBehavior
    const previousBodyBehavior = body.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    body.style.scrollBehavior = 'auto'
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

    const restoreTimer = window.setTimeout(() => {
      root.style.scrollBehavior = previousRootBehavior
      body.style.scrollBehavior = previousBodyBehavior
    }, 1000)

    return () => {
      window.clearTimeout(restoreTimer)
      window.cancelAnimationFrame(announcementFrame)
      root.style.scrollBehavior = previousRootBehavior
      body.style.scrollBehavior = previousBodyBehavior
    }
  }, [pathname])

  return (
    <div
      className="et-visually-hidden"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      data-route-announcer
    >
      {routeAnnouncement}
    </div>
  )
}
