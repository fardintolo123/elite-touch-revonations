import type { Metadata } from 'next'
import Link from 'next/link'
import { businessInfo, services } from '@/lib/businessInfo'
import { buildMetadata } from '@/lib/metadata'
import { featuredReviews, formatReviewBody } from '@/lib/reviews'
import Image from 'next/image'
import { ContactSection } from '@/components/ContactSection'
import { WorkStrip } from '@/components/WorkStrip'
import { projects } from '@/lib/projects'
import { AreasServedLinks } from '@/components/AreasServedLinks'
import { ProjectPhotoBand } from '@/components/ProjectPhotoBand'
import { SchemaGraph } from '@/components/SchemaGraph'
import { GoogleRating } from '@/components/GoogleRating'
import { serviceIcon } from '@/components/layout/NavIcon'
import { BathroomPlanner, type PlannerRoom } from '@/components/BathroomPlanner'
import { FaqList } from '@/components/FaqList'
import { TrustMarquee } from '@/components/TrustMarquee'
import { PackageSwitcher, type PackageView } from '@/components/PackageSwitcher'
import { packageTiers } from '@/lib/packageStarts'
import { projectBySlug } from '@/lib/projects'
import styles from './page.module.css'

/**
 * Homepage.
 *
 * Targets "bathroom renovations near me" / "…contractors near me" (1K–10K/mo,
 * DECISIONS.md D-12) — the single largest opportunity in the project, and
 * deliberately NOT a suburb page, because the term is not suburb-specific.
 *
 * Conversion Rules (CLAUDE.md) this page must keep satisfying:
 *   - service + location in the H1
 *   - tap-to-call visible without scrolling on mobile (header CTA is sticky)
 *   - real social proof early — a named testimonial from Customer Reviews.md
 *   - 3-second clarity: what we do · where · what happens next
 *
 * Every claim below traces to PROJECT_CONTEXT.md §1–2 or Customer Reviews.md.
 * If you add a claim, trace it first.
 */

/**
 * Meta title and description started as the owner's own approved wording from
 * the Home page PDF on GitHub issue #2 (docs/source-copy/home.md). Both were
 * over the 30–60 / 50–160 char limits in docs/SEO_AEO_GEO_CHECKLIST.md Phase 1
 * (78 and ~178 chars) — flagged by GitHub issue #8's GEO audit (DECISIONS.md
 * D-91/O-10) — and the owner asked for them shortened (2026-08-23). Trimmed
 * for length only: every fact below still traces to the same source. The
 * description swaps "built to current Australian Standards" for the specific
 * standard code, AS 3740 — already the value of `businessInfo.standards.
 * waterproofing` — which is more concrete, not less accurate.
 */
export const metadata: Metadata = buildMetadata({
  path: '/',
  // The homepage is in the SAME route segment as the root layout, so the
  // layout's title.template does NOT apply here (Next: "title.template
  // defined in layout.js will not apply to a title defined in page.js of the
  // same route segment") — the full " | Elite Touch Renovations" suffix has
  // to be written out, unlike every other page below the root.
  title: 'Bathroom Renovations Near You in Sydney | Elite Touch',
  description:
    'Bathroom renovations in Sydney with AS 3740 waterproofing, fixed-scope quotes and a NSW Builder Licence.',
})

const PROCESS = [
  {
    step: '1',
    title: 'Free on-site measure',
    body: 'We come to you, measure the room, and talk through what you want. Across Sydney, at no cost.',
  },
  {
    step: '2',
    title: 'Fixed-scope written quote',
    body: 'You get the scope in writing - what is included, what is not, and what it costs. No verbal estimates.',
  },
  {
    step: '3',
    title: 'Demolition and waterproofing',
    body: 'Floor protection, strip-out, off-site rubbish removal, then waterproofing to AS 3740 - primer plus two coats, certificate included.',
  },
  {
    step: '4',
    title: 'Tiling, fit-off and final clean',
    body: 'New screed and falls to drains, tiling, plumbing and electrical fit-off, then a final clean before handover.',
  },
] as const

