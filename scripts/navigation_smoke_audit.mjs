#!/usr/bin/env node
/**
 * Navigation smoke audit (#167) — adapted from 4EP's
 * `scripts/navigation_smoke_audit.js`.
 *
 * ETR's header is server-rendered from canonical data and uses native
 * `<details>` on mobile, with a small client leaf for dismissal/Escape. This
 * audit checks that structure in source and — with a base URL — drives the
 * real menus at 390 and 1440: every header target responds, the desktop panel
 * and mobile disclosure close after navigation, controls have accessible
 * names, and the header has no hidden JS-only route list.
 *
 * Usage:
 *   node scripts/navigation_smoke_audit.mjs http://127.0.0.1:3411
 *   npm run audit:navigation -- http://127.0.0.1:3411
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const ROUTES = [
  '/',
  '/services/',
  '/services/bathroom-renovations/',
  '/services/bathroom-renovations/inner-west/',
  '/blog/',
  '/blog/bathroom-renovation-cost-sydney/',
  '/gallery/',
  '/packages/',
  '/contact-us/',
  '/about-us/',
]
const VIEWPORTS = [
  { id: '1440', width: 1440, height: 900 },
  { id: '390', width: 390, height: 844 },
]

const baseUrl = process.argv.slice(2).find((arg) => !arg.startsWith('--'))

function read(relPath) {
  return readFileSync(path.join(ROOT, relPath), 'utf8')
}

const results = []
function check(condition, label, details = '') {
  results.push({ label, passed: Boolean(condition), details })
}

const siteHeader = read('components/layout/SiteHeader.tsx')
const hoverNav = read('components/layout/HoverNavMenu.tsx')
const mobileNav = read('components/layout/MobileNavMenu.tsx')
const navIcon = read('components/layout/NavIcon.tsx')

check(
  siteHeader.includes("import { businessInfo, services } from '@/lib/businessInfo'") &&
    siteHeader.includes("import { blogTopics } from '@/lib/blog'") &&
    siteHeader.includes("import { publishedRegions, publishedSuburbs } from '@/lib/locations'"),
  'Header imports its links from the canonical business, blog and location data'
)
check(
  siteHeader.includes('services.map(') &&
    siteHeader.includes('blogTopics.map(') &&
    siteHeader.includes('publishedRegions()') &&
    siteHeader.includes('publishedSuburbs(region)'),
  'Service, guide-topic and location links are generated from data, not retyped'
)
check(
  siteHeader.includes('href={`/services/${service.slug}/`}') &&
    siteHeader.includes('href={`${region.hubUrl}/`}') &&
    siteHeader.includes('href={`/services/bathroom-renovations/${suburb.slug}/`}') &&
    siteHeader.includes('href={`/blog/#${topic.id}`}'),
  'Data-driven href shapes match the canonical routes'
)
const desktopItems = [
  '<Link href="/">Home</Link>',
  '<HoverNavMenu href="/services/" label="Services">',
  '<Link href="/packages/">Packages</Link>',
  '<HoverNavMenu href="/blog/" label="Blogs">',
  '<Link href="/gallery/">Gallery</Link>',
  '<HoverNavMenu href="/about-us/" label="About">',
  '<Link href="/contact-us/">Contact</Link>',
]
check(
  desktopItems.every((item) => siteHeader.includes(item)),
  'Desktop navigation keeps Home, Services, Packages, Blogs, Gallery, About and Contact',
  desktopItems.filter((item) => !siteHeader.includes(item)).join('; ')
)
check(
  siteHeader.includes('function MobileNavigationItems()') &&
    siteHeader.includes('<ServicesMenu />') &&
    siteHeader.includes('<BlogsMenu />') &&
    siteHeader.includes('<AboutMenu />') &&
    siteHeader.includes('<summary>Services</summary>') &&
    siteHeader.includes('<summary>Blogs</summary>') &&
    siteHeader.includes('<summary>About</summary>'),
  'Mobile navigation uses native <details> disclosures for Services, Blogs and About'
)
check(!siteHeader.startsWith("'use client'") && !siteHeader.startsWith('"use client"'), 'Header remains a server component; every nav link is in the served HTML')
check(
  mobileNav.startsWith("'use client'") &&
    mobileNav.includes('<details') &&
    mobileNav.includes('onClick') &&
    /closest\('a'\)/.test(mobileNav) &&
    mobileNav.includes("event.key === 'Escape'") &&
    mobileNav.includes('detailsRef.current.open = false'),
  'Mobile menu leaf closes on link click and Escape; children stay server-rendered'
)
check(
  siteHeader.includes('<span className="et-visually-hidden">Menu</span>') &&
    siteHeader.includes('aria-hidden="true"') &&
    /<svg[\s\S]*strokeWidth="1\.8"/.test(siteHeader),
  'Icon-only mobile menu trigger carries a hidden accessible name and hides its icon from AT'
)
check(
  hoverNav.includes("'use client'") &&
    hoverNav.includes('aria-haspopup="true"') &&
    hoverNav.includes('aria-expanded={open}') &&
    hoverNav.includes('onClickCapture') &&
    hoverNav.includes("event.key === 'Escape'") &&
    /triggerRef\.current\?\.focus\(\)/.test(hoverNav),
  'Desktop hover menu keeps its state accessible, dismisses on click and escapes back to the trigger'
)
check(
  siteHeader.includes('href={businessInfo.phone.href}') &&
    siteHeader.includes('className="et-btn et-btn-md et-btn-primary"') &&
    !siteHeader.includes('onClick={() => window.location') &&
    !siteHeader.includes("window.location.href = 'tel:"),
  'Header call CTA stays a real tel: anchor, not a JS handler'
)
check(
  navIcon.includes('aria-hidden="true"') && navIcon.includes('<svg') && navIcon.includes('strokeWidth'),
  'Nav icons are decorative inline SVG with no icon-library dependency'
)

function loadPlaywright() {
  const require = createRequire(import.meta.url)
  const candidates = [
    path.join(os.homedir(), '.claude', 'skills', 'playwright-skill', 'node_modules', 'playwright'),
    path.join(os.homedir(), '.agents', 'skills', 'playwright-skill', 'node_modules', 'playwright'),
    path.join(ROOT, 'node_modules', 'playwright'),
    'playwright',
  ]
  const tried = []
  for (const candidate of candidates) {
    try {
      return require(candidate)
    } catch (error) {
      tried.push(`${candidate}: ${error.code || error.message}`)
    }
  }
  throw new Error(`Playwright not found. Tried:\n  ${tried.join('\n  ')}`)
}

const renderedFails = []
let pagesChecked = 0

if (baseUrl) {
  const { chromium } = loadPlaywright()
  const browser = await chromium.launch()

  // Every unique header link target must respond 200 (run once; header is shared).
  const targetContext = await browser.newContext()
  const targetPage = await targetContext.newPage()
  await targetPage.goto(`${baseUrl}/`)
  await targetPage.waitForLoadState('load')
  const targets = await targetPage.evaluate(() => {
    const hrefs = [...document.querySelectorAll('header a[href]')]
      .map((a) => a.getAttribute('href') || '')
      .filter((href) => href.startsWith('/') && !href.startsWith('//'))
    return [...new Set(hrefs)]
  })
  const targetFails = []
  for (const target of targets) {
    const pathOnly = target.split('#')[0] || '/'
    const response = await targetContext.request.get(`${baseUrl}${pathOnly}`, { maxRedirects: 5 })
    if (response.status() !== 200) targetFails.push(`${target} → ${response.status()}`)
  }
  if (targetFails.length) renderedFails.push(`header link target(s) not 200: ${targetFails.slice(0, 6).join('; ')}`)
  await targetContext.close()

  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } })
    const page = await context.newPage()
    for (const route of ROUTES) {
      const label = `${viewport.id} ${route}`
      const response = await page.goto(`${baseUrl}${route}`)
      if (!response || response.status() !== 200) {
        renderedFails.push(`${label}: HTTP ${response?.status() ?? 'no response'}`)
        continue
      }
      await page.waitForLoadState('load')
      await page.waitForTimeout(250)
      const headerState = await page.evaluate(() => {
        const computeName = (el) => {
          const label = el.getAttribute('aria-label') || ''
          if (label.trim()) return label.trim()
          const labelledby = el.getAttribute('aria-labelledby') || ''
          if (labelledby) {
            const text = labelledby
              .split(/\s+/)
              .map((id) => document.getElementById(id)?.textContent?.trim() || '')
              .join(' ')
              .trim()
            if (text) return text
          }
          return (el.textContent || '').replace(/\s+/g, ' ').trim()
        }
        const header = document.querySelector('header.et-header')
        if (!header) return { missing: true }
        const controls = [...header.querySelectorAll('a[href], button, summary, [role="button"]')].filter((el) => {
          const rect = el.getBoundingClientRect()
          const cs = getComputedStyle(el)
          return rect.width > 0 && rect.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'
        })
        const unnamed = controls
          .map((el) => ({ tag: el.tagName, cls: el.className, name: computeName(el) }))
          .filter((entry) => !entry.name)
        const navs = header.querySelectorAll('nav').length
        const links = header.querySelectorAll('a[href]').length
        return { missing: false, controls: controls.length, unnamed, navs, links }
      })
      if (headerState.missing) {
        renderedFails.push(`${label}: header.et-header missing`)
      } else {
        if (headerState.unnamed.length) {
          renderedFails.push(`${label}: unnamed header control(s): ${headerState.unnamed.map((entry) => `${entry.tag}.${entry.cls}`).join(', ')}`)
        }
        if (headerState.navs < 1) renderedFails.push(`${label}: no nav landmark in header`)
        if (headerState.links < 7) renderedFails.push(`${label}: only ${headerState.links} header link(s) in served HTML`)
      }
      pagesChecked += 1
    }

    // Menu behaviour on the home page.
    await page.goto(`${baseUrl}/`)
    await page.waitForLoadState('load')
    await page.waitForTimeout(400)
    if (viewport.width >= 1024) {
      const trigger = page.locator('.et-nav-menu-hover .et-nav-menu-label').first()
      await trigger.focus()
      await page.waitForTimeout(250)
      const openBefore = await trigger.getAttribute('aria-expanded')
      const panelLinks = await page.locator('.et-nav-menu-hover .et-nav-panel').first().locator('a[href]').count()
      if (openBefore !== 'true') renderedFails.push(`nav/1440: Services panel did not open on keyboard focus (aria-expanded=${openBefore})`)
      if (panelLinks < 5) renderedFails.push(`nav/1440: Services panel exposes only ${panelLinks} links`)
      await page.locator('.et-nav-menu-hover .et-nav-panel').first().locator('a[href]').first().click()
      await page.waitForURL('**/services/', { timeout: 10000 })
      await page.waitForTimeout(300)
      const after = await page.evaluate(() => {
        const menu = document.querySelector('.et-nav-menu-hover')
        const triggerEl = menu?.querySelector('.et-nav-menu-label')
        const panel = menu?.querySelector('.et-nav-panel')
        return {
          dataOpen: menu?.getAttribute('data-open'),
          expanded: triggerEl?.getAttribute('aria-expanded'),
          hidden: panel ? getComputedStyle(panel).visibility === 'hidden' || parseFloat(getComputedStyle(panel).opacity) === 0 : null,
        }
      })
      if (after.dataOpen === 'true' || after.expanded === 'true' || after.hidden === false) {
        renderedFails.push(`nav/1440: desktop menu stayed open after navigation (data-open=${after.dataOpen}, expanded=${after.expanded}, hidden=${after.hidden})`)
      }
    } else {
      const summary = page.locator('.et-mobile-navigation > summary')
      const summaryName = await summary.evaluate((el) => (el.textContent || '').trim())
      if (!summaryName.includes('Menu')) renderedFails.push('nav/390: mobile menu summary has no accessible name')
      await summary.click()
      await page.waitForTimeout(250)
      const open = await page.evaluate(() => document.querySelector('.et-mobile-navigation')?.open)
      if (!open) renderedFails.push('nav/390: mobile menu did not open on summary click')
      const mobileLinks = page.locator('.et-nav-mobile a[href]')
      const linkCount = await mobileLinks.count()
      if (linkCount < 7) renderedFails.push(`nav/390: mobile menu has only ${linkCount} links`)
      await page.locator('.et-nav-mobile a[href="/packages/"]').first().click()
      await page.waitForURL('**/packages/', { timeout: 10000 })
      await page.waitForTimeout(300)
      const stillOpen = await page.evaluate(() => document.querySelector('.et-mobile-navigation')?.open)
      if (stillOpen) renderedFails.push('nav/390: mobile menu stayed open after navigation')
    }
    await context.close()
  }
  await browser.close()
}

for (const result of results) {
  console.log(`[${result.passed ? 'PASS' : 'FAIL'}] ${result.label}${result.details ? ` — ${result.details}` : ''}`)
}
if (baseUrl) {
  console.log(`\nRendered navigation sweep: ${pagesChecked} route/viewport pages at 390 + 1440.`)
  if (renderedFails.length) {
    console.log(`\nRendered findings (${renderedFails.length}):`)
    for (const failure of renderedFails) console.log(`  FAIL ${failure}`)
  } else {
    console.log('Rendered findings: none.')
  }
} else {
  console.log('\nRendered navigation checks skipped — pass a base URL to run them on a production build.')
}
const failed = results.filter((result) => !result.passed).length + renderedFails.length
console.log(`\n${results.length - results.filter((result) => !result.passed).length}/${results.length} source checks passed; ${renderedFails.length} rendered finding(s).`)
if (failed > 0) process.exitCode = 1
