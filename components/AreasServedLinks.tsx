import Link from 'next/link'
import type { Region, Suburb } from '@/lib/locations'
import {
  listableSuburbs,
  publishedRegions,
  publishedSuburbs,
} from '@/lib/locations'

const FEATURED_SUBURB_SLUGS: Record<string, string[]> = {
  'hills-district': [
    'castle-hill',
    'baulkham-hills',
    'kellyville',
    'rouse-hill',
    'cherrybrook',
  ],
  'inner-west': [
    'balmain',
    'five-dock',
    'leichhardt',
    'marrickville',
    'drummoyne',
  ],
  'north-western-sydney': [
    'gladesville',
    'hunters-hill',
    'ryde',
    'north-ryde',
    'epping',
  ],
  'eastern-suburbs': [
    'randwick',
    'rose-bay',
    'double-bay',
    'paddington',
    'bondi',
  ],
  'north-shore': [
    'hornsby',
    'artarmon',
    'pymble',
    'chatswood',
    'castlecrag',
    'st-ives',
    'wahroonga',
  ],
}

function featuredSuburbs(region: Region): Suburb[] {
  const suburbs = listableSuburbs(region)
  const bySlug = new Map(suburbs.map((suburb) => [suburb.slug, suburb]))
  const preferred = (FEATURED_SUBURB_SLUGS[region.slug] ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((suburb): suburb is Suburb => Boolean(suburb))

  return preferred.length > 0 ? preferred : suburbs.slice(0, 6)
}

/**
 * The "Includes Castle Hill, Baulkham Hills, Kellyville…" line.
 *
 * Issue #130 (D-200 batch): a featured suburb that HAS a published Tier-1 page
 * becomes a link to it; a suburb with no page stays plain text. Before this the
 * line was plain text everywhere, which is why the six Tier-1 suburb pages sat
 * on 2–4 in-content inlinks while the gallery projects in the same suburbs had
 * 12–32 — so Google ranked the gallery page for the suburb search.
 *
 * Publication comes from `publishedSuburbs()` (i.e. `service-areas.json`
 * `pagePublished`), never from this component's own list: Hornsby, Artarmon and
 * Pymble are featured names with no page (D-195) and must stay unlinked.
 *
 * The anchor text is the suburb name; `aria-label` gives the link an
 * unambiguous accessible name ("Bathroom renovations in Castle Hill") and still
 * contains the visible text, so WCAG 2.5.3 Label in Name holds.
 */
function FeaturedSuburbList({ region }: { region: Region }) {
  const featured = featuredSuburbs(region)
  const byPublishedSlug = new Map(
    publishedSuburbs(region).map((suburb) => [suburb.slug, suburb]),
  )

  return (
    <>
      {featured.map((suburb, index) => {
        const published = byPublishedSlug.get(suburb.slug)
        // Same list punctuation the previous plain-text helper produced.
        const separator =
          index === featured.length - 1
            ? ''
            : index === featured.length - 2
              ? ' and '
              : ', '

        return (
          <span key={suburb.slug}>
            {published?.url ? (
              <Link
                href={`${published.url}/`}
                className="et-link"
                aria-label={`Bathroom renovations in ${suburb.name}`}
                data-heatmap-label={`Suburb - ${suburb.name}`}
              >
                {suburb.name}
              </Link>
            ) : (
              suburb.name
            )}
            {separator}
          </span>
        )
      })}
    </>
  )
}

export function AreasServedLinks({
  title = 'Bathroom renovations by area',
  intro = 'These area pages show where we have real photographed work and a page worth publishing.',
  band = 'canvas',
  excludeSlug,
  tight = false,
}: {
  title?: string
  intro?: string
  band?: 'canvas' | 'surface'
  excludeSlug?: string
  /** #140: a closing link list, not a full band. */
  tight?: boolean
}) {
  const regions = publishedRegions().filter(
    (region) => region.slug !== excludeSlug,
  )

  if (regions.length === 0) return null

  return (
    <section className={`et-section${tight ? ' et-section--tight' : ''} et-band-${band}`}>
      <div className="et-container et-stack">
        <h2 className="et-h2 et-measure-tight">{title}</h2>
        <p className="et-lead et-measure">{intro}</p>

        <ul className="et-area-list">
          {regions.map((region) => (
            <li key={region.slug} className="et-area-list-item">
              <Link
                href={`${region.hubUrl}/`}
                className="et-area-list-region"
                data-heatmap-label={`Service area - ${region.name}`}
              >
                {region.name}
              </Link>
              <div className="et-area-list-detail">
                <p className="et-body">
                  {listableSuburbs(region).length} suburbs served
                </p>
                <p className="et-body">
                  Includes <FeaturedSuburbList region={region} />.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
