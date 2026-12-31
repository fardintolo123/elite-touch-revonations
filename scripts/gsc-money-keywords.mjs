#!/usr/bin/env node
/**
 * Monthly money-keyword report (#132, report half).
 *
 * The property average is the wrong KPI: it mixes 80 blog guides, national searches and desktop
 * impressions, and it fell from about 11 to 17 in 4EP while the homepage barely moved. What matters is
 * per money search: WHICH URL Google shows, that page's share of the query's impressions, and its
 * mobile position in Australia (guardrails section 3 — "the property's average position was read as our
 * ranking").
 *
 * This reads a query x page x device export and writes `plans/money-keywords/YYYY-MM.md` plus a `.json`
 * sibling. The JSON is what next month compares against, so the "same competitor holds >=25% two months
 * running" rule needs no hand-written history.
 *
 * ---------------------------------------------------------------------------------------------
 * HOW TO PRODUCE THE INPUT (the owner's-Chrome method; no API key, no service account)
 *
 * Google Search Console cannot export query x page x device in one file, so the monthly session
 * compiles one. For each row in scripts/data/money-terms.json:
 *   1. Performance -> Search type: Web -> Country: Australia -> Device: Mobile.
 *   2. Add filter -> Query -> Queries containing -> the row's `term` -> Apply.
 *   3. Open the Pages tab -> Export -> CSV.
 *   4. Repeat with Device: Desktop, and with the query filter removed but the row's pages tab filtered
 *      by page (optional: only needed for the cluster's other URLs).
 * Then paste those exports into one file with a header row of:
 *
 *   query,page,device,country,clicks,impressions,position
 *
 * `device` and `country` are optional columns; without them the report says "all devices" rather than
 * pretending it has a mobile figure. Tab or comma separated both work; quoted fields are handled.
 *
 * No raw export is committed: this repo is public. Only the rendered summary and the JSON shares are.
 * ---------------------------------------------------------------------------------------------
 *
 * Usage:
 *   node scripts/gsc-money-keywords.mjs <export.tsv> [more.tsv ...] [--month YYYY-MM]
 *     [--out <dir>] [--previous <last-month.json>] [--genai <genai.tsv>]
 *   node scripts/gsc-money-keywords.mjs --self-test
 *
 * Exit codes: 0 clean, 1 alert (a head term lost its owner page, or a split repeated), 2 usage/parse.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const DEFAULT_TERMS = join(here, 'data', 'money-terms.json')
const DEFAULT_OUT = join(root, 'plans', 'money-keywords')

/** A head cluster losing its owner page is a failure; a suburb page merely being outranked is a warning. */
const HEAD_SHARE_FLOOR = 0.6
const LOCATION_SHARE_FLOOR = 0.6
const SPLIT_SHARE = 0.15
const REPEAT_SPLIT_SHARE = 0.25
/**
 * Grammar words only. "near", "me" and "you" are CONTENT here: "bathroom renovation near me" is a
 * different search from "bathroom renovations Castle Hill", and stripping them collapsed that variant
 * to "bathroom renovation", which then matched every suburb query on the site.
 */
const STOPWORDS = new Set(['the', 'a', 'an', 'our', 'your', 'their', 'and', 'or', 'for', 'to', 'of', 'in', 'on', 'at', 'with', 'by', 'we', 'is', 'are'])

// ---------------------------------------------------------------------------------------------
// Input parsing
// ---------------------------------------------------------------------------------------------

function parseArgs(argv) {
  const out = { files: [], terms: DEFAULT_TERMS, outDir: DEFAULT_OUT, month: '', previous: '', genai: '', selfTest: false, help: false }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg === '--terms') { out.terms = argv[i + 1]; i += 1 }
    else if (arg === '--out') { out.outDir = argv[i + 1]; i += 1 }
    else if (arg === '--month') { out.month = argv[i + 1]; i += 1 }
    else if (arg === '--previous') { out.previous = argv[i + 1]; i += 1 }
    else if (arg === '--genai') { out.genai = argv[i + 1]; i += 1 }
    else if (arg === '--self-test') out.selfTest = true
    else if (arg === '--help' || arg === '-h') out.help = true
    else if (!arg.startsWith('--')) out.files.push(arg)
  }
  return out
}

