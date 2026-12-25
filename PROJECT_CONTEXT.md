# PROJECT_CONTEXT.md — Elite Touch Renovations

**Purpose.** The business facts and the codebase mechanics, in one place. [CLAUDE.md](CLAUDE.md) holds
the *rules*; [DECISIONS.md](DECISIONS.md) holds the *verdicts*; this file holds the *facts and the
"why does it behave like that"*.

> **Status: Next.js 16 App Router codebase exists and the site is live in production on Vercel**
> at `https://www.elitetouchrenovations.au/` (owner-confirmed 2026-08-24; D-68, D-98). See §6 for
> how it is wired and [MIGRATION.md](MIGRATION.md) for the WordPress → Next.js redirect layer.
> §1–§2 are real, sourced facts. §4 is carried over from a sibling trade-business site that hit each
> of those traps in production — they are framework behaviour, not that project's quirks. **Never
> invent a value to fill a gap.**

**Sources of the facts below:** the eight page-copy and package PDFs attached to **GitHub issue #2**,
[docs/BATHROOM_SITE_STRUCTURE.md](docs/BATHROOM_SITE_STRUCTURE.md), and
[Customer Reviews.md](Customer%20Reviews.md).

---

## 1. Business facts

| Fact | Value |
|---|---|
| Business name | **Elite Touch Renovations** (customers also write **ETR**) |
| Legal entity name | **Elite Touch Renovations Pty Ltd** — from the business's own logo file, `docs/IMAGE_INVENTORY.md` |
| Owners | **The Dawood family — FOUR members** (D-50, supersedes D-37): **Omar Dawood** (Licensed Builder & Civil Engineer, founder, holds the licence) · **Adam Dawood** (Licensed Tiler & Projects Manager, 25+ years, **the father**) · **Farah Dawood** (Architectural Designer) · **Mohammed Dawood** (Assistant Project Manager) |
| Positioning | Family-run, small focused team, *"done once and done properly"* |
| Founded | **2022** — owner-corrected 2026-08-19 (D-57). Earlier docs and the About PDF's opening line say 2023; the owner's direct answer wins |
| Market | **Sydney, NSW** |
| NSW Builder Licence | **475204C** |
| Phone | **0411 752 334** |
| Standards | **AS 3740** waterproofing + current Australian Standards |
| Offer | **Free on-site measure** across Sydney · **fixed-scope written quotes** |
| Primary CTA | "Book a free on-site measure" · Secondary: "Call 0411 752 334" |
| Workmanship warranty | ✅ **10 years** — owner-confirmed 2026-08-19 (D-58), closing D-19/K2b. Distinct from the supplier's product warranty on fittings and from the statutory defects period. ⚠️ Contractual: state as written, never embellish |
| Google Business Profile | ✅ https://share.google/PLJDhhWBCrWAq6GVH — **5.0 across 19 Google reviews**, live-checked from public Google Maps mirror evidence on 2026-09-04 (D-52). Displayed on-site and emitted as `aggregateRating`. Note 19 Google reviews ≠ the 19 testimonials; the mapping is unknown |
| ABN · ACN | **92 679 016 721** · **679 016 721** (D-51) |
| Email | **info@elitetouchrenovations.au** — owner-nominated 2026-08-19 (D-59) and now published. `Elitetouchrenovations@gmail.com` is retained in `businessInfo` as `legacyGmail` but is not shown. ⚠️ **Confirm the .au address is actually receiving before launch** |
| Office · hours | **Granville, NSW (by appointment)** · Mon–Fri 7:00am–5:30pm, Sat 8:00am–3:30pm |
| Insurance · memberships | Public Liability **$20M** · Workers' Comp **Allianz** · HBCF certificates · **HIA** member · HIA fixed-price renovation contract |
| Payment terms | **30% deposit**, then a **30 / 40 / 30** progressive schedule |
| Second phone | **0423 305 852** (Mohammed) — not currently surfaced on the site |

### The four services
1. **Bathroom renovations** — full strip-out and rebuild of the main bathroom
2. **Ensuite renovations** — small-footprint master-suite work, ventilation + acoustic detailing
3. **Bathroom and laundry renovations** — two wet areas in a single program
4. **Powder room renovations** — the smallest room

**That is the whole service list.** Waterproofing is performed *within* a renovation (to AS 3740); it
is **not** sold as a standalone service, and neither is leak repair. See [DECISIONS.md](DECISIONS.md) D-02.

### Proof assets that already exist
- **19 verbatim customer testimonials** with real names — [Customer Reviews.md](Customer%20Reviews.md).
  Recurring, evidenced themes: **communication, responsiveness by phone/SMS, punctuality,
  cleanliness, precision tiling, honest regular updates, fair pricing.** Lead with these; they are
  earned, specific, and repeated across independent reviewers.
- **Three case-study projects:** The Rocks heritage bathroom (original timber-framed window,
  19th-century terrace) · Hunters Hill marble bathroom (full-height marble, custom double vanity,
  freestanding bath) · Artarmon bathroom + ensuite (two wet areas, four-week program, large-format
  porcelain, LED backlit mirrors).

---

## 2. Pricing — the package structure

⭐ **Source of truth: [`docs/source-copy/packages-2026-08-19.md`](docs/source-copy/packages-2026-08-19.md)**
— the revision the owner supplied on 2026-08-19. It **supersedes** the issue-#2 sheet
(`docs/source-copy/packages.md`), which had four tiers and different inclusions.

**Three tiers. All three are "from" prices** (D-60). Each is tied to a **stated bathroom size** — a
price quoted without its size basis is misleading (D-07).

| Tier | Price | Size basis |
|---|---|---|
| **Basic** | **from $18,000** | approx. 1.5 m × 1.8 m × 2.4 m |
| **Standard** | **from $25,000** | approx. 1.8 m × 2.4 m × 2.4 m |
| **Premium** | **from $30,000** | approx. 2.4 m × 2.4 m × 2.4 m |

> ⚠️ **The ORIGINAL tier no longer exists** — that closes the old K7 question about its price.
> ⚠️ The current sheet also **changed inclusions**: Premium is a **900 mm** vanity and cabinet (not
> 1200 mm), gains a **freestanding bath**, and keeps a back-to-wall toilet rather than an in-wall
> cistern; Basic gains a **semi-frameless** screen; all tiers gain **aluminium angles** around the
> shower and door plus **painting of bathroom ceilings**. Do not reintroduce the old sheet's values.

