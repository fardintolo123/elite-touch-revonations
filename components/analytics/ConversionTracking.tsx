'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/analytics'

/**
 * Sitewide conversion clicks through one delegated listener. Event names stay
 * the existing GTM contract (D-32/D-112); `trackEvent` is consent-gated.
 */
export function ConversionTracking() {
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href') || ''
      if (href.startsWith('tel:')) {
        trackEvent('phone_call_click')
      } else if (href.startsWith('mailto:')) {
        trackEvent('email_click')
      }
    }

    document.addEventListener('click', handler, { capture: true })
    return () => document.removeEventListener('click', handler, { capture: true })
  }, [])

  return null
}
