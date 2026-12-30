import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url =
  process.env.SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://isrrvsezqwhhjmfzmujw.supabase.co'
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

/**
 * Server-only Supabase client for the heatmap API and owner report.
 * Service-role access bypasses RLS and must never reach the browser.
 */
export function getAdminClient(): SupabaseClient | null {
  if (typeof window !== 'undefined') {
    throw new Error('getAdminClient() must never be called in the browser.')
  }
  if (!serviceRoleKey) return null
  return createClient(url, serviceRoleKey, { auth: { persistSession: false } })
}

export const isAdminConfigured = Boolean(serviceRoleKey)
