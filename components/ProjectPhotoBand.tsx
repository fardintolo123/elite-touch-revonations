import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/lib/projects'

/**
 * One wide, credited project photograph between two text bands (#140).
 *
 * WHY IT IS SAFE ON A LAUNDRY OR POWDER-ROOM PAGE: the caption names the real project and suburb, and
 * the line above it says it is recent work — the same claim `WorkStrip` makes on the same pages
 * (D-06/D-83, D-153). It never implies the room shown is the room the page is about.
 *
 * Why `.et-photo-frame` and not `.et-media-frame`: the frame has no background or border, so it does
 * not count as a card style on pages that already have three.
 */
export function ProjectPhotoBand({
  slug,
  band = 'canvas',
  caption,
}: {
  /** A documented project slug from `lib/projects.ts`; defaults to the first project. */
  slug?: string
  band?: 'canvas' | 'surface'
  caption?: string
}) {
  const project = (slug ? projects.find((p) => p.slug === slug) : undefined) ?? projects[0]
  const photo = project.images[1] ?? project.images[0]

  return (
    <section className={`et-section et-section--tight et-band-${band}`}>
      <div className="et-container">
        <figure style={{ margin: 0 }}>
          <div className="et-photo-frame" style={{ aspectRatio: '16 / 9' }}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1280px) 1200px, 100vw"
              loading="lazy"
            />
          </div>
          <figcaption className="et-caption">
            {caption ?? 'Recent work'} · {project.name} ·{' '}
            <Link
              href={`/gallery/${project.slug}/`}
              className="et-link"
              data-heatmap-label={`Project - ${project.name} - photo band`}
            >
              See this project
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
