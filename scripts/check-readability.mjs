/**
 * Readability checker — Flesch Reading Ease per page.
 *
 * WHY THIS EXISTS
 * docs/CONTENT_QUALITY_CHECKLIST.md §2 sets a target (Flesch Reading Ease ≥ 60)
 * but had no repeatable way to check it, so drift was invisible (GitHub issue
 * #9 — a third-party SEO tool measured /packages/ at 51.4). This closes that
 * gap the same way scripts/verify-redirects.mjs closed the redirect one.
 *
 * WHAT IT MEASURES
 * Only prose blocks (`p`, `li`, `dd`) inside `<main id="main">…</main>` are
 * scored. Header/footer nav, headings, buttons, form labels, and other UI
 * labels are not sentences and do not belong in a Flesch test of body copy.
 * Customer review paragraphs inside main DO count and remain verbatim.
 *
 * METHOD
 * Standard Flesch Reading Ease: 206.835 - 1.015*(words/sentences) -
 * 84.6*(syllables/words). Syllables use the common vowel-group heuristic
 * (silent-e aware). Each prose block ends a sentence when the author has
 * not supplied punctuation; this keeps list items distinct without treating
 * every HTML tag as a sentence break.
 *
 * This is an approximation, like every Flesch tool including the one that
 * produced the issue-#9 screenshot. Use it for before/after comparison on
 * THIS site, not as a certified score.
 *
 * READS PRERENDERED HTML FROM DISK, NOT A LIVE SERVER.
 * `next build` writes every static/SSG route's prerendered HTML straight to
 * `.next/server/app/**.html` — reading that file is equivalent to fetching
 * the route, without needing `next start` up at all. That matters in THIS
 * repo specifically: several agent sessions can be working this tree at
 * once (CLAUDE.md's Git Workflow warning), and `.next/` is a shared build
 * directory — a `next start` process left running gets its served output
 * corrupted the moment another session rebuilds underneath it (silent
 * mid-air corruption, not a crash). Reading the file is a near-instant,
 * single filesystem read right after your own build, which shrinks that
 * collision window to almost nothing. Pass a URL explicitly to fall back to
 * fetching a live server instead.
 *
 * Usage:
 *   npm run build
 *   node scripts/check-readability.mjs                   # reads .next/server/app/**.html
 *   node scripts/check-readability.mjs http://localhost:3210   # fetch a live server instead
 */

import { readFile, readdir } from 'node:fs/promises'

const arg = process.argv[2]
const BASE = arg && arg.startsWith('http') ? arg : null
const TARGET = 60

/**
 * Every route with real body copy, and the `.next/server/app` file it
 * prerenders to. Transcribed from the build output (`npm run build`), not
 * imported from route source — if you add a page, service, project or
 * published region, add its route here too.
 */
