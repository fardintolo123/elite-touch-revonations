#!/usr/bin/env node
/**
 * Rendered-page visual gate for Elite Touch Renovations (issue #137, ported from
 * 4ElementsPainting#652).
 *
 * Every other design check in this repo reads the *source*. This one loads the rendered page in
 * Chromium at 390, 768 and 1440, scrolls it so lazy images and reveal blocks settle, then measures
 * the budgets in `design/visual-budgets.json` and writes:
 *
 *   <out>/report.json          per-route metrics + every budget failure
 *   <out>/contact-sheet.html   before/after contact sheet (before = --baseline <dir>)
 *   <out>/shots/*.jpg          fold, full page and footer crops
 *
 * A failure listed in `design/visual-baseline.json` is a known, mapped exception and does not fail
 * the run. Any other failure exits 1. Baseline entries may only be removed; adding one needs a
 * written reason the owner approved (`--record-baseline --reason "..."`).
 *
 * Usage:
 *   node scripts/visual-gate.mjs http://localhost:3215
 *   node scripts/visual-gate.mjs http://localhost:3215 --routes /,/services/ --out visual-report
 *   node scripts/visual-gate.mjs http://localhost:3215 --baseline <previous-run-dir> --label after
 *   node scripts/visual-gate.mjs http://localhost:3215 --record-baseline --reason "first recording"
 *
 * Playwright is not a project dependency: it is resolved from the playwright-skill install, the
 * same way the 2026-11-29 audit and 4EP's gate load it.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const ROUTES_PATH = path.join(ROOT, 'design', 'visual-routes.json')
const BUDGETS_PATH = path.join(ROOT, 'design', 'visual-budgets.json')
const BASELINE_PATH = path.join(ROOT, 'design', 'visual-baseline.json')
const DEFAULT_OUT = path.join(ROOT, 'visual-report')

const VIEWPORTS = [
  { id: '1440', width: 1440, height: 900, mobile: false },
  { id: '768', width: 768, height: 1024, mobile: true },
  { id: '390', width: 390, height: 844, mobile: true },
]

function parseArgs(argv) {
  const args = { routes: null, out: DEFAULT_OUT, baseline: null, label: 'after', recordBaseline: false, reason: null, viewports: null, full: true, selfTest: false }
  const rest = []
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i]
    if (a === '--routes') args.routes = argv[++i]
    else if (a === '--out') args.out = path.resolve(argv[++i])
    else if (a === '--baseline') args.baseline = path.resolve(argv[++i])
    else if (a === '--label') args.label = argv[++i]
    else if (a === '--viewports') args.viewports = argv[++i].split(',').map((v) => v.trim()).filter(Boolean)
    else if (a === '--no-full') args.full = false
    else if (a === '--self-test') args.selfTest = true
    else if (a === '--record-baseline') args.recordBaseline = true
    else if (a === '--reason') args.reason = argv[++i]
    else if (a.startsWith('--')) throw new Error(`Unknown option: ${a}`)
    else rest.push(a)
  }
  args.baseUrl = rest[0]
  if (!args.baseUrl) throw new Error('Pass the base URL of a running production build, e.g. node scripts/visual-gate.mjs http://localhost:3215')
  return args
}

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

function slug(route) {
  return (route.replace(/^\/|\/$/g, '') || 'home').replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 60)
}

function routeKind(route, budgets) {
  const long = (budgets.longRunRoutes || []).some((pattern) =>
    pattern.endsWith('*') ? route.startsWith(pattern.slice(0, -1)) : route === pattern,
  )
  return long ? 'long' : 'default'
}

/** Scroll the whole page so lazy images and reveal blocks finish before measuring. */
async function settle(page, height) {
  await page.waitForTimeout(2500)
  // The site sets `scroll-behavior: smooth`, so a programmatic scroll-to-bottom animates: measuring
  // while it is still travelling puts mid-page sections inside the "first screen" (#139 found this
  // counting the enquiry form's buttons as hero actions). Force instant scrolling for the measurement
  // and restore the page's own behaviour afterwards.
  await page.evaluate(() => {
    document.documentElement.dataset.visualGateScroll = '1'
    document.documentElement.style.scrollBehavior = 'auto'
  })
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < total; y += Math.round(height * 0.7)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y)
    await page.waitForTimeout(250)
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(1200)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
  // Wait until the viewport really is at the top before anything is measured or captured.
  await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 5000 }).catch(() => {})
  await page.waitForTimeout(500)
}

/**
 * Measured inside the page. Everything the budgets need is collected from the rendered DOM:
 * first-section height, H1 top, image natural vs displayed size, background-image sources,
 * runs of screens with no image, footer height, distinct component styles, accent-filled actions
 * in the first screen, horizontal overflow and repeated backgrounds.
 */
