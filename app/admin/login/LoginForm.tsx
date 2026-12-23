'use client'

import { useState, type FormEvent } from 'react'
import { getBrowserSupabaseClient } from '@/lib/supabase/browserClient'

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)

    const supabase = getBrowserSupabaseClient()
    if (!supabase) {
      setError(
        'Owner sign-in is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.',
      )
      return
    }

    setIsSubmitting(true)
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    setIsSubmitting(false)

    if (signInError) {
      setError('Incorrect email or password.')
      return
    }

    // A full navigation makes the server re-read the new session before it
    // renders /heatmap (or the owner-only redirect back to this login page).
    window.location.assign(redirectTo)
  }

  return (
    <form
      method="post"
      action="/admin/login/"
      onSubmit={handleSubmit}
      className="et-stack"
    >
      <div className="et-field">
        <label className="et-label" htmlFor="owner-email">
          Email
        </label>
        <input
          className="et-input"
          id="owner-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <div className="et-field">
        <label className="et-label" htmlFor="owner-password">
          Password
        </label>
        <input
          className="et-input"
          id="owner-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      {error && (
        <p role="alert" className="et-body-sm" style={{ color: 'var(--et-danger)' }}>
          {error}
        </p>
      )}
      <button
        type="submit"
        className="et-btn et-btn-lg et-btn-primary et-btn-block-mobile"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}