const ROUTES = [
  '/',
  '/about-us/',
  '/ai/',
  '/contact-us/',
  '/packages/',
  '/privacy/',
  '/terms/',
  '/blog/',
  '/blog/bathroom-renovation-cost-sydney/',
  '/blog/bathroom-renovation-timeline-sydney/',
  '/blog/bathroom-waterproofing-certificate-sydney/',
  '/blog/first-time-bathroom-renovation-sydney/',
  '/blog/ensuite-vs-bathroom-vs-powder-room-renovation/',
  '/blog/bathroom-laundry-combo-renovation-worth-it/',
  '/blog/how-to-compare-bathroom-renovation-quotes/',
  '/blog/questions-to-ask-a-bathroom-renovator/',
  '/blog/bathroom-renovation-checklist-sydney/',
  '/blog/small-bathroom-renovation-without-feeling-cramped/',
  '/blog/bathroom-renovation-mistakes-to-avoid/',
  '/blog/diy-or-professional-bathroom-renovation/',
  '/blog/strata-bathroom-renovation-sydney/',
  '/blog/bathroom-renovation-hidden-costs-sydney/',
  '/blog/bathroom-renovation-essential-upgrades/',
  '/blog/bathroom-renovation-warranty-guide/',
  '/blog/fast-bathroom-renovation-what-to-expect/',
  '/blog/bathroom-trends-australia-right-now/',
  '/blog/small-bathroom-storage-solutions/',
  '/blog/bathroom-lighting-ideas/',
  '/blog/bathroom-tiling-and-finishes-guide/',
  '/blog/bathroom-renovation-add-value-home/',
  '/blog/bathroom-colour-schemes-australia/',
  '/blog/bathroom-ventilation-sydney-renovation/',
  '/blog/heritage-bathroom-renovation-sydney/',
  '/blog/walk-in-shower-vs-bathtub-renovation/',
  '/blog/bathroom-renovation-budget-planning/',
  '/blog/bathroom-renovation-resale-value-what-agents-look-for/',
  '/blog/bathroom-demolition-what-to-expect/',
  '/blog/accessible-bathroom-renovation-sydney/',
  '/blog/apartment-bathroom-renovation-vs-house/',
  '/blog/wet-room-bathroom-renovation/',
  '/blog/bathroom-tapware-finishes-guide/',
  '/blog/underfloor-heating-bathroom-renovation/',
  '/blog/family-bathroom-renovation-ideas/',
  '/blog/bathroom-vanity-guide-renovation/',
  '/blog/bathroom-renovation-permits-sydney/',
  '/blog/bathroom-renovation-plumbing-replacement/',
  '/blog/bathroom-renovation-insurance-australia/',
  '/blog/bathroom-renovation-project-management-timeline/',
  '/blog/large-format-tiles-bathroom-renovation/',
  '/blog/eco-friendly-bathroom-renovation/',
  '/blog/bathroom-renovation-living-at-home/',
  '/blog/shower-screen-types-bathroom-renovation/',
  '/blog/bathroom-niche-design-ideas/',
  '/blog/freestanding-bath-renovation-guide/',
  '/blog/bathroom-mould-prevention-renovation/',
  '/blog/heated-towel-rail-bathroom-guide/',
  '/blog/bathroom-mirror-guide-renovation/',
  '/blog/bathroom-grout-guide-types-maintenance/',
  '/blog/bathroom-splashback-ideas-renovation/',
  '/blog/bathroom-waterproofing-explained/',
  '/blog/bathroom-renovation-waste-disposal/',
  '/blog/bathroom-renovation-investment-property/',
  '/blog/bathroom-ceiling-renovation-guide/',
  '/blog/bathroom-renovation-electrical-work/',
  '/blog/bathroom-flooring-options-renovation/',
  '/blog/bathroom-renovation-design-process/',
  '/blog/bathroom-renovation-contract-guide/',
  '/blog/aging-in-place-bathroom-design/',
  '/blog/bathroom-paint-guide-renovation/',
  '/blog/how-to-choose-bathroom-renovator-sydney/',
  '/blog/bathroom-accessories-hardware-guide/',
  '/blog/toilet-upgrade-guide-bathroom-renovation/',
  '/blog/double-vanity-vs-single-bathroom/',
  '/blog/bathroom-renovation-scope-changes/',
  '/blog/shower-seat-bench-bathroom-design/',
  '/blog/bathroom-layout-changes-renovation/',
  '/blog/wall-hung-vs-floor-mounted-fixtures/',
  '/blog/bathroom-storage-planning-renovation/',
  '/blog/bathroom-renovation-neighbours-noise/',
  '/blog/ensuite-renovation-ideas-layout/',
  '/blog/powder-room-renovation-guide/',
  '/blog/wall-hung-vs-back-to-wall-toilet/',
  '/blog/porcelain-vs-ceramic-tiles-bathroom/',
  '/blog/matt-vs-gloss-bathroom-tiles/',
  '/blog/frameless-vs-semi-frameless-shower-screen/',
  '/blog/fixed-scope-quote-vs-provisional-sums-bathroom/',
  '/blog/how-long-does-a-bathroom-renovation-last/',
  '/blog/repair-or-replace-bathroom-renovation/',
  '/blog/what-happens-after-bathroom-renovation/',
  '/blog/free-bathroom-renovation-quote-what-to-expect/',
  '/blog/common-bathroom-problems-what-a-renovation-fixes/',
  '/services/',
  '/services/bathroom-renovations/',
  '/services/ensuite-bathroom-renovations/',
  '/services/laundry-renovations/',
  '/services/powder-room-renovations/',
  '/services/bathroom-renovations/hills-district/',
  '/services/bathroom-renovations/inner-west/',
  '/services/bathroom-renovations/eastern-suburbs/',
  '/services/bathroom-renovations/north-shore/',
  '/services/bathroom-renovations/north-western-sydney/',
  '/services/bathroom-renovations/castle-hill/',
  '/services/bathroom-renovations/randwick/',
  '/services/bathroom-renovations/baulkham-hills/',
  '/services/bathroom-renovations/kellyville/',
  '/services/bathroom-renovations/ryde/',
  '/services/bathroom-renovations/marrickville/',
  '/gallery/',
  '/gallery/artarmon-bathroom/',
  '/gallery/castle-hill-bathroom/',
  '/gallery/hornsby-bathroom/',
  '/gallery/drummoyne-bathroom-ensuite/',
  '/gallery/enmore-laundry/',
  '/gallery/hornsby-ensuite/',
  '/gallery/randwick-bathroom/',
  '/gallery/balmain-bathroom/',
  '/gallery/gladesville-bathroom/',
  '/gallery/little-bay-bathroom/',
  '/gallery/hunters-hill-bathroom/',
  '/gallery/the-rocks-bathroom/',
  '/gallery/artarmon-bathroom-ensuite/',
  '/gallery/bathroom-ryde/',
  '/gallery/bathroom-putney/',
  '/gallery/ensuite-thornleigh/',
  '/gallery/ensuite-ryde/',
]

