import { businessInfo, services, type Service } from '@/lib/businessInfo'
import type { Region, Suburb } from '@/lib/locations'
import type { Project } from '@/lib/projects'

export type SchemaNode = Record<string, unknown>
export type PageSchemaType =
  | 'WebPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'CollectionPage'

export type SchemaCrumb = { name: string; url: string }
export type SchemaFaqItem = { question: string; answer: string }
export type SchemaArticle = {
  headline: string
  description?: string
  /** ISO date the post was first published. Required — never a build date. */
  datePublished: string
  /** ISO date of a genuine content revision. Falls back to `datePublished`. */
  dateModified?: string
  /** The post's own category, used verbatim as `articleSection`. */
  section?: string
}
export type SchemaImage = {
  src: string
  alt: string
  width: number
  height: number
}

export function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl
  }

  return `${businessInfo.siteUrl}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`
}

export const schemaIds = {
  business: absoluteUrl(businessInfo.schema.businessIdPath),
  website: absoluteUrl(businessInfo.schema.websiteIdPath),
  serviceCatalog: `${businessInfo.siteUrl}/#bathroom-renovation-services`,
  service: (service: Service) =>
    `${absoluteUrl(`/services/${service.slug}/`)}#service`,
  hubService: (service: Service, region: Region) =>
    `${absoluteUrl(`/services/${service.slug}/${region.slug}/`)}#service`,
  suburbService: (service: Service, suburb: Suburb) =>
    `${absoluteUrl(`/services/${service.slug}/${suburb.slug}/`)}#service`,
  webpage: (pathOrUrl: string) => `${absoluteUrl(pathOrUrl)}#webpage`,
  breadcrumb: (pathOrUrl: string) => `${absoluteUrl(pathOrUrl)}#breadcrumb`,
  faq: (pathOrUrl: string) => `${absoluteUrl(pathOrUrl)}#faq`,
  creativeWork: (pathOrUrl: string) => `${absoluteUrl(pathOrUrl)}#creativework`,
  article: (pathOrUrl: string) => `${absoluteUrl(pathOrUrl)}#article`,
  image: (pathOrUrl: string, index: number) =>
    `${absoluteUrl(pathOrUrl)}#image-${index + 1}`,
}

export const businessSchemaId = schemaIds.business
export const websiteSchemaId = schemaIds.website

export function schemaGraph(nodes: SchemaNode[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}

export function jsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, '\\u003c')
}

function warrantyPromise() {
  return {
    '@type': 'WarrantyPromise',
    durationOfWarranty: {
      '@type': 'QuantitativeValue',
      value: businessInfo.workmanshipWarrantyYears,
      unitCode: 'ANN',
    },
  }
}

export function buildServiceOfferCatalog(): SchemaNode {
  return {
    '@type': 'OfferCatalog',
    '@id': schemaIds.serviceCatalog,
    name: 'Bathroom renovation services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      name: service.title,
      url: absoluteUrl(`/services/${service.slug}/`),
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.summary,
        serviceType: 'Bathroom renovation',
        provider: { '@id': schemaIds.business },
        areaServed: {
          '@type': 'City',
          name: businessInfo.serviceArea.city,
          address: {
            '@type': 'PostalAddress',
            addressRegion: businessInfo.serviceArea.state,
            addressCountry: businessInfo.serviceArea.country,
          },
        },
        url: absoluteUrl(`/services/${service.slug}/`),
      },
      warranty: warrantyPromise(),
    })),
  }
}

/**
 * LocalBusiness schema. Everything here traces to a stated source — the
 * owner's page-copy PDFs on GitHub issue #2 (docs/source-copy/) or
 * PROJECT_CONTEXT.md. Formerly two standalone root-layout scripts
 * (`localBusinessSchema` / `websiteSchema` in `app/layout.tsx`); issue #30
 * moved them here with stable `@id`s so page-level nodes reference one
 * entity instead of floating as separate, disconnected blocks.
 *
 * STILL DELIBERATELY OMITTED — do not add without closing the item first:
 *   - `review`          : D-03. The 19 testimonials in Customer Reviews.md are
 *                         real, but the mapping to the 19 Google reviews is
 *                         unknown, so do not emit per-review schema.
 *   (D-19 is now CLOSED — the owner confirmed a 10-year workmanship warranty
 *    on 2026-08-19, and it is carried in `warranty` on the offer catalog.)
 *   - a street address  : only "Granville, NSW (by appointment)" is known.
 *                         `PostalAddress` without a street is honest; inventing
 *                         one to satisfy a validator is not.
 *
 * Both types on one node: `HomeAndConstructionBusiness` IS-A `Organization`
 * in schema.org's own class hierarchy, but some validators and AI crawlers
 * pattern-match the literal `@type` string rather than resolving that
 * inheritance — GitHub issue #8's GEO audit flagged "Organization schema
 * missing" against this exact node for that reason. Declaring both is
 * standard practice for closing that gap without a second, redundant node.
 */
