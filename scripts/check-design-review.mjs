#!/usr/bin/env node
// Validate the evidence supplied by an independent reviewer. This never assigns scores.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, sep } from 'node:path'
import { parseArgs } from 'node:util'

const dimensions = ['impression', 'type', 'composition', 'identity', 'interaction', 'responsive', 'conversion', 'performance']
const viewports = [[390, 844], [1440, 900]]
const usage = 'node scripts/check-design-review.mjs (review.json | --inventory) [--build .next] [--extra /a,/b | --routes /a,/b]\n       node scripts/check-design-review.mjs --self-test'

function canonical(path) {
  if (typeof path !== 'string' || !path.startsWith('/') || /\/\/|[\s?#\\[\]]|\/\.{1,2}(\/|$)/.test(path)) {
    throw new Error('Expected a concrete URL path, got ' + JSON.stringify(path))
  }
  return path === '/' ? path : path.replace(/\/$/, '')
}

// App Router outputs include pages absent from the sitemap, e.g. /thank-you.
// Pass concrete runtime-only URLs with --extra. --routes is a scoped review only.
function inventory(build) {
  if (!readFileSync(join(build, 'BUILD_ID'), 'utf8').trim()) throw new Error('Missing production build ID')
  const paths = readdirSync(join(build, 'server', 'app'), { recursive: true })
    .filter(file => file.endsWith('.html') && !file.includes('['))
    .map(file => '/' + file.slice(0, -5).split(sep).join('/'))
    .filter(path => path !== '/_global-error')
    .map(path => path === '/index' ? '/' : path === '/_not-found' ? '/404' : path)
  if (!paths.includes('/') || !paths.includes('/404')) throw new Error('Incomplete production build: need home and 404')
  return paths
}

function meaningful(value) {
  return typeof value === 'string' && !!value.trim() && !/^(?:-|n\/?a|unknown|todo|tbd|pending|unverified|null)$/i.test(value.trim())
}

function failures(review, routes) {
  const errors = []
  if (!/^[0-9a-f]{7,40}$/i.test(String(review?.revision)) || typeof review.revision !== 'string') {
    errors.push('revision must be a Git commit ID')
  }
  if (!meaningful(review.implementer) || !meaningful(review.reviewer) ||
      review.implementer.trim().toLowerCase() === review.reviewer.trim().toLowerCase()) {
    errors.push('Name the implementer and a different reviewer')
  }
  if (review.visualGate?.passed !== true || !meaningful(review.visualGate.evidence)) {
    errors.push('A passing rendered visual gate with evidence is required')
  }
  const required = new Set(routes.flatMap(route => viewports.map(([w, h]) => route + ' ' + w + 'x' + h)))
  if (!Array.isArray(review.pages) || !review.pages.length) return [...errors, 'Missing pages']
  for (const page of review.pages) {
    const key = canonical(page.route) + ' ' + page.width + 'x' + page.height
    if (!Number.isInteger(page.width) || !Number.isInteger(page.height) || !required.delete(key)) {
      errors.push(key + ' unexpected or duplicate row')
      continue
    }
    if (!Array.isArray(page.blockers) || page.blockers.length) errors.push(key + ' blockers must be []')
    for (const dimension of dimensions) {
      const score = page.scores?.[dimension]
      if (!Number.isFinite(score) || score < 9.5 || score > 10) {
        errors.push(key + ' ' + dimension + ' must be 9.5–10')
      }
      if (!meaningful(page.evidence?.[dimension])) errors.push(key + ' missing evidence for ' + dimension)
    }
  }
  return [...errors, ...Array.from(required, key => 'Missing ' + key)]
}

function selfTest() {
  const sample = {
    revision: 'a123456', implementer: 'Developer A', reviewer: 'Reviewer B',
    visualGate: { passed: true, evidence: 'report.json' },
    pages: viewports.map(([width, height]) => ({
      route: '/thank-you/', width, height, blockers: [],
      scores: Object.fromEntries(dimensions.map(d => [d, 9.5])),
      evidence: Object.fromEntries(dimensions.map(d => [d, 'fixture ' + d])),
    })),
  }
  const paths = ['/thank-you']
  assert.deepEqual(failures(sample, paths), [])
  assert.equal(failures(sample, [...paths, '/404']).length, 2)
  for (const mutate of [
    r => { r.pages[0].scores.type = 9.49 },
    r => { r.pages[1].scores.interaction = 11 },
    r => { r.pages[0].evidence.identity = ' ' },
    r => { r.pages[1].blockers.push('hidden button') },
    r => { r.visualGate.passed = false },
    r => { r.reviewer = ' developer a ' },
    r => { r.pages.pop() },
    r => { r.pages.push({ ...r.pages[0], route: '/thank-you' }) },
    r => { r.revision = '' },
  ]) {
    const broken = structuredClone(sample)
    mutate(broken)
    assert.ok(failures(broken, paths).length, String(mutate))
  }
  console.log('PASS: 9.5 boundary and seeded review failures')
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      build: { type: 'string', default: '.next' }, routes: { type: 'string' }, extra: { type: 'string' },
      inventory: { type: 'boolean' }, 'self-test': { type: 'boolean' }, help: { type: 'boolean' },
    },
  })
  if (values.help) return console.log(usage)
  if (values['self-test'] && !positionals.length && !values.inventory) return selfTest()
  const scoped = values.routes !== undefined
  if (values['self-test'] || (scoped && values.extra !== undefined) || positionals.length !== (values.inventory ? 0 : 1)) {
    throw new Error(usage)
  }
  const paths = scoped ? values.routes.split(',') : inventory(values.build).concat(values.extra?.split(',') ?? [])
  const routes = paths.map(canonical).sort()
  if (routes.length !== new Set(routes).size) throw new Error('Duplicate route after normalising trailing slashes')
  if (values.inventory) return console.log(routes.join('\n'))
  const review = JSON.parse(readFileSync(positionals[0], 'utf8').replace(/^\uFEFF/, ''))
  const errors = failures(review, routes)
  const scope = (scoped ? 'scoped' : 'build') + ' review of ' + routes.length + ' routes at both sizes'
  if (errors.length) {
    console.error('FAIL: ' + scope + ', ' + errors.length + ' findings\n' + errors.join('\n'))
    process.exitCode = 1
  } else {
    console.log('PASS: ' + scope + ' at ' + review.revision + ', all eight dimensions ≥9.5')
  }
}

try { main() } catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
