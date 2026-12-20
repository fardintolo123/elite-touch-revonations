import type { MetadataRoute } from 'next'
import { businessInfo, services } from '@/lib/businessInfo'
import { projects } from '@/lib/projects'
import {
  LOCATION_PARENT_SLUG,
  projectsInRegion,
  publishedRegions,
  publishedSuburbs,
} from '@/lib/locations'
import { serviceHeroImages } from '@/lib/serviceHeroImages'
import { blogPosts } from '@/lib/blog'

/**
 * Replaces Yoast's `sitemap_index.xml` / `page-sitemap.xml`.
 *
 * Next serves this at `/sitemap.xml`. Two things to do at cutover:
 *   1. Submit `/sitemap.xml` in Search Console.
 *   2. Leave the old Yoast sitemap URLs 404ing — do NOT redirect them to this
 *      one. Google needs to see them go away.
 *
 * ⚠️ URLs here carry a trailing slash to match `trailingSlash: true`. A
 * sitemap entry that does not match the canonical form makes every URL a
 * redirect in Google's eyes, which wastes crawl budget and muddies the
 * canonical signal.
 *
 * ⚠️ `/elementor-hf/header/` and `/elementor-hf/footer/` are absent on purpose.
 * They 410. Listing a Gone URL in a sitemap is a contradiction.
 *
 * Publication = content + an internal link from a relevant hub + a sitemap
 * entry (PROJECT_CONTEXT.md §4.7). Adding a route here is not publishing it.
 *
 * ⚠️ `lastModified` is a REAL per-content date — never `new Date()`. A build
 * timestamp marks every page "changed" on every unrelated Vercel deploy, and
 * Google discounts a sitemap that cries wolf ("fake freshness is a trust
 * signal spent for nothing" — SEO audit M-2 / issue #23). Sources:
 *   - service pages → `updated` in `lib/businessInfo.ts`
 *   - gallery project pages → `updated` in `lib/projects.ts`
 *   - everything else → `LAST_CONTENT_PASS` below; bump it ONLY when you have
 *     genuinely reworked those pages, not on a routine deploy.
 *
 * `images` lists the photos a crawler finds on that page, as absolute URLs —
 * the Google image-sitemap extension (issue #41).
 */

/**
 * Last site-wide content pass. The 2026-08-31 SEO implementation reworked the
 * homepage, services index, packages, about, gallery index and the contact
 * form. Applies to routes that do not carry their own tracked `updated` date.
 * Change this only when you actually change those pages.
 */
const LAST_CONTENT_PASS = '2026-08-31'
const SEARCH_GAP_CONTENT_PASS = '2026-09-14'
const ISSUE_64_CONTENT_PASS = '2026-09-20'
/**
 * Pages whose rendered content genuinely changed on 2026-11-30:
 *  - `/services/` and `/ai/` — new `<title>`, H1 and (for `/services/`) the
 *    WebPage schema name, so the head term sits only on the homepage (#129,
 *    D-200);
 *  - `/`, `/services/` and `/gallery/` — the shared areas section now links the
 *    six published Tier-1 suburb pages instead of printing them as text (#130);
 *  - `/` also received the 2026-11-30 hero change (#138).
 * Their old dates (2026-09-20 / 2026-11-09) told Google those pages had not
 * moved, which is exactly the wrong hint for a change that needs a recrawl.
 * `/contact-us/` is unchanged and keeps its own date.
 */
const HEAD_TERM_CONTENT_PASS = '2026-11-30'

const absolute = (path: string) => `${businessInfo.siteUrl}${path}`

