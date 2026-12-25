'use client'

import Link from 'next/link'
import { useMemo, useState, type ReactNode } from 'react'
import { SignOutButton } from './SignOutButton'
import {
  SCROLL_DEPTH_MILESTONES,
  type HeatmapDevice,
  type HeatmapEventRow,
} from '@/lib/heatmap/types'
import styles from './SiteHeatmapDashboard.module.css'

type Period = 7 | 30 | 90
type DeviceFilter = 'all' | HeatmapDevice

const PERIODS: Period[] = [7, 30, 90]
const DEVICE_OPTIONS: { value: DeviceFilter; label: string }[] = [
  { value: 'all', label: 'All devices' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'desktop', label: 'Desktop' },
]

type PageSummary = {
  path: string
  views: number
  clicks: number
}

type ClickCell = {
  column: number
  row: number
  count: number
}

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-AU').format(value)
}

function formatPath(path: string): string {
  return path === '/' ? 'Home page' : path
}

function countByPage(events: HeatmapEventRow[]): PageSummary[] {
  const pages = new Map<string, PageSummary>()
  events.forEach((event) => {
    const page = pages.get(event.path) ?? { path: event.path, views: 0, clicks: 0 }
    if (event.event_type === 'page_view') page.views += 1
    if (event.event_type === 'click') page.clicks += 1
    pages.set(event.path, page)
  })
  return Array.from(pages.values()).sort((first, second) => second.views - first.views)
}

function makeCells(events: HeatmapEventRow[]): ClickCell[] {
  const cells = new Map<string, ClickCell>()
  events.forEach((event) => {
    if (event.event_type !== 'click' || event.click_x === null || event.click_y === null) return
    const column = Math.min(9, Math.floor(event.click_x * 10))
    const row = Math.min(19, Math.floor(event.click_y * 20))
    const key = `${column}:${row}`
    const cell = cells.get(key) ?? { column, row, count: 0 }
    cell.count += 1
    cells.set(key, cell)
  })
  return Array.from(cells.values())
}

function getMaxCellCount(events: HeatmapEventRow[]): number {
  return Math.max(1, ...makeCells(events).map((cell) => cell.count))
}

function DashboardSelect({
  label,
  value,
  onChange,
  children,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  children: ReactNode
}) {
  return (
    <label className={styles.filter}>
      <span className={styles.filterLabel}>{label}</span>
      <select
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {children}
      </select>
    </label>
  )
}

