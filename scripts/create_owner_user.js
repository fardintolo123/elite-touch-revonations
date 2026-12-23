#!/usr/bin/env node
/**
 * One-time owner setup: create the single Supabase Auth account for /admin/login.
 *
 * Run locally so the password never passes through chat or the repository:
 *   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... \
 *     node scripts/create_owner_user.js owner@example.com "a-strong-password"
 *
 * The service-role key is already required for the enquiry copy. This script
 * calls Supabase's admin createUser API directly, confirms the email, and does
 * not enable public sign-ups.
 */

const { createClient } = require('@supabase/supabase-js')

const [, , email, password] = process.argv

if (!email || !password) {
  console.error('Usage: npm run admin:create-owner -- <email> <password>')
  process.exit(1)
}

const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  'https://isrrvsezqwhhjmfzmujw.supabase.co'
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!serviceRoleKey) {
  console.error('Set SUPABASE_SERVICE_ROLE_KEY (and optionally NEXT_PUBLIC_SUPABASE_URL).')
  process.exit(1)
}

async function main() {
  const supabase = createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  })
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })

  if (error) {
    console.error('Failed to create owner user:', error.message)
    process.exit(1)
  }

  console.log(`Owner account created: ${data.user.email} (${data.user.id})`)
  console.log('Sign in at /admin/login with the email and password you supplied.')
}

main()
