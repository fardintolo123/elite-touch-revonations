#!/usr/bin/env node
/**
 * Focus accessibility audit (#167) — adapted from 4EP's
 * `scripts/focus_accessibility_audit.js`.
 *
 * Reads the actual components that render the skip link, `<main>` target,
 * route live region, accordions/tabs and menu behaviour (ETR structure differs
 * from 4EP's), then — when a base URL is passed — drives a real Chromium
 * keyboard pass over the published route list at 390 and 1440:
 *
 *   - skip link is the first Tab stop, is visible, and moves focus into main
 *   - every visible interactive control is reachable and shows a focus ring
 *   - no positive tabindex, no duplicate ids, no broken ARIA references
 *   - every interactive node has an accessible name (CDP AX tree)
 *   - desktop and mobile menus close with Escape and return focus
 *   - client-side navigation announces the new page title
 *
 * Usage:
 *   node scripts/focus_accessibility_audit.mjs http://127.0.0.1:3411
 *   npm run audit:focus -- http://127.0.0.1:3411
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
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
const INTERACTIVE_ROLES = new Set([
  'link', 'button', 'textbox', 'searchbox', 'combobox', 'listbox', 'checkbox',
  'radio', 'slider', 'spinbutton', 'switch', 'tab', 'menuitem',
  'menuitemcheckbox', 'menuitemradio', 'option', 'treeitem',
  'DisclosureTriangle', 'ImageMapLink',
])

const baseUrl = process.argv.slice(2).find((arg) => !arg.startsWith('--'))

function read(relPath) {
  return readFileSync(path.join(ROOT, relPath), 'utf8')
}

const results = []
function check(condition, label, details = '') {
  results.push({ label, passed: Boolean(condition), details })
}

function walk(dir, extensions, list = []) {
  if (!existsSync(dir)) return list
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, extensions, list)
    else if (entry.isFile() && extensions.some((ext) => entry.name.endsWith(ext))) {
      list.push(full)
    }
  }
  return list
}

const tsxFiles = ['app', 'components', 'lib'].flatMap((dir) =>
  walk(path.join(ROOT, dir), ['.ts', '.tsx'])
)
const cssFiles = walk(path.join(ROOT, 'app'), ['.css']).concat(
  walk(path.join(ROOT, 'components'), ['.css'])
)
const sourceByPath = Object.fromEntries(
  tsxFiles.map((file) => [path.relative(ROOT, file).replace(/\\/g, '/'), readFileSync(file, 'utf8')])
)
const mergedSource = Object.values(sourceByPath).join('\n')
const mergedCss = cssFiles.map((file) => readFileSync(file, 'utf8')).join('\n')

const layout = read('app/layout.tsx')
const globals = read('app/globals.css')
const scrollToTop = read('components/layout/ScrollToTop.tsx')
const hoverNav = read('components/layout/HoverNavMenu.tsx')
const mobileNav = read('components/layout/MobileNavMenu.tsx')
const siteHeader = read('components/layout/SiteHeader.tsx')
const faqList = read('components/FaqList.tsx')
const packageSwitcher = read('components/PackageSwitcher.tsx')

/* ---------- Source checks ---------- */

check(
  layout.includes('className="et-skip-link"') &&
    layout.includes('href="#main"') &&
    layout.includes('Skip to content'),
  'Skip link exists in the root layout and points at #main'
)
check(
  layout.includes('<main id="main">{children}</main>'),
  'Root layout renders the single <main id="main"> target'
)
const mainRenderers = Object.entries(sourceByPath)
  .filter(([, source]) => /<main\b/.test(source))
  .map(([file]) => file)