export function SiteHeatmapDashboard({
  events,
  generatedAt,
  truncated = false,
  reportLimit = 10_000,
  scrollAvailable = true,
}: {
  events: HeatmapEventRow[]
  generatedAt: string
  truncated?: boolean
  reportLimit?: number
  scrollAvailable?: boolean
}) {
  const [period, setPeriod] = useState<Period>(30)
  const [device, setDevice] = useState<DeviceFilter>('all')
  const [path, setPath] = useState(() => countByPage(events)[0]?.path ?? '/')

  const periodEvents = useMemo(() => {
    const generated = new Date(generatedAt).getTime()
    const reference = Number.isFinite(generated) ? generated : Date.now()
    const cutoff = reference - period * 24 * 60 * 60 * 1000
    return events.filter((event) => new Date(event.created_at).getTime() >= cutoff)
  }, [events, generatedAt, period])

  const filteredEvents = useMemo(
    () => periodEvents.filter((event) => device === 'all' || event.device === device),
    [periodEvents, device],
  )
  const pages = useMemo(() => countByPage(filteredEvents), [filteredEvents])
  const activePath = pages.some((page) => page.path === path) ? path : pages[0]?.path ?? path
  const pageEvents = useMemo(
    () => filteredEvents.filter((event) => event.path === activePath),
    [filteredEvents, activePath],
  )
  const clickEvents = useMemo(
    () => pageEvents.filter((event) => event.event_type === 'click'),
    [pageEvents],
  )
  const pageViews = filteredEvents.filter((event) => event.event_type === 'page_view').length
  const totalClicks = filteredEvents.filter((event) => event.event_type === 'click').length
  const labelledClicks = filteredEvents.filter(
    (event) => event.event_type === 'click' && Boolean(event.label),
  ).length
  const unlabelledClicks = totalClicks - labelledClicks
  const labelCoverage = totalClicks === 0 ? 0 : Math.round((labelledClicks / totalClicks) * 100)
  const cells = useMemo(() => makeCells(clickEvents), [clickEvents])
  const maxCellCount = getMaxCellCount(clickEvents)
  const controls = useMemo(() => {
    const counts = new Map<string, number>()
    clickEvents.forEach((event) => {
      if (event.label) counts.set(event.label, (counts.get(event.label) ?? 0) + 1)
    })
    return Array.from(counts.entries()).sort((first, second) => second[1] - first[1])
  }, [clickEvents])
  const pageViewsOnPath = useMemo(
    () => pageEvents.filter((event) => event.event_type === 'page_view').length,
    [pageEvents],
  )
  const scrollReached = useMemo(() => {
    const counts = new Map<number, number>()
    pageEvents.forEach((event) => {
      if (event.event_type !== 'scroll' || typeof event.scroll_depth !== 'number') return
      counts.set(event.scroll_depth, (counts.get(event.scroll_depth) ?? 0) + 1)
    })
    return SCROLL_DEPTH_MILESTONES.map((depth) => ({
      depth,
      count: counts.get(depth) ?? 0,
    }))
  }, [pageEvents])
  const hasScrollEvents = scrollReached.some((item) => item.count > 0)
  const scrollPercent = (count: number) =>
    pageViewsOnPath > 0 ? Math.min(100, Math.round((count / pageViewsOnPath) * 100)) : 0

  return (
    <section className="et-section et-band-canvas" aria-labelledby="heatmap-heading">
      <div className={`et-container ${styles.dashboard}`}>
        <div className={styles.top}>
          <div className={styles.intro}>
            <Link href="/" className="et-link">
              Back to the site
            </Link>
            <h1 id="heatmap-heading" className="et-h2 et-measure-tight">
              Heatmap
            </h1>
            <p className="et-lead et-measure">
              See which pages people visit and where they click.
            </p>
          </div>
          <SignOutButton />
        </div>

        <div className={styles.filters}>
          <DashboardSelect
            label="Period"
            value={String(period)}
            onChange={(value) => setPeriod(Number(value) as Period)}
          >
            {PERIODS.map((days) => (
              <option key={days} value={days}>
                Last {days} days
              </option>
            ))}
          </DashboardSelect>
          <DashboardSelect
            label="Device"
            value={device}
            onChange={(value) => setDevice(value as DeviceFilter)}
          >
            {DEVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </DashboardSelect>
        </div>

        <p className={styles.notice}>
          Reports include page views, click positions and scroll milestones after
          analytics permission is granted. They contain no visitor IDs, typed
          values, page text, screenshots, pointer movement or raw IP addresses.
          A short-lived hashed rate-limit key is stored separately and expires
          within one day.
        </p>

        <dl className={styles.stats} aria-label="Activity totals">
          {[
            { label: 'Page views', value: pageViews },
            { label: 'Clicks', value: totalClicks },
            { label: 'Pages viewed', value: pages.filter((page) => page.views > 0).length },
            { label: 'Labelled control clicks', value: labelledClicks },
            { label: 'Unlabelled clicks', value: unlabelledClicks },
          ].map((item) => (
            <div key={item.label} className={styles.stat}>
              <dt>{item.label}</dt>
              <dd>{formatCount(item.value)}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.meta}>
          <p>
            Control labels: {labelCoverage}% of clicks ({formatCount(labelledClicks)}{' '}
            of {formatCount(totalClicks)}). Unlabelled clicks land on page areas
            or on controls that do not carry a label yet.
          </p>
          {truncated && (
            <p>
              This report shows the newest {formatCount(reportLimit)} events from
              the last 90 days; older events in the window are not included.
            </p>
          )}
        </div>

        {filteredEvents.length === 0 ? (
          <section className={styles.empty}>
            <h2 className="et-h3">No activity in this period</h2>
            <p className="et-body">
              Heatmap reports start after a visitor allows analytics. Change the
              period or check back after more opted-in visits.
            </p>
          </section>
        ) : (
          <div className={styles.columns}>
            <section className={styles.panel}>
              <div className={styles.panelHeader}>
                <div>
                  <h2 className={styles.panelTitle}>Click density</h2>
                  <p className={styles.panelNote}>
                    Positions are relative to the full page height. No page image
                    is captured.
                  </p>
                </div>
                <DashboardSelect label="Page" value={activePath} onChange={setPath}>
                  {pages.map((page) => (
                    <option key={page.path} value={page.path}>
                      {formatPath(page.path)}
                    </option>
                  ))}
                </DashboardSelect>
              </div>

              <div className={styles.density}>
                <div className={styles.densityScale} aria-hidden="true">
                  <span>Top</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>Bottom</span>
                </div>
                <div className={styles.densityMap}>
                  <svg
                    viewBox="0 0 100 300"
                    role="img"
                    aria-label={`Click density map for ${formatPath(activePath)}`}
                    className={styles.densitySvg}
                  >
                    <rect x="2" y="2" width="96" height="296" rx="4" className={styles.mapBg} />
                    <line x1="3" y1="75" x2="97" y2="75" className={styles.mapGuide} />
                    <line x1="3" y1="150" x2="97" y2="150" className={styles.mapGuide} />
                    <line x1="3" y1="225" x2="97" y2="225" className={styles.mapGuide} />
                    {cells.map((cell) => {
                      const opacity = 0.16 + 0.76 * (cell.count / maxCellCount)
                      // Use an aria-label for the per-cell count. React 19 hoists a
                      // nested SVG `<title>` child to <head> on the server, leaving it
                      // empty in the report HTML and causing a hydration error.
                      return (
                        <rect
                          key={`${cell.column}:${cell.row}`}
                          x={4 + cell.column * 9.2}
                          y={4 + cell.row * 14.6}
                          width="8.6"
                          height="13.6"
                          rx="2"
                          className={
                            cell.count / maxCellCount > 0.65
                              ? styles.heatCellHot
                              : styles.heatCell
                          }
                          opacity={opacity}
                          aria-label={`${formatCount(cell.count)} ${cell.count === 1 ? 'click' : 'clicks'}`}
                        />
                      )
                    })}
                  </svg>
                  <p className={styles.mapNote}>
                    {formatCount(clickEvents.length)} clicks on {formatPath(activePath)}
                  </p>
                </div>
              </div>

              <div className={styles.scrollSection}>
                <h2 className={styles.panelTitle}>Scroll depth</h2>
                <p className={styles.panelNote}>
                  Share of page views that reached each point down{' '}
                  {formatPath(activePath)}. Milestones are recorded at 25%, 50%,
                  75% and 100% of the page. This measures scrolling, not reading.
                </p>
                {scrollAvailable ? (
                  <>
                    <div className={styles.scrollList}>
                      {scrollReached.map(({ depth, count }) => {
                        const percent = scrollPercent(count)
                        return (
                          <div key={depth}>
                            <div className={styles.scrollLabel}>
                              <span>Reached {depth}% of the page</span>
                              <span>
                                {formatCount(count)} of {formatCount(pageViewsOnPath)}{' '}
                                views ({percent}%)
                              </span>
                            </div>
                            <div className={styles.barTrack} aria-hidden="true">
                              <div className={styles.barFill} style={{ width: `${percent}%` }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                    {pageViewsOnPath > 0 && !hasScrollEvents && (
                      <p className={styles.panelNote}>
                        No scroll milestones for this page yet. They are recorded
                        on opted-in visits.
                      </p>
                    )}
                    {hasScrollEvents && (
                      <p className={styles.panelNote}>
                        Page views recorded before scroll tracking started have no
                        milestones, so these shares will read low until the period
                        contains only tracked views.
                      </p>
                    )}
                  </>
                ) : (
                  <p className={styles.panelNote}>
                    Scroll tracking is not active yet. Run the latest heatmap
                    migration in Supabase to start recording 25%, 50%, 75% and
                    100% milestones.
                  </p>
                )}
              </div>
            </section>

            <div className={styles.side}>
              <section className={styles.panel}>
                <h2 className={styles.panelTitle}>Pages</h2>
                <p className={styles.panelNote}>
                  Views and clicks in the selected period.
                </p>
                <div className={styles.pageList}>
                  {pages.slice(0, 8).map((page) => (
                    <button
                      type="button"
                      key={page.path}
                      onClick={() => setPath(page.path)}
                      aria-pressed={page.path === activePath}
                      className={styles.pageButton}
                    >
                      <span>{formatPath(page.path)}</span>
                      <span>
                        {formatCount(page.views)} views, {formatCount(page.clicks)} clicks
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              <section className={styles.panel}>
                <h2 className={styles.panelTitle}>Labelled controls</h2>
                <p className={styles.panelNote}>
                  Selected site controls, such as quote and call buttons.
                </p>
                {controls.length === 0 ? (
                  <p className={styles.panelNote}>
                    No labelled control clicks for this page and device filter yet.
                  </p>
                ) : (
                  <ol className={styles.controlList}>
                    {controls.slice(0, 8).map(([label, count]) => (
                      <li key={label}>
                        <span>{label}</span>
                        <span>{formatCount(count)}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            </div>
          </div>
        )}

        <p className={styles.footerNote}>
          Automated browsers are excluded, matching GA4. Heatmap events expire
          after 90 days. Page-view totals are event counts, not unique visitors.
        </p>
      </div>
    </section>
  )
}