/* #160: the package switcher reads the tier sheet (lib/packageStarts.ts, D-60/D-61). Floor sizes are
   the sheet's size basis; the inclusion lines are its own words, picked per tier and filtered so a
   line that ever leaves the sheet drops out here too. */
const PACKAGE_PICKS: Record<string, string[]> = {
  Basic: ['600 mm vanity', 'Custom-made semi-frameless shower screen', 'Back-to-wall toilet'],
  Standard: ['900 mm vanity', 'Custom-made fully frameless shower screen', 'Rain shower head with hand rail'],
  Premium: ['Freestanding bath', 'Heated towel rail and heated flooring', '2 LED downlights and an exhaust fan'],
}
const PACKAGE_FLOORS: Record<string, { width: number; depth: number }> = {
  Basic: { width: 1.8, depth: 1.5 },
  Standard: { width: 2.4, depth: 1.8 },
  Premium: { width: 2.4, depth: 2.4 },
}
/* The planner's four rooms are the four services, in businessInfo order (Business Rules). */
const PLANNER_KINDS: Record<string, Pick<PlannerRoom, 'label' | 'kind'>> = {
  'bathroom-renovations': { label: 'Bathroom', kind: 'bathroom' },
  'ensuite-bathroom-renovations': { label: 'Ensuite', kind: 'ensuite' },
  'laundry-renovations': { label: 'Bathroom + laundry', kind: 'laundry' },
  'powder-room-renovations': { label: 'Powder room', kind: 'powder' },
}
const PLANNER_ROOMS: PlannerRoom[] = services
  .filter((service) => PLANNER_KINDS[service.slug])
  .map((service) => ({
    title: service.title,
    ...PLANNER_KINDS[service.slug],
    icon: serviceIcon(service.slug),
  }))

const PACKAGE_VIEWS: PackageView[] = packageTiers.map((tier) => {
  const fittings: readonly string[] = tier.fittings
  return {
    name: tier.name,
    price: tier.price,
    size: tier.size,
    ...PACKAGE_FLOORS[tier.name],
    vanityMm: fittings.includes('600 mm vanity') ? 600 : 900,
    frameless: fittings.includes('Custom-made fully frameless shower screen'),
    bath: fittings.includes('Freestanding bath'),
    inclusions: PACKAGE_PICKS[tier.name].filter((line) => fittings.includes(line)),
  }
})

/**
 * Homepage FAQ — visible `<details>` block + `FAQPage` JSON-LD, emitted as
 * part of the page's `<SchemaGraph>` (`lib/schema.ts` `buildFaqNode`),
 * mirroring the `/packages/` pattern. The visible answer string IS the
 * schema `text` — never emit a question here that isn't also in the markup
 * (D-31 / invisible-content failure mode).
 *
 * Added for GitHub issue #36 / seo-page-audit P-1: the homepage targets
 * "bathroom renovations near me" (1K–10K/mo, DECISIONS.md D-12) and had no
 * extractable Q&A for AI-answer surfaces. FAQ rich results are retired
 * (schema audit F-1 / issue #46) — this is for AEO/AI value, not a SERP feature.
 *
 * ⚠️ Every figure below is copied from `app/packages/page.tsx` (TIERS / FAQS)
 * and `lib/businessInfo.ts` (`buildDurations`, `clientTypes`, `serviceArea`).
 * Never restate a price or a duration from memory — same rule as the
 * `/packages/` FAQ. If a package price or a build duration changes, this block
 * changes with it.
 */
