import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { ConsentBanner } from '@/components/analytics/ConsentBanner'
import { ConversionTracking } from '@/components/analytics/ConversionTracking'
import { GoogleTagManager } from '@/components/analytics/GoogleTagManager'
import { SiteHeatmap } from '@/components/analytics/SiteHeatmap'
import { businessInfo } from '@/lib/businessInfo'
import './globals.css'

/**
 * Jost is DESIGN.md §3's family (SIL OFL 1.1).
 *
 * The file is committed to the repo and served from our own origin rather than
 * pulled with `next/font/google`. Two reasons:
 *   1. Zero build-time and runtime dependency on Google's font CDN. The build
 *      cannot break because fonts.gstatic.com is slow, blocked, or changes a
 *      hashed URL.
 *   2. No third-party connection at runtime at all — no extra DNS + TLS
 *      handshake in the critical path.
 *
 * It is the ONE variable file covering the whole 400–700 range DESIGN.md uses,
 * latin subset only: 26 KB. `display: 'swap'` keeps text visible while it
 * loads, and declaring it here means Next emits a `<link rel="preload">` and a
 * size-adjusted fallback, so there is no layout shift when it arrives.
 *
 * To update: re-download the latin subset from Google Fonts and replace the
 * file. Do not add extra subsets we do not serve — cyrillic and latin-ext are
 * dead weight for a Sydney trade site.
 */
const jost = localFont({
  src: './fonts/jost-latin-var.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-jost',
  fallback: [
    'ui-sans-serif',
    'system-ui',
    'Segoe UI',
    'Roboto',
    'Helvetica',
    'Arial',
    'sans-serif',
  ],
})

export const metadata: Metadata = {
  metadataBase: new URL(businessInfo.siteUrl),
  title: {
    default:
      'Elite Touch Renovations | Bathroom Renovations Sydney',
    template: '%s | Elite Touch Renovations',
  },
  description:
    'Family-run bathroom renovations across Sydney. Free on-site measure, fixed-scope written quotes, waterproofing to AS 3740. NSW Builder Licence 475204C.',
  applicationName: businessInfo.name,
  /**
   * Sitewide default. Any not-found branch MUST override this explicitly —
   * a 404 body that inherits `index, follow` becomes an indexable soft 404
   * at HTTP 200 (PROJECT_CONTEXT.md §4.3). See app/not-found.tsx.
   */
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: businessInfo.name,
    url: businessInfo.siteUrl,
    /**
     * Sitewide default share image (issue #20 / tech-audit H-3). Every page's
     * `generateMetadata`/`metadata` now goes through `lib/metadata.ts`
     * `buildMetadata()`, which sets the SAME default on every page unless it
     * passes its own `images` — this copy only matters as the fallback for
     * something outside that helper (there is nothing today, but Next
     * requires a `Metadata` object here regardless).
     */
    images: [
      {
        url: '/og/default.jpg',
        width: 1200,
        height: 630,
        alt: 'Elite Touch Renovations - bathroom renovations across Sydney',
      },
    ],
  },
  /**
   * `summary_large_image` needs an image to be meaningful — every page has
   * one now via `buildMetadata()`. `twitter.title`/`description`/`images`
   * are deliberately left unset so they auto-fill per-page from `openGraph`
   * (see `lib/metadata.ts`); only `card` needs to be sitewide.
   */
  twitter: {
    card: 'summary_large_image',
  },
  formatDetection: {
    telephone: true,
  },
  /**
   * Google Business Profile verification tag (owner-supplied 2026-12-21).
   * Emitted sitewide from the root layout via Next's `other` field so the
   * `<meta name="business-profile-verification" content="...">` tag appears
   * in the served HTML of every page.
   */
  other: {
    'business-profile-verification':
      'fJWZ4AMx8n_odMSsgYRXgMqhEDW41uDcsvnT2i90C5w',
  },
}

/**
 * The LocalBusiness (`HomeAndConstructionBusiness` + `Organization`) and
 * `WebSite` nodes used to live here as two standalone root-layout scripts.
 * Issue #30 folded them into `lib/schema.ts` (`buildBusinessNode` /
 * `buildWebsiteNode`) so every page emits them as part of its own connected
 * `@graph` via `<SchemaGraph>`, instead of as disconnected blocks repeated
 * outside that graph on every route. See `lib/schema.ts` for the node
 * definitions and the sourcing/omission notes that used to be here.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={jost.variable}>
      <body>
        <ScrollToTop />
        <Script id="consent-default" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push(['consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
}]);`}
        </Script>
        {/*
         * GTM/GA4 are loaded only after analytics permission is granted. The
         * container is not fetched on first load, and DNT/GPC plus automated
         * browsers suppress it even if a grant is stored. The default above
         * keeps Google Consent Mode denied until an explicit choice arrives.
         */}
        <GoogleTagManager />
        <ConversionTracking />
        <SiteHeatmap />
        {/*
         * Browsers restore the pre-reload scroll position by default
         * (`history.scrollRestoration === 'auto'`), so an F5 on a page the
         * visitor had scrolled down leaves them mid-page instead of at the
         * top. `beforeInteractive` runs before hydration/paint so there is
         * no visible jump. Applies site-wide since it lives in the root
         * layout, not a per-page component.
         */}
        <Script id="disable-scroll-restoration" strategy="beforeInteractive">
          {`if ('scrollRestoration' in history) { history.scrollRestoration = 'manual' }`}
        </Script>
        <Script id="visibility-title" strategy="beforeInteractive">
          {`let originalTitle = document.title;
let titleInterval;
const titleMessages = ['Still planning your bathroom?', 'Get your free on-site measure'];

document.addEventListener('visibilitychange', function () {
  if (document.hidden) {
    originalTitle = document.title;
    clearInterval(titleInterval);
    let messageIndex = 0;
    titleInterval = setInterval(function () {
      document.title = titleMessages[messageIndex];
      messageIndex = (messageIndex + 1) % titleMessages.length;
    }, 1000);
  } else {
    clearInterval(titleInterval);
    document.title = originalTitle;
  }
});`}
        </Script>
        <Script id="section-motion" strategy="afterInteractive">
          {`(() => {
  const main = document.querySelector('main#main');
  if (!main || !('IntersectionObserver' in window)) return;

  const selector = 'section:not(.et-hero):not(.et-location-hero), article.et-section';
  const pending = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      pending.delete(entry.target);
      observer.unobserve(entry.target);
      entry.target.classList.remove('et-pending');
      entry.target.classList.add('et-section-revealed');
    });
  }, { rootMargin: '0px 0px -12% 0px' });

  const observeSections = () => {
    pending.forEach((section) => {
      if (section.isConnected) return;
      pending.delete(section);
      observer.unobserve(section);
    });

    main.querySelectorAll(selector).forEach((section) => {
      if (pending.has(section) || section.classList.contains('et-section-revealed')) return;
      pending.add(section);
      if (section.getBoundingClientRect().top > window.innerHeight * 0.85) section.classList.add('et-pending');
      observer.observe(section);
    });
  };

  observeSections();
  new MutationObserver(observeSections).observe(main, { childList: true, subtree: true });
})();`}
        </Script>
        <a className="et-skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ConsentBanner />
      </body>
    </html>
  )
}
