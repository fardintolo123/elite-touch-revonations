#!/usr/bin/env node
/**
 * Head-term build guard (#132) — ported from 4EP's `scripts/head_term_guard.js`.
 *
 * Fails when a money page's `<title>` or `<h1>` claims another money page's search term. ETR had this
 * failure live: four pages claimed "bathroom renovations Sydney" until D-200 settled that the homepage
 * owns it (#129). It also warns when a money page has fewer than three in-content inlinks (#130), and
 * fails when an indexable page the build emits is missing from the sitemap or unreachable.
 *
 * Matching, and why it is not a plain substring:
 *   - Word order, singular/plural and the "in <place>" form are one search (guardrails section 3).
 *   - A small number of filler words may sit inside the phrase, because "Bathroom Renovations Across
 *     Sydney" is the same claim as "Bathroom Renovations Sydney" — that exact title is the revert
 *     fixture this guard must catch.
 *   - A match qualified by a following word is NOT a claim: "bathroom renovations across Sydney's
 *     Hills District" belongs to the Hills District page, not to the Sydney head term.
 *   - A trailing brand suffix is stripped before matching ("... | Elite Touch Renovations").
 *
 * Usage:
 *   node scripts/check-head-terms.mjs http://127.0.0.1:3210
 *   node scripts/check-head-terms.mjs https://www.elitetouchrenovations.au
 *   node scripts/check-head-terms.mjs --self-test        # asserts the matcher cases, no network
 */
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const DEFAULT_TERMS = join(here, 'data', 'money-terms.json')
const MIN_INLINKS = 3
const CONCURRENCY = 4
const GAP = 2
const GAP_FILLERS = new Set(['across', 'in', 'for', 'near', 'you', 'to', 'throughout', 'around', 'of', 'the', 'our', 'and'])
const STOPWORDS = new Set(['the', 'a', 'an', 'our', 'your', 'their', 'and', 'or', 'for', 'to', 'of', 'in', 'on', 'with', 'by', 'we', 'is', 'are'])

function parseArgs(argv) {
  const out = { base: '', terms: DEFAULT_TERMS, outDir: '', selfTest: false, checkInlinks: true, buildDir: join(root, '.next') }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--terms') { out.terms = argv[i + 1]; i += 1 }
    else if (arg === '--out') { out.outDir = argv[i + 1]; i += 1 }
    else if (arg === '--build-dir') { out.buildDir = argv[i + 1]; i += 1 }
    else if (arg === '--self-test') out.selfTest = true
    else if (arg === '--no-inlinks') out.checkInlinks = false
    else if (arg === '--help' || arg === '-h') out.help = true
    else if (!arg.startsWith('--') && !out.base) out.base = arg
  }
  return out
}

