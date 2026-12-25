'use client'

import { useState } from 'react'
import { businessInfo } from '@/lib/businessInfo'
import { NavIcon, type NavIconName } from '@/components/layout/NavIcon'

/**
 * The hero card's trust strip (#160, D-207): the reel's sliding trust row, as plain text with line
 * icons rather than pills (D-202).
 *
 * Every item is a fact the site already states elsewhere: the quote and warranty facts D-175 kept in
 * the hero, the founding year, the free measure, and the managed-trades and clean-site lines from the
 * homepage proof checklist and FAQ. Licence and AS 3740 stay out of the hero (D-175); they are in the
 * footer, About page, FAQ and schema.
 *
 * The list is rendered twice for a seamless loop; the copy is `aria-hidden` and hidden entirely under
 * `prefers-reduced-motion`. Moving content that runs for more than five seconds needs a pause
 * mechanism (WCAG 2.2.2), so the strip carries one real button: hover/focus still pauses, and the
 * button stops it for touch and keyboard users too.
 */
const ITEMS: { icon: NavIconName; text: string }[] = [
  { icon: 'checklist', text: 'Fixed-scope quotes, in writing' },
  { icon: 'badge', text: `${businessInfo.workmanshipWarrantyYears}-year workmanship warranty` },
  { icon: 'people', text: `Family-run since ${businessInfo.foundedYear}` },
  { icon: 'shrink', text: 'Free on-site measure across Sydney' },
  { icon: 'grid', text: 'One team manages every trade' },
  { icon: 'shower', text: 'Floor protection and a clean site each day' },
]

function List({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="et-marquee-list" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item.text} className="et-marquee-item">
          <NavIcon name={item.icon} />
          {item.text}
        </li>
      ))}
    </ul>
  )
}

export function TrustMarquee({ className }: { className?: string }) {
  const [paused, setPaused] = useState(false)

  return (
    <div className={['et-marquee-shell', className].filter(Boolean).join(' ')}>
      <div className="et-marquee" data-paused={paused || undefined}>
        <div className="et-marquee-track">
          <List />
          <List hidden />
        </div>
      </div>
      <button
        type="button"
        className="et-marquee-toggle"
        aria-pressed={paused}
        aria-label={paused ? 'Resume the scrolling facts' : 'Pause the scrolling facts'}
        onClick={() => setPaused((value) => !value)}
        data-heatmap-label="Trust facts - pause or resume"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          {paused ? (
            <path d="M8 5v14l11-7z" fill="currentColor" />
          ) : (
            <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          )}
        </svg>
      </button>
    </div>
  )
}
