import Image from 'next/image'
import Link from 'next/link'
import { businessInfo, services } from '@/lib/businessInfo'
import { blogTopics } from '@/lib/blog'
import { publishedRegions, publishedSuburbs } from '@/lib/locations'
import { HoverNavMenu } from './HoverNavMenu'
import { MobileNavMenu } from './MobileNavMenu'
import { NavIcon, serviceIcon, topicIcon } from './NavIcon'

/**
 * Server component. No `'use client'` — DECISIONS.md D-31 and the "'use client'
 * is contagious" rule (PROJECT_CONTEXT.md §4.6).
 *
 * The mobile navigation uses native `<details>` disclosures that are ALWAYS in
 * the server HTML and hidden with CSS above `lg`. It is deliberately not a JS
 * toggle: a nav behind client-only open/close state can omit discoverable links
 * from the initial HTML crawlers read.
 *
 * Desktop dismissal state lives only in the imported `HoverNavMenu` leaf. The
 * panels and their data-driven links remain server-rendered children.
 *
 * The call CTA is a real `tel:` anchor (D-33). Never a button with a JS handler —
 * anchors cannot double-count in call tracking.
 *
 * The brand mark is the ETR monogram from the owner's own logo file
 * (`public/brand/`, D-79). No `priority` — every page also has its own hero
 * photo as the real LCP candidate with `priority`, and PERFORMANCE_BUDGET.md
 * rule 16 caps high-priority preloads at one per page. A second one here (this
 * logo) competed with the hero for bandwidth and measurably hurt LCP.
 *
 * Deliberately no `loading="eager"` either: passing `loading="eager"` without
 * `priority` still makes next/image emit a `<link rel="preload">` for this
 * image (verified against the built output on 2026-08-23), which reproduces
 * the same competing-preload problem `priority` would. Plain default
 * (`loading="lazy"`, browser-native) is the only combination that renders
 * with no preload — and a native lazy image already at the top of the
 * viewport on page load is fetched immediately by the browser regardless.
 */

/*
 * Services and service areas remain in the menu for quick access. The blog and
 * gallery indexes list all their child pages, so linking to each index here
 * keeps the main nav short and easy to scan.
 */
function ServicesPanel() {
  const regions = [...publishedRegions()].sort((a, b) =>
    a.name.localeCompare(b.name),
  )

  return (
    <div className="et-nav-panel et-nav-panel-services">
      <div className="et-nav-panel-services-main">
        <Link
          href="/services/"
          className="et-nav-panel-index et-nav-link-icon"
          data-heatmap-label="All services - menu"
        >
          <NavIcon name="grid" />
          All services
        </Link>
        <div className="et-nav-panel-services-list">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}/`}
              className="et-nav-link-icon"
              data-heatmap-label={`Service - ${service.title} - menu`}
            >
              <NavIcon name={serviceIcon(service.slug)} />
              {service.title}
            </Link>
          ))}
        </div>
      </div>

      <div className="et-nav-panel-areas">
        <p className="et-nav-panel-heading">Service areas</p>
        <div className="et-nav-panel-regions">
          {regions.map((region) => (
            <div key={region.slug} className="et-nav-panel-group">
              <Link href={`${region.hubUrl}/`} data-heatmap-label={`Service area - ${region.name}`}>
                {region.name}
              </Link>
              <div className="et-nav-panel-suburbs">
                {publishedSuburbs(region).map((suburb) => (
                  <Link
                    key={suburb.slug}
                    href={`/services/bathroom-renovations/${suburb.slug}/`}
                    className="et-nav-panel-child"
                    data-heatmap-label={`Suburb - ${suburb.name}`}
                  >
                    {suburb.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ServicesMenu() {
  return (
    <details
      className="et-nav-menu"
      name="primary-nav"
      data-heatmap-label="Menu - Services - mobile"
    >
      <summary>Services</summary>
      <ServicesPanel />
    </details>
  )
}

function ServicesHoverMenu() {
  return (
    <HoverNavMenu href="/services/" label="Services">
      <ServicesPanel />
    </HoverNavMenu>
  )
}

function AboutPanel() {
  return (
    <div className="et-nav-panel et-nav-panel-compact">
      <Link href="/about-us/" className="et-nav-link-icon" data-heatmap-label="About us - menu">
        <NavIcon name="people" />
        About us
      </Link>
      <Link href="/privacy/" className="et-nav-link-icon" data-heatmap-label="Privacy - menu">
        <NavIcon name="lock" />
        Privacy policy
      </Link>
      <Link href="/terms/" className="et-nav-link-icon" data-heatmap-label="Terms - menu">
        <NavIcon name="scales" />
        Terms of use
      </Link>
    </div>
  )
}

function AboutMenu() {
  return (
    <details
      className="et-nav-menu"
      name="primary-nav"
      data-heatmap-label="Menu - About - mobile"
    >
      <summary>About</summary>
      <AboutPanel />
    </details>
  )
}

function AboutHoverMenu() {
  return (
    <HoverNavMenu href="/about-us/" label="About">
      <AboutPanel />
    </HoverNavMenu>
  )
}

/*
 * Blogs menu (D-173). The owner reported hovering "Blogs" and seeing nothing:
 * there was no panel at all — `ad6d3fa` deleted the per-post version because
 * repeating 78 long headlines in sitewide chrome failed the readability gate
 * on every page.
 *
 * This lists the seven topic groups instead, each linking to that group's
 * existing anchor on `/blog/`. Short interface labels, no new routes, and the
 * groups come from `blogTopics` so the menu cannot drift from the index.
 */
function BlogsPanel() {
  return (
    <div className="et-nav-panel et-nav-panel-blogs">
      <Link
        href="/blog/"
        className="et-nav-panel-index et-nav-link-icon"
        data-heatmap-label="All guides - menu"
      >
        <NavIcon name="book" />
        <span className="et-nav-panel-label">All guides</span>
      </Link>
      {blogTopics.map((topic) => (
        <Link
          key={topic.id}
          href={`/blog/#${topic.id}`}
          className="et-nav-link-icon"
          data-heatmap-label={`Blog topic - ${topic.category} - menu`}
        >
          <NavIcon name={topicIcon(topic.category)} />
          <span className="et-nav-panel-label">{topic.category}</span>
          <span className="et-nav-panel-count">{topic.posts.length}</span>
        </Link>
      ))}
    </div>
  )
}