/** Tab wins when a line has more tabs than commas; GSC's own "Copy" output is tab-separated. */
function detectDelimiter(text) {
  const line = text.split(/\r?\n/).find((entry) => entry.trim().length) || ''
  const tabs = (line.match(/\t/g) || []).length
  const commas = (line.match(/,/g) || []).length
  return tabs > commas ? '\t' : ','
}

/** Minimal RFC4180 reader: quoted fields, doubled quotes, CRLF, and a leading UTF-8 BOM. */
function parseTable(text, fileName = 'input') {
  const clean = text.replace(/^\uFEFF/, '')
  const delimiter = detectDelimiter(clean)
  const records = []
  let field = ''
  let record = []
  let quoted = false
  for (let i = 0; i < clean.length; i += 1) {
    const char = clean[i]
    if (quoted) {
      if (char === '"' && clean[i + 1] === '"') { field += '"'; i += 1 }
      else if (char === '"') quoted = false
      else field += char
      continue
    }
    if (char === '"') { quoted = true; continue }
    if (char === delimiter) { record.push(field); field = ''; continue }
    if (char === '\n') { record.push(field); records.push(record); record = []; field = ''; continue }
    if (char === '\r') continue
    field += char
  }
  if (field.length || record.length) { record.push(field); records.push(record) }
  const rows = records.filter((entry) => entry.some((cell) => cell.trim().length))
  if (!rows.length) throw new Error(`${fileName}: no rows found`)
  const headers = rows[0].map((header) => header.trim().toLowerCase())
  return { headers, rows: rows.slice(1), fileName }
}

function columnIndex(headers, names) {
  for (const name of names) {
    const index = headers.indexOf(name)
    if (index >= 0) return index
  }
  return -1
}

function toNumber(value) {
  const clean = String(value ?? '').replace(/[%,\s]/g, '')
  const parsed = Number.parseFloat(clean)
  return Number.isFinite(parsed) ? parsed : 0
}

function normalisePath(value) {
  let raw = String(value ?? '').trim()
  if (!raw) return ''
  if (/^https?:\/\//i.test(raw)) {
    try { raw = new URL(raw).pathname } catch { /* keep the raw string */ }
  }
  raw = raw.split('#')[0].split('?')[0].toLowerCase()
  raw = raw.replace(/\/+$/, '')
  return raw === '' ? '/' : raw
}

function tokens(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/['\u2019]s\b/g, '')
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length && !STOPWORDS.has(token))
}

/** "renovations" and "renovation" are one search (guardrails section 3), so compare stems. */
function stem(token) {
  return token.length > 3 && token.endsWith('s') ? token.slice(0, -1) : token
}

function stemSet(value) {
  return new Set(tokens(value).map(stem))
}

// ---------------------------------------------------------------------------------------------
// Analysis (pure functions, so the self-test can exercise them without files or network)
// ---------------------------------------------------------------------------------------------

/** Every phrase a row may be searched by: its term plus documented variants. */
function phrasesFor(row) {
  return [...new Set([row.term, ...(row.variants || [])].filter(Boolean))]
}

/** A query belongs to a row when every significant word of any phrase appears in it, in any order. */
function queryMatchesRow(row, query) {
  const queryStems = stemSet(query)
  if (!queryStems.size) return false
  return phrasesFor(row).some((phrase) => {
    const phraseStems = [...stemSet(phrase)]
    return phraseStems.length > 0 && phraseStems.every((token) => queryStems.has(token))
  })
}

function isHeadRow(path) {
  if (path === '/') return true
  // /services/<slug>/ is a service money page; /services/<slug>/<location>/ is a location page.
  return /^\/services\/[^/]+$/.test(path) && path !== '/services'
}

