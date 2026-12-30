'use client'

import { CONSENT_OPEN_EVENT } from '@/lib/consent'
import styles from './ConsentSettingsLink.module.css'

/**
 * Footer control that reopens the analytics consent banner. It is a button, not
 * a link, because it opens an in-page control rather than navigating.
 */
export function ConsentSettingsLink() {
  return (
    <button
      type="button"
      className={styles.settings}
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      data-heatmap-label="Cookie settings"
    >
      Cookie settings
    </button>
  )
}