function BlogsMenu() {
  return (
    <details
      className="et-nav-menu"
      name="primary-nav"
      data-heatmap-label="Menu - Blogs - mobile"
    >
      <summary>Blogs</summary>
      <BlogsPanel />
    </details>
  )
}

function BlogsHoverMenu() {
  return (
    <HoverNavMenu href="/blog/" label="Blogs">
      <BlogsPanel />
    </HoverNavMenu>
  )
}

function DesktopNavigationItems() {
  return (
    <>
      {/* "Home" is an explicit link, not just the logo. */}
      <Link href="/">Home</Link>
      <ServicesHoverMenu />
      <Link href="/packages/">Packages</Link>
      <BlogsHoverMenu />
      <Link href="/gallery/">Gallery</Link>
      <AboutHoverMenu />
      <Link href="/contact-us/">Contact</Link>
    </>
  )
}

function MobileNavigationItems() {
  return (
    <>
      <Link href="/">Home</Link>
      <ServicesMenu />
      <Link href="/packages/">Packages</Link>
      <BlogsMenu />
      <Link href="/gallery/">Gallery</Link>
      <AboutMenu />
      <Link href="/contact-us/">Contact</Link>
    </>
  )
}

export function SiteHeader() {
  return (
    <header className="et-header">
      <div className="et-container">
        <div className="et-header-inner">
          <Link
            href="/"
            className="et-logo"
            aria-label={`${businessInfo.name} - home`}
            data-heatmap-label="Home - header logo"
          >
            <Image
              className="et-logo-mark"
              src="/brand/etr-mark-light.webp"
              alt=""
              width={163}
              height={160}
            />
            <span className="et-logo-name" aria-hidden="true">
              <span>Elite Touch</span>{' '}
              <span>Renovations</span>
            </span>
          </Link>

          <nav className="et-nav" aria-label="Primary">
            <DesktopNavigationItems />
          </nav>

          <div className="et-header-actions">
            {/* #138: the menu control lives in the header row. The separate
                "Menu" row under the header cost ~48px of the first screen on
                every phone, which pushed the hero photo down. The native
                <details> disclosure is unchanged, and every link stays in the
                served HTML. */}
            <MobileNavMenu>
              <summary data-heatmap-label="Open navigation menu">
                <span className="et-visually-hidden">Menu</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </summary>
              <nav className="et-nav-mobile" aria-label="Primary, mobile">
                <MobileNavigationItems />
              </nav>
            </MobileNavMenu>

            {/* DESIGN.md §8.9 specifies an `md` CTA in the header. It is also
                the only way this clears the 44×44px minimum touch target
                (§10) — `sm` is 40px tall, and this is the single most
                important conversion element on a mobile trade site. */}
            <a
              className="et-btn et-btn-md et-btn-primary"
              href={businessInfo.phone.href}
              data-heatmap-label="Call - header"
            >
              <span aria-hidden="true">Call</span>
              <span className="et-visually-hidden">
                Call Elite Touch Renovations on{' '}
              </span>
              {businessInfo.phone.display}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
