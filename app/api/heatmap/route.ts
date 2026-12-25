import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import { CONSENT_COOKIE, parseConsentCookie } from '@/lib/consent'
import { getAdminClient } from '@/lib/supabase/adminClient'
import {
  SCROLL_DEPTH_MILESTONES,
  type HeatmapDevice,
  type HeatmapInputEventType,
} from '@/lib/heatmap/types'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_EVENTS_PER_REQUEST = 24
const MAX_BODY_BYTES = 16_000
const VALID_DEVICES = new Set<HeatmapDevice>(['mobile', 'tablet', 'desktop'])
const PRIVATE_PATH = /^\/(?:admin|api|mcp|heatmap|portal)(?:\/|$)/i
const REDACTED_PATH_SEGMENT = /\/[^/]*(?:%40|@)[^/]*(?=\/|$)/gi
const DYNAMIC_ID_SEGMENT = /\/(?:[0-9]{5,}|[0-9a-f]{8}-[0-9a-f-]{27,}|[a-zA-Z0-9_-]{40,})(?=\/|$)/gi
const EVENT_FIELDS = new Set(['event', 'path', 'device', 'x', 'y', 'label', 'depth'])
const VALID_SCROLL_DEPTHS = new Set<number>(SCROLL_DEPTH_MILESTONES)

const HEATMAP_RATE_LIMIT_REQUESTS = 120
const HEATMAP_RATE_LIMIT_WINDOW_SECONDS = 600

type StoredEvent = {
  event_type: HeatmapInputEventType
  path: string
  device: HeatmapDevice
  click_x: number | null
  click_y: number | null
  label: string | null
  scroll_depth: number | null
}

const SCROLL_SCHEMA_CHECK_TTL_MS = 60_000
let scrollColumnReady: boolean | null = null
let scrollColumnCheckedAt = 0
let missingScrollColumnLogged = false

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    { status, headers: { 'Cache-Control': 'no-store' } },
  )
}

function emptyResponse() {
  return new NextResponse(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' },
  })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hasAnalyticsConsent(request: Request): boolean {
  const rawCookie = request.headers.get('cookie') ?? ''
  const part = rawCookie
    .split(';')
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${CONSENT_COOKIE}=`))
  if (!part) return false
  try {
    return (
      parseConsentCookie(
        decodeURIComponent(part.slice(CONSENT_COOKIE.length + 1)),
      ) === 'granted'
    )
  } catch {
    return false
  }
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  const host =
    request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
    request.headers.get('host')?.trim()
  if (!origin || !host) return false

  const protocol =
    request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ||
    new URL(request.url).protocol.replace(':', '')
  try {
    return new URL(origin).origin === `${protocol}://${host}`
  } catch {
    return false
  }
}

function clientIpForRateLimit(request: Request): string | null {
  // ETR runs on Vercel. Vercel stamps these from the socket and overwrites a
  // caller-supplied x-forwarded-for; never trust cf-connecting-ip or x-real-ip,
  // which a client can set on this host. See Vercel's request-headers guide.
  const vercelForwarded = request.headers
    .get('x-vercel-forwarded-for')
    ?.split(',')[0]
    ?.trim()
  if (vercelForwarded) return vercelForwarded
  const forwarded = request.headers.get('x-forwarded-for') ?? ''
  return forwarded.split(',')[0]?.trim() || null
}

function hashClientIp(request: Request): string | null {
  const ip = clientIpForRateLimit(request)
  return ip ? createHash('sha256').update(ip).digest('hex') : null
}

type HeatmapRateLimitResult = 'allowed' | 'limited' | 'unavailable'

async function checkHeatmapRateLimit(
  ipHash: string,
  admin: NonNullable<ReturnType<typeof getAdminClient>>,
): Promise<HeatmapRateLimitResult> {
  const { data, error } = await admin.rpc('heatmap_check_rate_limit', {
    p_ip_hash: ipHash,
    p_limit: HEATMAP_RATE_LIMIT_REQUESTS,
    p_window_seconds: HEATMAP_RATE_LIMIT_WINDOW_SECONDS,
  })

  if (error) {
    console.error('Heatmap rate limit check failed:', error.message)
    return 'unavailable'
  }
  if (data === true) return 'allowed'
  if (data === false) return 'limited'

  console.error('Heatmap rate limit check returned an unexpected result.')
  return 'unavailable'
}

function normalizePath(value: unknown): string | null {
  if (typeof value !== 'string' || value.length === 0 || value.length > 200) return null
  if (!value.startsWith('/') || value.includes('?') || value.includes('#') || value.includes('\\')) {
    return null
  }

  let pathname: string
  try {
    const url = new URL(value, 'https://site.invalid')
    if (url.origin !== 'https://site.invalid' || url.search || url.hash) return null
    pathname = url.pathname
  } catch {
    return null
  }
  if (PRIVATE_PATH.test(pathname)) return null
  return pathname
    .replace(REDACTED_PATH_SEGMENT, '/[redacted]')
    .replace(DYNAMIC_ID_SEGMENT, '/[id]')
    .slice(0, 200)
}