const HOME_FAQS = [
  {
    question: 'How much does a bathroom renovation cost in Sydney?',
    answer:
      'A bathroom renovation with Elite Touch starts from $18,000 for a small bathroom (about 1.5 × 1.8 × 2.4 m, our Basic package), from $25,000 for a mid-size bathroom (Standard), or from $30,000 for a larger, fully-specified bathroom (Premium). Every figure is a starting price - you get a fixed-scope written quote after a free on-site measure.',
    link: {
      href: '/packages/',
      label: 'Compare the Basic, Standard and Premium packages',
    },
  },
  {
    question: 'Do you provide a fixed quote or just an estimate?',
    answer:
      'You receive a fixed-scope written quote before work begins. It sets out what is included, what is not included, and what changes would need approval, so you are not relying on a rough verbal estimate.',
    link: {
      href: '/packages/',
      label: 'See what the package scopes include',
    },
  },
  {
    question: 'Is the waterproofing certified?',
    answer:
      'Yes. Every bathroom is waterproofed to AS 3740, with primer plus two coats, and a compliance certificate is supplied for the waterproofing work.',
    link: {
      href: '/services/bathroom-renovations/',
      label: 'Read about the bathroom renovation process',
    },
  },
  {
    question: 'How long does a bathroom renovation take?',
    answer:
      'Most full renovations on the same footprint take 3–4 weeks. A premium build with natural stone and custom joinery takes 5–6 weeks, and a reconfiguration that moves walls or fixture positions takes 5–7 weeks. You get your on-site program in writing before work starts, not a verbal estimate.',
    link: {
      href: '/services/bathroom-renovations/',
      label: 'See the full bathroom renovation process',
    },
  },
  {
    question: 'Are you licensed and insured?',
    answer: `Yes. Elite Touch Renovations works under NSW Builder Licence ${businessInfo.builderLicence}, held by ${businessInfo.builderLicenceHolder}. The business carries Public Liability ${businessInfo.insurance.publicLiability}, Workers Compensation through ${businessInfo.insurance.workersCompensation}, and HBCF certificates are issued for applicable residential projects.`,
    link: {
      href: '/about-us/',
      label: 'Check our licences and protections',
    },
  },
  {
    question: 'Can you renovate a bathroom in a strata apartment?',
    answer:
      'Yes. Apartment and strata bathroom renovations can involve owners corporation approval, building access rules, lift protection, working-hour limits and extra paperwork. Ask your strata manager what applies before work starts, then give those rules to us so the written scope reflects the building.',
    link: {
      href: '/blog/strata-bathroom-renovation-sydney/',
      label: 'Read the strata bathroom renovation guide',
    },
  },
  {
    question: 'What warranty do you provide?',
    answer:
      'Elite Touch Renovations provides a 10-year workmanship warranty. Read the warranty as written in your agreement and ask what is covered before work begins, because product and third-party fitting warranties are separate from workmanship.',
    link: {
      href: '/blog/bathroom-renovation-warranty-guide/',
      label: 'Read the bathroom renovation warranty guide',
    },
  },
  {
    question: 'Do you offer a free on-site measure?',
    answer:
      'Yes. The on-site measure is free across Sydney. We inspect and measure the room, talk through the scope and then prepare a fixed-scope written quote so the price is tied to the actual bathroom, not only photos or a phone call.',
    link: {
      href: '/contact-us/',
      label: 'Book a free on-site measure',
    },
  },
  {
    question: 'Will one team manage the trades?',
    answer:
      'Yes. We run the bathroom renovation as one managed project: strip-out, plumbing and electrical preparation, waterproofing, tiling, fit-off and final clean. You do not have to schedule each trade yourself.',
    link: {
      href: '/about-us/',
      label: 'Meet the Dawood family',
    },
  },
  {
    question: 'What happens if you find a problem after demolition starts?',
    answer:
      'Older bathrooms can reveal rot, non-compliant plumbing or asbestos after strip-out. We inspect before quoting to reduce surprises, and if something hidden appears, the issue, cost and timing effect are discussed before extra work proceeds.',
    link: {
      href: '/blog/bathroom-renovation-hidden-costs-sydney/',
      label: 'Read about hidden bathroom renovation costs',
    },
  },
  {
    question: 'Which areas of Sydney do you cover?',
    answer:
      'We cover all of Sydney. Most of our work is in family homes, and we take on both residential and commercial bathrooms. Our area pages cover the parts of Sydney where we have real, photographed local projects, and the free on-site measure is available anywhere across the Sydney metro area.',
    link: {
      href: '/services/bathroom-renovations/',
      label: 'Bathroom renovations across Sydney',
    },
  },
] as const