export function buildBusinessNode(): SchemaNode {
  return {
    '@id': schemaIds.business,
    '@type': ['HomeAndConstructionBusiness', 'Organization'],
    name: businessInfo.name,
    legalName: businessInfo.legalName,
    url: businessInfo.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(businessInfo.schema.logo.path),
      contentUrl: absoluteUrl(businessInfo.schema.logo.path),
      width: businessInfo.schema.logo.width,
      height: businessInfo.schema.logo.height,
    },
    image: businessInfo.schema.images.map((path) => absoluteUrl(path)),
    priceRange: businessInfo.schema.priceRange,
    telephone: businessInfo.phone.e164,
    email: businessInfo.email.primary,
    foundingDate: String(businessInfo.foundedYear),
    address: {
      '@type': 'PostalAddress',
      addressLocality: businessInfo.address.suburb,
      addressRegion: businessInfo.address.state,
      addressCountry: businessInfo.address.country,
    },
    areaServed: {
      '@type': 'City',
      name: businessInfo.serviceArea.city,
      address: {
        '@type': 'PostalAddress',
        addressRegion: businessInfo.serviceArea.state,
        addressCountry: businessInfo.serviceArea.country,
      },
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: businessInfo.schema.geo.latitude,
      longitude: businessInfo.schema.geo.longitude,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: businessInfo.phone.e164,
      email: businessInfo.email.primary,
      contactType: 'sales',
      areaServed: businessInfo.serviceArea.country,
      availableLanguage: 'English',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '17:30',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '08:00',
        closes: '15:30',
      },
    ],
    founder: {
      '@type': 'Person',
      name: 'Omar Dawood',
      jobTitle: 'Licensed Builder & Civil Engineer',
    },
    employee: businessInfo.principals.map((person) => ({
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
    })),
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'NSW Builder Licence',
      identifier: businessInfo.builderLicence,
    },
    hasOfferCatalog: buildServiceOfferCatalog(),
    ...(businessInfo.googleBusinessProfile.verifiedLive
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: businessInfo.googleBusinessProfile.ratingAtLastCheck,
            bestRating: 5,
            worstRating: 1,
            reviewCount:
              businessInfo.googleBusinessProfile.reviewCountAtLastCheck,
          },
        }
      : {}),
    identifier: [
      { '@type': 'PropertyValue', name: 'ABN', value: businessInfo.abn },
      { '@type': 'PropertyValue', name: 'ACN', value: businessInfo.acn },
    ],
    sameAs: [
      // Issue #129 / D-200: the canonical Maps listing, not the `share.google`
      // redirector. The CID and how it was verified are documented in
      // `lib/businessInfo.ts`.
      businessInfo.googleBusinessProfile.mapsListingUrl,
      ...Object.values(businessInfo.socialProfiles),
    ],
  }
}

/**
 * Minimal WebSite node — GitHub issue #8's GEO audit flagged this as missing.
 * Deliberately WITHOUT a `SearchAction`: that requires a real on-site search
 * endpoint, which does not exist here, and a `target` pointing at a search
 * feature that does not work would misrepresent the site rather than
 * describe it.
 */
export function buildWebsiteNode(): SchemaNode {
  return {
    '@id': schemaIds.website,
    '@type': 'WebSite',
    name: businessInfo.name,
    url: businessInfo.siteUrl,
    publisher: { '@id': schemaIds.business },
  }
}

export function buildWebPageNode({
  path,
  name,
  description,
  type = 'WebPage',
  hasBreadcrumb = false,
  primaryImage,
  mainEntityId,
  hasPartIds = [],
}: {
  path: string
  name: string
  description?: string
  type?: PageSchemaType
  hasBreadcrumb?: boolean
  primaryImage?: SchemaImage
  mainEntityId?: string
  hasPartIds?: string[]
}): SchemaNode {
  const node: SchemaNode = {
    '@id': schemaIds.webpage(path),
    '@type': type,
    url: absoluteUrl(path),
    name,
    isPartOf: { '@id': schemaIds.website },
    about: { '@id': schemaIds.business },
  }

  if (description) node.description = description
  if (hasBreadcrumb) {
    node.breadcrumb = { '@id': schemaIds.breadcrumb(path) }
  }
  if (primaryImage) {
    // Embedded, not a bare `@id` reference — a `project` node (when present)
    // declares its own `#image-N` nodes at the same path, but a page with no
    // `project` has nothing else in the graph to declare this node, so it is
    // defined here rather than left as a dangling reference (issue #30).
    node.primaryImageOfPage = {
      '@id': schemaIds.image(path, 0),
      '@type': 'ImageObject',
      contentUrl: absoluteUrl(primaryImage.src),
      caption: primaryImage.alt,
      width: primaryImage.width,
      height: primaryImage.height,
    }
  }
  if (mainEntityId) {
    node.mainEntity = { '@id': mainEntityId }
  }
  if (hasPartIds.length > 0) {
    node.hasPart = hasPartIds.map((id) => ({ '@id': id }))
  }

  return node
}