check(
  mainRenderers.length === 1 && mainRenderers[0] === 'app/layout.tsx',
  'Exactly one component renders <main>, and it is read',
  mainRenderers.join(', ') || 'none'
)
check(
  globals.includes('.et-skip-link') &&
    globals.includes('.et-skip-link:focus') &&
    /\.et-skip-link:focus\s*\{[^}]*left:\s*var\(--et-space-4\)/s.test(globals),
  'Skip link is visually hidden until focused, then shown on screen'
)
check(
  scrollToTop.includes('aria-live="polite"') &&
    /previousPath(?:Ref\.current)?\s*!==?\s*pathname/.test(scrollToTop) &&
    scrollToTop.includes('document.title'),
  'Route live region exists with a same-route guard and announces the page title'
)
check(
  faqList.includes('<details') && faqList.includes('<summary'),
  'FAQ accordion uses native <details>/<summary> semantics'
)
check(
  (siteHeader.includes('<details') && siteHeader.includes('<summary')) ||
    (mobileNav.includes('<details') && mobileNav.includes('<summary')),
  'Mobile navigation uses a native <details>/<summary> disclosure'
)
check(
  hoverNav.includes('aria-expanded') &&
    hoverNav.includes('aria-haspopup') &&
    hoverNav.includes("event.key === 'Escape'") &&
    /triggerRef\.current\?\.focus\(\)/.test(hoverNav),
  'Desktop hover menu exposes its state, closes on Escape and returns focus to its trigger'
)
check(
  mobileNav.includes('detailsRef.current.open = false') &&
    /querySelector\('summary'\)\?\.focus\(\)/.test(mobileNav),
  'Mobile nav Escape closes the disclosure and returns focus to its summary'
)
check(
  packageSwitcher.includes('role="tablist"') &&
    packageSwitcher.includes('role="tab"') &&
    packageSwitcher.includes('aria-selected') &&
    packageSwitcher.includes('aria-controls') &&
    packageSwitcher.includes('aria-labelledby') &&
    packageSwitcher.includes('hidden={active !== index}') &&
    packageSwitcher.includes('ArrowRight') &&
    packageSwitcher.includes('ArrowLeft'),
  'Package tabs expose tab semantics, controlled panels and arrow keys'
)
const dialogSurfaces = Object.entries(sourceByPath)
  .filter(([, source]) => /role="dialog"|aria-modal/.test(source))
  .map(([file]) => file)