function weightedPosition(entries) {
  const impressions = entries.reduce((total, entry) => total + entry.impressions, 0)
  if (!impressions) return null
  return entries.reduce((total, entry) => total + entry.position * entry.impressions, 0) / impressions
}

/**
 * Reduce parsed rows into one record per ownership row.
 *
 * `devicePreference` is what the report claims: when the export carries both Mobile and Desktop rows,
 * the mobile figure is used and labelled; when it does not, the all-device position is used and the
 * report says so rather than inventing a mobile number.
 */
function analyse(parsedRows, terms) {
  const rows = terms.rows || []
  const deviceKinds = new Set(parsedRows.map((row) => row.device).filter(Boolean))
  const countryKinds = new Set(parsedRows.map((row) => row.country).filter(Boolean))
  const hasMobile = [...deviceKinds].some((device) => device === 'mobile')
  const ausOnly = countryKinds.size > 0 && [...countryKinds].every((country) => country === 'aus' || country === 'australia')

  const results = rows.map((row) => {
    const ownerPath = normalisePath(row.path)
    const clusterRows = parsedRows.filter((entry) => queryMatchesRow(row, entry.query))
    const clusterImpressions = clusterRows.reduce((total, entry) => total + entry.impressions, 0)
    const ownerRows = clusterRows.filter((entry) => entry.page === ownerPath)
    const ownerImpressions = ownerRows.reduce((total, entry) => total + entry.impressions, 0)
    const ownerClicks = ownerRows.reduce((total, entry) => total + entry.clicks, 0)
    const share = clusterImpressions > 0 ? ownerImpressions / clusterImpressions : 0

    const mobileRows = ownerRows.filter((entry) => entry.device === 'mobile')
    const mobilePosition = hasMobile ? weightedPosition(mobileRows) : null
    const overallPosition = weightedPosition(ownerRows)

    const byPage = new Map()
    for (const entry of clusterRows) {
      if (entry.page === ownerPath) continue
      const current = byPage.get(entry.page) || { page: entry.page, impressions: 0 }
      current.impressions += entry.impressions
      byPage.set(entry.page, current)
    }
    const splits = [...byPage.values()]
      .filter((entry) => clusterImpressions > 0 && entry.impressions / clusterImpressions >= SPLIT_SHARE)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 3)
      .map((entry) => ({ page: entry.page, share: entry.impressions / clusterImpressions }))

    return {
      path: row.path,
      term: row.term,
      head: isHeadRow(ownerPath),
      clusterQueries: [...new Set(clusterRows.map((entry) => entry.query))].length,
      clusterImpressions,
      ownerImpressions,
      ownerClicks,
      share,
      position: mobilePosition ?? overallPosition,
      positionSource: mobilePosition !== null ? (ausOnly ? 'mobile AU' : 'mobile, all countries') : hasMobile ? 'all devices (no mobile rows for this page)' : 'all devices',
      splits,
    }
  })

  return { results, hasMobile, ausOnly }
}

/**
 * Alerts, in order of whether they fail the run:
 *  - a HEAD row whose owner page holds less than 60% of the cluster (that is #129's failure mode);
 *  - a non-owner URL holding >=25% of a cluster two months running (that is #637's failure mode);
 *  - a location row under 60% is reported but does not fail: a suburb page being outranked is a
 *    content/links job (#130 follow-up), not a build-stopping defect.
 */
