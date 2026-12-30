'use client'

import { useState, type ReactNode } from 'react'
import { ENQUIRY_START_TIMING_OPTIONS } from '@/lib/enquiry'
import { startEnquiry } from '@/lib/enquiryStarter'
import { NavIcon, type NavIconName } from '@/components/layout/NavIcon'
import styles from './BathroomPlanner.module.css'

/**
 * "Plan your bathroom as you answer" (#160, D-207) — Elite Touch's version of the reels' quiz whose
 * picture builds with each answer. Three taps (room, rough size, start timing), then the answers go
 * into the existing enquiry form: the room radio, the start-timing radio and one editable line at the
 * top of the optional message. Same fields, same server action, same events (D-155's form path).
 *
 * The drawing is an isometric line model in inline SVG: no WebGL, no images, no library. It is
 * illustrative (`aria-hidden`); the live text summary under it says the same thing in words.
 * The sizes are the three package size bases (D-60/D-61), so the picker never suggests a room size
 * the business does not price.
 */

type Kind = 'bathroom' | 'ensuite' | 'laundry' | 'powder'
export type PlannerRoom = { title: string; label: string; kind: Kind; icon: NavIconName }

const SIZES = [
  { value: 'small', label: 'Small', detail: 'about 1.5 × 1.8 m', w: 1.8, d: 1.5 },
  { value: 'mid', label: 'Mid-size', detail: 'about 1.8 × 2.4 m', w: 2.4, d: 1.8 },
  { value: 'large', label: 'Large', detail: 'about 2.4 × 2.4 m', w: 2.4, d: 2.4 },
  { value: 'unsure', label: 'Not sure yet', detail: 'We measure it on site', w: 2.4, d: 1.8 },
] as const
type Size = (typeof SIZES)[number]

/* ---------- isometric model ---------- */
const K = 76 // px per metre
const C = Math.cos(Math.PI / 6)
const S = 0.5
const WALL = 1.4 // cut-away wall height, metres

type Pt = [number, number]
function makeIso(W: number, D: number) {
  const ox = 200 - ((W - D) * C * K) / 2
  const oy = 30 + WALL * K + (2.4 * 2 - (W + D)) * S * K * 0.5
  return (x: number, y: number, z = 0): Pt => [ox + (x - y) * C * K, oy + (x + y) * S * K - z * K]
}
const poly = (pts: Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

function Box({
  iso,
  x,
  y,
  w,
  d,
  h,
  z = 0,
  className,
}: {
  iso: ReturnType<typeof makeIso>
  x: number
  y: number
  w: number
  d: number
  h: number
  z?: number
  className?: string
}) {
  const top = [iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)]
  const front = [iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)]
  const side = [iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)]
  return (
    <g className={className}>
      <polygon className={styles.faceSide} points={poly(side)} />
      <polygon className={styles.faceFront} points={poly(front)} />
      <polygon className={styles.faceTop} points={poly(top)} />
    </g>
  )
}

function Piece({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <g className={styles.piece} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </g>
  )
}