function decode(input) {
  return String(input || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;|&rsquo;|&lsquo;|&#x27;/gi, "'")
    .replace(/&ndash;|&mdash;/gi, '-')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
}

function normalize(input) {
  return decode(input)
    .toLowerCase()
    // A possessive does not add a word: "Sydney's Hills District" is "sydney hills district", or the
    // region row would sit three filler tokens away from its own phrase and never match.
    .replace(/['\u2019]s\b/g, '')
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function stripTags(input) {
  return decode(String(input || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

/** Titles carry a brand suffix; it is not part of which search the page targets. */
function stripBrand(title) {
  return String(title || '').split('|')[0]
}

function dropPreposition(term) {
  return term.replace(/\s+in\s+/, ' ').replace(/\s+on the\s+/, ' ')
}

function pluralToggle(term) {
  const words = term.split(' ')
  if (!words.length) return []
  const first = words[0]
  const rest = words.slice(1)
  const flipped = first.endsWith('s') && first.length > 3 ? first.slice(0, -1) : `${first}s`
  return [[flipped, ...rest].join(' ')]
}

function phrasesFor(row) {
  const term = normalize(row.term)
  const variants = (row.variants || []).map(normalize).filter(Boolean)
  return [...new Set([
    term,
    dropPreposition(term),
    ...pluralToggle(term),
    ...pluralToggle(dropPreposition(term)),
    ...variants,
    ...variants.map(dropPreposition),
    ...variants.flatMap(pluralToggle),
  ])].filter(Boolean)
}

/**
 * Match `phrase` inside `text` allowing up to GAP intervening words, and return the index just past
 * the match, or -1. Two words is enough for the real cases ("across", "in Sydney") and small enough
 * that unrelated phrases cannot drift together; anything looser needs the allow list.
 */
function findPhrase(text, phrase) {
  const tokens = text.split(' ').filter(Boolean)
  const wanted = phrase.split(' ').filter(Boolean)
  if (!wanted.length) return -1
  for (let start = 0; start < tokens.length; start += 1) {
    if (tokens[start] !== wanted[0]) continue
    let ti = start
    let wi = 0
    let gaps = 0
    while (ti < tokens.length && wi < wanted.length) {
      if (tokens[ti] === wanted[wi]) { ti += 1; wi += 1; continue }
      if (gaps >= GAP) break
      gaps += 1
      ti += 1
    }
    if (wi === wanted.length) return ti
  }
  return -1
}

/** A match followed by a qualifying word is that page's own modified term, not a claim. */
function isQualified(text, endIndex) {
  const tokens = text.split(' ').filter(Boolean)
  const next = tokens[endIndex]
  if (!next) return false
  if (next.length <= 1) return tokens[endIndex + 1] && !STOPWORDS.has(tokens[endIndex + 1]) ? true : false
  return !STOPWORDS.has(next)
}

function claims(text, phrase) {
  const end = findPhrase(text, phrase)
  if (end < 0) return false
  return !isQualified(text, end)
}

function pathOf(value) {
  const raw = String(value || '')
  let pathname = raw
  if (/^https?:\/\//i.test(raw)) {
    try { pathname = new URL(raw).pathname } catch { pathname = raw }
  }
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

function extract(html) {
  const clean = String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  const title = stripTags((clean.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '')
  const h1s = [...clean.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => stripTags(match[1]))
  const mainStart = clean.search(/<main[\s>]/i)
  const mainRaw = mainStart >= 0 ? clean.slice(mainStart) : ''
  const mainClose = mainRaw.search(/<\/main>/i)
  const mainHtml = mainClose >= 0 ? mainRaw.slice(0, mainClose) : mainRaw
  const linksIn = (source) => [...source.matchAll(/<a[^>]+href="(\/[^"#?]*)/gi)]
    .map((match) => match[1].replace(/\/+$/, '') || '/')
    .filter((href) => !href.startsWith('/_next'))
  const canonical = (clean.match(/<link rel="canonical" href="([^"]+)"/i) || [])[1] || ''
  const robots = (clean.match(/<meta name="robots" content="([^"]+)"/i) || [])[1] || ''
  return {
    title,
    h1: h1s[0] || '',
    h1Count: h1s.length,
    inlinks: [...new Set(linksIn(mainHtml))],
    allInlinks: [...new Set(linksIn(clean))],
    canonical,
    robots,
  }
}

function buildRoutes(buildDir) {
  const manifest = join(buildDir, 'app-path-routes-manifest.json')
  if (!existsSync(manifest)) return null
  const parsed = JSON.parse(readFileSync(manifest, 'utf8'))
  const routes = []
  for (const [key, value] of Object.entries(parsed)) {
    if (!key.endsWith('/page')) continue
    if (key.includes('[') || key.includes('_not-found')) continue
    const route = typeof value === 'string' ? value : key.replace(/\/page$/, '')
    if (!route || route.includes('[')) continue
    routes.push(pathOf(route))
  }
  return [...new Set(routes)].sort()
}

async function mapWithConcurrency(items, worker) {
  const results = new Array(items.length)
  let cursor = 0
  const runners = Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      results[index] = await worker(items[index], index)
    }
  })
  await Promise.all(runners)
  return results
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'etr-head-term-guard/1.0 (+#132)', accept: 'text/html,application/xml' },
    signal: AbortSignal.timeout(30000),
    redirect: 'follow',
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  return response.text()
}

async function fetchPage(url, attempt = 1) {
  try {
    const response = await fetch(url, {
      headers: { 'user-agent': 'etr-head-term-guard/1.0 (+#132)', accept: 'text/html' },
      signal: AbortSignal.timeout(30000),
      redirect: 'follow',
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return { html: await response.text(), finalUrl: response.url || url }
  } catch (error) {
    // One slower retry: a single dropped connection must not turn into a "fetch failed" verdict.
    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      return fetchPage(url, attempt + 1)
    }
    throw error
  }
}

function sitemapPaths(xml) {
  const locs = [...String(xml).matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1].trim())
  return [...new Set(locs.map((loc) => pathOf(loc)))]
}

function selfTest() {
  const rows = JSON.parse(readFileSync(DEFAULT_TERMS, 'utf8')).rows
  const sydney = phrasesFor(rows.find((row) => row.path === '/'))
  const hills = phrasesFor(rows.find((row) => row.path.includes('hills-district')))
  const castle = phrasesFor(rows.find((row) => row.path.includes('castle-hill')))
  const cases = [
    ['Bathroom Renovations Across Sydney', sydney, true, 'the pre-#129 /services/ title must be caught'],
    ['Bathroom Renovations Across Sydney | Elite Touch Renovations', sydney, true, 'brand suffix is stripped'],
    ['Bathroom renovations across Sydney\u2019s Hills District', sydney, false, 'qualified by the region name'],
    ['Hills District bathroom renovation | Elite Touch Renovations', sydney, false, 'region title does not claim Sydney'],
    ['Full Bathroom Renovations | Elite Touch Renovations', sydney, false, 'service page takes the process framing'],
    ['Bathroom renovations in Castle Hill', hills, false, 'suburb page does not claim the region term'],
    ['Bathroom renovations across Sydney\u2019s Hills District', hills, true, 'region page owns its own term'],
    ['Bathroom renovations in Castle Hill', castle, true, 'suburb page owns its own term'],
  ]
  let failures = 0
  for (const [text, phrases, expected, why] of cases) {
    const got = phrases.some((phrase) => claims(normalize(stripBrand(text)), phrase))
    const ok = got === expected
    if (!ok) failures += 1
    console.log(`${ok ? 'PASS' : 'FAIL'}  expected ${expected ? 'claim' : 'no claim'}  "${text}"  (${why})`)
  }
  if (failures) {
    console.error(`${failures} self-test case(s) failed.`)
    process.exit(1)
  }
  console.log('Self-test passed: the matcher catches the revert fixture and ignores qualified matches.')
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  if (args.selfTest) return selfTest()
  if (args.help || !args.base) {
    console.log('Usage: node scripts/check-head-terms.mjs <base-url> [--no-inlinks] [--out <dir>] [--self-test]')
    process.exit(args.help ? 0 : 2)
  }
  if (!/^https?:\/\//i.test(args.base)) {
    console.error(`Expected a full base URL, got "${args.base}".`)
    process.exit(2)
  }

  const base = args.base.replace(/\/+$/, '')
  const terms = JSON.parse(readFileSync(args.terms, 'utf8'))
  // ETR runs `trailingSlash: true`: rows are written with the canonical slash, while crawled paths and
  // link targets are compared without one. Normalise every key the same way, or no page looks owned.
  const rows = (terms.rows || []).map((row) => ({ ...row, path: pathOf(row.path) }))
  const allow = (terms.allow || []).map((entry) => ({ ...entry, path: pathOf(entry.path) }))
  const orphanAllow = (terms.orphanAllow || []).map((entry) => ({ ...entry, path: pathOf(entry.path) }))

  let sitemapList
  try {
    sitemapList = sitemapPaths(await fetchText(`${base}/sitemap.xml`))
  } catch (error) {
    console.error(`Could not read ${base}/sitemap.xml: ${error.message}`)
    process.exit(2)
  }
  if (!sitemapList.length) {
    console.error('No URLs found in the sitemap. Refusing to report a clean pass on an empty sitemap.')
    process.exit(2)
  }
  const sitemapSet = new Set(sitemapList)
  const builtPaths = buildRoutes(args.buildDir) || []
  const paths = [...new Set([...sitemapList, ...builtPaths])].sort()

  // ETR runs `trailingSlash: true`, so fetch the canonical form and compare paths without the slash.
  const pages = await mapWithConcurrency(paths, async (pagePath) => {
    const url = `${base}${pagePath === '/' ? '/' : `${pagePath}/`}`
    try {
      const { html, finalUrl } = await fetchPage(url)
      if (pathOf(finalUrl) !== pathOf(pagePath)) {
        return { path: pagePath, redirectedTo: pathOf(finalUrl), title: '', h1: '', h1Count: 0, inlinks: [], allInlinks: [], canonical: '', robots: '' }
      }
      return { path: pagePath, ...extract(html) }
    } catch (error) {
      return { path: pagePath, title: '', h1: '', h1Count: 0, inlinks: [], allInlinks: [], canonical: '', robots: '', error: error.message }
    }
  })

  const ownedBy = new Map(rows.map((row) => [row.path, row]))
  const collisions = []
  const allowed = []
  const unownedClaims = []
  const fetchErrors = []

  for (const page of pages) {
    if (page.redirectedTo) continue
    if (page.error) {
      if (sitemapSet.has(page.path)) fetchErrors.push({ path: page.path, detail: page.error })
      continue
    }
    if (/noindex/i.test(page.robots || '')) continue
    const own = ownedBy.get(page.path)
    const titleText = normalize(stripBrand(page.title))
    const h1Text = normalize(page.h1)
    for (const other of rows) {
      if (other.path === page.path) continue
      for (const phrase of phrasesFor(other)) {
        const field = claims(titleText, phrase) ? 'title' : claims(h1Text, phrase) ? 'H1' : ''
        if (!field) continue
        const ownPhrases = own ? phrasesFor(own) : []
        if (ownPhrases.some((ownPhrase) => ownPhrase === phrase || ownPhrase.includes(phrase))) continue
        if (!own) {
          unownedClaims.push({ page: page.path, field, phrase, owner: other.path })
          continue
        }
        const exempt = allow.find((entry) => entry.path === page.path && (entry.claims || []).map(normalize).includes(phrase))
        const finding = { page: page.path, field, phrase, owner: other.path }
        if (exempt) allowed.push({ ...finding, reason: exempt.reason })
        else collisions.push(finding)
      }
    }
  }

  const linkedFrom = new Map()
  const linkedFromAnywhere = new Map()
  for (const page of pages) {
    if (page.redirectedTo) continue
    for (const target of page.inlinks || []) {
      if (target === page.path) continue
      if (!linkedFrom.has(target)) linkedFrom.set(target, new Set())
      linkedFrom.get(target).add(page.path)
    }
    for (const target of page.allInlinks || []) {
      if (target === page.path) continue
      if (!linkedFromAnywhere.has(target)) linkedFromAnywhere.set(target, new Set())
      linkedFromAnywhere.get(target).add(page.path)
    }
  }

  const inlinkWarnings = args.checkInlinks
    ? rows.filter((row) => (linkedFrom.get(row.path)?.size || 0) < MIN_INLINKS)
      .map((row) => ({ path: row.path, term: row.term, inlinks: linkedFrom.get(row.path)?.size || 0 }))
    : []

  const orphans = []
  // A page we could not fetch leaves a hole in the link graph, so every "no inbound link" verdict after
  // it would be guesswork. Fetch errors already fail the run; do not manufacture orphans on top.
  for (const page of fetchErrors.length ? [] : pages) {
    if (page.error || page.redirectedTo) continue
    const indexable = /(^|,)\s*index\b/i.test(page.robots) || page.robots === ''
    const selfCanonical = page.canonical === '' || pathOf(page.canonical) === pathOf(page.path)
    if (!indexable || !selfCanonical) continue
    const inbound = linkedFromAnywhere.get(page.path)?.size || 0
    const missingFromSitemap = !sitemapSet.has(page.path)
    if (!missingFromSitemap && inbound > 0) continue
    if (orphanAllow.some((entry) => entry.path === page.path)) continue
    orphans.push({ path: page.path, missingFromSitemap, inbound })
  }

  const lines = []
  lines.push(`# Head-term guard — ${new Date().toISOString().slice(0, 10)}`)
  lines.push('')
  lines.push(`- Base: \`${base}\``)
  lines.push(`- URLs checked: ${paths.length} | ownership rows: ${rows.length}`)
  lines.push('- Rule: a money page\'s `<title>` or `<h1>` may not claim another row\'s term, unless its own term extends it.')
  lines.push(`- In-content inlinks: ${args.checkInlinks ? `warning under ${MIN_INLINKS}` : 'not checked'}`)
  lines.push('')
  lines.push(`**Collisions: ${collisions.length}** | orphan pages: ${orphans.length} | allowed: ${allowed.length} | unowned claims: ${unownedClaims.length} | inlink warnings: ${inlinkWarnings.length} | fetch errors: ${fetchErrors.length}`)
  if (collisions.length) {
    lines.push('', '| Page | Field | Phrase | Owner page |', '|---|---|---|---|')
    for (const collision of collisions) lines.push(`| \`${collision.page}\` | ${collision.field} | ${collision.phrase} | \`${collision.owner}\` |`)
  }
  if (orphans.length) {
    lines.push('', '## Orphan pages (indexable, self-canonical, missing from the sitemap or unreachable)')
    for (const orphan of orphans) {
      const why = [orphan.missingFromSitemap ? 'missing from sitemap.xml' : null, orphan.inbound < 1 ? 'no inbound link' : null].filter(Boolean).join(' + ')
      lines.push(`- \`${orphan.path}\` — ${why}`)
    }
  }
  if (unownedClaims.length) {
    lines.push('', '## Claims by pages with no ownership row (not a failure)')
    for (const claim of unownedClaims.slice(0, 10)) lines.push(`- \`${claim.page}\` ${claim.field} claims "${claim.phrase}" (owned by \`${claim.owner}\`)`)
    if (unownedClaims.length > 10) lines.push(`- ... and ${unownedClaims.length - 10} more.`)
  }
  if (inlinkWarnings.length) {
    lines.push('', '## In-content inlink warnings (not a failure)')
    for (const warning of inlinkWarnings) lines.push(`- \`${warning.path}\` (${warning.term}) has ${warning.inlinks} in-content inlink(s), under ${MIN_INLINKS}.`)
  }
  if (fetchErrors.length) {
    lines.push('', '## Fetch errors')
    for (const failure of fetchErrors) lines.push(`- \`${failure.path}\` — ${failure.detail}`)
  }
  lines.push('')

  const report = `${lines.join('\n')}\n`
  console.log(report)
  if (args.outDir) {
    mkdirSync(args.outDir, { recursive: true })
    const file = join(args.outDir, `${new Date().toISOString().slice(0, 10)}.md`)
    writeFileSync(file, report, 'utf8')
    console.log(`Report written to ${file}`)
  }

  if (collisions.length || orphans.length || fetchErrors.length) {
    console.error(`Head-term guard failed: ${collisions.length} collision(s), ${orphans.length} orphan(s), ${fetchErrors.length} fetch error(s).`)
    process.exit(1)
  }
  console.log('Head-term guard passed: no money page claims another page\'s term, and no indexable page is orphaned.')
}

main()
