/**
 * First-party analytics consent.
 *
 * The choice lives in a first-party cookie for 180 days. It gates GTM/GA4, the
 * first-party heatmap and the site's custom conversion events. Nothing is sent
 * before the visitor grants permission, and DNT, Global Privacy Control and
 * automated browsers suppress measurement even if a grant is stored.
 */

export const CONSENT_COOKIE = 'analytics_consent'

/** Dispatched on `window` to reopen the banner from the footer control. */
export const CONSENT_OPEN_EVENT = 'analytics-consent:open'

/** Dispatched with the new choice when the visitor grants or withdraws permission. */
export const CONSENT_CHANGE_EVENT = 'analytics-consent:change'

/** Same-origin channel used to tell already-open tabs about a withdrawal. */
export const CONSENT_CHANNEL = 'etr-analytics-consent'

export type ConsentChoice = 'granted' | 'denied'

const CONSENT_VERSION = 'v1'
const MAX_AGE_SECONDS = 180 * 24 * 60 * 60

/** Read the stored choice. Returns null when there is no valid stored choice. */
export function parseConsentCookie(raw: string | undefined | null): ConsentChoice | null {
  if (!raw) return null
  const [version, value] = raw.split('.')
  if (version !== CONSENT_VERSION) return null
  return value === 'granted' || value === 'denied' ? value : null
}

/** Browser-only read. Returns null during server rendering or with no valid choice. */
export function readConsentChoice(): ConsentChoice | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`))
  if (!match) return null
  return parseConsentCookie(decodeURIComponent(match.slice(CONSENT_COOKIE.length + 1)))
}

export function writeConsentChoice(choice: ConsentChoice): void {
  if (typeof document === 'undefined') return
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${CONSENT_VERSION}.${choice}; Path=/; Max-Age=${MAX_AGE_SECONDS}; SameSite=Lax${secure}`
}

/**
 * Send the analytics decision to Google Consent Mode. Advertising storage is
 * always denied: this banner asks about analytics, not advertising.
 */
export function pushConsentUpdate(choice: ConsentChoice): void {
  if (typeof window === 'undefined') return
  // A stored grant still cannot override DNT/GPC or an automated browser. Keep
  // the Consent Mode signal aligned with what the collectors are allowed to do.
  const effectiveChoice =
    choice === 'granted' && !hasPrivacySignal() && !isAutomatedBrowser()
      ? 'granted'
      : 'denied'
  const w = window as Window & { dataLayer?: unknown[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push([
    'consent',
    'update',
    {
      analytics_storage: effectiveChoice,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    },
  ])
}

/** Store the decision, tell Consent Mode and let the collectors react. */
export function applyConsentChoice(choice: ConsentChoice): void {
  writeConsentChoice(choice)
  pushConsentUpdate(choice)
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_CHANGE_EVENT, { detail: choice }))
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const channel = new BroadcastChannel(CONSENT_CHANNEL)
      channel.postMessage({ type: 'analytics-consent', choice })
      channel.close()
    } catch {
      // The local event and the next page load still carry the decision.
    }
  }
}

/**
 * Re-check consent after a same-tab change, a same-origin message from another
 * tab, or a return to this tab. The callback reads the cookie itself; no choice
 * is trusted from the message.
 */
export function subscribeToConsentSignals(onSignal: () => void): () => void {
  if (typeof window === 'undefined') return () => {}

  const onVisibility = () => {
    if (!document.hidden) onSignal()
  }
  window.addEventListener(CONSENT_CHANGE_EVENT, onSignal)
  window.addEventListener('focus', onSignal)
  window.addEventListener('pageshow', onSignal)
  document.addEventListener('visibilitychange', onVisibility)

  let channel: BroadcastChannel | null = null
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(CONSENT_CHANNEL)
      channel.addEventListener('message', onSignal)
    } catch {
      channel = null
    }
  }

  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onSignal)
    window.removeEventListener('focus', onSignal)
    window.removeEventListener('pageshow', onSignal)
    document.removeEventListener('visibilitychange', onVisibility)
    channel?.close()
  }
}

/** True when the browser is sending a tracking-avoidance signal. */
export function hasPrivacySignal(): boolean {
  if (typeof navigator === 'undefined') return false
  const navigatorRef = navigator as Navigator & { globalPrivacyControl?: boolean }
  return (
    navigatorRef.doNotTrack === '1' ||
    navigatorRef.doNotTrack === 'yes' ||
    (typeof window !== 'undefined' &&
      (window as Window & { doNotTrack?: string }).doNotTrack === '1') ||
    navigatorRef.globalPrivacyControl === true
  )
}

/** Automated browsers do not produce analytics or heatmap rows. */
export function isAutomatedBrowser(): boolean {
  return typeof navigator !== 'undefined' && navigator.webdriver === true
}

/**
 * The single measurement permission check. Server rendering, a missing grant,
 * DNT/GPC and automated browsers all fail closed.
 */
export function isAnalyticsAllowed(): boolean {
  return readConsentChoice() === 'granted' && !hasPrivacySignal() && !isAutomatedBrowser()
}
