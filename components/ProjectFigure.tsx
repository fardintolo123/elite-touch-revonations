import Image from 'next/image'
import Link from 'next/link'
import { projectBySlug } from '@/lib/projects'
import styles from './ProjectFigure.module.css'

/**
 * A captioned, credited project photograph used inside a guide or facts page.
 *
 * Unlike ProjectPhotoBand this stays inside the surrounding content width, so
 * it cannot become another full-width band or add a section to the reading
 * rhythm. It is a server component, lazy by default and never the LCP image.
 * Portrait detail photos keep their natural ratio at no more than 360px wide;
 * landscape photos use the shared 3:2 frame (16:9 for the mobile topic photo).
 */
export function ProjectFigure({
  projectSlug,
  photo,
  label = 'Real project',
  variant = 'standard',
  compact = false,
  onDark = false,
  sizes = '(min-width: 768px) 600px, 100vw',
}: {
  projectSlug: string
  /** A file inside the project's own images array, e.g. artarmon-bathroom/vanity-round-mirror.webp. */
  photo: string
  label?: string
  variant?: 'standard' | 'wide'
  compact?: boolean
  onDark?: boolean
  sizes?: string
}) {
  const project = projectBySlug(projectSlug)
  const image = project?.images.find((candidate) => candidate.src.endsWith(`/${photo}`))
  if (!project || !image) return null
  const portrait = image.height > image.width

  return (
    <figure
      className={`${styles.figure} ${compact ? styles.compact : ''} ${
        variant === 'wide' ? styles.wide : ''
      } ${onDark ? styles.onDark : ''} ${portrait ? styles.portrait : ''}`}
    >
      <div
        className={`et-photo-frame ${styles.media}`}
        style={portrait ? { aspectRatio: `${image.width} / ${image.height}` } : undefined}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading="lazy"
        />
      </div>
      <figcaption className={`et-caption ${styles.caption}`}>
        <span>{label}: {project.name}</span>
        <Link href={`/gallery/${project.slug}/`} className="et-link">
          See this project
        </Link>
      </figcaption>
    </figure>
  )
}
