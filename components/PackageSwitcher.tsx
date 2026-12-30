'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import styles from './PackageSwitcher.module.css'

/**
 * Basic / Standard / Premium switcher with a floor plan drawn to each tier's published size
 * (#160, D-207) — Elite Touch's version of the reel's "four ways to go up" option switcher.
 *
 * Every figure comes from the server parent, which reads `lib/packageStarts.ts` (the 2026-08-19
 * sheet, D-60/D-61): the "from" price always sits next to its size basis, and the inclusion lines
 * are the sheet's own words. The plan is drawn to the size basis; where each fixture sits is
 * illustrative and the caption says so.
 *
 * A real tablist (DESIGN.md §8.7): arrow keys move between tabs, and all three panels are in the
 * server HTML, with the inactive two `hidden`, so crawlers and no-JS visitors still get the content.
 */

export type PackageView = {
  name: string
  price: string
  size: string
  /** Floor size from the size basis, in metres: width × depth. */
  width: number
  depth: number
  vanityMm: 600 | 900
  frameless: boolean
  bath: boolean
  inclusions: string[]
}

const SCALE = 100 // px per metre
const PAD = 44 // px around the room for the dimension lines and labels

function Plan({ view }: { view: PackageView }) {
  const W = view.width * SCALE
  const D = view.depth * SCALE
  const vanityW = (view.vanityMm / 1000) * SCALE
  const showerW = (view.width >= 2.4 ? 1 : 0.9) * SCALE
  const showerD = (view.depth >= 2.4 ? 1 : 0.9) * SCALE
  const toilet = { w: 0.4 * SCALE, d: 0.65 * SCALE }
  const toiletX = W - toilet.w - 0.12 * SCALE
  const toiletY = view.bath ? 0.75 * SCALE : D - toilet.d
  const vanityX = W - vanityW - (view.width >= 2.4 ? 0.1 : 0) * SCALE
  const doorX = view.bath ? W - 0.68 * SCALE : 0.1 * SCALE
  const doorW = 0.62 * SCALE
  const bath = { x: 0.15 * SCALE, y: D - 0.95 * SCALE, w: 1.5 * SCALE, d: 0.75 * SCALE }

  /* One square frame for every tier, sized to the largest room dimension and centred, so the Basic
     plan does not float in the corner and the drawing fills the panel. `.plan` is square too
     (1 / 1), matching this viewBox so the frame is never height-limited. */
  const span = Math.max(W, D)
  const ox = PAD + (span - W) / 2
  const oy = PAD + (span - D) / 2
  /* Basic's 268-unit frame scales up at 390 (12-unit labels = 12.81px); the 328-unit
     Standard/Premium frames scale down, so those labels use 14 units (12.21px at 390). */
  const compact = span < 240

  return (
    <svg
      className={compact ? `${styles.plan} ${styles.planCompact}` : styles.plan}
      viewBox={`0 0 ${span + PAD * 2} ${span + PAD * 2}`}
      role="img"
      aria-label={`${view.name} floor plan, ${view.size}. Illustrative layout.`}
    >
      <g transform={`translate(${ox} ${oy})`}>
        {/* floor */}
        <rect className={styles.floor} x={0} y={0} width={W} height={D} />
        {/* walls, with the door gap */}
        <path
          className={styles.wall}
          d={`M${doorX} ${D} H0 V0 H${W} V${D} H${doorX + doorW}`}
        />
        <path
          className={styles.door}
          d={`M${doorX} ${D} v${-doorW} a${doorW} ${doorW} 0 0 1 ${doorW} ${doorW}`}
        />
        {/* shower: tray, drain, screen */}
        <rect className={styles.fixture} x={0} y={0} width={showerW} height={showerD} />
        <circle className={styles.drain} cx={showerW / 2} cy={showerD / 2} r={5} />
        <path
          className={view.frameless ? styles.glass : styles.glassFramed}
          d={`M${showerW} 0 V${showerD} H0`}
        />
        <text className={styles.label} x={showerW / 2} y={showerD / 2 + 22}>
          Shower
        </text>
        {/* vanity */}
        <rect className={styles.fixture} x={vanityX} y={0} width={vanityW} height={45} />
        <ellipse className={styles.basin} cx={vanityX + vanityW / 2} cy={22} rx={vanityW * 0.28} ry={12} />
        <text
          className={`${styles.label} ${styles.labelEnd}`}
          x={W - 6}
          y={64}
        >
          {view.vanityMm} mm vanity
        </text>
        {/* toilet */}
        <rect className={styles.fixture} x={toiletX} y={toiletY + toilet.d - 18} width={toilet.w} height={18} />
        <ellipse className={styles.fixture} cx={toiletX + toilet.w / 2} cy={toiletY + toilet.d - 40} rx={toilet.w / 2 - 4} ry={22} />
        {/* bath */}
        {view.bath && (
          <g>
            <rect className={styles.fixture} x={bath.x} y={bath.y} width={bath.w} height={bath.d} rx={34} />
            <rect className={styles.basin} x={bath.x + 10} y={bath.y + 10} width={bath.w - 20} height={bath.d - 20} rx={26} />
            <text className={styles.label} x={bath.x + bath.w / 2} y={bath.y + bath.d / 2 + 5}>
              Freestanding bath
            </text>
          </g>
        )}
        {/* dimensions */}
        <path className={styles.dim} d={`M0 -18 H${W} M0 -24 v12 M${W} -24 v12`} />
        <text className={styles.dimText} x={W / 2} y={-26}>
          {view.width.toFixed(1)} m
        </text>
        <path className={styles.dim} d={`M-18 0 V${D} M-24 0 h12 M-24 ${D} h12`} />
        <text className={styles.dimText} x={-26} y={D / 2} transform={`rotate(-90 -26 ${D / 2})`}>
          {view.depth.toFixed(1)} m
        </text>
      </g>
    </svg>
  )
}

export function PackageSwitcher({ views }: { views: PackageView[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = views.length - 1
    let next: number | null = null
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className={styles.switcher}>
      <div className={styles.tabs} role="tablist" aria-label="Packages">
        {views.map((view, index) => (
          <button
            key={view.name}
            ref={(el) => {
              tabs.current[index] = el
            }}
            type="button"
            role="tab"
            id={`package-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`package-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            data-heatmap-label={`Package - ${view.name}`}
          >
            {view.name}
          </button>
        ))}
      </div>

      {views.map((view, index) => (
        <div
          key={view.name}
          role="tabpanel"
          id={`package-panel-${index}`}
          aria-labelledby={`package-tab-${index}`}
          hidden={active !== index}
          className={styles.panel}
        >
          <figure className={styles.drawing}>
            <Plan view={view} />
            <figcaption className={styles.caption}>
              Drawn to the {view.name} size basis. Fixture positions are illustrative; your room is
              measured on site.
            </figcaption>
          </figure>

          <div className={styles.detail}>
            <h3 className="et-h3">{view.name}</h3>
            <p className={styles.price}>{view.price}</p>
            <p className={styles.size}>Priced for a bathroom of {view.size}</p>
            <ul className={styles.inclusions}>
              {view.inclusions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.note}>
              A starting price for this room size. Yours is fixed in a written quote after the free
              on-site measure.
            </p>
            <Link href="/packages/" className="et-link">
              See everything in the {view.name} package
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
