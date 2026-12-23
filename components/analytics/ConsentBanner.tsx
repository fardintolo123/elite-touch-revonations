'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import {
  CONSENT_OPEN_EVENT,
  applyConsentChoice,
  pushConsentUpdate,
  readConsentChoice,
  type ConsentChoice,
} from '@/lib/consent'
import styles from './ConsentBanner.module.css'

/**
 * The site's analytics consent control.
 *
 * A compact, non-modal notice. It asks once, remembers the answer for 180 days,
 * and can be reopened from the footer's "Cookie settings" control. Saying no
 * leaves the whole site working; only measurement stops.
 */
export function ConsentBanner() {
  const [choice, setChoice] = useState<ConsentChoice | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    const stored = readConsentChoice()
    setChoice(stored)
    setIsOpen(stored === null)
    setHasMounted(true)

    // A returning visitor's choice must reach Consent Mode before GTM loads.
    if (stored) pushConsentUpdate(stored)

    const reopen = () => setIsOpen(true)
    window.addEventListener(CONSENT_OPEN_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen)
  }, [])

  const decide = useCallback((next: ConsentChoice) => {
    applyConsentChoice(next)
    setChoice(next)
    setIsOpen(false)
  }, [])

  // Nothing before hydration: a returning visitor must not see a flash of the banner.
  if (!hasMounted || !isOpen) return null

  return (
    <aside
      className={styles.banner}
      role="region"
      aria-labelledby="consent-banner-heading"
      aria-describedby="consent-banner-body"
      aria-live="polite"
    >
      <p id="consent-banner-heading" className={styles.heading}>
        Can we count your visit?
      </p>
      <p id="consent-banner-body" className={styles.body}>
        Our own analytics plus Google Analytics, with your permission. Google
        Analytics sets cookies. No names, emails or form answers.
      </p>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primaryAction}
          onClick={() => decide('granted')}
          data-heatmap-label="Consent - allow analytics"
        >
          Yes, that&apos;s fine
        </button>
        <button
          type="button"
          className={styles.secondaryAction}
          onClick={() => decide('denied')}
          data-heatmap-label="Consent - decline analytics"
        >
          No thanks
        </button>
        <Link
          href="/privacy/"
          className={styles.link}
          data-heatmap-label="Consent - privacy details"
        >
          What we record
        </Link>
      </div>
      {choice !== null && (
        <p className={styles.note}>
          You previously chose {choice === 'granted' ? 'yes' : 'no'}. You can
          change this any time from &ldquo;Cookie settings&rdquo; in the footer.
        </p>
      )}
    </aside>
  )
}
