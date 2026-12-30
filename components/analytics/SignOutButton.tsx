'use client'

import { useRouter } from 'next/navigation'
import { getBrowserSupabaseClient } from '@/lib/supabase/browserClient'

export function SignOutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = getBrowserSupabaseClient()
    await supabase?.auth.signOut()
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <button
      type="button"
      className="et-btn et-btn-sm et-btn-secondary"
      onClick={handleLogout}
    >
      Sign out
    </button>
  )
}