function computeAlerts(analysis, previous) {
  const failures = []
  const warnings = []
  for (const result of analysis.results) {
    if (result.clusterImpressions === 0) continue
    const floor = result.head ? HEAD_SHARE_FLOOR : LOCATION_SHARE_FLOOR
    if (result.share < floor) {
      const message = `${result.path} holds ${(result.share * 100).toFixed(0)}% of "${result.term}" (floor ${(floor * 100).toFixed(0)}%).`
      if (result.head) failures.push(message)
      else warnings.push(message)
    }
    if (previous && Array.isArray(previous.rows)) {
      const before = previous.rows.find((row) => normalisePath(row.path) === normalisePath(result.path))
      if (before && Array.isArray(before.splits)) {
        for (const split of result.splits) {
          const repeated = before.splits.find((entry) => entry.page === split.page && entry.share >= REPEAT_SPLIT_SHARE)
          if (split.share >= REPEAT_SPLIT_SHARE && repeated) {
            failures.push(`${split.page} has held >=${(REPEAT_SPLIT_SHARE * 100).toFixed(0)}% of "${result.term}" for two months (now ${(split.share * 100).toFixed(0)}%).`)
          }
        }
      }
    }
  }
  return { failures, warnings }
}

// ---------------------------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------------------------

const pct = (value) => `${(value * 100).toFixed(0)}%`
const pos = (value) => (value === null || value === undefined ? '—' : value.toFixed(1))

function renderTable(results) {
  const lines = [
    '| Owner page | Term | Queries | Cluster impr. | Owner impr. | Share | Clicks | Position | Biggest split |',
    '|---|---|---:|---:|---:|---:|---:|---:|---|',
  ]
  for (const result of results) {
    const split = result.splits[0] ? `${result.splits[0].page} (${pct(result.splits[0].share)})` : '—'
    // † marks a position that is not a mobile-Australia figure, so a reader can never mistake it for one.
    const marker = result.positionSource === 'mobile AU' ? '' : ' †'
    lines.push(`| \`${result.path}\` | ${result.term} | ${result.clusterQueries} | ${result.clusterImpressions} | ${result.ownerImpressions} | ${pct(result.share)} | ${result.ownerClicks} | ${pos(result.position)}${marker} | ${split} |`)
  }
  return lines
}

function renderReport({ analysis, alerts, month, sources, genai, previousLabel }) {
  const head = analysis.results.filter((result) => result.head)
  const locations = analysis.results.filter((result) => !result.head)
  const positionSource = analysis.results.find((result) => result.positionSource)?.positionSource || 'all devices'

  const lines = [
    `# Money-keyword report — ${month}`,
    '',
    `- Sources: ${sources.map((file) => `\`${file}\``).join(', ')}`,
    `- Ownership rows: \`scripts/data/money-terms.json\` (generated from \`service-areas.json\`; homepage head term per D-200)`,
    `- Position is impressions-weighted. Column source this month: **${positionSource}**.`,
    previousLabel ? `- Compared against: \`${previousLabel}\`` : '- Compared against: nothing (first run, or no `--previous` given)',
    `- Owner share = the owner URL's impressions ÷ every URL's impressions for the queries that belong to that term.`,
    '',
    '## Head terms',
    '',
    ...renderTable(head),
    '',
    '## Location and index pages',
    '',
    locations.length ? [...renderTable(locations)].join('\n') : 'No location rows in this export.',
    '',
    '## Generative AI features',
    '',
  ]

  if (genai && genai.rows.length) {
    lines.push('Separate from web impressions, as D-198 requires. Search Console → Performance → Generative AI features.', '')
    lines.push('| Query | Impressions | Position |', '|---|---:|---:|')
    for (const row of genai.rows.slice(0, 20)) {
      lines.push(`| ${row.query} | ${row.impressions} | ${pos(row.position)} |`)
    }
    if (genai.rows.length > 20) lines.push(`| … and ${genai.rows.length - 20} more | | |`)
  } else {
    lines.push('Not provided this month. Export it from Performance → Generative AI features and pass `--genai <file>`.')
  }

  lines.push('', '## Alerts', '')
  if (!alerts.failures.length && !alerts.warnings.length) lines.push('None.')
  for (const failure of alerts.failures) lines.push(`- **FAIL** ${failure}`)
  for (const warning of alerts.warnings) lines.push(`- warn — ${warning}`)
  lines.push('', '## Notes', '')
  lines.push('- A head row under 60% share is the #129 failure mode: Google is showing a different URL for the term the site says it owns.')
  lines.push('- A location row under 60% is a link and content job, not a build defect (#130).')
  lines.push('- Context only: the property average mixes guides and national searches and does not move with a single money page.')
  lines.push('')
  return `${lines.join('\n').trimEnd()}\n`
}

