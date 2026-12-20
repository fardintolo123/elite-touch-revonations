# Quarterly SEO Freshness Review

Use this every three months before changing any visible freshness date or sitemap `lastmod`.

## Checklist

- [ ] Package prices checked against the current owner-approved package sheet.
- [ ] `/packages/` “prices current as of” month changed only if the pricing or inclusion content was genuinely reviewed.
- [ ] Service-page copy checked against the four confirmed services and current owner facts.
- [ ] Published hub pages checked for local proof, suburb list accuracy, internal links and project coverage.
- [ ] Gallery project list checked for newly approved photos, held projects, and any owner-confirmed completion-year updates.
- [ ] `updated` dates bumped only for pages whose content changed or was genuinely reviewed.
- [ ] `app/sitemap.ts` checked so no `new Date()` or build timestamp is used for `lastModified`.
- [ ] Served HTML spot-check completed for `/packages/`, one gallery project and one hub.
- [ ] `/sitemap.xml` spot-check completed for stable `lastmod` and `<image:image>` entries.
- [ ] Search Console high-intent review completed: inspect query **and page together**, record the
      commercial queries with impressions/clicks/position, and prefer improving the existing owner
      before proposing a new URL.
- [ ] Google Search Console's Generative AI performance report checked for impressions and cited
      pages. Treat it as another Search surface, not a separate GEO ranking system or a reason to
      create AI-only pages.
- [ ] Organic calls and enquiry-form submissions compared with search landing pages in analytics;
      traffic without an enquiry path is not a win.
- [ ] Review outcome recorded in the relevant plan, audit, or decision doc.

## Rule

Never advance a date just because the site was rebuilt or deployed. A freshness date is a content claim.

## Review — 2026-12-20 (quarterly sweep #119)

Run on a detached worktree of `origin/main` at `7d13fbf` (2026-12-17), with a local production build (`npm run build --ignore-scripts`, 131 pages) served by `next start`. The live site returned HTTP 402 `DEPLOYMENT_DISABLED` (owner Vercel block), so served-HTML checks used the local build.

### Unavailable inputs — not guessed

- **Search Console:** connector disconnected, the owner's browser session ended, and the service-account key file is missing. The query-and-page review for the #107 guides and #108 suburb routes, the fresh 28-day pull, and the Generative AI performance report could not run.
- **GA4:** unavailable. Organic calls and enquiry-form submissions could not be compared with search landing pages.
- **Owner:** whether the August 2026 package prices still hold (and whether the inclusion sheet changed), the completion years for Drummoyne and Enmore, and any newly approved project photos.

### Reviewed

