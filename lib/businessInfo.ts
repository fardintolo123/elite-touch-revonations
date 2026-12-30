/**
 * THE single source of truth for business facts.
 *
 * Rules that bind this file (CLAUDE.md → Business Rules, DECISIONS.md D-04/D-07/D-19):
 *
 *  - Never let a business fact live only in JSX, only in a doc, or only in a
 *    conversation. It lives here, and pages import it.
 *  - The licence number, phone, AS 3740 and "family-run since 2022" are
 *    load-bearing legal/trust signals. Reproduce exactly. Never approximate.
 *  - Anything not yet supplied by the owner is `null` with a note. A `null`
 *    here must render as *nothing on the page* — never as a guess, a
 *    placeholder, or a competitor's value.
 *
 * PROVENANCE: values marked "(issue #2)" come from the owner's own page-copy
 * PDFs attached to GitHub issue #2, now preserved verbatim in
 * `docs/source-copy/`. Conflicts between those PDFs and this file are listed in
 * `docs/ISSUE_FINDINGS.md` — read it before changing anything marked ⚠️.
 */

export const businessInfo = {
  name: 'Elite Touch Renovations',
  shortName: 'ETR',
  legalName: 'Elite Touch Renovations Pty Ltd',

  /**
   * RESOLVED 2026-08-19 — owner answered "2022" directly when asked
   * "Founded 2022 or 2023?". This overrides D-04's earlier 2023 and the
   * About PDF's contradictory "Since 2023" line. Owner instruction is the
   * top of the source-of-truth hierarchy.
   */
  foundedYear: 2022,

  /** Canonical origin. Matches the host in the existing Yoast sitemaps. */
  siteUrl: 'https://www.elitetouchrenovations.au',

  /**
   * Schema-only entity fields.
   *
   * `geo` is a coarse Granville suburb point, not a street address and not a
   * walk-in office pin. Street address and postcode remain unknown and must not
   * be invented.
   */
  schema: {
    businessIdPath: '/#business',
    websiteIdPath: '/#website',
    logo: {
      path: '/brand/etr-mark.webp',
      width: 163,
      height: 160,
    },
    images: [
      '/images/projects/hunters-hill-bathroom/double-vanity-marble.webp',
      '/images/projects/the-rocks-bathroom/shower-window-tub-wide.webp',
      '/images/projects/artarmon-bathroom-ensuite/double-vanity-corner-window.webp',
    ],
    /**
     * Google accepts a short text price band. Use `$$$` rather than a bare
     * dollar figure so schema does not detach the published package prices from
     * their required room-size basis (D-07).
     */
    priceRange: '$$$',
    geo: {
      latitude: -33.83611,
      longitude: 151.00722,
    },
  },

  /** Authoritative public sources for checkable regulatory and industry claims. */
  authorities: {
    nswLicenceRegister: 'https://verify.licence.nsw.gov.au/home/Trades',
    nswHomeBuildingContracts:
      'https://www.nsw.gov.au/housing-and-construction/building-or-renovating-a-home/preparing/contracts',
    nccWetAreas:
      'https://ncc.abcb.gov.au/editions/ncc-2022/adopted/volume-one/f-health-and-amenity/26-waterproofing-and-water-resistance-requirements-building-elements-wet-areas',
    as3740: 'https://www.abcb.gov.au/ncc-navigator/waterproofing-houses',
    hiaMembers: 'https://hia.com.au/hia-community/our-members',
    wels: 'https://www.waterrating.gov.au/about',
  },

  /** NSW Builder Licence, held by Omar Dawood (issue #2). Legally significant — D-04. */
  builderLicence: '475204C',
  builderLicenceHolder: 'Omar Dawood',

  /** (issue #2) — stated identically in the About and Bathroom service PDFs. */
  abn: '92 679 016 721',
  acn: '679 016 721',

  phone: {
    /** Exactly as the owner writes it, and as it must appear on the page. */
    display: '0411 752 334',
    /** Same number in international format for schema. */
    e164: '+61411752334',
    /** E.164 for the tel: href. Same number, dial-safe format. */
    href: 'tel:+61411752334',
    contact: 'Omar',
  },

  /** Second listed number (issue #2). Not currently surfaced on the site. */
  secondaryPhone: {
    display: '0423 305 852',
    href: 'tel:+61423305852',
    contact: 'Mohammed',
  },

  email: {
    /**
     * RESOLVED 2026-08-19 — owner answered "Info@elitetouchrenovations.au"
     * when asked which address to use on the site. Published as the primary.
     * Lowercased for the mailto: — addresses are case-insensitive in the
     * local part in practice, and lowercase avoids looking like a typo.
     */
    primary: 'info@elitetouchrenovations.au',
    /** Kept on file; no longer shown on the site. */
    legacyGmail: 'Elitetouchrenovations@gmail.com',
  },

  /** (issue #2) "Office Address: Granville, NSW (By Appointment)" */
  address: {
    suburb: 'Granville',
    state: 'NSW',
    country: 'AU',
    note: 'By appointment',
    /** Street address and postcode were never supplied. */
    street: null,
    postcode: null,
  },

  /** Owner confirmed the existing GBP hours on 2026-12-29; supersedes issue #2's hours. */
  hours: [
    {
      days: 'Monday – Friday',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      open: '7:00am',
      close: '7:00pm',
    },
    { days: 'Saturday', dayOfWeek: ['Saturday'], open: '7:00am', close: '5:00pm' },
    { days: 'Sunday', dayOfWeek: ['Sunday'], open: '9:00am', close: '5:00pm' },
  ],

  serviceArea: {
    city: 'Sydney',
    state: 'NSW',
    country: 'AU',
    /**
     * RESOLVED 2026-08-19 (D-63) — owner: "we work all over Sydney but we
     * prefer some areas over others". Coverage is Sydney-wide.
     * ⚠️ This is a COVERAGE claim, not a site-structure change. Which suburbs
     * get their own page is still governed by D-10 and the volume evidence in
     * docs/BATHROOM_SITE_STRUCTURE.md.
     */
    coverage: 'across Sydney',
  },

  /**
   * RESOLVED 2026-08-19 (D-67) — owner answered "yes" to "Do you do commercial
   * work?".
   *
   * ⚠️ Scope discipline still applies. This widens the CLIENT TYPE, not the
   * service list: the four services in `services` below are unchanged (D-01).
   * The wording used on the site is the owner's own from the About PDF —
   * "residential and commercial, with most of our work focused on family
   * homes" — which is accurate and appropriately hedged.
   *
   * Do NOT extrapolate from this into commercial-specific compliance claims
   * (accessible/DDA bathrooms to AS 1428, strata programs, end-of-trip
   * facilities). Those are different obligations and none of them is evidenced.
   */
  clientTypes: {
    residential: true,
    commercial: true,
    emphasis: 'most of our work is family homes',
  },

  standards: {
    waterproofing: 'AS 3740',
    /** The service PDFs cite the dated version specifically (issue #2). */
    waterproofingDated: 'AS 3740-2021',
    note: 'Waterproofing is performed within a renovation, to AS 3740, with a certificate. It is not sold as a standalone service (DECISIONS.md D-02).',
    /** Full list from the About + Bathroom service PDFs (issue #2). */
    full: [
      {
        code: 'AS 3740-2021',
        what: 'Wet-area waterproofing',
        authorityKey: 'as3740',
      },
      { code: 'AS 4858', what: 'Waterproofing membranes' },
      { code: 'AS/NZS 3500', what: 'Plumbing and drainage' },
      { code: 'AS/NZS 3000', what: 'Electrical wiring rules' },
      { code: 'AS 1288 / AS/NZS 2208', what: 'Glazing and safety glass' },
      { code: 'AS 4586', what: 'Slip resistance for wet-area floor tiles' },
      {
        code: 'WELS',
        what: 'Water-efficient tapware and fixtures',
        authorityKey: 'wels',
      },
    ],
  },

  /** (issue #2) — all stated in the About PDF's "Credentials and protections". */
  insurance: {
    publicLiability: '$20 million',
    workersCompensation: 'Allianz',
    homeBuildingCompensation:
      'HBCF certificates issued for all applicable residential projects',
    memberships: ['Housing Industry Association (HIA)'],
    contract: 'HIA fixed-price renovation contract',
  },

  /**
   * RESOLVED 2026-08-19 — D-19 / K2b is CLOSED. Asked directly
   * "What's your workmanship warranty?", the owner answered "10 year's warranty".
   * That is an owner statement about ETR's own workmanship, distinct from the
   * "10-year warranty from our trusted supplier" in the Action Items PDF, which
   * was a product warranty on fittings.
   * ⚠️ This is a CONTRACTUAL claim on a licensed builder's site. It may be
   * stated as written and must never be embellished — no "lifetime", no
   * "fully guaranteed", no extending it to fittings or third-party products.
   */
  workmanshipWarrantyYears: 10,

  offer: {
    primaryCta: 'Book a free on-site measure',
    secondaryCta: 'Call 0411 752 334',
    measure: 'Free on-site measure across Sydney',
    quotes: 'Fixed-scope written quotes',
    /** (issue #2) Bathroom service PDF. */
    deposit: '30% deposit',
    paymentSchedule: '30% / 40% / 30% progressive schedule',
  },

  /**
   * Owner-supplied package revision date. Rendered on `/packages/` as a
   * freshness signal and a stale-price guard. This changes only when the
   * package content is genuinely reviewed or changed.
   */
  packagePricingUpdated: '2026-08-19',

  /**
   * "Last updated" date shown on `/privacy/` and `/terms/`. A real content
   * date — bump it ONLY when the wording of those pages actually changes
   * (e.g. a new data processor, a change to what the form collects), never on
   * a routine deploy. Same discipline as `packagePricingUpdated` and the
   * sitemap `lastModified` rule.
   */
  legalPagesUpdated: '2026-10-29',

  /**
   * "Last updated" date shown on `/privacy/` only. Updated 2026-12-23 for the
   * analytics consent gate and the first-party heatmap disclosure. The terms
   * page keeps its own `legalPagesUpdated` date.
   */
  privacyUpdated: '2026-12-23',

  /**
   * RESOLVED 2026-08-19 (D-75) — settles the two conflicting durations.
   *
   * OWNER-CORRECTED 2026-08-20: a standard full renovation is **3–4 weeks**,
   * not the 3–5 the service PDF stated. The owner knows how long their own
   * jobs run; that supersedes both PDFs for this row.
   * The breakdown-by-job-type structure is kept, because a single flat figure
   * would be a promise ETR breaks on any job that moves walls.
   *
   * It is also corroborated: the documented Artarmon project ran TWO wet areas
   * in four weeks, which is consistent with 3–5 for a single full renovation
   * and not with 2–4 as a universal figure.
   *
   * ⚠️ The service PDF also priced a "Refresh package" at 1–2 weeks. That is a
   * FIFTH service D-01 does not confirm, so it is deliberately omitted here.
   * Do not add it back without owner sign-off.
   *
   * ⚠️ These are on-site programs, and they are a customer promise. The reviews
   * repeatedly praise ETR for finishing on time — that reputation is the asset
   * being protected by quoting the honest range rather than the flattering one.
   */
  buildDurations: [
    {
      label: 'Full renovation',
      detail: 'same footprint, everything new',
      weeks: '3–4 weeks',
    },
    {
      label: 'Premium build',
      detail: 'natural stone, custom joinery, complex glazing',
      weeks: '5–6 weeks',
    },
    {
      label: 'Reconfigure',
      detail: 'walls or fixture positions move',
      weeks: '5–7 weeks',
    },
  ],

  /**
   * ⚠️ FOUR family members, not three. DECISIONS.md D-37 recorded three
   * (Omar, Adam, Farah) — that is now known to be incomplete. The About PDF
   * names four and the Home PDF says "The four Dawoods".
   * Roles here are the PDF's, which also differ from what D-37 recorded:
   * Omar is the licensed builder and founder, not a Projects Manager.
   * Adam is the father; Omar, Farah and Mohammed are the next generation.
   */
  principals: [
    {
      name: 'Omar Dawood',
      role: 'Licensed Builder & Civil Engineer',
      detail:
        'Founder. Background in civil engineering and construction management, including home, commercial and government maintenance projects for Homes NSW. Leads project planning, talks with clients, and keeps the job on track.',
    },
    {
      name: 'Adam Dawood',
      role: 'Licensed Tiler & Projects Manager',
      detail:
        'More than 25 years in the construction industry. Runs site operations, project sequencing and quality control.',
    },
    {
      name: 'Farah Dawood',
      role: 'Architectural Designer',
      detail:
        "Master's degree in Architecture from the University of Technology Sydney, with industry experience at SJB. Leads layout, finishes and material choices.",
    },
    {
      name: 'Mohammed Dawood',
      role: 'Assistant Project Manager',
      detail:
        'Graduate Certificate in Construction Project Management. Helps schedule work, coordinate the site and talk with clients.',
    },
  ],

  /**
   * Google Business Profile. The rating/count were live-checked on 2026-12-07
   * from the public HomeDone "Top 100 Bathroom Renovators In NSW" listing
   * (updated November 2026): 5.0 from 20 reviews. The earlier figure was 5.0
   * from 19, read on 2026-09-04 from the ProvenExpert profile that mirrors
   * Google Maps. The canonical profile link remains the owner-supplied
   * share.google URL. These are Google-only reputation figures, separate from
   * the 19 verbatim testimonials in Customer Reviews.md.
   */
  googleBusinessProfile: {
    url: 'https://share.google/PLJDhhWBCrWAq6GVH',
    /**
     * Issue #129 / D-200 (2026-11-30): the canonical Google Maps listing, used
     * as the business node's `sameAs` value instead of the `share.google`
     * redirector.
     *
     * How it was verified, 2026-11-30, end to end in a real browser:
     * 1. Following `url` (curl, 2 redirects, 200) lands on a Google Search URL
     *    carrying `kgmid=/g/11w1wjf1yw` — Google's Knowledge Graph entity id.
     * 2. That entity was resolved to its Maps place page in a headless Chrome
     *    session (Google consent accepted; this machine is served `gl=NL`, so
     *    the server HTML carries no place data — the browser is required).
     *    The place URL was
     *    `https://www.google.com/maps/place/Elite+Touch+Renovations+Pty+Ltd/@-33.8375262,151.0033848,17z/data=!…!1s0x4a61f75db14fb24f:0x5d9448cf39ae7271…16s%2Fg%2F11w1wjf1yw`,
     *    H1 "Elite Touch Renovations Pty Ltd", address 86 Elizabeth St,
     *    Granville NSW 2142 — the public, unclaimed Granville listing D-197
     *    identified, and the same entity the short link points at.
     * 3. A Maps place URL's `?cid=` is the decimal form of the second hex in
     *    `!1s0x4a61f75db14fb24f:0x5d9448cf39ae7271`: 0x5d9448cf39ae7271 =
     *    6743094596943639153.
     * 4. `https://maps.google.com/?cid=6743094596943639153` was then re-opened
     *    in the same browser and returned the same place page, same kgmid
     *    (`16s%2Fg%2F11w1wjf1yw`) and same hex pair.
     *
     * ⚠️ Do not "tidy" this CID, and do not swap in a different listing's. A
     * wrong CID points `sameAs` at another business. A plain server-side fetch
     * of the cid URL 302s through Google's consent page; identity needs the
     * browser check above, not a status code.
     */
    mapsListingUrl: 'https://maps.google.com/?cid=6743094596943639153',
    /**
     * Issue #45 review-generation prompt. This deliberately uses the known
     * profile URL until the owner supplies a dedicated short review URL.
     * Use the same verified profile URL for the post-enquiry review prompt
     * until the owner supplies a dedicated short review URL.
     */
    reviewPromptUrl: 'https://share.google/PLJDhhWBCrWAq6GVH',
    ratingAtLastCheck: 5.0,
    reviewCountAtLastCheck: 20,
    verifiedLive: true,
    verifiedAt: '2026-12-07',
    verificationSource:
      'Public HomeDone "Top 100 Bathroom Renovators In NSW" listing (updated November 2026) showed 5.0 from 20 reviews, read 2026-12-07. Previous check (2026-09-04) read 5.0 from 19 on the ProvenExpert mirror.',
  },

  /**
   * RESOLVED 2026-08-19 — owner confirmed the tree planting is actually
   * running when asked "Is the Greenfleet tree-planting actually running?".
   * One tree per completed project, through Greenfleet.
   */
  sustainability: {
    partner: 'Greenfleet',
    partnerUrl: 'https://www.greenfleet.com.au',
    claim: 'We plant one tree for every project we complete, through Greenfleet.',
  },

  /** (issue #2) Used for `sameAs` in schema. */
  socialProfiles: {
    instagram: 'https://www.instagram.com/elitetouchrenovations/',
    facebook:
      'https://www.facebook.com/people/Elite-Touch-Renovations/100068012162691/',
    linkedin: 'https://www.linkedin.com/company/elite-touch-renovation-pty-ltd',
    youtube: 'https://www.youtube.com/@EliteTouchRenovations',
    tiktok: 'https://www.tiktok.com/@Elitetouchrenovation',
  },

  /**
   * STILL NOT SUPPLIED — do not invent, do not infer, do not copy a competitor's.
   */
  unknown: {
    /** Street address and postcode for the Granville office. */
    streetAddress: null,
  },
} as const

