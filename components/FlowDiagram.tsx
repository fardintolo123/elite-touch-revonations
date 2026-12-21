import styles from './FlowDiagram.module.css'

type FlowStep = {
  label: string
  detail: string
}

/**
 * A short, server-rendered process or data-flow diagram for legal pages.
 * The SVG is the illustration; its title and description repeat the whole
 * sequence in accessible text. No motion, script, dependency or image request.
 */
export function FlowDiagram({
  id,
  heading,
  caption,
  steps,
}: {
  id: string
  heading: string
  caption: string
  steps: FlowStep[]
}) {
  const rowHeight = 72
  const gap = 28
  const height = 32 + steps.length * rowHeight + (steps.length - 1) * gap + 16
  const description = steps
    .map((step, index) => `${index + 1}. ${step.label}: ${step.detail}.`)
    .join(' ')

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.diagram}
        viewBox={`0 0 360 ${height}`}
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
      >
        <title id={`${id}-title`}>{heading}</title>
        <desc id={`${id}-desc`}>{description}</desc>
        {steps.map((step, index) => {
          const y = 16 + index * (rowHeight + gap)
          return (
            <g key={step.label}>
              <rect className={styles.box} x="16" y={y} width="328" height={rowHeight} rx="18" />
              <circle className={styles.number} cx="40" cy={y + rowHeight / 2} r="14" />
              <text
                className={styles.numberText}
                x="40"
                y={y + rowHeight / 2 + 5}
                textAnchor="middle"
              >
                {index + 1}
              </text>
              <text className={styles.label} x="64" y={y + 29}>
                {step.label}
              </text>
              <text className={styles.detail} x="64" y={y + 50}>
                {step.detail}
              </text>
              {index < steps.length - 1 && (
                <>
                  <path
                    className={styles.connector}
                    d={`M40 ${y + rowHeight} V${y + rowHeight + gap - 9}`}
                  />
                  <path
                    className={styles.arrow}
                    d={`M34 ${y + rowHeight + gap - 9} H46 L40 ${y + rowHeight + gap}`}
                  />
                </>
              )}
            </g>
          )
        })}
      </svg>
      <figcaption className="et-caption">{caption}</figcaption>
    </figure>
  )
}
