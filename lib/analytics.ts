import { isAnalyticsAllowed } from '@/lib/consent'

declare global {
  interface Window {
    dataLayer: unknown[]
  }
}

/**
 * Push a custom event to GTM's dataLayer. GTM Custom Event triggers listen
 * for the `event` key; any additional params are passed through to GA4.
 *
 * Architecture: Website → dataLayer → GTM → GA4 (D-32, D-112).
 * This is also the measurement gate: no push happens before analytics
 * permission, under DNT/GPC or in an automated browser. No-ops on the server
 * (SSR) so it is safe to import in any client component.
 */
export function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return
  if (!isAnalyticsAllowed()) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: name, ...params })
}