function routeToStaticFile(route) {
  const trimmed = route.replace(/^\/|\/$/g, '')
  return trimmed === '' ? 'index.html' : `${trimmed}.html`
}

async function findHtmlFiles(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    if (entry.isDirectory()) {
      files.push(...await findHtmlFiles(new URL(`${entry.name}/`, directory), `${prefix}${entry.name}/`))
    } else if (entry.name.endsWith('.html')) {
      files.push(`${prefix}${entry.name}`)
    }
  }
  return files
}

const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“',
  mdash: '—', ndash: '–', hellip: '…',
}

function decodeEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&([a-zA-Z]+);/g, (match, name) => ENTITIES[name] ?? match)
}

function extractMain(html) {
  const start = html.indexOf('<main')
  const end = html.indexOf('</main>')
  if (start === -1 || end === -1) return null
  const openTagEnd = html.indexOf('>', start)
  return html.slice(openTagEnd + 1, end)
}

function htmlToSentenceBlob(mainHtml) {
  const html = mainHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    // Headings are labels for the prose that follows, not prose blocks.
    // Removing them before selecting <li> blocks also prevents a card list
    // item from swallowing its h3 title along with its description.
    .replace(/<h[1-6]\b[^>]*>[\s\S]*?<\/h[1-6]>/gi, ' ')
    // Reading time is interface metadata. Keep the description paragraph in
    // the same <li> so it is still scored when the list item is selected.
    .replace(/<p\b[^>]*>[\s\S]*?<\/p>/gi, (paragraph) => {
      const label = decodeEntities(paragraph.replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim()
      return /^\d+\s+min(?:ute)?s?\s+read$/i.test(label) ? ' ' : paragraph
    })

  const proseBlocks = [...html.matchAll(/<(p|li|dd)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((match) => decodeEntities(match[2].replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim())
    .filter((block) => /[a-zA-Z0-9]/.test(block))

  return proseBlocks
    .map((block) => (/[.!?]["')]?$/.test(block) ? block : `${block}.`))
    .join(' ')
}

function countSyllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (w.length === 0) return 1
  if (w.length <= 3) return 1
  const trimmed = w.replace(/(?:[^aeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '')
  const matches = trimmed.match(/[aeiouy]{1,2}/g)
  return matches ? matches.length : 1
}

function fleschReadingEase(blob) {
  const words = blob.match(/[A-Za-z0-9](?:[A-Za-z0-9'-]*[A-Za-z0-9])?/g) ?? []
  const sentences = blob.split(/(?<=[.!?])\s+/).filter((s) => /[a-zA-Z0-9]/.test(s))
  const syllables = words.reduce((sum, word) => sum + countSyllables(word), 0)

  const wordCount = Math.max(words.length, 1)
  const sentenceCount = Math.max(sentences.length, 1)

  const score =
    206.835 - 1.015 * (wordCount / sentenceCount) - 84.6 * (syllables / wordCount)

  return {
    score: Math.round(score * 10) / 10,
    words: words.length,
    sentences: sentences.length,
    syllablesPerWord: Math.round((syllables / wordCount) * 100) / 100,
    wordsPerSentence: Math.round((wordCount / sentenceCount) * 10) / 10,
  }
}

async function checkRoute(route) {
  let html
  if (BASE) {
    const res = await fetch(`${BASE}${route}`)
    if (!res.ok) {
      return { route, error: `HTTP ${res.status}` }
    }
    html = await res.text()
  } else {
    const filePath = new URL(
      `../.next/server/app/${routeToStaticFile(route)}`,
      import.meta.url,
    )
    try {
      html = await readFile(filePath, 'utf8')
    } catch {
      return { route, error: `no build output at ${filePath.pathname} — run npm run build first` }
    }
  }

  const mainHtml = extractMain(html)
  if (mainHtml === null) {
    return { route, error: 'no <main id="main"> found' }
  }
  const blob = htmlToSentenceBlob(mainHtml)
  return { route, ...fleschReadingEase(blob) }
}

async function main() {
  console.log(
    BASE
      ? `Checking ${ROUTES.length} routes against ${BASE}\n`
      : `Checking ${ROUTES.length} routes against .next/server/app/**.html (run npm run build first)\n`,
  )

  if (!BASE) {
    const htmlFiles = await findHtmlFiles(new URL('../.next/server/app/', import.meta.url))
    const listedFiles = new Set(ROUTES.map(routeToStaticFile))
    const internalPages = new Set(['_global-error.html', '_not-found.html'])
    const unlisted = htmlFiles.filter((file) => !internalPages.has(file) && !listedFiles.has(file))
    if (unlisted.length > 0) {
      console.error(`Unlisted built pages: ${unlisted.join(', ')}`)
      process.exitCode = 1
    }
  }

  const results = []
  for (const route of ROUTES) {
    // Sequential: this is a local dev/CI check, not a load test.
    // eslint-disable-next-line no-await-in-loop
    results.push(await checkRoute(route))
  }

  const colWidth = Math.max(...ROUTES.map((r) => r.length)) + 2
  let failures = 0

  for (const result of results) {
    if (result.error) {
      failures += 1
      console.log(`${result.route.padEnd(colWidth)} ERROR: ${result.error}`)
      continue
    }
    const pass = result.score >= TARGET
    if (!pass) failures += 1
    const flag = pass ? 'PASS' : 'FAIL'
    console.log(
      `${result.route.padEnd(colWidth)} ${flag}  Flesch ${result.score.toFixed(1)}` +
        `  (${result.words}w, ${result.wordsPerSentence}w/sentence, ${result.syllablesPerWord}syl/word)`,
    )
  }

  console.log(
    `\n${results.length - failures}/${results.length} pages ≥ ${TARGET} (docs/CONTENT_QUALITY_CHECKLIST.md §2)`,
  )

  if (failures > 0) process.exitCode = 1
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