check(
  dialogSurfaces.length === 0,
  'No dialog/modal surface exists that would need focus-trap handling',
  dialogSurfaces.join(', ') || 'none'
)
const positiveTabIndex = [...mergedSource.matchAll(/\btabIndex\s*=\s*(?:\{\s*)?["']?(-?\d+)/g)]
  .map((match) => Number(match[1]))
  .filter((value) => value > 0)
const positiveHtmlTabIndex = [...mergedSource.matchAll(/\btabindex\s*=\s*["']?(-?\d+)/gi)]
  .map((match) => Number(match[1]))
  .filter((value) => value > 0)
check(
  positiveTabIndex.length === 0 && positiveHtmlTabIndex.length === 0,
  'No positive tabindex usage in app, components or lib'
)
check(
  /:focus-visible\s*\{[^}]*outline:\s*[1-9]/s.test(globals),
  'Global :focus-visible rule draws a visible outline'
)
const outlineSuppression = [...mergedCss.matchAll(/outline\s*:\s*(?:none|0(?:px)?)\s*;|outline-width\s*:\s*0/g)]
check(
  outlineSuppression.length === 0,
  'No CSS rule suppresses outlines globally',
  outlineSuppression.length ? `${outlineSuppression.length} match(es)` : ''
)
check(
  read('components/BathroomPlanner.module.css').includes(':focus-visible') &&
    read('components/EnquiryForm.module.css').includes(':focus-visible'),
  'Custom radio/choice controls style their visible label on :focus-visible'
)

/* ---------- Rendered checks (optional, when a base URL is provided) ---------- */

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

const routerFails = []
let browserTotals = { routes: 0, viewports: 0, controls: 0 }

async function checkSkipLink(page, url, label) {
  await page.goto(url)
  await page.waitForLoadState('load')
  await page.waitForTimeout(300)
  await page.keyboard.press('Tab')
  const first = await page.evaluate(() => {
    const el = document.activeElement
    if (!el) return null
    const rect = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return {
      tag: el.tagName,
      className: el.className,
      text: (el.textContent || '').trim(),
      rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
      visible: rect.width > 0 && rect.height > 0 && rect.x >= 0 && rect.y >= 0 && cs.visibility !== 'hidden' && cs.display !== 'none',
    }
  })
  if (!first || !String(first.className).includes('et-skip-link')) {
    routerFails.push(`${label}: first Tab stop is ${first?.tag ?? 'none'} "${first?.text ?? ''}", not the skip link`)
    return
  }
  if (!first.visible) {
    routerFails.push(`${label}: skip link is not visible on focus`)
  }
  await page.keyboard.press('Enter')
  await page.waitForTimeout(250)
  const afterSkip = await page.evaluate(() => ({ hash: location.hash }))
  if (afterSkip.hash !== '#main') {
    routerFails.push(`${label}: skip link hash is "${afterSkip.hash}", expected "#main"`)
  }
  await page.keyboard.press('Tab')
  const inMain = await page.evaluate(() => {
    const el = document.activeElement
    return Boolean(el && el.closest && el.closest('main#main'))
  })
  if (!inMain) {
    routerFails.push(`${label}: next Tab after the skip link did not land inside main`)
  }
}

async function checkFocusWalk(page, url, label) {
  await page.goto(url)
  await page.waitForLoadState('load')
  await page.waitForTimeout(350)
  // Settle scroll-reveal sections before taking the tab-stop inventory: a
  // section still at opacity 0 would be omitted and then counted as
  // "unexpected" when Tab scrolls it into view.
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8)
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => window.setTimeout(resolve, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(200)
  await page.evaluate(() => {
    const visible = (el) => {
      // Inside a closed <details>, only that details' own direct <summary>
      // is visible.
      let node = el.parentElement
      let child = el
      while (node) {
        if (node.tagName === 'DETAILS' && !node.open) {
          const summary = node.querySelector(':scope > summary')
          if (summary !== child) return false
        }
        child = node
        node = node.parentElement
      }
      const rect = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        cs.visibility !== 'hidden' &&
        cs.display !== 'none'
      )
    }
    const selector = 'a[href], button, input, select, textarea, summary, [tabindex]'
    const candidates = [...document.querySelectorAll(selector)].filter((el) => {
      if (el.disabled) return false
      if (el.tagName === 'INPUT' && el.type === 'hidden') return false
      const ti = el.getAttribute('tabindex')
      if (ti !== null && Number(ti) < 0) return false
      return visible(el)
    })
    // Only one radio per named group is a Tab stop: the checked one, or the
    // first when none is checked. Arrow keys move between the rest.
    const radioGroups = new Map()
    for (const el of candidates) {
      if (el.tagName === 'INPUT' && el.type === 'radio' && el.name) {
        const list = radioGroups.get(el.name) || []
        list.push(el)
        radioGroups.set(el.name, list)
      }
    }
    window.__etFocusables = candidates.filter((el) => {
      if (el.tagName !== 'INPUT' || el.type !== 'radio' || !el.name) return true
      const group = radioGroups.get(el.name) || []
      const checked = group.find((radio) => radio.checked)
      return checked ? el === checked : el === group[0]
    })
    window.__etFocusSeen = []
  })
  const expected = await page.evaluate(() => window.__etFocusables.length)
  browserTotals.controls += expected
  const seen = new Set()
  const noRing = []
  const maxSteps = expected + 30
  for (let step = 0; step < maxSteps; step += 1) {
    await page.keyboard.press('Tab')
    const state = await page.evaluate(() => {
      const el = document.activeElement
      if (!el || el === document.body) return { stop: true }
      if (window.__etFocusSeen.includes(el)) return { stop: true }
      window.__etFocusSeen.push(el)
      const index = window.__etFocusables.indexOf(el)
      const cs = getComputedStyle(el)
      const rect = el.getBoundingClientRect()
      const outlineVisible =
        parseFloat(cs.outlineWidth) > 0 &&
        cs.outlineStyle !== 'none' &&
        cs.outlineColor !== 'rgba(0, 0, 0, 0)'
      const shadowVisible = cs.boxShadow && cs.boxShadow !== 'none'
      let siblingRing = false
      if (
        (el.matches('input[type="radio"], input[type="checkbox"]')) &&
        el.nextElementSibling
      ) {
        const sibling = getComputedStyle(el.nextElementSibling)
        siblingRing =
          parseFloat(sibling.outlineWidth) > 0 && sibling.outlineStyle !== 'none'
      }
      const tiny = rect.width <= 2 || rect.height <= 2
      const ring = tiny ? siblingRing : outlineVisible || shadowVisible || siblingRing
      // Chrome makes scrollable regions (e.g. .et-table-wrap) keyboard
      // focusable even without tabindex; allow those as legitimate stops.
      const scrollable =
        (cs.overflowX === 'auto' || cs.overflowX === 'scroll' || cs.overflowY === 'auto' || cs.overflowY === 'scroll') &&
        (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
      return {
        stop: false,
        index,
        scrollable,
        ring,
        tag: el.tagName,
        className: typeof el.className === 'string' ? el.className : '',
        text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40),
      }
    })
    if (state.stop) break
    // Elements that become focusable after a focus-triggered menu opens (or
    // Chrome's keyboard-focusable scroll containers) are legitimate extra
    // stops; their focus ring is still checked below.
    if (state.index >= 0) seen.add(state.index)
    if (!state.ring) {
      noRing.push(`${state.tag}.${state.className} "${state.text}"`)
    }
    if (seen.size >= expected && state.index === -1) continue
  }
  if (seen.size < expected) {
    const missing = await page.evaluate(
      (seenIndexes) =>
        window.__etFocusables
          .filter((_, index) => !seenIndexes.includes(index))
          .slice(0, 5)
          .map((el) => `${el.tagName}.${typeof el.className === 'string' ? el.className : ''} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 35)}"`),
      [...seen]
    )
    routerFails.push(`${label}: ${expected - seen.size} control(s) never reached by Tab: ${missing.join('; ')}`)
  }
  if (noRing.length) {
    routerFails.push(`${label}: no visible focus ring on: ${noRing.slice(0, 5).join('; ')}${noRing.length > 5 ? ` (+${noRing.length - 5})` : ''}`)
  }
  const dom = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((el) => el.id)
    const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))]
    const missingRefs = []
    for (const attr of ['aria-labelledby', 'aria-describedby', 'aria-controls']) {
      for (const el of document.querySelectorAll(`[${attr}]`)) {
        for (const id of el.getAttribute(attr).split(/\s+/).filter(Boolean)) {
          if (!document.getElementById(id)) missingRefs.push(`${el.tagName}.${el.className} ${attr}=${id}`)
        }
      }
    }
    const positive = [...document.querySelectorAll('[tabindex]')].filter(
      (el) => Number(el.getAttribute('tabindex')) > 0
    ).length
    return { duplicates, missingRefs, positive }
  })
  if (dom.duplicates.length) routerFails.push(`${label}: duplicate id(s): ${dom.duplicates.join(', ')}`)
  if (dom.missingRefs.length) routerFails.push(`${label}: broken ARIA reference(s): ${dom.missingRefs.slice(0, 5).join('; ')}`)
  if (dom.positive > 0) routerFails.push(`${label}: ${dom.positive} positive tabindex control(s)`)
}

async function checkAccessibleNames(page, label) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Accessibility.enable')
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  const unnamed = nodes
    .filter((node) => {
      if (node.ignored) return false
      const role = node.role?.value
      const name = (node.name?.value || '').trim()
      return INTERACTIVE_ROLES.has(role) && !name
    })
    .map((node) => node.role?.value)
  await cdp.detach()
  if (unnamed.length) {
    routerFails.push(`${label}: unnamed interactive control(s): ${[...new Set(unnamed)].join(', ')}`)
  }
}

