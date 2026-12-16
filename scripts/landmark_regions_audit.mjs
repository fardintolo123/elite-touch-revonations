#!/usr/bin/env node
/**
 * Landmark regions audit (#167) — adapted from 4EP's
 * `scripts/landmark_regions_audit.js`.
 *
 * ETR renders its header, footer and `<main id="main">` in the root layout's
 * shared chrome, not in per-page `*PageContent` components. The source checks
 * therefore read `app/layout.tsx` plus the actual layout components, and the
 * optional rendered pass verifies every published route at 390 and 1440.
 *
 * Usage:
 *   node scripts/landmark_regions_audit.mjs http://127.0.0.1:3411
 *   npm run audit:landmarks -- http://127.0.0.1:3411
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

const baseUrl = process.argv.slice(2).find((arg) => !arg.startsWith('--'))

function read(relPath) {
  return readFileSync(path.join(ROOT, relPath), 'utf8')
}

function walk(dir, extensions, list = []) {
  if (!existsSync(dir)) return list
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, extensions, list)
    else if (entry.isFile() && extensions.some((ext) => entry.name.endsWith(ext))) list.push(full)
  }
  return list
}

const results = []
function check(condition, label, details = '') {
  results.push({ label, passed: Boolean(condition), details })
}

const layout = read('app/layout.tsx')
const siteHeader = read('components/layout/SiteHeader.tsx')
const siteFooter = read('components/layout/SiteFooter.tsx')
const home = read('app/page.tsx')
const packages = read('app/packages/page.tsx')
const blogPost = read('app/blog/[slug]/page.tsx')
const locationPage = read('app/services/[slug]/[location]/page.tsx')
const tsxFiles = ['app', 'components'].flatMap((dir) => walk(path.join(ROOT, dir), ['.tsx']))
const sourceByPath = Object.fromEntries(
  tsxFiles.map((file) => [path.relative(ROOT, file).replace(/\\/g, '/'), readFileSync(file, 'utf8')])
)

const mainRenderers = Object.entries(sourceByPath)
  .filter(([, source]) => /<main\b/.test(source))
  .map(([file]) => file)
check(
  mainRenderers.length === 1 && mainRenderers[0] === 'app/layout.tsx' && layout.includes('<main id="main">{children}</main>'),
  'Exactly one <main id="main"> landmark exists and the layout renders it',
  mainRenderers.join(', ') || 'none'
)

const headerAt = layout.indexOf('<SiteHeader />')
const mainAt = layout.indexOf('<main id="main">')
const footerAt = layout.indexOf('<SiteFooter />')
const skipAt = layout.indexOf('et-skip-link')
check(
  headerAt !== -1 && mainAt !== -1 && footerAt !== -1 && skipAt !== -1 &&
    skipAt < headerAt && headerAt < mainAt && mainAt < footerAt,
  'Skip link → SiteHeader → main → SiteFooter order is present in the root layout'
)
check(
  siteHeader.includes('<header className="et-header">') &&
    siteHeader.includes('<nav className="et-nav" aria-label="Primary">') &&
    siteHeader.includes('<nav className="et-nav-mobile" aria-label="Primary, mobile">'),
  'Header renders a banner with two distinctly labelled navigation landmarks'
)
check(siteFooter.includes('<footer className="et-footer">'), 'Footer renders the contentinfo landmark')

// Every source <nav> must carry an accessible name (or be labelled elsewhere
// in the rendered pass). Walk each tag naively but completely.
const unlabelledNavs = []
for (const [file, source] of Object.entries(sourceByPath)) {
  for (const match of source.matchAll(/<nav\b[^>]*>/g)) {
    if (!/\baria-label(?:ledby)?=/.test(match[0])) unlabelledNavs.push(file)
  }
}
check(unlabelledNavs.length === 0, 'Every <nav> in app/components has an accessible name', [...new Set(unlabelledNavs)].join(', '))

check(
  ['then-now-heading', 'packages-heading', 'planner-heading'].every(
    (id) => home.includes(`aria-labelledby="${id}"`) && home.includes(`id="${id}"`)
  ),
  'Home labelled sections point at real heading ids'
)
check(
  packages.includes('aria-labelledby="package-comparison-heading"') &&
    packages.includes('id="package-comparison-heading"'),
  'Packages comparison region is labelled by its heading'
)
check(
  blogPost.includes('aria-label="Blog post navigation"') &&
    locationPage.includes('aria-label="Related bathroom renovation pages"'),
  'Blog and location sub-navigation landmarks have labels'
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
      await page.waitForTimeout(300)
      const dom = await page.evaluate(() => {
        const isVisible = (el) => {
          const rect = el.getBoundingClientRect()
          const cs = getComputedStyle(el)
          return rect.width > 0 && rect.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'
        }
        const named = (el) =>
          (el.getAttribute('aria-label') || '').trim() ||
          (el.getAttribute('aria-labelledby') || '')
            .split(/\s+/)
            .map((id) => document.getElementById(id)?.textContent?.trim() || '')
            .filter(Boolean)
            .join(' ') ||
          (el.textContent || '').trim()
        const navs = [...document.querySelectorAll('nav')].filter(isVisible)
        const navLabels = navs.map(named)
        const h1s = [...document.querySelectorAll('h1')]
        const header = [...document.querySelectorAll('body > header, [role="banner"]')]
        const footer = [...document.querySelectorAll('body > footer, [role="contentinfo"]')]
        const mains = [...document.querySelectorAll('main')]
        const labelledRefs = [...document.querySelectorAll('[aria-labelledby]')].flatMap((el) =>
          (el.getAttribute('aria-labelledby') || '')
            .split(/\s+/)
            .filter(Boolean)
            .map((id) => ({ tag: el.tagName, id, exists: Boolean(document.getElementById(id)) }))
        )
        return {
          mains: mains.length,
          header: header.length,
          footer: footer.length,
          navLabels,
          duplicateNavLabels: navLabels.filter((value, index) => navLabels.indexOf(value) !== index),
          h1s: h1s.length,
          h1InMain: h1s.every((h1) => h1.closest('main#main')),
          skipTarget: Boolean(document.querySelector('main#main')) && Boolean(document.querySelector('a.et-skip-link[href="#main"]')),
          brokenLabelledBy: labelledRefs.filter((ref) => !ref.exists),
        }
      })
      if (dom.mains !== 1) renderedFails.push(`${label}: ${dom.mains} <main> landmarks`)
      if (dom.header !== 1) renderedFails.push(`${label}: ${dom.header} banner landmarks`)
      if (dom.footer !== 1) renderedFails.push(`${label}: ${dom.footer} contentinfo landmarks`)
      if (!dom.navLabels.length) renderedFails.push(`${label}: no visible <nav> landmark`)
      if (dom.navLabels.some((value) => !value)) renderedFails.push(`${label}: an unlabelled <nav> landmark`)
      if (dom.duplicateNavLabels.length) renderedFails.push(`${label}: duplicate nav label(s) ${[...new Set(dom.duplicateNavLabels)].join(', ')}`)
      if (dom.h1s !== 1) renderedFails.push(`${label}: ${dom.h1s} <h1> elements`)
      if (!dom.h1InMain) renderedFails.push(`${label}: an <h1> sits outside <main>`)
      if (!dom.skipTarget) renderedFails.push(`${label}: skip link or #main target missing`)
      if (dom.brokenLabelledBy.length) {
        renderedFails.push(`${label}: aria-labelledby points at missing id(s): ${dom.brokenLabelledBy.map((ref) => `${ref.tag}#${ref.id}`).join(', ')}`)
      }
      pagesChecked += 1
    }
    await context.close()
  }
  await browser.close()
}

for (const result of results) {
  console.log(`[${result.passed ? 'PASS' : 'FAIL'}] ${result.label}${result.details ? ` — ${result.details}` : ''}`)
}
if (baseUrl) {
  console.log(`\nRendered landmark sweep: ${pagesChecked} route/viewport pages at 390 + 1440.`)
  if (renderedFails.length) {
    console.log(`\nRendered findings (${renderedFails.length}):`)
    for (const failure of renderedFails) console.log(`  FAIL ${failure}`)
  } else {
    console.log('Rendered findings: none.')
  }
} else {
  console.log('\nRendered landmark checks skipped — pass a base URL to run them on a production build.')
}
const failed = results.filter((result) => !result.passed).length + renderedFails.length
console.log(`\n${results.length - results.filter((result) => !result.passed).length}/${results.length} source checks passed; ${renderedFails.length} rendered finding(s).`)
if (failed > 0) process.exitCode = 1