/**
 * The four services. This is the whole list (DECISIONS.md D-01).
 * Do not advertise kitchens, extensions, tiling-only, or standalone
 * waterproofing/leak repair. Competitor coverage is not a reason to claim a trade.
 *
 * `slug` values are the client's existing URL slugs, carried over from the
 * staging site so the 301s in next.config.ts land on a real page.
 */
export const services = [
  {
    slug: 'bathroom-renovations',
    title: 'Bathroom Renovations',
    /**
     * D-200 / issue #129 (2026-11-30). The HOMEPAGE owns "bathroom renovations
     * Sydney" (owner decision 2026-11-29, plan `plans/head-term-ownership-2026-11.md`).
     * Before this, the phrase sat in four titles/H1s — `/`, `/services/`, `/ai/`
     * and this hub — so Google rotated between them and showed the thin
     * `/services/` index at position 55 for the money search.
     *
     * This hub keeps the SERVICE intent ("full bathroom renovations") and stays
     * the parent of the location tree (D-71). It must never carry
     * "bathroom renovation(s) Sydney" as a phrase again, in the H1 or the
     * `<title>`; "Sydney" stays in the body copy, breadcrumbs and schema.
     */
    h1: 'Full bathroom renovations: process, prices and areas',
    /**
     * `<title>` override: the H1 above plus the " | Elite Touch Renovations"
     * template tail runs 79 chars, well past the 60-char guide limit
     * (`docs/SEO_AEO_GEO_CHECKLIST.md`). The short title still names the service
     * intent without re-claiming the homepage's head term.
     */
    metaTitle: 'Full Bathroom Renovations',
    updated: '2026-11-30',
    summary:
      'Full bathroom renovations in Sydney for awkward layouts, poor storage, worn finishes and ageing waterproofing, from strip-out to handover.',
    /**
     * Added 2026-09-04 per DECISIONS.md D-126 / issue #34. Sourced from the
     * owner-supplied `docs/source-copy/svc-bathroom.md` PDF, EXCEPT pricing and
     * duration: the PDF's own indicative dollar ranges ($25k–$60k) and "3–5
     * week" figure are superseded on this site by the package from-prices
     * (D-60/D-61) and the owner-corrected build durations (D-75) — never
     * reintroduce the PDF's numbers here.
     */
    about: {
      heading: 'What does a full bathroom renovation solve?',
      paragraphs: [
        'A full renovation is for a bathroom that no longer works as it should: the layout wastes space, storage spills into the room, fittings are worn, tiles are cracked or the old waterproofing is a concern. The room is stripped back so the underlying problems can be dealt with, not covered by new finishes.',
        'We manage demolition, plumbing, electrical work, waterproofing to AS 3740, tiling and fit-off as one job. You do not have to book each trade or work out who comes next.',
        'A small bathroom around 1.5 by 1.8 by 2.4 metres starts from $18,000 on our Basic package. Standard starts from $25,000 and Premium from $30,000. All three are starting prices tied to a stated room size.',
        'After the free on-site measure, your written quote sets out what is included, what is not and how hidden conditions will be handled before extra work goes ahead. Every job is carried out under NSW Builder Licence 475204C and has a 10-year workmanship warranty.',
      ],
    },
    faqs: [
      {
        question: 'What happens if ours is the only bathroom in the house?',
        answer:
          'We talk through a temporary plan before work starts, not partway through. If your bathroom is the only one in the home, the strip-out week is the most disruptive - dust, noise, no access to the room - so we plan the program, and any workaround, around that week specifically, and you know it before you sign.',
      },
      {
        question:
          'How do you make sure the finished bathroom works day to day, not just in photos?',
        answer:
          "That comes down to layout decisions made before pricing, not finishes chosen at the end. Our designer works out where towels, storage and everyday items actually go as part of the drawing, not as an afterthought - a bathroom with nowhere for a toothbrush is a layout problem, not a finishing one, and we fix that before the quote is written.",
      },
      {
        question: 'Do I need council approval for a bathroom renovation?',
        answer:
          'Most like-for-like renovations within the existing footprint do not need development consent. Renovations that move walls, change the outside of the house, or sit in a heritage conservation area may need approval, and heritage-listed properties almost always do. We check this at the on-site quote so you know before you sign, not after.',
      },
      {
        question:
          "What turns up in older Sydney homes that isn't in the original quote?",
        answer:
          'Rot, non-compliant plumbing and - in pre-1990 homes - asbestos are the three things strip-out most often uncovers. We allow a contingency in the quote and test for asbestos where required, so if something is found, how it is priced and handled is already agreed rather than a surprise mid-job.',
      },
      {
        question: 'Is waterproofing really that important?',
        answer:
          'It is the part of the build most likely to cause expensive damage if it fails - mould inside walls, rotted framing, water coming through to the ceiling below. We waterproof every bathroom to AS 3740, primer plus two coats, and issue a compliance certificate for the work.',
      },
    ],
  },
  {
    slug: 'ensuite-bathroom-renovations',
    title: 'Ensuite Renovations',
    h1: 'Ensuite Renovations Sydney',
    updated: '2026-09-20',
    summary:
      'Ensuite renovations in Sydney for small rooms where ventilation, storage and noise beside the bedroom need to be solved together.',
    /** Added 2026-09-04 per D-126 / issue #34, from `docs/source-copy/svc-ensuite.md`. */
    about: {
      heading: 'How do you make a small ensuite work?',
      paragraphs: [
        'An ensuite has to fit shower access, storage, ventilation and easy movement into a small room beside the bed. A poor layout is felt every morning; weak ventilation or noisy plumbing is felt every night.',
        'We settle the toilet position, shower clearance, storage and door swing before the scope is priced. Where the room is internal, mechanical ventilation matters. Where it shares a bedroom wall, the door, cistern position and wall build-up can help control noise.',
        'Pricing follows the same room-size packages as a main bathroom: from $18,000 on Basic, from $25,000 on Standard and from $30,000 on Premium. A full ensuite renovation runs three to four weeks on site.',
        'The final layout, inclusions and price are set out after the free on-site measure. Every job is carried out under NSW Builder Licence 475204C and has a 10-year workmanship warranty.',
      ],
    },
    faqs: [
      {
        question: 'How small can an ensuite be?',
        answer:
          'Functionally, a one-person ensuite can fit into around 2.5 square metres with careful planning - shower, basin and toilet. Most lived-in ensuites run three to seven square metres; below about 2.5 square metres the room starts to feel like a powder room with a shower added, and some of what makes an ensuite work gets lost.',
      },
      {
        question: 'Do ensuites need natural light?',
        answer:
          'No, but it helps. Most Sydney ensuites are internal and rely on mechanical ventilation and electric lighting. Where the roof allows it, a skylight is usually the easiest way to bring in daylight without giving up the privacy a window would cost.',
      },
      {
        question: 'How do you stop noise carrying into the bedroom?',
        answer:
          'With acoustic detailing, not luck: a solid-core door with sealed edges rather than a hollow one, a concealed in-wall cistern instead of a close-coupled toilet, keeping the toilet away from the bedhead wall where the layout allows, and soft-close hardware on drawers and doors.',
      },
      {
        question:
          'Can you renovate an ensuite without touching the main bathroom?',
        answer:
          'Yes. They are quoted and run as separate jobs unless you want them done together. Some households do the ensuite first because it is used daily, and come back for the main bathroom later - the packages and process are the same either way.',
      },
      {
        question: 'Should I put a bath in my ensuite?',
        answer:
          'For most households, no - most ensuites are too small to fit a bath without crowding the rest of the room, and the household bath usually stays in the main bathroom. Larger ensuites, from around 8 square metres, can carry a freestanding bath if that is what you want.',
      },
    ],
  },
  {
    slug: 'laundry-renovations',
    /**
     * The slug says "laundry" because that is the client's existing URL and it
     * carries whatever equity the old page earned. The SERVICE, per D-01, is
     * "bathroom AND laundry renovations" — two wet areas in one program.
     * ETR has not confirmed standalone laundry work, so the visible title,
     * H1 and copy must never advertise it as a laundry-only service.
    */
    title: 'Bathroom + Laundry Renovations',
    h1: 'Bathroom and Laundry Renovations Sydney',
    /**
     * `<title>` tag override (tech-audit M-5 / issue #21). `h1` + the
     * " | Elite Touch Renovations" template tail runs 65 chars — no phrasing
     * that keeps "Bathroom", "Laundry", "Renovations" AND "Sydney" spelled out
     * fits the 60-char guide limit (`docs/SEO_AEO_GEO_CHECKLIST.md`) without
     * inventing an abbreviation ("Reno") not used anywhere else on the site.
     * Reuses the existing `title` value rather than new copy; the H1, the
     * meta description and the breadcrumb schema on this page all still carry
     * "Sydney" — only the `<title>` tag itself drops it here.
     */
    metaTitle: 'Bathroom + Laundry Renovations',
    updated: '2026-09-20',
    summary:
      'Bathroom and laundry renovations planned as one program, with one trade sequence and one disruption to the home instead of two.',
    /**
     * Added 2026-09-04 per D-126 / issue #34, from
     * `docs/source-copy/svc-bath-laundry.md`. The PDF's own combined-program
     * timeline (4–6 weeks) describes TWO rooms, not the single-bathroom bands
     * in `businessInfo.buildDurations` (3–4 / 5–6 / 5–7, D-75) — showing both
     * on one page reads as a contradiction, so `hideBuildDurations` suppresses
     * the shared block here, same fix as D-107 on powder-room.
     */
    hideBuildDurations: true,
    about: {
      heading: 'Why renovate the bathroom and laundry together?',
      paragraphs: [
        'Booking the rooms as separate jobs means two rounds of demolition, deliveries, trades and clean-up. Running them as one project lets the plumbing, electrical work, waterproofing and tiling follow one plan.',
        'At the on-site measure, we work out whether the rooms should run together or one after the other so a wet area can stay usable where the layout allows. The written scope names the sequence before work starts.',
        'Each room is priced against the same Basic, Standard and Premium room-size packages as a standalone bathroom, starting from $18,000 on Basic. Most combined programs run four to six weeks, depending on whether the rooms are next to each other or in different parts of the home.',
        'Both rooms are waterproofed to AS 3740 and certified separately. Every job is carried out under NSW Builder Licence 475204C and has a 10-year workmanship warranty.',
      ],
    },
    additionalSections: [
      {
        heading: 'Where do we plan bathroom and laundry renovations in Sydney?',
        paragraphs: [
          'We plan bathroom-and-laundry projects across Sydney. That includes the Hills District (Kellyville and Castle Hill), North Shore (Killara and Wahroonga), Inner West (Balmain) and Eastern Suburbs.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you renovate a bathroom and laundry together in Kellyville?',
        answer:
          'Yes. We plan the bathroom and laundry as one project. At the free on-site measure, we work out whether the rooms should run together or one after the other, then record the sequence in the written scope.',
      },
      {
        question: 'Can the bathroom and laundry be done at different times?',
        answer:
          "Yes, if you'd rather sequence them than run them in parallel. That is one advantage of booking them as a single project - you can keep one room usable while the other is offline, then swap, rather than losing both wet areas in the house at once.",
      },
      {
        question: 'Is a combined job cheaper than two separate renovations?',
        answer:
          'Usually, yes. One mobilisation, one demolition window and one waterproofing inspection trail instead of two save real money and time compared with running the same work as two projects months apart - the exact saving depends on the layout and how much plumbing the two rooms share.',
      },
      {
        question: 'Does my washing machine need its own water supply?',
        answer:
          'No. It connects to dedicated washer taps with isolation valves, off the same hot and cold supply as the rest of the wet area, installed and certified by a licensed plumber to AS/NZS 3500.',
      },
      {
        question:
          'Does laundry waterproofing have to meet the same standard as a bathroom?',
        answer:
          'Yes. Under AS 3740, any room with a floor waste and a water supply is a wet area - which almost every laundry is - so the membrane requirements and certification are the same as for a bathroom.',
      },
      {
        question:
          'What is the typical timeline for a combined bathroom-and-laundry project?',
        answer:
          'Four to six weeks on site for most Sydney homes. Adjacent rooms sharing a wall are quicker and cheaper to renovate together; rooms in different parts of the house take longer because the trades are managing two work fronts.',
      },
    ],
  },
  {
    slug: 'powder-room-renovations',
    title: 'Powder Room Renovations',
    h1: 'Powder Room Renovations Sydney',
    updated: '2026-09-20',
    summary:
      'Powder room renovations for tight layouts where the door swing, basin, toilet and tile setout must work within a small footprint.',
    /**
     * Sourced verbatim/paraphrased from `docs/source-copy/svc-powder.md`
     * (owner-supplied PDF, GitHub issue #2) — never invented. Added
     * 2026-08-27 per DECISIONS.md D-107: real GKP-confirmed demand exists
     * for "small bathroom renovation sydney" (100–1K/mo, High competition —
     * docs/BATHROOM_SITE_STRUCTURE.md), and powder room is the one
     * confirmed ETR service that genuinely is a small bathroom. This is an
     * IMPROVE of the existing page, not a new blog post.
     */
    about: {
      heading: 'What do toilet renovations in Sydney cover?',
      paragraphs: [
        'A powder room is usually 1.5–3 square metres, with a toilet and hand basin. In that footprint, a poor door swing, an oversized basin or a tight toilet clearance can make the whole room awkward to use.',
        'We set out the fixtures and tiles around the real room before the scope is fixed. If the room has a floor waste and water supply, its floor still needs compliant waterproofing even though there is no shower.',
        'The free on-site measure confirms the layout, what can stay and what needs to be rebuilt. You then receive the inclusions and price in writing before work starts. Every job is carried out under NSW Builder Licence 475204C and has a 10-year workmanship warranty.',
      ],
    },
    /**
     * Suppress the shared `businessInfo.buildDurations` block on this page only.
     *
     * That block is "3–4 weeks / 5–6 / 5–7", owner-corrected for a full BATHROOM
     * renovation (D-75). A powder room is not that job, and showing those weeks
     * here directly contradicts this page's own FAQ ("a full renovation … around
     * seven working days"). The FAQ carries the accurate, D-107-sourced timeline,
     * so the generic weeks widget is dropped rather than shown with a wrong
     * number. Do NOT replace it with invented powder-room week/day figures — if a
     * per-service duration is wanted here, it needs an owner figure first.
     * (blog-analyze finding F-1, 2026-09-01; the completed working plan is retained in git history.)
     */
    hideBuildDurations: true,
    faqs: [
      {
        question: 'Can you renovate just the toilet room?',
        answer:
          'Yes, if you mean a powder room with a toilet and hand basin, usually 1.5–3 square metres. We confirm the layout and scope at a free on-site measure, then set out the work in a written quote.',
      },
      {
        question: 'What is the smallest a powder room can be?',
        answer:
          'Practically, around 0.8 m wide by 1.5 m deep - enough for a basin, a WC and room for the door to open. Any tighter and the room starts to feel cramped and can struggle to meet the minimum clearances around fixtures.',
      },
      {
        question: 'Do powder rooms really need waterproofing?',
        answer:
          'Yes. Under AS 3740-2021, any room with a floor waste and a water-supply fixture is a wet area, so the floor needs a compliant, certified waterproof membrane. The scope is smaller than a full bathroom - no shower walls, no hob - but the floor is not optional.',
      },
      {
        question:
          'Can a small bathroom renovation like a powder room be done in less than a week?',
        answer:
          'A full powder room renovation that needs strip-out and new waterproofing cannot skip the membrane curing time before tiling. The owner-supplied powder-room scope puts that work at around seven working days; the final program is set after the room has been measured.',
      },
      {
        question: 'Can a powder room add value to my home?',
        answer:
          "A well-designed, well-finished powder room is one of the strongest per-dollar value adds in a Sydney home, particularly if the property doesn't already have a downstairs WC. It gives guests somewhere to go without walking through a bedroom-adjacent bathroom, and adds a design moment to the public part of the house.",
      },
    ],
  },
] as const

export type Service = (typeof services)[number]
export type ServiceSlug = Service['slug']