async function checkMenus(page, viewport) {
  await page.goto(`${baseUrl}/`)
  await page.waitForLoadState('load')
  await page.waitForTimeout(500)
  if (viewport.width >= 1024) {
    const trigger = page.locator('.et-nav-menu-hover .et-nav-menu-label').first()
    await trigger.focus()
    await page.waitForTimeout(250)
    const openBefore = await trigger.getAttribute('aria-expanded')
    if (openBefore !== 'true') {
      // Focus opens the panel via CSS/JS; if not, report the finding.
      routerFails.push(`menu/1440: Services trigger did not open on focus (aria-expanded=${openBefore})`)
      return
    }
    await page.keyboard.press('Tab')
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
    const after = await page.evaluate(() => {
      const triggerEl = document.querySelector('.et-nav-menu-hover .et-nav-menu-label')
      const panel = document.querySelector('.et-nav-menu-hover .et-nav-panel')
      const cs = panel ? getComputedStyle(panel) : null
      return {
        expanded: triggerEl?.getAttribute('aria-expanded'),
        hidden: cs ? cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0 : null,
        activeClass: document.activeElement?.className || '',
      }
    })
    if (after.expanded !== 'false' || after.hidden !== true) {
      routerFails.push(`menu/1440: Escape did not close the desktop menu (expanded=${after.expanded}, hidden=${after.hidden})`)
    }
    if (!String(after.activeClass).includes('et-nav-menu-label')) {
      routerFails.push(`menu/1440: Escape did not return focus to the menu trigger (${after.activeClass})`)
    }
  } else {
    const summary = page.locator('.et-mobile-navigation > summary')
    await summary.focus()
    await page.keyboard.press('Enter')
    await page.waitForTimeout(250)
    const isOpen = await page.evaluate(() => document.querySelector('.et-mobile-navigation')?.open)
    if (!isOpen) {
      routerFails.push('menu/390: mobile menu did not open with Enter')
      return
    }
    await page.locator('.et-mobile-navigation .et-nav-menu > summary').first().focus()
    await page.keyboard.press('Enter')
    await page.waitForTimeout(150)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
    const after = await page.evaluate(() => ({
      open: document.querySelector('.et-mobile-navigation')?.open,
      activeTag: document.activeElement?.tagName,
      activeText: (document.activeElement?.textContent || '').trim(),
    }))
    if (after.open) routerFails.push('menu/390: Escape did not close the mobile menu')
    if (after.activeTag !== 'SUMMARY' || !after.activeText.includes('Menu')) {
      routerFails.push(`menu/390: Escape did not return focus to the mobile menu summary (${after.activeTag} "${after.activeText.slice(0, 20)}")`)
    }
  }
}

