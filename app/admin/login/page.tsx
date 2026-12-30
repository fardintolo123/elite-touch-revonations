import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LoginForm } from './LoginForm'
import {
  getOwnerUserId,
  getServerSupabaseClient,
} from '@/lib/supabase/serverClient'

export const metadata: Metadata = {
  title: 'Owner sign in',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

function safeRedirectTo(value: string | string[] | undefined): string {
  const candidate = Array.isArray(value) ? value[0] : value
  if (candidate === '/heatmap' || candidate === '/heatmap/') return candidate
  return '/heatmap'
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string | string[] }>
}) {
  const params = await searchParams
  const redirectTo = safeRedirectTo(params.redirectTo)

  const ownerId = await getOwnerUserId()
  if (ownerId) redirect(redirectTo)

  const supabase = await getServerSupabaseClient()
  const signedIn = supabase ? Boolean((await supabase.auth.getUser()).data.user) : false
  const accessDenied = signedIn && !ownerId

  return (
    <section className="et-section et-band-canvas">
      <div className="et-container et-container-narrow">
        <div className="et-stack">
          <Link href="/" className="et-link">
            Back to the site
          </Link>
          <div className="et-card">
            <h1 className="et-h2 et-measure-tight">Owner sign in</h1>
            <p className="et-lead et-measure">
              Use the owner account to open the heatmap report.
            </p>
            {accessDenied && (
              <p role="status" className="et-body-sm">
                This account does not have access to the heatmap. Sign in with an
                owner account.
              </p>
            )}
            <div style={{ marginTop: 'var(--et-space-6)' }}>
              <LoginForm redirectTo={redirectTo} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