| Item | Result |
|---|---|
| Package prices | `lib/packageStarts.ts` and the rendered `/packages/` match the 2026-08-19 owner sheet: Basic from $18,000 (approx. 1.5 × 1.8 × 2.4 m), Standard from $25,000 (approx. 1.8 × 2.4 × 2.4 m), Premium from $30,000 (approx. 2.4 × 2.4 × 2.4 m). Spot-check of inclusions (electrical points, tiling extent, 600/900 mm vanities, shower-screen type, Premium bath/heated floor) matches the sheet. No price changed. |
| `/packages/` "prices current as of" | Still renders "Package prices current as of August 2026" from `businessInfo.packagePricingUpdated`. Left unchanged: the owner has not re-confirmed the August prices. |
| Four services and owner facts | `lib/businessInfo.ts` has exactly the four confirmed services (bathroom, ensuite, bathroom + laundry, powder room). Facts checked: founded 2022, licence 475204C, ABN 92 679 016 721, ACN 679 016 721, phone 0411 752 334, email info@elitetouchrenovations.au, 10-year workmanship warranty, site URL. No stale "since 2023" or "17 reviews" claim in customer-facing source (the only "since 2023" hit is a comment recording the correction). Rating block is 5.0 / 20 verified 2026-12-07 from the December cycle; not live-rechecked in this run. |
| Published hubs | Five: Hills District, Inner West, North-Western Sydney, Eastern Suburbs, North Shore. All five have `hubContent` answer copy, a region-specific local angle, FAQs and a named testimonial that exists in `Customer Reviews.md` (Ken Chen, Kieran C, Huseyin Sumaktas). Suburb lists come from `service-areas.json`; every featured-suburb slug belongs to its region. Six published suburb pages (Baulkham Hills, Castle Hill, Kellyville, Marrickville, Ryde, Randwick); hub suburb lists link only published ones. Local project coverage: Hills 1, Inner West 2, North-Western 6, Eastern 2, North Shore 4; every referenced image resolves. |
| Hub dates — observation | Each hub's `updated` is its editorial review date (Hills 2026-09-02; Inner West and North-Western 2026-09-09; Eastern 2026-09-02; North Shore 2026-09-14), while later local projects changed the hub's project cards (latest project dates: 2026-09-28, 2026-12-02, 2026-12-07, 2026-10-29, 2026-10-29). No hub copy changed in this sweep, so no hub date was bumped (D-119). The visible "Reviewed September 2026" and the hub sitemap lastmod therefore stay on the editorial date. |
| Gallery project list | 17 projects; every referenced image file exists on disk. No approved-but-unlisted photo set found. The held "North Ryde" laundry is still not published (two conflicting location sources, K14). 15 projects have `completedByYear`; Drummoyne and Enmore do not (owner has not confirmed years). One unreferenced folder, `public/images/projects/mosman-bathroom-ensuite`, remains from the old Drummoyne folder name; left in place. |
| `updated` dates | One content change this sweep (below). Every other page was reviewed and needed no copy change, so its date was left alone. |
| `app/sitemap.ts` | No `new Date()` in code (the only hit is the comment) and no `Date.now()`. Services use `service.updated`, projects `project.updated`, hubs `region.updated`, blog `post.updated ?? post.published`, static routes fixed content-pass dates. Added `suburb.updated` as the first choice for a suburb page whose own copy changed (Ryde), then the project date, then the content pass. |
| Served HTML spot-check | Local production server: `/packages/` shows the three from-prices and "Package prices current as of August 2026"; `/gallery/drummoyne-bathroom-ensuite/` renders its title, H1 and gallery link; `/services/bathroom-renovations/north-western-sydney/` renders its H1, "Reviewed September 2026", a link to the Ryde suburb page and its project links; the homepage links all six published suburb pages. |
| `/sitemap.xml` spot-check | 125 URLs and 91 `<image:image>` entries; two fetches byte-identical. No `lastmod` equals the review/build date except the intentional Ryde 2026-12-20. Note: the three published suburbs without a local project (Baulkham Hills, Kellyville, Marrickville) fall back to 2026-08-31, before their 2026-10-01 publication recorded in their notes. Left unchanged — no real per-suburb content date existed before this sweep, and inventing one would breach D-119. |
| #107 guides and #108 routes | All five #107 guide URLs return HTTP 200 from the local build, as do the Balmain and Hunters Hill gallery pages. The first-time renovating guide still links the Randwick suburb page. The GSC before/after comparison could not run (see unavailable inputs). |

### Changed

- `lib/suburbContent.ts` — the Ryde FAQ answer replaced a stale "Not yet - we haven't completed a Ryde job with photos published on this site..." with the approved Ryde bathroom project facts. Two photographed Ryde projects (bathroom and ensuite) have been live since 2026-12-07, so the answer contradicted the gallery.
- `lib/locations.ts`, `service-areas.json` — added `updated: 2026-12-20` to the published Ryde suburb record.
- `app/sitemap.ts` — a suburb route's `lastModified` now prefers `suburb.updated`, then `project.updated`, then the content pass, so the Ryde copy change has an accurate sitemap date.

### Gates

`npm run build --ignore-scripts` green (131 pages, TypeScript step passed); `npm run check:readability` 125/125.

### Still open on #119

Owner confirmation that the August 2026 prices and inclusions still hold; owner-confirmed completion years for Drummoyne and Enmore and any newly approved photos; Search Console and GA4 inputs listed above. No page was closed on a guess.