function serviceHeroImageFor(slug: string): string | undefined {
  const ref = serviceHeroImages[slug as keyof typeof serviceHeroImages]
  const project = ref ? projects.find((item) => item.slug === ref.slug) : undefined
  const image = project?.images[ref?.imageIndex ?? 0]

  return image ? absolute(image.src) : undefined
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = businessInfo.siteUrl

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: HEAD_TERM_CONTENT_PASS,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${base}/ai/`,
      lastModified: HEAD_TERM_CONTENT_PASS,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${base}/services/`,
      lastModified: HEAD_TERM_CONTENT_PASS,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/packages/`,
      lastModified: SEARCH_GAP_CONTENT_PASS,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/gallery/`,
      lastModified: HEAD_TERM_CONTENT_PASS,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/about-us/`,
      lastModified: LAST_CONTENT_PASS,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${base}/contact-us/`,
      lastModified: ISSUE_64_CONTENT_PASS,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
  ]

  /**
   * Privacy + terms (issue #37). Low priority, rarely change. Their own real
   * content date — `businessInfo.legalPagesUpdated` — not `LAST_CONTENT_PASS`,
   * because they did not exist at the last site-wide pass and their wording
   * moves independently of the marketing pages.
   */
  const legalRoutes: MetadataRoute.Sitemap = (
    [
      { url: `${base}/privacy/`, changeFrequency: 'yearly', priority: 0.3 },
      { url: `${base}/terms/`, changeFrequency: 'yearly', priority: 0.3 },
    ] satisfies MetadataRoute.Sitemap
  ).map((entry) => ({
    ...entry,
    lastModified: businessInfo.legalPagesUpdated,
  }))

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => {
    const heroImage = serviceHeroImageFor(service.slug)

    return {
      url: `${base}/services/${service.slug}/`,
      lastModified: service.updated,
      changeFrequency: 'monthly',
      priority: 0.8,
      ...(heroImage ? { images: [heroImage] } : {}),
    }
  })

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/gallery/${project.slug}/`,
    lastModified: project.updated,
    changeFrequency: 'yearly',
    priority: 0.6,
    images: project.images.map((image) => absolute(image.src)),
  }))

  const blogRoutes: MetadataRoute.Sitemap = [
    {
      url: `${base}/blog/`,
      lastModified: ISSUE_64_CONTENT_PASS,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...blogPosts.map((post) => ({
      url: `${base}/blog/${post.slug}/`,
      // Per-post, and always a real date from lib/blog.ts: the revision date
      // when the post was genuinely reworked, otherwise the date it was
      // published. It used to fall back to the blanket ISSUE_64_CONTENT_PASS,
      // which dated un-revised posts later than they were actually written.
      lastModified: post.updated ?? post.published,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]

  const locationRoutes: MetadataRoute.Sitemap = publishedRegions().map(
    (region) => {
      const localImages = projectsInRegion(region).map((project) =>
        absolute(project.images[0].src),
      )
      return {
        url: `${base}/services/${LOCATION_PARENT_SLUG}/${region.slug}/`,
        lastModified: region.updated ?? LAST_CONTENT_PASS,
        changeFrequency: 'monthly',
        priority: 0.8,
        ...(localImages.length > 0 ? { images: localImages } : {}),
      }
    },
  )

  const suburbs = publishedRegions().flatMap((region) => publishedSuburbs(region))
  const suburbRoutes: MetadataRoute.Sitemap = suburbs.map((suburb) => {
      const project = projects.find(
        (item) => item.suburb.toLowerCase() === suburb.name.toLowerCase(),
      )

      return {
        url: `${base}/services/${LOCATION_PARENT_SLUG}/${suburb.slug}/`,
        // A suburb whose own copy was revised carries its own date (Ryde, #119);
        // otherwise the local project's date, then the real content pass.
        lastModified: suburb.updated ?? project?.updated ?? LAST_CONTENT_PASS,
        changeFrequency: 'monthly',
        priority: 0.8,
        ...(project ? { images: [absolute(project.images[0].src)] } : {}),
      }
    })

  return [
    ...staticRoutes,
    ...legalRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...blogRoutes,
    ...locationRoutes,
    ...suburbRoutes,
  ]
}