export function buildBreadcrumbNode({
  path,
  items,
}: {
  path: string
  items: readonly SchemaCrumb[]
}): SchemaNode {
  return {
    '@id': schemaIds.breadcrumb(path),
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildFaqNode({
  path,
  items,
}: {
  path: string
  items: readonly SchemaFaqItem[]
}): SchemaNode {
  return {
    '@id': schemaIds.faq(path),
    '@type': 'FAQPage',
    mainEntityOfPage: { '@id': schemaIds.webpage(path) },
    about: { '@id': schemaIds.business },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

/**
 * `BlogPosting` node for `/blog/{slug}/`.
 *
 * D-125 rejected `Article` on the `/gallery/` project pages because this repo
 * could not then back `datePublished`, `author` or `publisher.logo` honestly.
 * That reasoning stands and gallery pages keep `CreativeWork` — but all three
 * now exist for blog posts: every post in `lib/blog.ts` carries a real
 * `published` date, and `businessInfo.schema.logo` ships.
 *
 * `author` and `publisher` both reference the business node by `@id`. The
 * guides are published by Elite Touch Renovations, not by a named individual,
 * and schema.org allows an `Organization` as `author`. Inventing a personal
 * byline to satisfy an "author bio" checklist would be exactly the kind of
 * fabricated credential CLAUDE.md's Business Rules forbid.
 *
 * `dateModified` falls back to `datePublished`. `lib/blog.ts` only sets
 * `updated` when a post's content was genuinely revised, so a post without one
 * has honestly not changed since it was published.
 */
export function buildArticleNode({
  path,
  article,
  image,
}: {
  path: string
  article: SchemaArticle
  image?: SchemaImage
}): SchemaNode {
  const node: SchemaNode = {
    '@id': schemaIds.article(path),
    '@type': 'BlogPosting',
    headline: article.headline,
    url: absoluteUrl(path),
    mainEntityOfPage: { '@id': schemaIds.webpage(path) },
    isPartOf: { '@id': schemaIds.website },
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    author: { '@id': schemaIds.business },
    publisher: { '@id': schemaIds.business },
    inLanguage: 'en-AU',
    isAccessibleForFree: true,
    about: { '@id': schemaIds.business },
  }

  if (article.description) node.description = article.description
  if (article.section) node.articleSection = article.section
  if (image) {
    node.image = {
      '@type': 'ImageObject',
      contentUrl: absoluteUrl(image.src),
      caption: image.alt,
      width: image.width,
      height: image.height,
    }
  }

  return node
}

/**
 * Per-service `Service` node for the 4 plain `/services/{slug}/` pages
 * (issue #22 / tech-audit M-1). `provider` references the business node by
 * `@id` instead of duplicating it, made possible by issue #30's `@graph`
 * consolidation. Sibling to `buildHubServiceNode`, which does the same job
 * for the 3 regional hub pages with a suburb-scoped `areaServed` — this one
 * is citywide, matching what the un-regioned service page actually offers.
 */
export function buildServiceNode({ service }: { service: Service }): SchemaNode {
  const path = `/services/${service.slug}/`

  return {
    '@type': 'Service',
    '@id': schemaIds.service(service),
    name: service.title,
    description: service.summary,
    serviceType: 'Bathroom renovation',
    provider: { '@id': schemaIds.business },
    url: absoluteUrl(path),
    areaServed: {
      '@type': 'City',
      name: businessInfo.serviceArea.city,
      address: {
        '@type': 'PostalAddress',
        addressRegion: businessInfo.serviceArea.state,
        addressCountry: businessInfo.serviceArea.country,
      },
    },
  }
}

export function buildHubServiceNode({
  service,
  region,
}: {
  service: Service
  region: Region
}): SchemaNode {
  const path = `/services/${service.slug}/${region.slug}/`

  return {
    '@type': 'Service',
    '@id': schemaIds.hubService(service, region),
    name: `${service.title} ${region.name}`,
    description: service.summary,
    serviceType: 'Bathroom renovation',
    provider: { '@id': schemaIds.business },
    url: absoluteUrl(path),
    areaServed: {
      '@type': 'AdministrativeArea',
      name: `${region.name}, Sydney`,
      containedInPlace: {
        '@type': 'City',
        name: businessInfo.serviceArea.city,
        address: {
          '@type': 'PostalAddress',
          addressRegion: businessInfo.serviceArea.state,
          addressCountry: businessInfo.serviceArea.country,
        },
      },
    },
  }
}

export function buildSuburbServiceNode({
  service,
  suburb,
}: {
  service: Service
  suburb: Suburb
}): SchemaNode {
  const path = `/services/${service.slug}/${suburb.slug}/`

  return {
    '@type': 'Service',
    '@id': schemaIds.suburbService(service, suburb),
    name: `${service.title} ${suburb.name}`,
    description: service.summary,
    serviceType: 'Bathroom renovation',
    provider: { '@id': schemaIds.business },
    url: absoluteUrl(path),
    areaServed: {
      '@type': 'Place',
      name: `${suburb.name}, Sydney`,
      containedInPlace: {
        '@type': 'City',
        name: businessInfo.serviceArea.city,
        address: {
          '@type': 'PostalAddress',
          addressRegion: businessInfo.serviceArea.state,
          addressCountry: businessInfo.serviceArea.country,
        },
      },
    },
  }
}

export function buildProjectNode({
  path,
  project,
}: {
  path: string
  project: Project
}): SchemaNode {
  return {
    '@id': schemaIds.creativeWork(path),
    '@type': 'CreativeWork',
    name: project.name,
    description: project.blurb,
    dateCreated: String(project.completedByYear),
    mainEntityOfPage: { '@id': schemaIds.webpage(path) },
    creator: { '@id': schemaIds.business },
    image: project.images.map((image, index) => ({
      '@id': schemaIds.image(path, index),
      '@type': 'ImageObject',
      contentUrl: absoluteUrl(image.src),
      caption: image.alt,
      width: image.width,
      height: image.height,
      creator: { '@id': schemaIds.business },
      ...(index === 0 ? { representativeOfPage: true } : {}),
    })),
  }
}

export function buildPageGraph({
  path,
  name,
  description,
  pageType,
  breadcrumbs,
  faqs,
  project,
  primaryImage,
  service,
  hubService,
  suburbService,
  article,
}: {
  path: string
  name: string
  description?: string
  pageType?: PageSchemaType
  breadcrumbs?: readonly SchemaCrumb[]
  faqs?: readonly SchemaFaqItem[]
  project?: Project
  primaryImage?: SchemaImage
  service?: Service
  hubService?: { service: Service; region: Region }
  suburbService?: { service: Service; suburb: Suburb }
  article?: SchemaArticle
}) {
  const hasFaqs = Boolean(faqs && faqs.length > 0)
  const projectId = project ? schemaIds.creativeWork(path) : undefined
  const articleId = article ? schemaIds.article(path) : undefined
  const serviceId = service ? schemaIds.service(service) : undefined
  const suburbServiceId = suburbService
    ? schemaIds.suburbService(suburbService.service, suburbService.suburb)
    : undefined
  const partIds = [
    ...(hasFaqs ? [schemaIds.faq(path)] : []),
    ...(serviceId ? [serviceId] : []),
    ...(suburbServiceId ? [suburbServiceId] : []),
  ]

  return schemaGraph([
    buildBusinessNode(),
    buildWebsiteNode(),
    buildWebPageNode({
      path,
      name,
      description,
      type: pageType,
      hasBreadcrumb: Boolean(breadcrumbs),
      // A `project` already declares its own lead `ImageObject` (with
      // `representativeOfPage: true`) at this same `#image-1` id — passing
      // `primaryImage` too would embed a second, conflicting definition of
      // that id in one graph, so it's used only when there's no project.
      primaryImage: project ? undefined : primaryImage,
      mainEntityId: projectId ?? articleId,
      hasPartIds: partIds,
    }),
    ...(breadcrumbs ? [buildBreadcrumbNode({ path, items: breadcrumbs })] : []),
    ...(faqs && faqs.length > 0 ? [buildFaqNode({ path, items: faqs })] : []),
    ...(service ? [buildServiceNode({ service })] : []),
    ...(hubService ? [buildHubServiceNode(hubService)] : []),
    ...(suburbService ? [buildSuburbServiceNode(suburbService)] : []),
    ...(project ? [buildProjectNode({ path, project })] : []),
    ...(article ? [buildArticleNode({ path, article, image: primaryImage })] : []),
  ])
}