function renderJson({ analysis, alerts, month, sources }) {
  return `${JSON.stringify({
    month,
    generatedAt: new Date().toISOString(),
    sources: sources.map((file) => basename(file)),
    rows: analysis.results.map((result) => ({
      path: result.path,
      term: result.term,
      head: result.head,
      share: Number(result.share.toFixed(4)),
      ownerImpressions: result.ownerImpressions,
      clusterImpressions: result.clusterImpressions,
      position: result.position === null ? null : Number(result.position.toFixed(2)),
      positionSource: result.positionSource,
      splits: result.splits.map((split) => ({ page: split.page, share: Number(split.share.toFixed(4)) })),
    })),
    alerts,
  }, null, 2)}\n`
}

// ---------------------------------------------------------------------------------------------
// Self-test: proves the maths and the two alert rules without needing a real export
// ---------------------------------------------------------------------------------------------

function selfTest() {
  const terms = {
    rows: [
      // The real terms file gives the homepage this "near me" variant, which is what the regression test
      // below is about — keep the fixture faithful to it.
      { path: '/', term: 'bathroom renovations Sydney', variants: ['bathroom renovation sydney', 'bathroom renovation near me'] },
      { path: '/services/bathroom-renovations/castle-hill/', term: 'bathroom renovations Castle Hill', variants: ['castle hill bathroom renovations'] },
    ],
  }
  // Mirrors what parseExport does to a real file, so the fixture cannot pass on a sloppier path.
  const make = (query, page, device, country, clicks, impressions, position) => ({ query, page: normalisePath(page), device, country, clicks, impressions, position })

  // Clean month: the homepage holds 80% of the head cluster.
  const clean = [
    make('bathroom renovations sydney', '/', 'mobile', 'aus', 4, 80, 8.2),
    make('bathroom renovations sydney', '/services', 'mobile', 'aus', 0, 20, 44),
    make('castle hill bathroom renovations', '/services/bathroom-renovations/castle-hill/', 'mobile', 'aus', 2, 40, 11.4),
    make('castle hill bathroom renovations', '/gallery/castle-hill-bathroom', 'mobile', 'aus', 0, 10, 35.6),
  ]
  const cleanAnalysis = analyse(clean, terms)
  const cleanAlerts = computeAlerts(cleanAnalysis, null)
  const headResult = cleanAnalysis.results.find((result) => result.path === '/')
  const suburbResult = cleanAnalysis.results.find((result) => result.path.includes('castle-hill'))
  const checks = [
    ['head share is 80%', Math.abs(headResult.share - 0.8) < 1e-9, `${headResult.share}`],
    ['mobile AU position is read from the mobile rows', headResult.positionSource === 'mobile AU', headResult.positionSource],
    ['weighted mobile position is 8.2', Math.abs(headResult.position - 8.2) < 1e-9, `${headResult.position}`],
    ['the services index is the head split at 20%', headResult.splits[0]?.page === '/services' && Math.abs(headResult.splits[0].share - 0.2) < 1e-9, JSON.stringify(headResult.splits)],
    ['the gallery page is the suburb split at 20%', suburbResult.splits[0]?.page === '/gallery/castle-hill-bathroom' && Math.abs(suburbResult.splits[0].share - 0.2) < 1e-9, JSON.stringify(suburbResult.splits)],
    ['clean month has no failures', cleanAlerts.failures.length === 0, JSON.stringify(cleanAlerts.failures)],
    ['plural/word-order variant matches the suburb row', suburbResult.clusterQueries === 1, `${suburbResult.clusterQueries}`],
  ]

  // Bad month: the homepage drops to 50% (the #129 failure mode).
  const bad = [
    make('bathroom renovations sydney', '/', 'mobile', 'aus', 0, 50, 45),
    make('bathroom renovations sydney', '/services', 'mobile', 'aus', 0, 50, 55.3),
  ]
  const badAlerts = computeAlerts(analyse(bad, terms), null)
  checks.push(['a head row under 60% fails the run', badAlerts.failures.some((line) => line.includes('holds 50%')), JSON.stringify(badAlerts.failures)])

  // Location row under the floor warns but does not fail.
  const local = [
    make('bathroom renovations castle hill', '/services/bathroom-renovations/castle-hill/', 'mobile', 'aus', 0, 20, 38.9),
    make('bathroom renovations castle hill', '/gallery/castle-hill-bathroom', 'mobile', 'aus', 0, 80, 35.6),
  ]
  const localAlerts = computeAlerts(analyse(local, terms), null)
  checks.push(['a location row under 60% is a warning, not a failure', localAlerts.failures.length === 0 && localAlerts.warnings.length === 1, JSON.stringify(localAlerts)])

  // Two months running: the same competitor above 25% fails. The current month must clear 25% too.
  const previous = { rows: [{ path: '/', splits: [{ page: '/services', share: 0.3 }] }] }
  const repeat = [
    make('bathroom renovations sydney', '/', 'mobile', 'aus', 0, 70, 12),
    make('bathroom renovations sydney', '/services', 'mobile', 'aus', 0, 30, 55),
  ]
  const repeatAlerts = computeAlerts(analyse(repeat, terms), previous)
  checks.push(['a split repeated two months running fails', repeatAlerts.failures.some((line) => line.includes('two months')), JSON.stringify(repeatAlerts.failures)])

  // A split that fell below 25% must NOT keep failing on last month's history.
  const recovered = [
    make('bathroom renovations sydney', '/', 'mobile', 'aus', 0, 80, 12),
    make('bathroom renovations sydney', '/services', 'mobile', 'aus', 0, 20, 55),
  ]
  const recoveredAlerts = computeAlerts(analyse(recovered, terms), previous)
  checks.push(['a recovered split stops failing', recoveredAlerts.failures.length === 0, JSON.stringify(recoveredAlerts.failures)])

  // A table without device/country must say so rather than claim a mobile figure.
  const noDevice = [make('bathroom renovations sydney', '/', '', '', 4, 80, 30)]
  const noDeviceAnalysis = analyse(noDevice, terms)
  checks.push(['no device column reports "all devices"', noDeviceAnalysis.results[0].positionSource === 'all devices', noDeviceAnalysis.results[0].positionSource])

  // A "near me" variant must not swallow a suburb query — the regression the first fixture caught.
  const nearMe = [
    make('bathroom renovations near me', '/', 'mobile', 'aus', 5, 100, 7.5),
    make('bathroom renovations castle hill', '/services/bathroom-renovations/castle-hill/', 'mobile', 'aus', 0, 60, 20),
  ]
  const nearMeAnalysis = analyse(nearMe, terms)
  checks.push([
    'a "near me" variant does not match a suburb query',
    nearMeAnalysis.results.find((result) => result.path === '/').clusterQueries === 1,
    `${nearMeAnalysis.results.find((result) => result.path === '/').clusterQueries}`,
  ])
  checks.push([
    'the suburb query stays with the suburb row',
    nearMeAnalysis.results.find((result) => result.path.includes('castle-hill')).clusterQueries === 1,
    `${nearMeAnalysis.results.find((result) => result.path.includes('castle-hill')).clusterQueries}`,
  ])

  let failed = 0
  for (const [name, ok, detail] of checks) {
    if (!ok) failed += 1
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  (${detail})`}`)
  }
  if (failed) {
    console.error(`${failed} self-test case(s) failed.`)
    process.exit(1)
  }
  console.log('Self-test passed: share maths, mobile position labelling, split detection and both alert rules.')
}