**Included in every tier:** planning & design · demolition (floor protection, disconnection and
removal of existing PC items, floor and wall tiles including old cement bedding, complete off-site
rubbish removal) · electrical (safe disconnection, replacement power points and light switch) ·
plumbing (safe disconnection, installation of new PC items — toilet, vanity, towel rail, toilet roll
holder, shower head, shower mixer, vanity mixer) · render / re-sheet walls · **waterproofing to
Australian standards, primer plus two coats, certificate included** · tiling (new screed to create
falls to drains, all glues, tile trims, grouts and silicone) · final clean before handover.

**What separates the tiers** (current sheet) is tile coverage — shower enclosure only on Basic vs.
full floor-to-ceiling on Standard and Premium — and the fittings schedule: shaving cabinet and vanity
(600 mm → 900 mm → 900 mm), shower head (standard → rain head with hand rail), screen (semi-frameless
→ fully frameless → fully frameless), power points (1 → 2 → 3), and Premium alone adding a
**freestanding bath, heated towel rail, heated flooring, 2 LED downlights and an exhaust fan**.

> ⚠️ **Do not paraphrase this list into marketing copy without checking it.** "Includes everything"
> and "premium fittings throughout" are the kinds of claims that turn a fixed-scope quote into a
> dispute. If a claim is not in the current sheet, it is not in the package.

---

## 3. Planned site structure

Settled in [docs/BATHROOM_SITE_STRUCTURE.md](docs/BATHROOM_SITE_STRUCTURE.md) (the reasoning and the
volume evidence) and **[service-areas.json](service-areas.json) — the machine-readable version, which
is the one to build from.** It carries every suburb with its slug, postcode, tier, and the URL for
Tier-1 entries, plus an `isNotASuburb` flag on non-residential entries that exist for postcode
completeness and **must not** get service-area copy.

**When the site is built, generate location routes from `service-areas.json` — do not retype the
list.** Two hand-maintained copies of the same suburb data will drift, and the drift will be silent.

Summary:

- **Tier 1 — six dedicated suburb pages:** Baulkham Hills, Castle Hill, Kellyville (Hills District),
  Marrickville (Inner West), Ryde (North-Western Sydney), Randwick (Eastern Suburbs).
- **Tier 2 — FIVE regional hubs:** Hills District, Inner West, North-Western Sydney, Eastern Suburbs,
  and **North Shore** (added 2026-08-19, D-72 — 50 suburbs, Lower + Upper). Every other suburb is
  *listed* on its hub, not given a URL — the deliberate guard against thin, near-duplicate pages.
- **Routes (D-71, supersedes D-11):** `/services/bathroom-renovations/` →
  `/services/bathroom-renovations/{suburb-or-region}/`. Locations are children of the service page,
  so there is exactly one canonical bathroom page.
- **Publication is flag-gated and data-driven.** At the latest reconciliation all five regional hubs
  are published, while only the Tier-1 suburbs with `pagePublished: true` have dedicated pages.
  `publishedRegions()` and `publishedSuburbs()` in `lib/locations.ts` are authoritative; never infer
  current publication from this prose, from `tier`, or from the presence of a `url` field.
- **Linking rule:** a published Tier-1 page links up to its hub; each hub links down only to published
  Tier-1 pages; the overview and site navigation derive their location links from the same helpers.
- **Biggest single opportunity: "bathroom renovations near me" / "…contractors near me" at
  1K–10K/month** — bigger than any suburb term. That is a homepage / main-service-page target, not a
  suburb page.
- Also confirmed worth building: a **cost/pricing guide** and a **small-bathroom page** (both 100–1K).

---

## 4. Framework traps carried over — each caused a live defect elsewhere

Applies to any modern React/SSR stack. Read before building the equivalent surface; adapt the names.

1. **Lazy-loading is an SEO defect for anything that must be indexed.** A wrapper gating children
   behind state flipped by an `IntersectionObserver` renders its **fallback** server-side, always.
   The sibling project shipped a skeleton instead of real content **three separate times** — an FAQ,
   a reviews block, and a project gallery — losing headings, body copy, image alt text and anchor IDs
   from the server HTML each time. **Verify with `curl | grep`, not by looking at the browser.**
2. **Rendering eagerly ≠ downloading eagerly.** The usual objection is LCP, and it is usually wrong:
   `loading="lazy"` + `fetchPriority="low"` + `decoding="async"` on non-priority images ships the
   markup while deferring the downloads. *Grep trap:* React renders the attribute capitalised as
   `fetchPriority`, so a lowercase grep returns zero and looks like a bug.
3. **404 bodies inherit the sitewide robots default.** If the layout sets `index, follow` and a
   not-found branch returns only a title, every unmatched URL becomes an **indexable soft 404 at HTTP
   200**. Set `robots: { index: false, follow: false }` explicitly in every not-found branch.
4. **A data record can silently become a URL.** If a dynamic route resolves slugs from a data file,
   every record in that file is a live page. Redirect anything not meant to be one.
5. **Props are serialised into the client payload even when never rendered.** Pass only what you
   render — "not rendered" is **not** "not published".
6. **`'use client'` is contagious.** One shared component with a hook forces every consumer
   client-side. Find which import demanded it before adding the directive.
7. **Publication = content + an internal link from a relevant hub + a sitemap entry.** The sibling
   project had 18 finished pages orphaned and unsitemapped for weeks.
8. **Renaming an asset reference is not uploading the asset.** Nine broken images shipped across two
   incidents from exactly this. After any rename, verify the file resolves.
9. **Alt text drifts toward describing the page instead of the photo.** No automated check catches
   it, and on a trade site a caption claiming work the photo does not show is a false claim.
10. **Concurrent builds corrupt each other**, failing with misleading errors that look like code
    faults. Re-run alone before believing a build error.
11. **Background task exit codes lie** — a wrapped command reports the wrapper's status. Read the
    output.

---

## 5. Open items