function normalizeEvent(value: unknown): StoredEvent | null {
  if (!isRecord(value)) return null
  if (Object.keys(value).some((key) => !EVENT_FIELDS.has(key))) return null
  if (
    value.event !== 'page_view' &&
    value.event !== 'click' &&
    value.event !== 'scroll'
  ) {
    return null
  }
  if (typeof value.device !== 'string' || !VALID_DEVICES.has(value.device as HeatmapDevice)) {
    return null
  }

  const path = normalizePath(value.path)
  if (!path) return null

  if (value.event === 'page_view') {
    return {
      event_type: 'page_view',
      path,
      device: value.device as HeatmapDevice,
      click_x: null,
      click_y: null,
      label: null,
      scroll_depth: null,
    }
  }

  if (value.event === 'scroll') {
    if (typeof value.depth !== 'number' || !VALID_SCROLL_DEPTHS.has(value.depth)) return null
    return {
      event_type: 'scroll',
      path,
      device: value.device as HeatmapDevice,
      click_x: null,
      click_y: null,
      label: null,
      scroll_depth: value.depth,
    }
  }

  if (
    typeof value.x !== 'number' ||
    !Number.isFinite(value.x) ||
    value.x < 0 ||
    value.x > 1 ||
    typeof value.y !== 'number' ||
    !Number.isFinite(value.y) ||
    value.y < 0 ||
    value.y > 1
  ) {
    return null
  }

  const rawLabel = typeof value.label === 'string' ? value.label : null
  const label = rawLabel
    ? rawLabel.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 80) || null
    : null

  return {
    event_type: 'click',
    path,
    device: value.device as HeatmapDevice,
    click_x: value.x,
    click_y: value.y,
    label,
    scroll_depth: null,
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return errorResponse('Same-origin requests only.', 403)
  }
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return errorResponse('JSON requests only.', 415)
  }
  // Never rate-limit, hash or store a visitor who has not granted analytics.
  if (!hasAnalyticsConsent(request)) return emptyResponse()
  // Browser-side checks already stop this, but a privacy signal must also fail
  // closed at the endpoint (Global Privacy Control sends Sec-GPC: 1).
  if (
    request.headers.get('sec-gpc') === '1' ||
    request.headers.get('dnt') === '1'
  ) {
    return emptyResponse()
  }

  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) return errorResponse('Request is too large.', 413)

  let body: unknown
  try {
    const reader = request.body?.getReader()
    if (!reader) return errorResponse('Invalid request body.', 400)

    const chunks: Uint8Array[] = []
    let totalBytes = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel()
        return errorResponse('Request is too large.', 413)
      }
      chunks.push(value)
    }

    const bytes = new Uint8Array(totalBytes)
    let offset = 0
    chunks.forEach((chunk) => {
      bytes.set(chunk, offset)
      offset += chunk.byteLength
    })
    body = JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    return errorResponse('Invalid request body.', 400)
  }

  if (!isRecord(body) || !Array.isArray(body.events)) {
    return errorResponse('Expected a list of heatmap events.', 400)
  }
  if (Object.keys(body).some((key) => key !== 'events')) {
    return errorResponse('Unexpected request fields.', 400)
  }
  if (body.events.length === 0 || body.events.length > MAX_EVENTS_PER_REQUEST) {
    return errorResponse('Invalid event batch size.', 400)
  }

  const normalizedEvents = body.events.map(normalizeEvent)
  if (normalizedEvents.some((event) => event === null)) {
    return errorResponse('One or more events are invalid.', 400)
  }

  const admin = getAdminClient()
  if (!admin) return errorResponse('Heatmap storage is not configured.', 503)

  const ipHash = hashClientIp(request)
  if (!ipHash) {
    console.error('Heatmap rate limit check failed: no client address.')
    return errorResponse('Heatmap events could not be saved.', 503)
  }

  const rateLimit = await checkHeatmapRateLimit(ipHash, admin)
  if (rateLimit === 'unavailable') {
    return errorResponse('Heatmap events could not be saved.', 503)
  }
  if (rateLimit === 'limited') {
    return errorResponse('Too many heatmap requests.', 429)
  }

  let eventsToSave = normalizedEvents.filter((event): event is StoredEvent => event !== null)

  if (eventsToSave.some((event) => event.event_type === 'scroll')) {
    if (
      scrollColumnReady === null ||
      Date.now() - scrollColumnCheckedAt > SCROLL_SCHEMA_CHECK_TTL_MS
    ) {
      const { error: schemaError } = await admin
        .from('site_heatmap_events')
        .select('scroll_depth')
        .limit(0)
      scrollColumnReady = !schemaError
      scrollColumnCheckedAt = Date.now()
      if (schemaError && !missingScrollColumnLogged) {
        console.warn(
          'Heatmap scroll events are skipped until the scroll-depth migration is applied.',
        )
        missingScrollColumnLogged = true
      }
    }
    if (!scrollColumnReady) {
      eventsToSave = eventsToSave.filter((event) => event.event_type !== 'scroll')
      if (eventsToSave.length === 0) return emptyResponse()
    }
  }

  const { error } = await admin.from('site_heatmap_events').insert(eventsToSave)
  if (error) return errorResponse('Heatmap events could not be saved.', 503)
  return emptyResponse()
}