async function checkRouteAnnouncement(page) {
  await page.goto(`${baseUrl}/`)
  await page.waitForLoadState('load')
  await page.waitForTimeout(400)
  await page.locator('a[href="/packages/"]').first().click()
  await page.waitForURL('**/packages/', { timeout: 10000 })
  await page.waitForTimeout(500)
  const announced = await page.evaluate(() => ({
    text: document.querySelector('[data-route-announcer]')?.textContent?.trim() || '',
    title: document.title,
  }))
  if (!announced.text || announced.text !== announced.title) {
    routerFails.push(`route live region: after navigation text was "${announced.text.slice(0, 60)}", title "${announced.title}"`)
  }
}

if (baseUrl) {
  const { chromium } = loadPlaywright()
  const browser = await chromium.launch()
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } })
    const page = await context.newPage()
    for (const route of ROUTES) {
      const label = `${viewport.id} ${route}`
      const response = await page.goto(`${baseUrl}${route}`)
      if (!response || response.status() !== 200) {
        routerFails.push(`${label}: HTTP ${response?.status() ?? 'no response'}`)
        continue
      }
      await page.waitForLoadState('load')
      await page.waitForTimeout(300)
      await checkAccessibleNames(page, label)
      await checkSkipLink(page, `${baseUrl}${route}`, label)
      await checkFocusWalk(page, `${baseUrl}${route}`, label)
      browserTotals.routes += 1
    }
    await checkMenus(page, viewport)
    if (viewport.width >= 1024) await checkRouteAnnouncement(page)
    browserTotals.viewports += 1
    await context.close()
  }
  await browser.close()
}

for (const result of results) {
  console.log(`[${result.passed ? 'PASS' : 'FAIL'}] ${result.label}${result.details ? ` — ${result.details}` : ''}`)
}
if (baseUrl) {
  console.log(
    `\nRendered sweep: ${browserTotals.routes} route/viewport pages, ${browserTotals.controls} visible controls focus-tested at 390 + 1440.`
  )
  if (routerFails.length) {
    console.log(`\nRendered findings (${routerFails.length}):`)
    for (const failure of routerFails) console.log(`  FAIL ${failure}`)
  } else {
    console.log('Rendered findings: none.')
  }
} else {
  console.log('\nRendered keyboard/name checks skipped — pass a base URL to run them on a production build.')
}
const failed = results.filter((result) => !result.passed).length + routerFails.length
console.log(`\n${results.length - results.filter((result) => !result.passed).length}/${results.length} source checks passed; ${routerFails.length} rendered finding(s).`)
if (failed > 0) process.exitCode = 1
