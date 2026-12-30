import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { SiteHeatmapDashboard } from '@/components/analytics/SiteHeatmapDashboard'
import { getOwnerUserId } from '@/lib/supabase/serverClient'
import { getAdminClient } from '@/lib/supabase/adminClient'
import type { HeatmapEventRow } from '@/lib/heatmap/types'

export const dynamic = 'force-dynamic'

const REPORT_PAGE_SIZE = 1_000
const MAX_REPORT_EVENTS = 10_000

export const metadata: Metadata = {
  title: 'Heatmap',
  robots: { index: false, follow: false },
}

function SetupMessage({ databaseReady }: { databaseReady: boolean }) {
  return (
    <section className="et-section et-band-canvas">
      <div className="et-container et-container-narrow et-stack">
        <Link href="/" className="et-link">
          Back to the site
        </Link>
        <div className="et-card">
          <h1 className="et-h2 et-measure-tight">Finish heatmap setup</h1>
          <p className="et-body et-measure">
            The first-party dashboard and collector are ready. This site still
            needs its heatmap tables in Supabase before it can save or display
            reports.
          </p>
          <ol className="et-checklist">
            <li className="et-body-sm">Enable the pg_cron extension.</li>
            <li className="et-body-sm">Run the three heatmap migrations.</li>
            <li className="et-body-sm">Refresh this page.</li>
          </ol>
          <p className="et-body et-measure">
            {databaseReady
              ? 'The heatmap table is not available yet.'
              : 'Add the server-only Supabase service-role environment variable to enable reports.'}
          </p>
        </div>
      </div>
    </section>
  )
}

function ReportUnavailable() {
  return (
    <section className="et-section et-band-canvas">
      <div className="et-container et-container-narrow et-stack">
        <Link href="/" className="et-link">
          Back to the site
        </Link>
        <div className="et-card">
          <h1 className="et-h2 et-measure-tight">Heatmap reports are unavailable</h1>
          <p className="et-body et-measure">
            The report data could not be loaded. Check the Supabase connection
            and refresh this page.
          </p>
        </div>
      </div>
    </section>
  )
}

export default async function HeatmapPage() {
  const userId = await getOwnerUserId()
  if (!userId) redirect('/admin/login?redirectTo=%2Fheatmap')

  const admin = getAdminClient()
  if (!admin) return <SetupMessage databaseReady={false} />

  const now = new Date()
  const cutoff = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000).toISOString()
  const { count, error: countError } = await admin
    .from('site_heatmap_events')
    .select('id', { count: 'exact', head: true })
    .gte('created_at', cutoff)

  if (countError?.code === '42P01' || countError?.code === 'PGRST205') {
    return <SetupMessage databaseReady />
  }
  if (countError) return <ReportUnavailable />

  const { error: scrollProbeError } = await admin
    .from('site_heatmap_events')
    .select('scroll_depth')
    .limit(0)
  const scrollAvailable = !scrollProbeError

  const totalEvents = count ?? 0
  const rowsToLoad = Math.min(totalEvents, MAX_REPORT_EVENTS)
  const events: HeatmapEventRow[] = []
  let loadError = false

  for (let from = 0; from < rowsToLoad; from += REPORT_PAGE_SIZE) {
    const to = Math.min(from + REPORT_PAGE_SIZE, rowsToLoad) - 1
    const { data, error } = scrollAvailable
      ? await admin
          .from('site_heatmap_events')
          .select('event_type,path,device,click_x,click_y,label,scroll_depth,created_at')
          .gte('created_at', cutoff)
          .order('created_at', { ascending: false })
          .order('id', { ascending: false })
          .range(from, to)
      : await admin
          .from('site_heatmap_events')
          .select('event_type,path,device,click_x,click_y,label,created_at')
          .gte('created_at', cutoff)
          .order('created_at', { ascending: false })
          .order('id', { ascending: false })
          .range(from, to)

    if (error) {
      loadError = true
      break
    }
    events.push(...((data ?? []) as HeatmapEventRow[]))
  }

  if (loadError) return <ReportUnavailable />

  return (
    <SiteHeatmapDashboard
      events={events}
      generatedAt={now.toISOString()}
      truncated={totalEvents > MAX_REPORT_EVENTS}
      reportLimit={MAX_REPORT_EVENTS}
      scrollAvailable={scrollAvailable}
    />
  )
}