| # | Item | Owner |
|---|---|---|
| ~~K1~~ | ✅ **RESOLVED 2026-08-17 from GitHub issue #2** — ABN, ACN, email, Granville office, hours, insurances (D-51). Remaining detail: when `info@elitetouchrenovations.au` goes live, and whether a street address should be published | Detail only |
| ~~K2~~ | ✅ **RESOLVED 2026-09-04.** Profile URL captured, and the live public rating/count were verified as **5.0 across 19 Google reviews** before display/schema (D-52). The 19 Google reviews and the 19 testimonials are still NOT assumed to be the same set; no per-review schema is emitted because the mapping is unknown. | Resolved |
| ~~K2b~~ | ✅ **RESOLVED 2026-08-19.** Owner confirmed a **10-year workmanship warranty** (D-58). State it as written; do not embellish it or extend it to third-party fittings | Resolved |
| ~~K3~~ | ✅ **RESOLVED 2026-08-19 / confirmed live 2026-08-24.** Hosting is **Vercel** (D-68) and the production site is publicly live (D-98), so `proxy.ts`, redirects, `next/image` and Server Actions are supported | Resolved |
| ~~K4~~ | ✅ **RESOLVED.** GTM → Google tag → GA4 is the single measurement path; phone, email and lead events are configured, and production presence was verified 2026-09-14 (D-112/D-142). Do not add a second direct analytics path. | Resolved |
| K5 | ⚠️ **The approved, attributed gallery is live and `lib/projects.ts` is the current inventory.** This item now concerns only the original 33 files in `ETR images/` and `ETR images and reviews/`, which have consent but no known suburb, street or project attribution (O-4). Use them only as general, unattributed project photography after a fresh shortlist/approval; never infer an attribution (D-06). | Owner + agent |
| ~~K6~~ | ✅ Customer consent to publish photos of their homes — **confirmed by owner 2026-08-17** (D-39) | Resolved |
| ~~K7~~ | ✅ **CLOSED 2026-08-19.** The current Packages sheet has **three tiers** — the ORIGINAL tier no longer exists, so there was never a price to find (D-61) | Resolved |
| ~~K10~~ | ✅ **RESOLVED 2026-08-19 (D-75)** — stated as a breakdown by job type (full renovation 3–5 weeks, premium 5–6, reconfigure 5–7) rather than one flat figure. ⚠️ **Owner should confirm these match how jobs actually run** — they are a customer promise |
| K12 | ⚠️ **Partially answered.** The owner confirmed Sydney-wide coverage but has not named the preferred areas (D-63). All five currently modelled regional hubs are now published; Northern Beaches, Western Sydney and Sutherland Shire remain research candidates only and still need demand plus real local proof before any route work (D-76). The next decision is where ETR wants to focus beyond the current published structure—not which existing hub to switch on. | Owner |
| K13 | ⚠️ **Is the gallery's Artarmon project the same job as the documented "Artarmon bathroom + ensuite" case study?** The case study describes large-format porcelain and LED backlit mirrors over a four-week program; the gallery Artarmon shows gold fixtures and a round gold mirror. They may be two different jobs. **Not merged** (D-06) — owner to confirm. ⚠️ **New evidence 2026-08-25:** a third Artarmon photo set (see K14) matches the case-study description (600×600 porcelain, LED backlit mirror, bathroom+ensuite, 4 weeks) and not the gallery photos — still not enough to merge unilaterally, but worth putting to the owner alongside K14 | Owner |
| K11 | ⚠️ **Outstanding content asks from the marketing audit** (`docs/source-copy/action-items.md`), none of which exist yet: professional team photos and head shots, on-site photos, finished-bathroom video, a **downloadable sample quote**, and a founder video. The sample quote in particular is a strong, cheap trust asset for a fixed-scope-quote business | Owner |
  | ~~K14~~ | ✅ **Two shipped 2026-12-02 (#154), one still held:** Enmore laundry and Drummoyne bathroom + ensuite are published as gallery entries — the owner approved them on 2026-12-02, and standalone laundry is now a service page (`/services/laundry-renovations/`), so D-101's scope objection no longer applied. Drummoyne is published under the location on its Project Info document ("Drummoyne, NSW"); the folder is named "Mosman", and the owner should correct it if the document is wrong. **Still held:** the "North Ryde" laundry, because its document says "Location: North Sydney, NSW" while the folder says North Ryde — two sources, two suburbs, no tie-breaker (D-102).
| ~~K9~~ | ✅ **RESOLVED 2026-08-19 (D-65).** Approved project photography lives in **`public/images/projects/{project-slug}/`** as WebP and is indexed by `lib/projects.ts`. The two original `ETR images*` folders remain a separate unattributed pool covered by K5. | Resolved |
| ~~K8~~ | ✅ **CLOSED by D-57.** The correct line is **family-run since 2022**. Earlier 2023 wording is stale source-copy history, not live guidance | Resolved |
| ~~K15~~ | ✅ **RESOLVED 2026-08-27 (D-109).** The original 24-route inventory passed after fixing the real cause: the "Other work of ours" grid repeated each full project name across every gallery page. The full project name remains one click away; cards use short room-type labels. Current readability status comes only from `npm run check:readability`, whose route inventory must be updated whenever a customer-facing route is published or removed. | Resolved |

> ### Image workflow (D-36) — every image, not just the initial 33
>
> **Detect → Inventory → Verify → Flag issues → Approve → Add to repo → Commit → Use public asset URL → Add accurate alt text.**
> No image is used on the site until it has cleared Approve. This is a standing rule — it applies
> automatically to every future image, not only the 33 currently sitting in the two ETR folders; don't
> wait to be asked to run it again.
>
> 1. **Detect.** A new photo appears in `ETR images/`, `ETR images and reviews/`, or wherever the owner
>    drops it — as a raw, uncommitted local file, not yet part of the repo.
> 2. **Inventory.** Record, per photo: interior or exterior; the room/area/feature/material shown;
>    which of the four services or which of the three documented case studies (The Rocks heritage
>    bathroom, Hunters Hill marble bathroom, Artarmon bathroom + ensuite) it actually represents, if
>    any; whether it is genuinely one half of a matched before/after pair. **Never infer any of this
>    from the filename, folder name, existing alt text, or the page it might end up on** — the WhatsApp
>    export filenames (`WhatsApp Image 2026-08-13 at 7.40.13 AM (1).jpeg`) carry zero descriptive
>    information, and assuming otherwise is exactly how the sibling project's alt-text drift happened
>    (engineering lesson #9, below).
> 3. **Verify.** Cross-check the inventoried claim against what is actually evidenced (a documented
>    project, genuine consent). Do not label a photo with a project or location it cannot be evidenced
>    against — see D-06.
> 4. **Flag issues.** Anything uncertain, mismatched, duplicated, or that would create an unevidenced
>    claim goes back to the owner instead of being guessed. Do not work around a flag.
> 5. **Approve.** Owner or agent sign-off, per photo, once Verify is clean.
> 6. **Add to repo.** Move the approved file into the site's asset directory (see K9) under a
>    consistent, descriptive naming convention — not the WhatsApp export name.
> 7. **Commit.** Track it in git like any other source file.
> 8. **Use public asset URL.** Reference it via the URL the deployment setup actually serves (its
>    public/CDN path). Never a local filesystem path, and never a GitHub `blob` page URL when the
>    deployment setup provides a real asset URL.
> 9. **Add accurate alt text.** Describes the photograph itself — never the page topic or the target
>    keyword.
>
> The sibling project shipped alt text describing the *page topic* instead of the photo across ~155
> image pairs, plus a case study whose "exterior before/after" photos were interiors. On a trade site
> that is a false claim about work performed, not a copywriting slip. An inventory mapping photo →
> subject → where used makes every later audit cheap and stops the same photo being reused on six
> pages.

---

## 6. Codebase mechanics — "why does it behave like that"

Built 2026-08-17. Decisions and their reasoning are D-40 … D-48 in
[DECISIONS.md](DECISIONS.md); the migration runbook is [MIGRATION.md](MIGRATION.md).

### Where things live

| Path | What it is |
|---|---|
| `app/` | App Router. `layout.tsx` · `page.tsx` (home) · `about-us/` · `contact-us/` · `services/` + `services/[slug]/` · `gallery/` · `packages/` · `not-found.tsx` · `sitemap.ts` · `robots.ts` · `globals.css` · `fonts/` |
| `components/` | `layout/SiteHeader.tsx`, `layout/SiteFooter.tsx`, `EnquiryForm.tsx` |
| `lib/businessInfo.ts` | ⭐ **The single source of truth for business facts and the four services.** Never let a fact live only in JSX. |
| `lib/reviews.ts` | The 19 testimonials, verbatim (D-03). `reviewByAuthor(name)` pins one to a page (hubs) and throws at build on a typo |
| `lib/locations.ts` | Reads `service-areas.json`. `publishedRegions()` is the **only** thing that turns a region into a page; `publishedRegionForSuburb()` is the safe project-to-hub link helper |
| `lib/hubContent.ts` | ⭐ **Per-region editorial content for published hubs** (D-121): answer-first lead, local detail, local FAQ, pinned testimonial author. `Record<regionSlug, HubContent>`, same "content is data" shape as `services[].about/faqs`. All copy is truthful/non-invented (D-06) |
| `app/services/[slug]/[location]/` | Shared renderer for published regional hubs **and** published Tier-1 suburbs. `publishedLocationSlugs()` owns static params; hub/suburb publication helpers must also drive navigation and sitemap entries |
| `lib/projects.ts` | ⭐ **The canonical photographed-project inventory and every image's alt text.** Alt text describes the PHOTOGRAPH, not the page topic (D-66); do not hard-code a project count in guidance |
| `lib/blog.ts` | Canonical advice inventory. Optional `faq`, `heroProject` and `updated` fields reuse the shared FAQ/schema, evidenced-project-image and sitemap-freshness patterns (D-148) |
| `lib/guideFigures.ts` · `components/ProjectFigure.tsx` | Curated guide-to-project-photo evidence (#184–#186). `getGuideFigures(slug)` returns one or two approved `lib/projects.ts` photos; the article renderer places them at section boundaries around 38% (or 26%/58% for two) to keep reading runs under four mobile screens. The blog index uses `topicFigures` only on mobile. Never add a stock, unreferenced or held-back image; portrait details stay natural at ≤360px |
| `components/FlowDiagram.tsx` | Server-rendered SVG flow for the privacy and terms pages (#186). The accessible title/description carry the whole sequence; no script, dependency, motion or image request |
| `lib/metadata.ts` | `buildMetadata()` is the standard metadata path. It keeps canonical URLs, Open Graph fields and the sitewide social-image defaults aligned; do not hand-roll a competing page metadata shape |
| `lib/schema.ts` · `components/SchemaGraph.tsx` | One JSON-LD `@graph` per page with stable shared IDs. Add page-type nodes through `buildPageGraph()`/`SchemaGraph`; visible FAQ data and FAQ schema must come from the same source |
| `components/layout/SiteHeader.tsx` | Server-rendered navigation. Services, regions and published suburbs come from canonical data helpers. Blog and gallery use short index links; those indexes list every published article and project, so child routes remain discoverable without repeating their full titles in both desktop and mobile headers |
| `public/images/projects/` | Project photography as WebP, one folder per project slug (D-65) |
| `lib/actions.ts` | Enquiry server action — office email (critical) + customer email (best-effort) + Supabase write (best-effort) + optional allowlisted start timing + up to 2 photo attachments (best-effort, D-150: Supabase Storage `enquiry-photos` bucket + Resend attachment on the office email only). Photo bytes are validated before storage/email (#168, `lib/enquiryPhoto.ts`). ⚠️ **Exports async functions ONLY** — see D-77 |
| `lib/enquiryPhoto.ts` | Server-only enquiry-photo validation (#168): JPEG/PNG/WebP magic bytes + sharp metadata/full decode with a 50MP cap; ignores client MIME/name/extension; invalid files dropped so the enquiry still succeeds (D-85) |
| `lib/enquiry.ts` | Enquiry types, initial state and the fixed optional start-timing allowlist/helpers. Exists precisely so they are NOT exported from a `'use server'` file |
| `components/ContactSection.tsx` | The enquiry block on **every** page (D-80). Renders the privacy notice line under the form (D-122) |
| `app/privacy/` · `app/terms/` | Privacy policy + website terms of use (issue #37 / content audit C-1, D-122). Factual, plain-language, `index, follow`. Privacy page names the real data handlers — Resend, Supabase, Vercel, GA4-via-GTM — sourced from `lib/actions.ts` and `app/layout.tsx`. `businessInfo.legalPagesUpdated` drives the visible "last updated" line and the sitemap date |
| `components/WorkStrip.tsx` | Project photos, reusable. Every card is suburb-labelled — never decoration (D-83) |
| `components/PageHero.tsx` | Shared side-by-side hero for every page except home. `image` prop is OPTIONAL — only pass it where a real photo exists (D-84) |
| `components/LocationHero.tsx` | Full-bleed, photo-backed hero for location pages. It uses the page's real project photo as an eager next/image, keeps the location copy, CTAs and facts in an overlaid readable column, and links to the source gallery project (issue #63 / D-146) |
| `public/brand/` | Logo mark + lockup, light and dark variants (D-79). Favicon is `app/icon.png` |
| `next.config.ts` | 19 × 301 + `trailingSlash: true` + security headers |
| `proxy.ts` | The 410s. Next 16 renamed `middleware.ts` → `proxy.ts` |
| `scripts/verify-redirects.mjs` | `npm run verify:redirects` |
| `app/llms.txt/route.ts` | Served at `/llms.txt` (D-90). Generated from `services`, `projects` and `publishedRegions()` — same data `sitemap.ts` reads — so it can never state a fact the rest of the site doesn't |
| `scripts/check-readability.mjs` | `npm run check:readability` — Flesch Reading Ease for `p`, `li` and `dd` prose within each page's `<main>`, read straight from `.next/server/app/**.html`. Reviews count; headings and UI labels do not. It checks the hardcoded route list against the built HTML files so newly published pages cannot go unscored. A whole-DOM score from a third-party tool can differ because it also counts navigation text (D-96) |
| `scripts/focus_accessibility_audit.mjs` | `npm run audit:focus -- http://localhost:<port>` — source checks (skip link, `main#main`, route live region, accordions/tabs, no positive `tabindex`) + Playwright keyboard/name sweep of the route list at 390 and 1440 (#167) |
| `scripts/landmark_regions_audit.mjs` | `npm run audit:landmarks -- http://localhost:<port>` — source + rendered landmark/banner/contentinfo/nav/h1 checks for the route list at 390 and 1440 (#167) |
| `scripts/navigation_smoke_audit.mjs` | `npm run audit:navigation -- http://localhost:<port>` — header nav source checks + rendered menu Escape/close, header accessible names and link-target status for the route list at 390 and 1440 (#167) |

### Homepage room-to-enquiry entry (D-155)

Owner workflow update, 20 October 2026: review one owner-supplied reel link at a
time. The canonical cross-site learning/status register is
[4 Elements reel library](https://github.com/fardintolo123/4ElementsPainting/blob/main/docs/reel-library/README.md).
Save the URL/ID and lesson, distinguish demonstration from claims, and track each
site's local test, push, live verification and measured outcome separately. The
old whole-profile inventory is history, not a review queue. Elite Touch remains
local until its publication is separately authorised.

`HomeEnquiryStarter` is exported through the existing `EnquiryForm.tsx` client
boundary; the homepage and `ContactSection` stay server-rendered. A separate client
entry was measured to duplicate the form chunk, so do not reintroduce it casually.
The homepage passes only the four canonical service titles. Native links target
`#enquiry-form`; with JavaScript, `lib/enquiryStarter.ts` parks and consumes a
validated one-shot choice, then the existing form selects the service and focuses
its heading. The existing select remains editable. Not sure preserves an entered
service. Pending/sent states ignore replacement choices and a sent status prevents
another submit until reload.

The form cancels automatic resets so uncontrolled inputs and the FileList survive
returned validation/delivery errors. Optional notes/photos remain native disclosure;
the server action, required fields and photo limits are unchanged. `form_start`
still means first actual input/select/textarea focus, not hero/heading focus. No new
event or GTM tag was added. The original reel's conversion uplift is unmeasured;
use a matched production homepage cohort's unique `generate_lead` users divided by
eligible homepage users, with phone clicks and submit errors as guardrails. See
`docs/reel-enquiry-starter-review-2026-10-20.md` for observations and limits.

### The reel-look components (D-207)

Three client components came out of the 2026-12-07 reel look (`b1afc0c`). All three mount on the
homepage only, from `app/page.tsx`; none is imported by a shared layout or header component, so their
weight lands on the homepage's route chunk rather than the shared bundle.

- **`BathroomPlanner`** — "Plan your bathroom as you answer". Three taps (room, rough size, start
  timing), and each one adds a piece to the drawing. "Add my details" calls
  `startEnquiry(room.title, { startTiming, note })` from `lib/enquiryStarter.ts`, which is the same
  one-shot hand-off the room starter uses (D-155), then the page moves to `#enquiry-form`. The form
  arrives with the service selected, the matching start-timing radio checked, and the optional message
  prefilled with one editable "Rough size from the planner: …" line. It reuses the existing server
  action and events; it does **not** add a submit path or a new GTM tag.
- **`PackageSwitcher`** — the tier switcher with a floor plan drawn to each tier's size basis. Every
  figure arrives as a prop from the server parent, which reads `lib/packageStarts.ts` (the 2026-08-19
  sheet, D-60/D-61): the "from" price is always paired with its size basis, and the inclusion lines are
  the sheet's own words. **Never compute or restate a price inside the client component** — a price
  that appears in two places drifts from the sheet that is the source of truth.
- **`TrustMarquee`** — the hero's sliding trust strip, as text with line icons rather than pills
  (D-202). Every item is a fact stated elsewhere on the site; licence and AS 3740 stay out of the hero
  per D-175 and remain in the footer, About, FAQ and schema.

Two constraints that are easy to break: the planner's four rooms are filtered from `businessInfo` in
business order, so it can never offer a fifth service (Business Rules); and because all three are
`'use client'`, the homepage is the route whose First Load JS moves first. Measured 2026-12-12 after
the merge and the `next@16.5.1` bump: **162.4 kB gzip against the 230 kB route budget**, shared baseline
143.7 kB against 150 kB. Read those from `.next/diagnostics/route-bundle-stats.json`, not from a sum of
`rootManifest` chunks — see `docs/PERFORMANCE_BUDGET.md` §1.

### Homepage contact proof (D-156)

The homepage passes `showReviewProof` to the existing server-rendered
`ContactSection`; default false keeps other shared contact sections unchanged.
It reuses `GoogleRating` above the first field, including its existing native
Google link, accessible label and canonical `businessInfo.googleBusinessProfile`
snapshot. No new client boundary, event, dependency or media. Focusing the rating
does not count as `form_start`. Script gzip sum stayed 191,234 B in the matched
before/after inventory. The conversion effect remains an untested hypothesis.
Local evidence/rollback: `docs/reel-proof-placement-2026-10-22.md`. Elite Touch
remains unpushed; the earlier performance gate is still open.

### Homepage before/after X-ray lens (D-160)

- **What it is:** `components/XRayLens.tsx` (client island) + `components/XRayLens.module.css`, fed by
  `lib/beforeAfterPairs.ts` (`THE_ROCKS_WINDOW`). The homepage then / now section in `app/page.tsx`
  is server HTML (heading, blurb, ruled facts from `lib/projects.ts`); only the lens hydrates.
- **Two photos, one plane.** The before photo (872×515) and after photo (1180×680) differ in size and
  camera position. `homography` maps before-photo pixels to after-photo pixels for points on the
  window wall only. The browser applies it as `matrix3d()` (S·H·S⁻¹ for the display scale), and
  `wall` clips the reveal to that wall. Off-plane things (vanity, bath, tap, the burned-in "BEFORE"
  label) can never line up, so they must stay outside `wall`.
- **The frame shows a crop** (`crop`: x, y, w, h in after pixels). Both photos sit on a "stage" sized
  in container units (`cqw`, the frame is the container), so the crop is correct in the server HTML
  before any script runs. JS only sets the lens radius, the counter-layer size and the matrix.
- **Moves by `transform` only.** A round window slides while the layer inside it counter-slides.
  Do not "simplify" it to a moving mask, `clip-path` or custom property: 4EP measured ~30 fps on a
  throttled phone with that approach.
- **Loading:** the before `<img>` renders only once the frame is within one screen
  (IntersectionObserver, `rootMargin: 100%`). At 1440 that is on load, because the section sits
  right under the hero. The lens appears only after the photo has loaded.
- **Inputs:** mouse/pen hover, touch tap or drag handle, and a toggle button (`aria-pressed`) that
  shows the whole before view for keyboard and screen-reader users. `prefers-reduced-motion` makes
  the lens jump instead of ease.
- **Adding a pair:** list matched points on one flat surface in a JSON file like
  `scripts/before-after-pairs/the-rocks.json`, run `python scripts/fit_before_after_pair.py <json>
  <out-prefix>` (needs numpy + Pillow), and check the blend and composite images by eye before
  trusting the numbers. Read points off zoomed crops with a pixel grid; leadlight details, pane
  corners and fixtures fixed to the wall make good points. Keep `wall` inside the before photo's
  coverage: map its edges through the homography first.

### First-party heatmap and consent (batch 195, D-213)

- **Consent first.** `lib/consent.ts` stores `analytics_consent=v1.granted|denied` for 180
  days. `ConsentBanner` shows the first-visit choice and `ConsentSettingsLink` in the footer
  reopens it. GTM, GA4, the heatmap and `trackEvent` all fail closed without a grant, and
  DNT/GPC and `navigator.webdriver` suppress them even with a stored grant. The root layout
  carries default-denied Consent Mode; the GTM container itself is loaded by
  `components/analytics/GoogleTagManager.tsx` only after a grant (no pre-consent container,
  no noscript container). A withdrawal reloads the page so a live container is not left behind;
  same-origin tabs communicate the change and focus/visibility checks catch other tab changes.
  This intentionally changes the previous unconditional GTM load.
- **Collector.** `components/analytics/SiteHeatmap.tsx` is one client component for the root
  layout. It batches page views, labelled click coordinates and 25/50/75/100% scroll
  milestones (24 events / 12 seconds, same-origin POST), excludes `/admin`, `/api`, `/mcp`,
  `/heatmap` and `/portal`, drops clicks on editable controls and their labels, and stores no viewer IDs,
  query strings, form values, clicked text, pointer paths or screenshots. The API
  `app/api/heatmap/route.ts` validates events, requires the consent cookie before hashing or
  writing, and uses only the server-side service-role client.
- **Storage and limits.** `supabase/migrations/20261223090000_site_heatmap.sql`,
  `20261223090100_heatmap_rate_limit.sql` and `20261223090200_heatmap_scroll_depth.sql`
  create the RLS-denied event table, 90-day purge, rate-limit table/function with a one-day
  retention (hourly cleanup with a 23-hour cutoff), and the scroll-depth column. The rate limit stores only a SHA-256 digest of the
  client address, never the raw address; the event rows have no IP field. These are
  owner-applied production migrations. Exact steps: `docs/heatmap-setup.md`.
- **Owner surface.** `/admin/login` signs an owner in through Supabase Auth; `/heatmap` is
  noindex, `force-dynamic`, and requires a session email in server-only `OWNER_EMAILS`.
  `@supabase/ssr` is the only new dependency, isolated to those owner routes. The dashboard
  reads 90 days through the service-role client only after that check and shows setup,
  empty, truncated and scroll-unavailable states. `proxy.ts` refreshes the Supabase session
  cookie for `/admin` and `/heatmap` before the page-level check, so an owner session survives
  access-token expiry. No page exposes an `/admin` index.
- **Owner activation.** The owner must enable `pg_cron`, run the three migrations, set
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
  and `OWNER_EMAILS`, create the owner Supabase Auth user, and verify sign-in and consented
  collection. Batch #195 tracks the code; #199 tracks that owner step. No merge or deploy
  without manager sign-off.

### Things that will bite you

1. **`trailingSlash: true` is load-bearing** (D-41). Every canonical, every sitemap entry and every
   internal `href` carries a trailing slash. Flipping it silently adds a redirect hop to every
   indexed URL. Re-run `npm run verify:redirects` if it ever changes.
2. **`headers()` cannot set a status code.** That is why the 410s are in `proxy.ts` (D-43). Do not
   "simplify" them back into the config — they would become 200s.
3. **Redirect order matters.** `next.config.ts` matches first-wins. The specific `/staging/...`
   rules must stay above the `/staging/:path*` catch-all.
4. **`services` in `lib/businessInfo.ts` is a URL generator.** Every record becomes a live page.
   `dynamicParams = false` makes unknown slugs 404 rather than render, but adding a fifth record
   ships a fifth service page — and D-01 says there are four.
5. **Client boundaries stay as narrow leaves.** `EnquiryForm.tsx` owns form state;
   `HoverNavMenu.tsx` owns desktop dismissal state (including Escape/focus return),
   `MobileNavMenu.tsx` owns the mobile disclosure's Escape/click-close behaviour, and
   `ScrollToTop.tsx` owns route scroll reset plus the route-title live region. Their parents and
   link/copy collections remain server-rendered. Do not lift those directives into the page,
   header or shared data panels.
6. **The enquiry form sends via Resend** (D-78). Set `RESEND_API_KEY` and `ETR_ENQUIRY_FROM` in
   Vercel, then send a live test before telling anyone it works. Unset, it fails loudly (D-47).
   ⚠️ **Never export a non-function from `lib/actions.ts`** — that exact mistake produced a
   production-only crash on the first real submission (D-77).
7. **The reviews render eagerly and in full** on `/about-us/` — verified as 19 `<figcaption>`
   elements in the served HTML, not the React tree. Never wrap them in a lazy-loader (D-31).
8. **`lib/projects.ts` is a URL generator too.** Every record becomes `/gallery/{slug}/` and a
   sitemap entry. `dynamicParams = false` keeps unknown slugs at 404.
9. **Images are pre-optimised WebP, committed to the repo.** Do NOT re-add the source PNGs — they
   were 20.6 MB for 23 files. The conversion is ≤1400 px wide, quality 82, alpha stripped. Only the
   first image on a page is `priority`; everything else is lazy.
10. **Two suburbs in the gallery are Tier-1** (Castle Hill, Randwick) and one is not in the site
   structure at all (Hornsby). When location pages get built, import from `lib/projects.ts` rather
   than copying image paths.
11. **`service-areas.json` is the ONLY suburb list.** 187 suburbs, 5 regions, verified zero
   duplicates across regions. A suburb in two regions makes two hubs compete — the add script
   checks for this. Never retype the list into a component.
12. **Adding a region does NOT publish it.** `hubPublished: true` does. This is deliberate
   (D-73) and is the guard against §4.4 plus D-10's thin-page rule.
13. **Internal links to location hubs follow publication state.** Use `AreasServedLinks` for
    home/service hub cards and `publishedRegionForSuburb()` for gallery project-to-hub links. Do not
    hand-code a link to a dark hub or an unbuilt Tier-1 suburb page; that recreates the 404-link
    defect fixed in D-118.
14. **Dark surfaces need `--et-text-inverse`.** `.et-quote` hard-sets the light-mode ink colour;
   overrides for `.et-band-ink` / `.et-card-dark` live at the end of `globals.css` (D-81). If you
   add a new component that can sit on an ink band, check its contrast before shipping.
15. **The form's JS is on every route** because `ContactSection` is on every page (D-80). Homepage
   shared JS has exceeded the preferred budget and was accepted deliberately. Use the latest row in
   `docs/PERFORMANCE_BUDGET.md` for current measurements. Slim the form if it must come down; do not
   strip the form from pages.
16. **Analytics: GTM-MVGQB9FW is installed** (K4 closed — 2026-08-31). Architecture: Website →
   GTM → Google tag (G-06GQGHHP0X) → GA4. One measurement path (D-32). The standalone Google
   tag GT-MBNT4TKH is NOT installed — it would create a duplicate path.
   **GTM Version 3 "Form funnel tracking" published 2026-10-13** (7 tags, 7 triggers, 10 variables):
   - **Tags:** GA4 - Google tag (All Pages) · GA4 Event - phone_call_click (native Click trigger) ·
     GA4 Event - email_click (native Click trigger) · GA4 Event - generate_lead (Custom Event) ·
     GA4 Event - Form_start (Custom Event) · GA4 Event - form_submit_attempt (Custom Event) ·
     GA4 Event - form_submit_error (Custom Event, param: `error_code = {{DLV - error_code}}`)
   - **Custom Event triggers:** form_start · form_submit_attempt · form_submit_error · generate_lead
   - **Native click triggers (from v2):** Click - Phone Call (Just Links, tel:) · Click - Email
     (Just Links, mailto:)
   - **Variables:** DLV - error_code (Data Layer Variable, key `error_code`) + built-ins
   GTM is loaded by `components/analytics/GoogleTagManager.tsx` only after analytics permission
   is granted (D-213). The root layout carries a default-denied Consent Mode script and mounts
   the consent banner; there is no unconditional GTM noscript iframe. Container ID is configured
   as `NEXT_PUBLIC_GTM_ID`. All call CTAs are real `tel:` anchors (D-33). `lib/analytics.ts`
   exports `trackEvent(name, params)` — the only helper for dataLayer pushes, now gated by the
   first-party consent cookie, DNT/GPC and automated-browser checks. `components/EnquiryForm.tsx`
   pushes form_start, form_submit_attempt, form_submit_error, generate_lead. Validation failures
   use deterministic field-level codes built only from sorted error keys (for example,
   `validation_phone` or `validation_email_name_phone`); typed values are never sent.
   Delivery/configuration failures remain `server_error`.
   `components/analytics/ConversionTracking.tsx` replaces the inline delegated click listener and
   pushes phone_call_click and email_click through the same consent gate — these custom pushes are
   currently inert in GTM (no Custom Event trigger exists for them); the native click triggers
   remain the active path for phone/email tracking.
   **Pending owner actions (GA4 editor access required):**
   - Create custom dimension: Admin → Data display → Custom definitions → name `error_code`,
     scope Event, parameter `error_code`. Register before real traffic builds up — not backfilled.
   - Star GA4 key events. **`phone_call_click` starred 2026-11-28** (Admin → Data display → Events →
     Recent events → the star beside the name); confirmed on the Key events tab, stream
     `elitetouchrenovations.au`. **`generate_lead` is not yet starrable, and that is expected:** the
     Events page lists key events plus only the events with data in the **last 28 days**, and
     `generate_lead` has not fired since the CSP fix (#113), so it is absent from both tabs and the
     page offers no "create key event by name" control. Star it the same way once the first enquiry
     after 2026-11-26 lands. The event itself needs no change: `components/EnquiryForm.tsx` already
     pushes `generate_lead` on success.
17. **`.et-hero-media` is a fixed 4/3 ratio at every breakpoint** (D-84). Every source photo in
   `lib/projects.ts` is landscape (~3/2) - do not reintroduce a portrait override for "desktop
   polish"; that exact change was the reported crop bug.
18. **`SERVICE_HERO_IMAGE` in `app/services/[slug]/page.tsx` only has two entries.** Only
   `bathroom-renovations` and `ensuite-bathroom-renovations` have real photography. Adding a third
   entry for `laundry-renovations` or `powder-room-renovations` puts an unevidenced photo on a page
   that has none - check D-83/D-06 before touching this map.
19. **Only the office notification email is allowed to fail the enquiry submission** (D-85). The
   customer confirmation email and the Supabase insert are both wrapped in their own try/catch and
   only `console.error` on failure - never make either of them `return`/`throw` on error, or a
   Resend or Supabase hiccup would turn a successfully-captured lead into an error page. Photo
   upload and attachment (D-150) follow the same rule — each photo gets its own try/catch, and a
   photo failure never blocks or fails the office email itself.
20. **`SUPABASE_SERVICE_ROLE_KEY` must be set in Vercel for the Supabase write to run at all** -
   when it is unset, `lib/actions.ts` sets its module-level `supabase` client to `null` and the
   insert is skipped (not attempted, not logged as an error). The `enquiries` table has RLS enabled
   with no insert policy, so the `anon` key could not write to it even if used instead. The same
   `supabase` client (and therefore the same env var) gates photo Storage uploads — without it,
   photos still attach to the office email, they just aren't saved to Storage.
21. **`.next/` is a shared build directory and this repo is regularly worked by several agent
   sessions at once** (Git Workflow's "never `git add -A`" warning is the same fact). A `next start`
   left running gets its served output silently corrupted the moment another session's `next build`
   lands underneath it - no crash, no error, just wrong content (a homepage that suddenly measures
   4,600 words instead of 700) or routes 404ing that build fine moments later. It is NOT evidence
   your own change broke something. Prefer reading `.next/server/app/**.html` straight off disk
   (`scripts/check-readability.mjs` does this) over holding a live server open - a single file read
   right after your own build has a far smaller collision window than a server process sitting
   there for the next several commands. If you do need `next start`, treat any unexplained 404 or
   nonsense content as a possible collision and re-build-and-recheck once before debugging your own
   code.
22. **Related-projects card labels are shortened to room-types** (e.g. "Bathroom" / "Ensuite") in
   the "Other work of ours" grid on `/gallery/{slug}/` pages (D-109). This is a deliberate UI/content
   rule to prevent the 4-syllable word "renovation" from repeating 10 times in the grid on every
   gallery page, which would single-handedly fail the Flesch readability gate (K15). The full project
   name is still the page H1, title and meta description, and the suburb badge still sits on the card.
23. **The privacy notice under the enquiry form lives in the server components** (`ContactSection.tsx`
   and `contact-us/page.tsx`), never in `EnquiryForm.tsx` itself (D-122). Keeps the one `'use client'`
   leaf minimal and matches the existing rule (#5 above) — the form's own copy is fine to be there too
   since Next server-renders client components on first load, but the notice's home is the server
   component so it survives even if the form leaf is ever swapped out.
24. **The enquiry form's optional photo attachments are capped at 2 files, compressed client-side to
   ≤1.5MB each, because Vercel hard-caps a Function's request body at 4.5MB — non-configurable, and
   NOT the same thing as `next.config.ts`'s `serverActions.bodySizeLimit`** (D-150). Raising that
   config value cannot raise Vercel's ceiling; it only changes Next's own 1MB default guard, which
   exists so Next rejects an oversized request before it would hit Vercel's limit anyway. Do not
   "fix" a future complaint about the 2-photo cap by just raising `bodySizeLimit` — it will build and
   pass locally (`next start` has no such cap) and then 413 in production, exactly the class of bug
   this file exists to prevent. A real fix needs a different architecture (e.g. client uploads
   directly to Supabase Storage via a signed URL, bypassing the Function body entirely).
25. **The optional enquiry start timing is a native radio group backed by the fixed allowlist in
   `lib/enquiry.ts`.** Missing or tampered values are treated as no selection so an optional control
   cannot cost a lead. The validated label is included in the office/customer email rows and appended
   to the existing Supabase `message` value; there is deliberately no new database column. Keep the
   field optional, single-step and free of budget questions unless the owner revisits D-155.
26. **Extra service-page sections belong in service data.** A service record may define
    `additionalSections` as a list of headings and paragraphs; the shared service renderer places
    them after the written-scope section and before service-specific build durations. They stay
    server-rendered. Use this field when a service needs a distinct H2 section, and keep the section
    order and band rhythm intentional.
27. **The PSI performance findings that remain after D-209 are accepted on purpose.** GTM stays
    `afterInteractive` because its native tel:/mailto: click triggers are the live phone/email
    key-event path; deferring it would lose early calls. That, plus the React/Next runtime, is the
    unused-JavaScript and legacy-JavaScript cost (D-93/D-191/D-112). Do not enable
    `experimental.inlineCss`: it was tried 2026-12-16 and reverted (it duplicates CSS in the RSC
    payload and grew the home document 29.8 → 51.1 KB compressed). On dark surfaces, footer headings
    use `--et-on-ink-muted` and the floating-header wordmark uses `magenta-300`; `ink-300` and
    `magenta-400` do not clear AA on the header glass over a light page.

### How it is verified

`npm run build` must be green, then start that build on an unused task-specific port (example 3310):

```bash
npx next start -p 3310
npm run verify:redirects -- http://localhost:3310
```

The expectation table in that script is transcribed **independently** of `next.config.ts` on
purpose — a script importing the config would only prove the config equals itself. It also follows
every 301 to its destination and asserts 200, because a redirect into a 404 destroys the equity it
exists to preserve.

⚠️ **Ports are shared resources:** do not assume `3210` belongs to ETR or kill a PID just because it
owns a familiar port. Choose an unused task-specific port, record the child PID you started, and stop
that exact PID. Killing only a background wrapper may leave `next start` alive; testing against that
stale server can produce a false pass.

Readability (docs/CONTENT_QUALITY_CHECKLIST.md §2, D-96) needs only a build, no server:

```bash
npm run build
npm run check:readability          # reads .next/server/app/**.html directly
```