function Model({ kind, size, tiled }: { kind: Kind | null; size: Size | null; tiled: boolean }) {
  const W = size?.w ?? 2.4
  const D = size?.d ?? 1.8
  const iso = makeIso(W, D)
  const floor = [iso(0, 0), iso(W, 0), iso(W, D), iso(0, D)]
  const wallBack = [iso(0, 0), iso(W, 0), iso(W, 0, WALL), iso(0, 0, WALL)]
  const wallLeft = [iso(0, 0), iso(0, D), iso(0, D, WALL), iso(0, 0, WALL)]
  const vanityW = size?.value === 'small' ? 0.6 : 0.9
  const key = `${kind}-${size?.value ?? 'none'}`

  const grid: string[] = []
  if (tiled) {
    for (let x = 0.3; x < W - 0.01; x += 0.3) {
      grid.push(`M${poly([iso(x, 0), iso(x, D)])}`, `M${poly([iso(x, 0), iso(x, 0, WALL)])}`)
    }
    for (let y = 0.3; y < D - 0.01; y += 0.3) {
      grid.push(`M${poly([iso(0, y), iso(W, y)])}`, `M${poly([iso(0, y), iso(0, y, WALL)])}`)
    }
    for (let z = 0.3; z < WALL - 0.01; z += 0.3) {
      grid.push(`M${poly([iso(0, 0, z), iso(W, 0, z)])}`, `M${poly([iso(0, 0, z), iso(0, D, z)])}`)
    }
  }

  return (
    <svg className={styles.model} viewBox="0 0 400 340" aria-hidden="true" focusable="false">
      {!kind ? (
        <polygon className={styles.outline} points={poly(floor)} />
      ) : (
        <g key={key}>
          <Piece>
            <polygon className={styles.wall} points={poly(wallBack)} />
            <polygon className={styles.wallSide} points={poly(wallLeft)} />
            <polygon className={styles.floor} points={poly(floor)} />
          </Piece>
          {tiled && (
            <Piece>
              <path className={styles.tiles} d={grid.join(' ').replace(/ (?=\d)/g, ' L')} />
            </Piece>
          )}

          {kind !== 'powder' && (
            <Piece delay={80}>
              <Box iso={iso} x={0} y={0} w={0.9} d={0.9} h={0.04} />
              <polygon
                className={styles.glass}
                points={poly([iso(0.9, 0), iso(0.9, 0.9), iso(0.9, 0.9, WALL), iso(0.9, 0, WALL)])}
              />
              <polygon
                className={styles.glass}
                points={poly([iso(0, 0.9), iso(0.6, 0.9), iso(0.6, 0.9, WALL), iso(0, 0.9, WALL)])}
              />
            </Piece>
          )}

          <Piece delay={160}>
            {kind === 'powder' ? (
              <Box iso={iso} x={W - 0.6} y={0} w={0.45} d={0.3} h={0.85} />
            ) : (
              <Box iso={iso} x={W - vanityW - 0.1} y={0} w={vanityW} d={0.45} h={0.85} />
            )}
          </Piece>

          <Piece delay={240}>
            <Box iso={iso} x={0} y={D - 0.55} w={0.18} d={0.4} h={0.8} />
            <Box iso={iso} x={0.18} y={D - 0.55} w={0.5} d={0.4} h={0.4} />
          </Piece>

          {kind === 'bathroom' && size?.value === 'large' && (
            <Piece delay={320}>
              <Box iso={iso} x={W - 1.65} y={D - 0.9} w={1.5} d={0.75} h={0.55} className={styles.bath} />
            </Piece>
          )}

          {kind === 'laundry' && (
            <Piece delay={320}>
              <Box iso={iso} x={W - 0.7} y={D - 0.7} w={0.6} d={0.6} h={0.85} />
              {/* The tub only fits beside the washer in the wider rooms. */}
              {W >= 2.4 && <Box iso={iso} x={W - 1.3} y={D - 0.55} w={0.5} d={0.45} h={0.9} />}
            </Piece>
          )}
        </g>
      )}
    </svg>
  )
}

/* ---------- the picker ---------- */

function Tile({
  name,
  value,
  checked,
  onChoose,
  children,
}: {
  name: string
  value: string
  checked: boolean
  onChoose: (value: string) => void
  children: ReactNode
}) {
  const id = `planner-${name}-${value}`
  return (
    <div className={styles.tile}>
      <input
        className={styles.tileInput}
        type="radio"
        id={id}
        name={`planner-${name}`}
        value={value}
        checked={checked}
        onChange={() => onChoose(value)}
      />
      <label className={styles.tileLabel} htmlFor={id}>
        {children}
      </label>
    </div>
  )
}

function SizeIcon({ scale }: { scale: number }) {
  const s = 8 + scale * 5
  return (
    <svg className={styles.sizeIcon} viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <rect x={14 - s / 2} y={14 - s / 2} width={s} height={s} rx={2} />
    </svg>
  )
}

