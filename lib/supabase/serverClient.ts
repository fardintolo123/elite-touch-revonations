import { createServerClient, type CookieOptionsWithName } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { SupabaseClient } from '@supabase/supabase-js'

type CookieToSet = { name: string; value: string; options?: CookieOptionsWithName }

const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  'https://isrrvsezqwhhjmfzmujw.supabase.co'
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const isSupabaseAuthConfigured = Boolean(anonKey)

/**
 * Session-aware server client for the owner pages. It uses the public anon key
 * (not the service role) so it is bound by RLS and only reads the caller's auth
 * session. Writes read by the report go through the server-only admin client
 * after the allowlist check.
 */
export async function getServerSupabaseClient(): Promise<SupabaseClient | null> {
  if (!anonKey) return null
  const cookieStore = await cookies()

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet: CookieToSet[]) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        } catch {
          // Called from a Server Component render, where cookies are read-only.
          // proxy.ts refreshes owner sessions; this keeps a read-only render
          // from failing if a refresh attempt happens here too.
        }
      },
    },
  })
}

/**
 * Emails allowed to act as the owner, from OWNER_EMAILS (comma-separated).
 * Read at call time so each deployment uses its own environment.
 */
function getOwnerEmails(): string[] {
  return (process.env.OWNER_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

/**
 * Return the signed-in owner's user id, or null unless the verified session
 * email is listed. Fails closed when the allowlist or session is absent.
 */
export async function getOwnerUserId(): Promise<string | null> {
  const supabase = await getServerSupabaseClient()
  if (!supabase) return null

  const ownerEmails = getOwnerEmails()
  if (ownerEmails.length === 0) return null

  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user) return null

  const email = data.user.email?.trim().toLowerCase()
  if (!email || !data.user.email_confirmed_at || !ownerEmails.includes(email)) return null

  return data.user.id
}
