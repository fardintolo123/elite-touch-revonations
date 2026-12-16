'use client'

import {
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'

/**
 * Mobile navigation disclosure (#167).
 *
 * Native `<details>`/`<summary>` keeps every link in the server HTML and gives
 * the toggle its expanded state for free. This leaf adds the two behaviours
 * native `<details>` lacks: Escape closes the open menu and returns focus to
 * its summary, and a link click closes the menu before navigation. It renders
 * the same markup and no styling.
 */
export function MobileNavMenu({ children }: { children: ReactNode }) {
  const detailsRef = useRef<HTMLDetailsElement>(null)

  function handleKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === 'Escape' && detailsRef.current?.open) {
      event.preventDefault()
      detailsRef.current.open = false
      detailsRef.current.querySelector('summary')?.focus()
    }
  }

  function handleClick(event: MouseEvent<HTMLDetailsElement>) {
    const target = event.target as Element | null
    if (target?.closest('a') && detailsRef.current) {
      detailsRef.current.open = false
    }
  }

  return (
    <details
      ref={detailsRef}
      className="et-mobile-navigation"
      onKeyDown={handleKeyDown}
      onClick={handleClick}
    >
      {children}
    </details>
  )
}