export function BathroomPlanner({ rooms }: { rooms: PlannerRoom[] }) {
  const [step, setStep] = useState(0)
  const [room, setRoom] = useState<PlannerRoom | null>(null)
  const [size, setSize] = useState<Size | null>(null)
  const [timing, setTiming] = useState<string | null>(null)
  const timingLabel = ENQUIRY_START_TIMING_OPTIONS.find((option) => option.value === timing)?.label

  const summary = [room?.label, size && (size.value === 'unsure' ? 'size not sure yet' : size.detail), timingLabel]
    .filter(Boolean)
    .join(' · ')

  function send() {
    if (!room) return
    const sizeNote =
      size && size.value !== 'unsure' ? `Rough size from the planner: ${size.detail}.` : undefined
    startEnquiry(room.title, { startTiming: timing ?? undefined, note: sizeNote })
  }

  const questions = ['Which room is it?', 'Roughly how big is it?', 'When would you like to start?']

  return (
    <div className={styles.planner}>
      <div className={styles.stage}>
        <Model kind={room?.kind ?? null} size={size} tiled={timing !== null} />
        {step === 3 && (
          <p className={styles.ready}>
            <span aria-hidden="true">✓</span> Ready for a free measure
          </p>
        )}
      </div>

      <div className={styles.panel}>
        <div className={styles.progress}>
          <span>{step < 3 ? `Step ${step + 1} of 3` : 'Your plan'}</span>
          <div
            className={styles.bar}
            role="progressbar"
            aria-label="Planner progress"
            aria-valuemin={0}
            aria-valuemax={3}
            aria-valuenow={step}
          >
            {[0, 1, 2].map((index) => (
              <span key={index} data-done={index < step || undefined} />
            ))}
          </div>
        </div>

        {step < 3 ? (
          <fieldset className={styles.question}>
            <legend className="et-h3">{questions[step]}</legend>
            <div className={styles.tiles}>
              {step === 0 &&
                rooms.map((item) => (
                  <Tile
                    key={item.title}
                    name="room"
                    value={item.kind}
                    checked={room?.kind === item.kind}
                    onChoose={() => {
                      setRoom(item)
                      setStep(1)
                    }}
                  >
                    <NavIcon name={item.icon} size="lg" />
                    <strong>{item.label}</strong>
                  </Tile>
                ))}
              {step === 1 &&
                SIZES.map((item, index) => (
                  <Tile
                    key={item.value}
                    name="size"
                    value={item.value}
                    checked={size?.value === item.value}
                    onChoose={() => {
                      setSize(item)
                      setStep(2)
                    }}
                  >
                    <SizeIcon scale={item.value === 'unsure' ? 1 : index} />
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </Tile>
                ))}
              {step === 2 &&
                ENQUIRY_START_TIMING_OPTIONS.map((item) => (
                  <Tile
                    key={item.value}
                    name="timing"
                    value={item.value}
                    checked={timing === item.value}
                    onChoose={(value) => {
                      setTiming(value)
                      setStep(3)
                    }}
                  >
                    <strong>{item.label}</strong>
                  </Tile>
                ))}
            </div>
            {step > 0 && (
              <button
                type="button"
                className={styles.back}
                onClick={() => setStep(step - 1)}
                data-heatmap-label="Planner - back"
              >
                Back
              </button>
            )}
          </fieldset>
        ) : (
          <div className={styles.done}>
            <h3 className="et-h3">Your plan is ready to send.</h3>
            <p className="et-body">
              We will put your answers into the form below. Add your name and number, and we call to
              arrange the free on-site measure.
            </p>
            <a
              href="#enquiry-form"
              className="et-btn et-btn-lg et-btn-primary"
              data-heatmap-label="Planner - add my details"
              onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              send()
            }}>
              Add my details
            </a>
            <button
              type="button"
              className={styles.back}
              onClick={() => setStep(0)}
              data-heatmap-label="Planner - change my answers"
            >
              Change my answers
            </button>
          </div>
        )}

        <p className={styles.summary} aria-live="polite">
          {summary ? `Your plan: ${summary}` : 'Your answers build the drawing.'}
        </p>
      </div>
    </div>
  )
}
