'use client'

import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://isrrvsezqwhhjmfzmujw.supabase.co'
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

let client: SupabaseClient | null = null

/** Anon-key browser client used only by the owner sign-in form. */
export function getBrowserSupabaseClient(): SupabaseClient | null {
  if (!anonKey) return null
  if (!client) client = createBrowserClient(url, anonKey)
  return client
}