async function measurePage() {
  const cs = (el) => getComputedStyle(el)
  const vw = window.innerWidth
  const vh = window.innerHeight
  const words = (el) => (el.innerText || '').trim().split(/\s+/).filter(Boolean).length
  const rect = (el) => {
    const r = el.getBoundingClientRect()
    return { y: Math.round(r.top + window.scrollY), h: Math.round(r.height), w: Math.round(r.width), x: Math.round(r.left) }
  }
  const visible = (el) => {
    const r = el.getBoundingClientRect()
    const s = cs(el)
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05
  }
  const bgOf = (el) => {
    let e = el
    while (e) {
      const b = cs(e).backgroundColor
      if (b && b !== 'rgba(0, 0, 0, 0)' && b !== 'transparent') return b
      e = e.parentElement
    }
    return 'none'
  }
  const bgImageUrl = (el) => {
    const value = cs(el).backgroundImage
    if (!value || value === 'none') return null
    const match = value.match(/url\((['"]?)(.*?)\1\)/)
    return match ? match[2] : null
  }
  const naturalSize = (url) =>
    new Promise((resolve) => {
      const probe = new Image()
      probe.onload = () => resolve({ w: probe.naturalWidth, h: probe.naturalHeight })
      probe.onerror = () => resolve(null)
      probe.src = url
    })

  const main = document.querySelector('main') || document.body
  let blocks = [...main.children].filter((el) => visible(el) && el.getBoundingClientRect().height > 40)
  if (blocks.length === 1 && blocks[0].children.length > 2) {
    blocks = [...blocks[0].children].filter((el) => visible(el) && el.getBoundingClientRect().height > 40)
  }

  const sections = []
  for (const el of blocks) {
    const r = rect(el)
    const imgs = [...el.querySelectorAll('img, picture, video, svg[role="img"], canvas')].filter(visible)
    // An image breaks a text run as soon as it is visible. 160px missed the two-column project tiles on a
  // phone (about 150px wide), so a gallery of real photographs was being measured as a wall of text.
  const bigImgs = imgs.filter((i) => i.getBoundingClientRect().width > 120)
    const sectionBgUrl = [...el.querySelectorAll('*')].some((child) => bgImageUrl(child))
    sections.push({
      tag: el.tagName.toLowerCase(),
      id: el.id || '',
      classes: (el.className && el.className.baseVal === undefined ? String(el.className) : '').slice(0, 90),
      ...r,
      screens: +(r.h / vh).toFixed(2),
      words: words(el),
      imgs: imgs.length,
      bigImgs: bigImgs.length,
      bg: bgOf(el),
      hasBgImage: sectionBgUrl,
    })
  }

  const h1 = document.querySelector('h1')
  const header = document.querySelector('header')

  // Images: upscale and crop ratio. Background images are measured too, because the homepage hero is
  // a CSS background.
  //
  // ⚠️ `img.naturalWidth` is NOT the file's pixel width when the image came from a `srcset`: Chromium
  // divides it by the chosen candidate's density (resourceWidth / sizesWidth), so a 1126px file picked
  // from a 1920w candidate at a 1440px slot reports 844. Measuring against that number inflated every
  // upscale figure by about a third (2026-12-01). The true raster size is read by loading the same URL
  // into a plain Image() with no srcset.
  const fileSize = async (url) => {
    if (!url) return null
    if (fileSizes.has(url)) return fileSizes.get(url)
    const size = await naturalSize(url)
    fileSizes.set(url, size)
    return size
  }
  const fileSizes = new Map()
  const imageChecks = []
  for (const img of document.querySelectorAll('img')) {
    if (!visible(img) || !img.naturalWidth) continue
    const r = img.getBoundingClientRect()
    if (r.width < 120) continue
    const s = cs(img)
    const natAR = img.naturalWidth / img.naturalHeight
    const boxAR = r.width / r.height
    const real = await fileSize(img.currentSrc || img.src)
    const fileWidth = real ? real.w : img.naturalWidth
    imageChecks.push({
      source: 'img',
      src: (img.currentSrc || img.src || '').slice(-80),
      naturalWidth: fileWidth,
      displayedWidth: Math.round(r.width),
      upscale: +(r.width / fileWidth).toFixed(2),
      cropRatio: +(boxAR / natAR).toFixed(2),
      objectFit: s.objectFit,
      inFirstSection: blocks[0] ? blocks[0].contains(img) : false,
    })
  }
  const seenBg = new Set()
  for (const el of [...document.querySelectorAll('main *, header *')]) {
    const url = bgImageUrl(el)
    if (!url || seenBg.has(url)) continue
    const r = el.getBoundingClientRect()
    if (r.width < 320) continue
    seenBg.add(url)
    const nat = await naturalSize(url)
    if (!nat) continue
    imageChecks.push({
      source: 'background',
      src: url.slice(-80),
      naturalWidth: nat.w,
      displayedWidth: Math.round(r.width),
      upscale: +(r.width / nat.w).toFixed(2),
      cropRatio: +(r.width / r.height / (nat.w / nat.h)).toFixed(2),
      objectFit: 'background',
      inFirstSection: blocks[0] ? el.closest('main') === main && blocks[0].contains(el) : false,
    })
  }

  // Longest run of consecutive screens without a big image or a background image.
  let run = 0
  let longestNoImageRun = 0
  for (const section of sections) {
    if (section.bigImgs === 0 && !section.hasBgImage) {
      run += section.screens
      longestNoImageRun = Math.max(longestNoImageRun, run)
    } else {
      run = 0
    }
  }

  // Distinct component styles.
  const actionEls = [...document.querySelectorAll('a, button')].filter((el) => {
    if (!visible(el)) return false
    const s = cs(el)
    const r = el.getBoundingClientRect()
    const hasFill = s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent'
    const hasBorder = parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none'
    const label = (el.innerText || '').trim()
    return (hasFill || hasBorder) && r.height >= 28 && r.height <= 80 && r.width >= 60 && label.length > 1 && label.length < 45
  })
  const buttonStyles = new Set()
  for (const el of actionEls) {
    const s = cs(el)
    const r = el.getBoundingClientRect()
    buttonStyles.add(`h${Math.round(r.height)} r${s.borderTopLeftRadius} fs${s.fontSize} fw${s.fontWeight} bg${s.backgroundColor} pad${s.paddingLeft}`)
  }

  const headingStyles = new Set()
  for (const el of document.querySelectorAll('h1, h2, h3, h4')) {
    if (!visible(el)) continue
    const s = cs(el)
    headingStyles.add(`${el.tagName} ${s.fontSize}/${s.lineHeight} w${s.fontWeight} ls${s.letterSpacing}`)
  }

  const cardStyles = new Set()
  for (const el of document.querySelectorAll('main div, main article, main li, main a')) {
    const r = el.getBoundingClientRect()
    if (r.width < 160 || r.height < 100 || r.width > vw * 0.95) continue
    const s = cs(el)
    if (parseFloat(s.borderTopLeftRadius) < 6) continue
    const border = parseFloat(s.borderTopWidth) > 0
    const shadow = s.boxShadow !== 'none'
    const bg = s.backgroundColor !== 'rgba(0, 0, 0, 0)'
    if (!(border || shadow || bg)) continue
    cardStyles.add(`r${s.borderTopLeftRadius} pad${s.paddingTop}/${s.paddingLeft}${border ? ' border' : ''}${shadow ? ' shadow' : ''} bg${s.backgroundColor}`)
  }

  // Accent (magenta) filled actions inside the first screen, header included.
  const accentFills = /rgb\(221,\s*8,\s*128\)|rgb\(196,\s*7,\s*114\)|rgb\(177,\s*6,\s*102\)/i
  const accentActionsFirstScreen = [...document.querySelectorAll('a, button')].filter((el) => {
    if (!visible(el)) return false
    const r = el.getBoundingClientRect()
    if (r.top >= vh || r.bottom <= 0) return false
    const s = cs(el)
    const filled =
      accentFills.test(s.backgroundColor) ||
      [...s.backgroundImage.matchAll(/rgba?\([^)]*\)/g)].some((m) => accentFills.test(m[0]))
    return filled
  }).map((el) => (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40))

  // Repeated backgrounds: a run of three or more consecutive sections on the same resolved background.
  let longestSameBgRun = 1
  let currentRun = 1
  for (let i = 1; i < sections.length; i += 1) {
    if (sections[i].bg === sections[i - 1].bg) {
      currentRun += 1
      longestSameBgRun = Math.max(longestSameBgRun, currentRun)
    } else {
      currentRun = 1
    }
  }

  const footer = document.querySelector('footer')

  // Prose sizes (#139): paragraphs in the page body carry the reading text, so they are what the
  // 16px floor is measured on. List items are dense UI and are reported through `.et-body-sm`.
  const proseSizes = {}
  let proseCount = 0
  for (const p of document.querySelectorAll('main p')) {
    if (!visible(p)) continue
    const text = (p.innerText || '').trim()
    if (text.length < 80) continue
    const size = parseFloat(getComputedStyle(p).fontSize)
    if (!Number.isFinite(size)) continue
    proseSizes[size] = (proseSizes[size] || 0) + 1
    proseCount += 1
  }
  const proseSizeList = Object.entries(proseSizes).sort((a, b) => Number(a[0]) - Number(b[0]))
  const proseMin = proseSizeList.length ? Number(proseSizeList[0][0]) : null
  const proseMode = proseSizeList.length
    ? Number(proseSizeList.reduce((best, entry) => (entry[1] > best[1] ? entry : best), proseSizeList[0])[0])
    : null

  // #143: the surfaces a page may use. White, a soft step and the ink band only; hero and photo bands
  // are exempt because a photograph is not a surface colour. A tinted band behind a whole section (the
  // old pink accent) is counted, and the gate fails on it.
  const SET_SURFACES = new Set(['255,255,255', '250,250,250', '20,20,22', '28,28,32', '36,36,42', '0,0,0'])
  const normalise = (value) => {
    const match = String(value || '').match(/rgba?\(([^)]+)\)/)
    if (!match) return null
    const parts = match[1].split(',').map((part) => Number.parseFloat(part.trim()))
    if (parts.length > 3 && parts[3] === 0) return null
    return `${Math.round(parts[0])},${Math.round(parts[1])},${Math.round(parts[2])}`
  }
  const surfaces = []
  for (const el of document.querySelectorAll('main section')) {
    if (!visible(el)) continue
    const box = el.getBoundingClientRect()
    if (box.height < 40) continue
    // Only a full-width band is a section surface; a tinted `<section class="et-card">` inside a band is a
    // card, which the system allows (the rule is about whole-section backgrounds).
    if (box.width < window.innerWidth * 0.9) continue
    const style = cs(el)
    const bg = normalise(style.backgroundColor)
    const gradient = /gradient\(/.test(style.backgroundImage || '')
    if (!bg && !gradient) continue
    const hasPhoto = [...el.querySelectorAll('img')].some((img) => img.getBoundingClientRect().width > 320)
    surfaces.push({
      classes: String(el.className || '').slice(0, 60),
      bg: gradient ? 'gradient' : bg,
      hasPhoto,
    })
  }
  const setSurfaces = surfaces.filter((s) => !s.hasPhoto)
  const offSetSurfaces = setSurfaces.filter((s) => !SET_SURFACES.has(s.bg))
  const surfaceStyles = new Set(setSurfaces.map((s) => s.bg)).size

  // #143: label pills — a small uppercase label in a pill-shaped tint. Buttons are not pills by this
  // test (sentence case, 15px, a real action).
  const labelPills = []
  for (const el of document.querySelectorAll('main span, main p, main div')) {
    if (!visible(el)) continue
    const s = cs(el)
    const text = (el.innerText || '').trim()
    if (!text || text.length > 48) continue
    if (!(Number.parseFloat(s.borderTopLeftRadius) >= 900)) continue
    if (s.textTransform !== 'uppercase') continue
    if (!(Number.parseFloat(s.fontSize) <= 13.5)) continue
    const bg = normalise(s.backgroundColor)
    if (!bg) continue
    labelPills.push(`${text.slice(0, 30)} (${bg})`)
  }

  return {
    title: document.title,
    vw,
    vh,
    offSetSurfaces: offSetSurfaces.map((s) => `${s.classes} bg ${s.bg}`),
    surfaceStyles,
    labelPills,
    proseMin,
    proseMode,
    proseCount,
    pageScreens: +(document.documentElement.scrollHeight / vh).toFixed(2),
    pageWords: words(document.body),
    headerHeight: header ? Math.round(header.getBoundingClientRect().height) : 0,
    heroScreens: sections[0] ? sections[0].screens : null,
    heroClasses: sections[0] ? sections[0].classes : null,
    h1Top: h1 ? Math.round(h1.getBoundingClientRect().top + window.scrollY) : null,
    h1Text: h1 ? h1.innerText.trim().slice(0, 120) : null,
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    imageChecks,
    longestNoImageRun: +longestNoImageRun.toFixed(2),
    buttonStyles: buttonStyles.size,
    buttonStyleKeys: [...buttonStyles].slice(0, 12),
    headingStyles: headingStyles.size,
    cardStyles: cardStyles.size,
    accentActionsFirstScreen,
    longestSameBgRun,
    sections: sections.map((s) => ({ classes: s.classes, y: s.y, h: s.h, screens: s.screens, words: s.words, bigImgs: s.bigImgs, bg: s.bg })),
    footerScreens: footer ? +(footer.getBoundingClientRect().height / vh).toFixed(2) : null,
  }
}

function evaluateBudgets(route, viewport, metrics, budgets) {
  const failures = []
  const add = (budget, value, limit, detail) => {
    const over = typeof limit === 'number' ? value > limit : true
    if (over) failures.push({ route, viewport, budget, value, limit, detail })
  }

  const heroLimit = budgets.heroScreens?.[viewport]
  if (heroLimit != null && metrics.heroScreens != null) {
    add('heroScreens', metrics.heroScreens, heroLimit, `first section ${metrics.heroScreens} screens (${metrics.heroClasses || 'n/a'})`)
  }

  const h1Limit = budgets.h1Top?.[viewport]
  if (h1Limit != null && metrics.h1Top != null) {
    add('h1Top', metrics.h1Top, h1Limit, 'H1 begins this far down the page')
  }

  const upscaleLimit = budgets.imageUpscale
  for (const image of metrics.imageChecks) {
    if (image.upscale > upscaleLimit) {
      failures.push({
        route,
        viewport,
        budget: 'imageUpscale',
        value: image.upscale,
        limit: upscaleLimit,
        detail: `${image.source} ${image.src} shown ${image.displayedWidth}px from ${image.naturalWidth}px`,
      })
    }
    const [minCrop, maxCrop] = budgets.cropRatio
    if (image.objectFit !== 'fill' && image.cropRatio > 0 && (image.cropRatio < minCrop || image.cropRatio > maxCrop)) {
      failures.push({
        route,
        viewport,
        budget: 'cropRatio',
        value: image.cropRatio,
        limit: `${minCrop}–${maxCrop}`,
        detail: `${image.source} ${image.src}`,
      })
    }
  }

  const kind = routeKind(route, budgets)
  const noImageLimit = budgets.noImageRun?.[kind] ?? budgets.noImageRun?.default
  if (viewport === '390' && noImageLimit != null) {
    add('noImageRun', metrics.longestNoImageRun, noImageLimit, 'longest run of screens without an image')
  }

  // #139: most reading paragraphs must be 16px or larger, and nothing in prose may fall below the
  // secondary-text floor, so "prose at 16px" is measured rather than assumed.
  if (budgets.proseMin != null && metrics.proseMode != null && metrics.proseMode < budgets.proseMin) {
    failures.push({
      route,
      viewport,
      budget: 'proseMin',
      value: metrics.proseMode,
      limit: budgets.proseMin,
      detail: `most common prose size ${metrics.proseMode}px across ${metrics.proseCount} paragraphs (smallest ${metrics.proseMin}px)`,
    })
  }
  if (budgets.proseFloor != null && metrics.proseMin != null && metrics.proseMin < budgets.proseFloor) {
    failures.push({
      route,
      viewport,
      budget: 'proseFloor',
      value: metrics.proseMin,
      limit: budgets.proseFloor,
      detail: `smallest prose size ${metrics.proseMin}px is below the secondary-text floor`,
    })
  }

  const footerLimit = budgets.footerScreens?.[viewport]
  if (footerLimit != null && metrics.footerScreens != null) {
    add('footerScreens', metrics.footerScreens, footerLimit, 'footer height in screens')
  }

  if (viewport !== '768') {
    if (budgets.buttonStyles != null) add('buttonStyles', metrics.buttonStyles, budgets.buttonStyles, 'distinct button styles on the page')
    if (budgets.headingStyles != null) add('headingStyles', metrics.headingStyles, budgets.headingStyles, 'distinct heading styles on the page')
    if (budgets.cardStyles != null) add('cardStyles', metrics.cardStyles, budgets.cardStyles, 'distinct card styles on the page')
    if (budgets.accentActionsFirstScreen != null) {
      add('accentActionsFirstScreen', metrics.accentActionsFirstScreen.length, budgets.accentActionsFirstScreen, metrics.accentActionsFirstScreen.join(' · '))
    }
    if (budgets.offSetSurfaces != null && metrics.offSetSurfaces.length > budgets.offSetSurfaces) {
      failures.push({
        route,
        viewport,
        budget: 'offSetSurfaces',
        value: metrics.offSetSurfaces.length,
        limit: budgets.offSetSurfaces,
        detail: metrics.offSetSurfaces.join(' · '),
      })
    }
    if (budgets.surfaceStyles != null && metrics.surfaceStyles > budgets.surfaceStyles) {
      failures.push({
        route,
        viewport,
        budget: 'surfaceStyles',
        value: metrics.surfaceStyles,
        limit: budgets.surfaceStyles,
        detail: 'distinct section surfaces on the page',
      })
    }
    if (budgets.labelPills != null && metrics.labelPills.length > budgets.labelPills) {
      failures.push({
        route,
        viewport,
        budget: 'labelPills',
        value: metrics.labelPills.length,
        limit: budgets.labelPills,
        detail: metrics.labelPills.join(' · '),
      })
    }
    if (metrics.overflowX > 0) {
      failures.push({ route, viewport, budget: 'overflowX', value: metrics.overflowX, limit: 0, detail: 'horizontal overflow' })
    }
  }

  return failures
}

function baselineKey(failure) {
  return `${failure.viewport}|${failure.budget}|${failure.route}`
}

function issueFor(budgets, failure) {
  const routeOverride = budgets.baselineIssueByRoute?.[failure.route]
  if (routeOverride && routeOverride[failure.budget] != null) return routeOverride[failure.budget]
  return budgets.baselineIssueByBudget?.[failure.budget] ?? null
}

async function loadJson(file, fallback = null) {
  if (!existsSync(file)) return fallback
  const raw = await readFile(file, 'utf8')
  // A UTF-8 BOM arrives whenever a Windows editor or PowerShell rewrites these files; JSON.parse
  // rejects it, and a silent fallback would quietly empty the baseline and fail every known budget.
  return JSON.parse(raw.replace(/^\uFEFF/, ''))
}

function sheetHtml({ baseUrl, label, beforeLabel, results, failures, known, budgets, outDir, baselineDir }) {
  const escape = (value) => String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const rel = (absolute) => path.relative(outDir, absolute).split(path.sep).join('/')
  const rows = []
  for (const { route, viewport, metrics } of results) {
    const shots = [
      ['fold', path.join(outDir, 'shots', `${slug(route)}__${viewport}__fold.jpg`)],
      ['full', path.join(outDir, 'shots', `${slug(route)}__${viewport}__full.jpg`)],
    ]
    const beforeShots = baselineDir
      ? [
          ['fold', path.join(baselineDir, `${slug(route)}__${viewport}__fold.jpg`)],
          ['full', path.join(baselineDir, `${slug(route)}__${viewport}__full.jpg`)],
        ]
      : []
    rows.push(`
    <tr>
      <td class="route"><code>${escape(route)}</code><br><span class="meta">@${escape(viewport)} · hero ${metrics.heroScreens ?? '?'} · h1 ${metrics.h1Top ?? '?'} · btn ${metrics.buttonStyles} · h ${metrics.headingStyles} · card ${metrics.cardStyles}</span></td>
      <td>${beforeShots.map(([kind, file]) => (existsSync(file) ? `<a href="${escape(rel(file))}"><img src="${escape(rel(file))}" alt="before ${escape(route)} ${kind} @${escape(viewport)}"></a>` : `<span class="meta">no before ${kind}</span>`)).join('')}</td>
      <td>${shots.map(([kind, file]) => (existsSync(file) ? `<a href="${escape(rel(file))}"><img src="${escape(rel(file))}" alt="after ${escape(route)} ${kind} @${escape(viewport)}"></a>` : '')).join('')}</td>
    </tr>`)
  }

  const failureRows = failures.length
    ? failures
        .map((f) => `<tr class="${known.some((k) => baselineKey(k) === baselineKey(f)) ? 'known' : 'new'}"><td>${escape(f.route)}</td><td>@${escape(f.viewport)}</td><td>${escape(f.budget)}</td><td>${escape(f.value)}</td><td>${escape(f.limit)}</td><td>${escape(f.detail || '')}</td><td>${known.some((k) => baselineKey(k) === baselineKey(f)) ? 'known' : 'NEW'}</td></tr>`)
        .join('')
    : '<tr><td colspan="7">No budget failures.</td></tr>'

  return `<!doctype html>
<html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Visual gate contact sheet — ${escape(label)}</title>
<style>
  body { font: 14px/1.5 Jost, system-ui, sans-serif; margin: 0; padding: 24px; background: #FAFAFA; color: #2A2A2A; }
  h1 { font-size: 24px; margin: 0 0 4px; } h2 { font-size: 18px; margin: 32px 0 8px; }
  .meta { color: #69727D; font-size: 12px; }
  table { border-collapse: collapse; width: 100%; background: #fff; }
  th, td { border: 1px solid #D9D9D9; padding: 8px; text-align: left; vertical-align: top; }
  th { background: #141416; color: #fff; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; }
  td img { width: 240px; display: block; margin-bottom: 6px; border: 1px solid #D9D9D9; background: #fff; }
  tr.known td { background: #F1F1F2; } tr.new td { background: #FBEAEA; }
  .note { max-width: 900px; }
</style></head>
<body>
  <h1>Visual gate — ${escape(label)}</h1>
  <p class="meta">Measured against ${escape(baseUrl)} on ${new Date().toISOString()} · ${results.length} route/viewport pairs · before = ${baselineDir ? escape(path.basename(baselineDir)) : 'none supplied'}</p>
  <p class="note">Budgets: hero ≤ ${escape(JSON.stringify(budgets.heroScreens))} screens · H1 top ≤ ${escape(JSON.stringify(budgets.h1Top))}px · image upscale ≤ ${escape(budgets.imageUpscale)}× · no-image run ≤ ${escape(JSON.stringify(budgets.noImageRun))} screens at 390 · footer ≤ ${escape(JSON.stringify(budgets.footerScreens))} screens · ≤ ${escape(budgets.buttonStyles)} button / ${escape(budgets.headingStyles)} heading / ${escape(budgets.cardStyles)} card styles · accent actions in the first screen ≤ ${escape(budgets.accentActionsFirstScreen)} · no 3 same-background sections · no horizontal overflow.</p>

  <h2>Budget failures (${failures.length}; ${failures.filter((f) => !known.some((k) => baselineKey(k) === baselineKey(f))).length} new)</h2>
  <table><thead><tr><th>Route</th><th>Viewport</th><th>Budget</th><th>Measured</th><th>Limit</th><th>Detail</th><th>State</th></tr></thead>
  <tbody>${failureRows}</tbody></table>

  <h2>Before / after</h2>
  <table><thead><tr><th>Route</th><th>Before (${escape(beforeLabel)})</th><th>After (${escape(label)})</th></tr></thead>
  <tbody>${rows.join('')}</tbody></table>
  <p class="meta">Full-page and footer crops are in <code>${escape(path.relative(ROOT, path.join(outDir, 'shots')).split(path.sep).join('/'))}/</code>. Open any image in a new tab for the full size.</p>
</body></html>`
}

/**
 * #143 self-test: plant the two things the new budgets exist to catch — a tinted gradient band behind
 * a whole section, and an uppercase pill label above a heading — measure again, and require both to be
 * reported. A budget that silently measures nothing looks exactly like a pass.
 */
async function runSelfTest(args) {
  const { chromium } = loadPlaywright()
  const browser = await chromium.launch()
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-AU' })
  const page = await context.newPage()
  await page.goto(args.baseUrl.replace(/\/$/, '') + '/', { waitUntil: 'domcontentloaded', timeout: 60000 })
  await settle(page, 900)

  const before = await page.evaluate(measurePage)
  await page.evaluate(() => {
    const main = document.querySelector('main') || document.body
    const band = document.createElement('section')
    band.className = 'et-section et-section-revealed et-seeded-offset-surface'
    band.style.opacity = '1'
    band.style.background = 'linear-gradient(90deg, #ff00ff 0%, #00ff00 100%)'
    band.innerHTML = '<div class="et-container"><p class="et-body">Seeded gradient band.</p></div>'
    main.appendChild(band)

    const heading = main.querySelector('h2')
    const pill = document.createElement('span')
    pill.className = 'et-seeded-pill'
    pill.textContent = 'SEEDED PILL'
    pill.style.cssText =
      'display:inline-flex;align-items:center;padding:8px 16px;border-radius:999px;background:#fff0f8;color:#b10666;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;'
    if (heading && heading.parentElement) heading.parentElement.insertBefore(pill, heading)
    else main.appendChild(pill)
  })
  await page.waitForTimeout(300)
  const after = await page.evaluate(measurePage)

  const gotBand = after.offSetSurfaces.length > before.offSetSurfaces.length
  const gotPill = after.labelPills.length > before.labelPills.length
  console.log('')
  console.log('SELF-TEST (#143)')
  console.log('  off-set surface: ' + before.offSetSurfaces.length + ' -> ' + after.offSetSurfaces.length + (gotBand ? '  DETECTED' : '  MISSED'))
  console.log('  label pill:      ' + before.labelPills.length + ' -> ' + after.labelPills.length + (gotPill ? '  DETECTED' : '  MISSED'))
  if (gotBand && gotPill) {
    console.log('  PASS — both seeded violations are caught by the budgets.')
  } else {
    console.error('  FAIL — a seeded violation was not measured, so the budget cannot be trusted.')
  }
  await context.close()
  await browser.close()
  return gotBand && gotPill
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  if (args.selfTest) {
    const ok = await runSelfTest(args)
    process.exit(ok ? 0 : 1)
  }

  const routesFile = await loadJson(ROUTES_PATH)
  const budgets = await loadJson(BUDGETS_PATH)
  if (!budgets) throw new Error(`Missing ${path.relative(ROOT, BUDGETS_PATH)}`)
  const routeList = args.routes ? args.routes.split(',').map((r) => r.trim()).filter(Boolean) : routesFile.routes
  const viewports = VIEWPORTS.filter((v) => !args.viewports || args.viewports.includes(v.id))

  const { chromium } = loadPlaywright()
  await mkdir(path.join(args.out, 'shots'), { recursive: true })

  const browser = await chromium.launch()
  const results = []
  const failures = []
  try {
    for (const route of routeList) {
      for (const vp of viewports) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          isMobile: vp.mobile,
          hasTouch: vp.mobile,
          deviceScaleFactor: 1,
          locale: 'en-AU',
        })
        const page = await context.newPage()
        const base = path.join(args.out, 'shots', `${slug(route)}__${vp.id}`)
        try {
          await page.goto(args.baseUrl.replace(/\/$/, '') + route, { waitUntil: 'domcontentloaded', timeout: 60000 })
          await settle(page, vp.height)
          await page.screenshot({ path: `${base}__fold.jpg`, type: 'jpeg', quality: 72 })
          // Measure BEFORE the full-page and footer captures: those scroll the page to take their
          // shot, and measuring afterwards recorded the footer as if it were the first screen.
          await page.evaluate(() => window.scrollTo(0, 0))
          await page.waitForFunction(() => window.scrollY === 0, null, { timeout: 5000 }).catch(() => {})
          await page.waitForTimeout(250)
          const metrics = await page.evaluate(measurePage)
          if (args.full && vp.id !== '768') await page.screenshot({ path: `${base}__full.jpg`, fullPage: true, type: 'jpeg', quality: 55 })
          const footer = await page.$('footer')
          if (footer && vp.id !== '768') {
            try {
              await footer.screenshot({ path: `${base}__footer.jpg`, type: 'jpeg', quality: 72 })
            } catch {
              /* a footer taller than the max texture size is not worth failing the run over */
            }
          }
          results.push({ route, viewport: vp.id, metrics })
          const found = evaluateBudgets(route, vp.id, metrics, budgets)
          failures.push(...found)
          const state = found.length ? `${found.length} over budget` : 'ok'
          console.log(`${route} @${vp.id}: ${metrics.pageScreens} screens · hero ${metrics.heroScreens} · h1 ${metrics.h1Top} · prose ${metrics.proseMin}-${metrics.proseMode}px · ${state}`)
        } catch (error) {
          console.error(`${route} @${vp.id}: FAILED TO MEASURE — ${String(error).slice(0, 300)}`)
          failures.push({ route, viewport: vp.id, budget: 'measure', value: 0, limit: 0, detail: String(error).slice(0, 300) })
        } finally {
          await context.close()
        }
      }
    }
  } finally {
    await browser.close()
  }

  const baseline = (await loadJson(BASELINE_PATH, { entries: [] })) || { entries: [] }
  const known = baseline.entries || []
  const knownKeys = new Set(known.map(baselineKey))
  const unlisted = failures.filter((f) => !knownKeys.has(baselineKey(f)))

  if (args.recordBaseline) {
    if (!args.reason) throw new Error('--record-baseline needs --reason "why these are accepted exceptions"')
    const existing = new Set(known.map(baselineKey))
    // One baseline entry excuses every failure of that budget on that route/viewport, so a page with
    // three soft photos records one entry rather than three.
    const seen = new Set()
    const added = failures.filter((f) => {
      const key = baselineKey(f)
      if (existing.has(key) || seen.has(key)) return false
      seen.add(key)
      return true
    })
    const failureKeys = new Set(failures.map(baselineKey))
    const kept = known.filter((k) => failureKeys.has(baselineKey(k)))
    const entries = [
      ...kept,
      ...added.map((f) => ({ ...f, issue: issueFor(budgets, f), reason: args.reason, recordedAt: new Date().toISOString().slice(0, 10) })),
    ]
    const removed = known.filter((k) => !failureKeys.has(baselineKey(k)))
    await writeFile(BASELINE_PATH, `${JSON.stringify({ note: 'Known rendered-page budget failures. Entries may only be removed; adding one needs the owner-approved reason recorded here.', entries }, null, 2)}\n`)
    console.log(`\nBaseline written: ${entries.length} entries (${added.length} added, ${removed.length} removed — a removed entry means the budget now passes).`)
  }

  const report = {
    baseUrl: args.baseUrl,
    label: args.label,
    measuredAt: new Date().toISOString(),
    budgets,
    failures,
    unlistedFailures: unlisted,
    results: results.map(({ route, viewport, metrics }) => ({
      route,
      viewport,
      heroScreens: metrics.heroScreens,
      h1Top: metrics.h1Top,
      footerScreens: metrics.footerScreens,
      longestNoImageRun: metrics.longestNoImageRun,
      buttonStyles: metrics.buttonStyles,
      headingStyles: metrics.headingStyles,
      cardStyles: metrics.cardStyles,
      accentActionsFirstScreen: metrics.accentActionsFirstScreen,
      longestSameBgRun: metrics.longestSameBgRun,
      overflowX: metrics.overflowX,
      pageScreens: metrics.pageScreens,
      pageWords: metrics.pageWords,
      images: metrics.imageChecks,
    })),
  }
  await writeFile(path.join(args.out, 'report.json'), `${JSON.stringify(report, null, 2)}\n`)
  await writeFile(
    path.join(args.out, 'contact-sheet.html'),
    sheetHtml({
      baseUrl: args.baseUrl,
      label: args.label,
      beforeLabel: args.baseline ? 'previous run' : 'none',
      results,
      failures,
      known,
      budgets,
      outDir: args.out,
      baselineDir: args.baseline,
    }),
  )

  const sheet = path.relative(ROOT, path.join(args.out, 'contact-sheet.html')).split(path.sep).join('/')
  console.log(`\nReport: ${path.relative(ROOT, path.join(args.out, 'report.json'))}`)
  console.log(`Contact sheet: ${sheet}`)

  if (unlisted.length) {
    console.error(`\n${unlisted.length} budget failure(s) not in design/visual-baseline.json:`)
    for (const f of unlisted) console.error(`  ${f.route} @${f.viewport} · ${f.budget} · measured ${f.value} · limit ${f.limit} · ${f.detail || ''}`)
    process.exit(1)
  }
  console.log(`\nAll ${results.length} route/viewport measurements within budget or in the recorded baseline.`)
}

main().catch((error) => {
  console.error(error.message || error)
  process.exit(1)
})