/* The hero photograph (#138). Every ETR project photo arrived as a WhatsApp copy; the largest
   landscape frames are ~1,350px, so a full-bleed hero at 1440px upscales a 1,125px photo by 1.28×
   and it reads soft. `design/visual-budgets.json` allows 1.15×. Until the owner's originals arrive
   (#141), the hero uses the sharpest whole-room frame we have — Artarmon's full room, 1348×995,
   which is 1.07× at 1440 and still shows a whole bathroom rather than one fixture (D-174). D-175's
   Hornsby frame comes back when #141 supplies it at 2,400px or wider. */
const heroProject = projects.find((p) => p.slug === 'artarmon-bathroom')!
const heroImage = heroProject.images[0]

/* Then / now: The Rocks has a genuine matched before/after pair (D-160).
   The approved files and facts come from lib/projects.ts. The pair is shown
   statically: the before photo was taken from a different spot and is B&W. */
const theRocks = projectBySlug('the-rocks-bathroom')!
const theRocksBefore = theRocks.images.find((image) => image.src.endsWith('/before.webp'))!
const theRocksAfter = theRocks.images.find((image) =>
  image.src.endsWith('/shower-window-tub-wide.webp'),
)!

/* Services photo: a real ensuite, named in its caption so it never reads as
   a photo of every service (there are no approved powder-room or laundry
   photos yet). */
const servicesProject = projectBySlug('hornsby-ensuite')!
const servicesImage = servicesProject.images[0]


/* #140: a fourth documented project for the proof band. */
const proofProject = projectBySlug('randwick-bathroom')!