// ---------------------------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------------------------

function parseExport(file) {
  const table = parseTable(readFileSync(file, 'utf8'), file)
  const queryIndex = columnIndex(table.headers, ['query', 'queries', 'search query', 'top queries'])
  const pageIndex = columnIndex(table.headers, ['page', 'pages', 'url', 'landing page', 'top pages', 'page url'])
  const deviceIndex = columnIndex(table.headers, ['device', 'devices'])
  const countryIndex = columnIndex(table.headers, ['country', 'countries'])
  const clicksIndex = columnIndex(table.headers, ['clicks'])
  const impressionsIndex = columnIndex(table.headers, ['impressions'])
  const positionIndex = columnIndex(table.headers, ['position', 'avg position', 'average position'])

  if (queryIndex < 0 || pageIndex < 0) {
    throw new Error(
      `${file}: needs a "query" column and a "page" column. Search Console's default export is one ` +
      'dimension only — apply a query filter, open the Pages tab, then export (see this script header).',
    )
  }
  if (impressionsIndex < 0) throw new Error(`${file}: needs an "impressions" column.`)

  return table.rows.map((cells) => ({
    query: (cells[queryIndex] || '').trim(),
    page: normalisePath(cells[pageIndex]),
    device: deviceIndex >= 0 ? (cells[deviceIndex] || '').trim().toLowerCase() : '',
    country: countryIndex >= 0 ? (cells[countryIndex] || '').trim().toLowerCase() : '',
    clicks: clicksIndex >= 0 ? toNumber(cells[clicksIndex]) : 0,
    impressions: toNumber(cells[impressionsIndex]),
    position: positionIndex >= 0 ? toNumber(cells[positionIndex]) : 0,
  })).filter((row) => row.query && row.page)
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  if (args.selfTest) return selfTest()
  if (args.help || !args.files.length) {
    console.log('Usage: node scripts/gsc-money-keywords.mjs <export.tsv> [more.tsv ...] [--month YYYY-MM] [--out <dir>] [--previous <json>] [--genai <tsv>] [--self-test]')
    process.exit(args.help ? 0 : 2)
  }

  const terms = JSON.parse(readFileSync(args.terms, 'utf8'))
  const parsedRows = args.files.flatMap((file) => parseExport(file))
  if (!parsedRows.length) {
    console.error('No usable rows in the export. Refusing to write an empty report.')
    process.exit(2)
  }

  const genai = args.genai && existsSync(args.genai)
    ? { rows: parseTable(readFileSync(args.genai, 'utf8'), args.genai).rows.map((cells) => ({ query: cells[0], impressions: toNumber(cells[1]), position: toNumber(cells[2]) })) }
    : null
  const previous = args.previous && existsSync(args.previous) ? JSON.parse(readFileSync(args.previous, 'utf8')) : null

  const analysis = analyse(parsedRows, terms)
  const alerts = computeAlerts(analysis, previous)
  const month = args.month || new Date().toISOString().slice(0, 7)
  const report = renderReport({
    analysis,
    alerts,
    month,
    sources: args.files,
    genai,
    previousLabel: previous ? args.previous : '',
  })

  mkdirSync(args.outDir, { recursive: true })
  const markdownPath = join(args.outDir, `${month}.md`)
  const jsonPath = join(args.outDir, `${month}.json`)
  writeFileSync(markdownPath, report, 'utf8')
  writeFileSync(jsonPath, renderJson({ analysis, alerts, month, sources: args.files }), 'utf8')

  console.log(report)
  console.log(`Wrote ${markdownPath}`)
  console.log(`Wrote ${jsonPath}`)

  if (alerts.failures.length) {
    console.error(`Money-keyword report: ${alerts.failures.length} alert(s).`)
    process.exit(1)
  }
  console.log('Money-keyword report: no alerts.')
}

main()
