'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'
import {
  isAnalyticsAllowed,
  pushConsentUpdate,
  subscribeToConsentSignals,
} from '@/lib/consent'

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

/**
 * Google Tag Manager, loaded only after the visitor grants analytics permission.
 *
 * ETR previously loaded GTM on every page. This gate is intentional: no
 * container, GA4 tag or consent-mode ping is fetched before permission. DNT,
 * Global Privacy Control and automated browsers suppress it even with a grant.
 */
export function GoogleTagManager() {
  const [enabled, setEnabled] = useState(false)
  const hadGrantRef = useRef(false)

  useEffect(() => {
    if (!GTM_ID) return

    const sync = () => {
      if (isAnalyticsAllowed()) {
        if (!hadGrantRef.current) {
          // Put the grant in the queue before the container can process it.
          pushConsentUpdate('granted')
          hadGrantRef.current = true
          setEnabled(true)
        }
      } else {
        pushConsentUpdate('denied')
        if (hadGrantRef.current) {
          // GTM cannot be reliably unloaded from a live document. On a
          // withdrawal (same tab or another tab), reload with the denied cookie
          // so no container is fetched again.
          hadGrantRef.current = false
          window.location.reload()
        }
      }
    }

    sync()
    return subscribeToConsentSignals(sync)
  }, [])

  if (!GTM_ID || !enabled) return null

  return (
    <Script
      id="gtm-script"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `if(!navigator.webdriver){(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');}`,
      }}
    />
  )
}