export default function HomePage() {
  /* The hero no longer carries a review card (D-174); the first featured review
     is skipped so the section below keeps showing the same one as before. */
  const [, secondReview] = featuredReviews(2)

  return (
    <>
      <SchemaGraph
        path="/"
        name="Sydney Bathroom Renovations"
        description="Sydney bathroom, ensuite, powder room and bathroom-laundry renovations by the Dawood family."
        faqs={HOME_FAQS}
        primaryImage={heroImage}
      />

      {/* ---------------- Hero ----------------
          Full-bleed proof photo, held to the viewport below the sticky header.
          Two clear actions: the measure CTA and the services link. The room
          choice now lives in the form and planner; the header keeps the call. */}
      <section className={`et-hero et-hero-backdrop ${styles.heroSection}`}>
        <div className={styles.heroMedia}>
          {/* LCP candidate: eager + high priority. This is our own, attributed
              project photo; the scrim is static so the image is visible immediately. */}
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            sizes="100vw"
            priority
            fetchPriority="high"
            className={styles.heroImage}
          />
        </div>
        <div
          className={`et-hero-backdrop-scrim ${styles.heroScrim}`}
          aria-hidden="true"
        />

        <p className={`et-hero-backdrop-credit ${styles.heroCaption}`}>
          {heroProject.name} ·{' '}
          <Link
            href={`/gallery/${heroProject.slug}/`}
            className="et-link"
            data-heatmap-label={`Project - ${heroProject.name} - home hero`}
          >
            See this project
          </Link>
        </p>

        <div className={`et-container ${styles.heroContainer}`}>
          <div className={styles.hero}>
            <div className={`et-stack ${styles.heroIntro}`}>
              <h1 className="et-display et-measure-tight">
                Bathroom renovations near you in Sydney.
              </h1>

              <p className="et-lead et-measure">
                We measure on site, then put the work and price in writing for your
                new bathroom.
              </p>
            </div>

            <div className={`et-stack ${styles.heroAct}`}>
              <GoogleRating compact />
              <div className="et-hero-cta">
                <Link
                  href="#enquiry-form"
                  className="et-btn et-btn-lg et-btn-primary et-btn-block-mobile"
                  data-heatmap-label="Book a free on-site measure - home hero"
                >
                  Book a free on-site measure
                </Link>
                <Link
                  href="/services/"
                  className="et-btn et-btn-lg et-btn-secondary et-btn-block-mobile"
                  data-heatmap-label="See our services - home hero"
                >
                  See our services
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* #160: the quote, warranty and family facts D-175 kept in the hero now run along the card's
            bottom edge with three more site-stated facts. Licence and AS 3740 stay out of the hero
            (D-174); they are in the footer, About page, FAQ and schema. */}
        <TrustMarquee className={styles.heroMarquee} />
      </section>

      {/* ---------------- Then / now ----------------
          A real matched pair from The Rocks. The pair is static and
          server-rendered; the before photo is labelled as supplied (B&W and
          taken from a different spot). No pointer-following effect. */}
      <section className="et-section et-section--feature et-band-canvas" aria-labelledby="then-now-heading">
        <div className="et-container">
          <div className={styles.thenNow}>
            <div className={`et-stack ${styles.thenNowCopy}`}>
              <p className="et-caption">
                {theRocks.suburb} · {theRocks.service}
              </p>
              <h2 id="then-now-heading" className="et-h2 et-measure-tight">
                <span className="et-voice-setup">The same leadlight window,</span>{' '}
                <span className="et-voice-payoff">before and after.</span>
              </h2>
              <p className="et-lead et-measure">{theRocks.blurb}</p>
            </div>

            <figure className={styles.thenNowPair}>
              <div className={styles.thenNowPhotos}>
                <div className={styles.thenNowPhoto}>
                  <div className={styles.thenNowFrame}>
                    <Image
                      src={theRocksBefore.src}
                      alt={theRocksBefore.alt}
                      width={theRocksBefore.width}
                      height={theRocksBefore.height}
                      sizes="(min-width: 1024px) 360px, (min-width: 768px) 480px, 100vw"
                    />
                  </div>
                  <p className={`et-caption ${styles.thenNowLabel}`}>Before</p>
                </div>
                <div className={styles.thenNowPhoto}>
                  <div className={styles.thenNowFrame}>
                    <Image
                      src={theRocksAfter.src}
                      alt={theRocksAfter.alt}
                      width={theRocksAfter.width}
                      height={theRocksAfter.height}
                      sizes="(min-width: 1024px) 360px, (min-width: 768px) 480px, 100vw"
                    />
                  </div>
                  <p className={`et-caption ${styles.thenNowLabel}`}>After</p>
                </div>
              </div>
              <figcaption className={`et-caption ${styles.thenNowNote}`}>
                The before photo was supplied in black and white and taken from a
                different spot.
              </figcaption>
            </figure>

            <div className={`et-stack ${styles.thenNowFacts}`}>
              <dl className={styles.ruled}>
                {/* Same labels and qualification as the gallery project page (#71). */}
                {theRocks.priceRange && (
                  <div>
                    <dt>Project budget</dt>
                    <dd>{theRocks.priceRange}</dd>
                  </div>
                )}
                {theRocks.weeksOnSite && (
                  <div>
                    <dt>Time on site</dt>
                    <dd>{theRocks.weeksOnSite} weeks</dd>
                  </div>
                )}
                <div>
                  {/* Only the year is recorded, so it reads "Completed by", as on the project page. */}
                  <dt>Completed by</dt>
                  <dd>{theRocks.completedByYear ?? 'Not recorded'}</dd>
                </div>
                <div>
                  <dt>Waterproofing</dt>
                  <dd>{businessInfo.standards.waterproofing} + certificate</dd>
                </div>
              </dl>
              {theRocks.priceRange && (
                <p className="et-body et-measure" style={{ color: 'var(--et-text-secondary)' }}>
                  This was the budget for this completed project. Your price is
                  firm after a free on-site measure and is set out in a
                  fixed-scope written quote.
                </p>
              )}
              <p className="et-body">
                <Link
                  href={`/gallery/${theRocks.slug}/`}
                  className="et-link"
                  data-heatmap-label={`Project - ${theRocks.name} - home`}
                >
                  See all photos of this bathroom
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Packages ----------------
          #160 / D-207: the reel's option switcher, with Elite Touch's own published packages. It
          replaces the "three questions" panel, whose three answers are all in the FAQ below. */}
      <section className="et-section et-band-surface" aria-labelledby="packages-heading">
        <div className="et-container">
          <div className={`et-stack ${styles.packagesIntro}`}>
            <h2 id="packages-heading" className="et-h2 et-measure-tight">
              <span className="et-voice-setup">Three packages,</span>{' '}
              <span className="et-voice-payoff">each priced to a room size.</span>
            </h2>
            <p className="et-lead et-measure">
              Pick one to see the room it is priced against and what it includes.
            </p>
          </div>
          <PackageSwitcher views={PACKAGE_VIEWS} />
        </div>
      </section>

      {/* ---------------- Services ----------------
          A real photo beside a ruled list: the services are links, so each row
          is clickable, but they are rows, not four look-alike cards (F6). */}
      <section className="et-section et-section--feature et-band-surface">
        <div className="et-container">
          <div className={styles.services}>
            <figure className={styles.servicesPhoto}>
              {/* The photo sits to the RIGHT of the service list on desktop, so
                  its left edge is the shared one and gets the fade (D-170). */}
              <div className="et-image-fade" data-fade="left">
                <Image
                  src={servicesImage.src}
                  alt={servicesImage.alt}
                  width={servicesImage.width}
                  height={servicesImage.height}
                  sizes="(min-width: 1280px) 472px, (min-width: 1024px) 37vw, 100vw"
                />
              </div>
              <figcaption className={styles.caption}>
                {servicesProject.name} ·{' '}
                <Link
                  href={`/gallery/${servicesProject.slug}/`}
                  className="et-link"
                  data-heatmap-label={`Project - ${servicesProject.name} - home`}
                >
                  See this project
                </Link>
              </figcaption>
            </figure>

            <div>
              <h2 className="et-h2 et-measure-tight">
                <span className="et-voice-setup">Four services.</span>{' '}
                <span className="et-voice-payoff">Wet areas are all we do.</span>
              </h2>
              <p className="et-lead et-measure" style={{ marginTop: 'var(--et-space-5)' }}>
                We are not a general building company that also does bathrooms.
                Every job we take is a wet area, which is why the waterproofing and
                the tile setout are the parts we are hardest on.
              </p>

              <ul className={styles.serviceList}>
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}/`}
                      className={styles.serviceRow}
                      data-heatmap-label={`Service - ${service.title} - home`}
                    >
                      <h3 className="et-h4">{service.title}</h3>
                      <p className="et-body">{service.summary}</p>
                      <span className={styles.serviceArrow} aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Process ---------------- */}
      <section className="et-section et-band-canvas">
        <div className="et-container">
          <div className="et-stack">
            <h2 className="et-h2 et-measure-tight">
              <span className="et-voice-setup">Know what happens</span>{' '}
              <span className="et-voice-payoff">before the bathroom comes out.</span>
            </h2>
            <p className="et-lead et-measure">
              You will know the sequence, what each stage covers and when the room
              will be out of action. We manage the trades and keep the agreed
              scope in one place from the measure to the final clean.
            </p>
          </div>

          <div className={styles.process}>
            <div className="et-process-track">
              {PROCESS.map((item) => (
                <div key={item.step} className="et-step">
                  <span className="et-icon-tile" aria-hidden="true">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="et-h4">{item.title}</h3>
                    <p
                      className="et-body et-measure"
                      style={{
                        marginTop: 'var(--et-space-2)',
                        color: 'var(--et-text-secondary)',
                      }}
                    >
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* The owner-confirmed build durations (D-75), from businessInfo. */}
            <div>
              <h3 className="et-h4">How long the room is out of action</h3>
              <dl className={styles.durations} style={{ marginTop: 'var(--et-space-4)' }}>
                {businessInfo.buildDurations.map((duration) => (
                  <div key={duration.label}>
                    <dt>
                      {duration.label}
                      <span>{duration.detail}</span>
                    </dt>
                    <dd>{duration.weeks}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <WorkStrip
        title="Recent Sydney bathrooms"
        intro="Our own photographs of finished work, with the suburb each job was in."
        band="surface"
      />

      {/* ---------------- Proof ---------------- */}
      <section className="et-section et-section--feature et-band-ink">
        <div className="et-container et-stack">
          <div className="et-grid et-grid-2 et-grid-align-center">
            <div className="et-stack">
            <h2 className="et-h2 et-measure-tight">
              <span className="et-voice-setup">What customers notice</span>{' '}
              <span className="et-voice-payoff">while we are in the house.</span>
            </h2>
            <p className="et-lead et-measure">
              Customers often mention clear updates, care in the home and
              attention to detail. They are the parts of the job you actually
              live through.
            </p>

            </div>
            <figure style={{ margin: 0 }}>
              <div className="et-photo-frame">
                <Image
                  src={proofProject.images[0].src}
                  alt={proofProject.images[0].alt}
                  width={proofProject.images[0].width}
                  height={proofProject.images[0].height}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  loading="lazy"
                />
              </div>
              <figcaption className="et-caption">
                {proofProject.name} ·{" "}
                <Link
                  href={`/gallery/${proofProject.slug}/`}
                  className="et-link"
                  data-heatmap-label={`Project - ${proofProject.name} - home`}
                >
                  See this project
                </Link>
              </figcaption>
            </figure>
          </div>

          <div
            className="et-grid et-grid-2"
            style={{ marginTop: 'var(--et-space-8)' }}
          >
            <figure className="et-card et-card-dark">
              <blockquote className="et-quote">
                <p>{formatReviewBody(secondReview.body)}</p>
              </blockquote>
              <figcaption className="et-quote-author">
                By {secondReview.author}
              </figcaption>
            </figure>

            <div className="et-card et-card-dark">
              <h3 className="et-h4">What keeps the job controlled</h3>
              <ul
                className="et-checklist"
                style={{ marginTop: 'var(--et-space-5)' }}
              >
                <li>Fixed-scope written quotes, not verbal estimates</li>
                <li>
                  Waterproofing to {businessInfo.standards.waterproofing} -
                  primer plus two coats, certificate included
                </li>
                <li>Regular updates by phone and SMS while the job runs</li>
                <li>Floor protection, drop sheets, and a clean site each day</li>
                <li>Final clean before handover</li>
                <li>
                  {businessInfo.workmanshipWarrantyYears}-year workmanship
                  warranty
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The ruled area list follows the review band and photo-led work strip,
          giving this coverage section a distinct composition (checklist §4). */}
      <AreasServedLinks
        title="Sydney regions and the suburbs we cover"
        intro="We work across Sydney and offer a free on-site measure throughout the metro area. See our work and bathroom renovation details for your area."
        band="canvas"
      />

      <ProjectPhotoBand band="surface" caption="Recent work" />

      {/* ---------------- FAQ ---------------- */}
      <section className="et-section et-section--tight et-band-surface">
        <div className="et-container">
          <h2 className="et-h2 et-measure-tight">
            <span className="et-voice-setup">Frequently asked questions</span>{' '}
            <span className="et-voice-payoff">about bathroom renovations in Sydney</span>
          </h2>
          {/* #160: the shared numbered FAQ cards. <details> keeps every answer in the server HTML for
              the FAQPage schema; the follow-on links are outside the schema text. */}
          <div className={styles.faqList}>
            <FaqList items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* ---------------- Plan as you answer ----------------
          #160 / D-207: the reels' quiz whose picture builds as you answer. Its answers go straight into
          the enquiry form below (room, start timing and a size line in the optional message). */}
      <section className="et-section et-band-canvas" aria-labelledby="planner-heading">
        <div className="et-container">
          <div className={`et-stack ${styles.packagesIntro}`}>
            <h2 id="planner-heading" className="et-h2 et-measure-tight">
              <span className="et-voice-setup">Plan your bathroom</span>{' '}
              <span className="et-voice-payoff">as you answer.</span>
            </h2>
            <p className="et-lead et-measure">
              Three taps. The drawing fills in as you go, and your answers carry into the form.
            </p>
          </div>
          <BathroomPlanner rooms={PLANNER_ROOMS} />
        </div>
      </section>

      <ContactSection />
    </>
  )
}
