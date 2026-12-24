# #203 Bing Search Performance baseline — ETR — 2026-12-24

**Status: BLOCKED on Bing Search Performance data. No Bing figures are recorded here.**
Prepared from local evidence only; everything in the "Non-Bing preparation" section is labelled
with its real source.

## Exact Bing data needed

- **Property:** the verified ETR property for `https://www.elitetouchrenovations.au/` (confirm exact
  property URL/type and the owner account when the tab is reattached).
- **View:** Bing Webmaster Tools → Reports & Data → **Search Performance** → **Queries** tab and
  **Pages** tab.
- **Date range:** last 28 days ending at the latest available day — on 2026-12-24 aim for
  **2026-11-26 → 2026-12-23**, and record the exact range shown.
- **Filters:** Country Australia if the view offers it; all devices; record any other filter used.
- **Export:** both tabs with query/page, impressions, clicks, CTR, average position; record export
  time. Keep raw query exports out of public issues; the aggregated report goes in the evidence
  folder.
- Separate branded queries ("elite touch", "elite touch renovations"), service queries (bathroom,
  ensuite, laundry, powder room, renovation) and location queries (suburbs/hubs) after export.

## Non-Bing preparation (NOT Bing metrics)

### What the same period looks like in Google Search Console

Source: `plans/gsc-exports/2026-12-11/position-band-2026-11-12--2026-12-09.md` — **Google Search
Console**, 28 days **2026-11-12 → 2026-12-09**, Pages tab sorted by impressions, pulled from the
owner's GSC session on 2026-12-11.

- Property totals: **184 clicks · 30,857 impressions · 0.6% CTR · average position 22.8**.
- Highest-impression pages: `/services/` 1,690 impr @ 53.8 · `/blog/ensuite-renovation-ideas-layout/`
  1,403 @ 21.2 · `/services/bathroom-renovations/inner-west/` 1,265 @ 38.6 ·
  `/blog/bathroom-niche-design-ideas/` 1,070 @ 13.6 · `/services/bathroom-renovations/hills-district/`
  1,053 @ 32.3 · `/blog/shower-seat-bench-bathroom-design/` 23 clicks, 1,020 @ 7.5 ·
  `/services/bathroom-renovations/eastern-suburbs/` 990 @ 33.7 ·
  `/blog/bathroom-waterproofing-explained/` 916 @ 45.1 · `/blog/bathroom-splashback-ideas-renovation/`
  15 clicks, 880 @ 8.9 · `/blog/bathroom-renovation-budget-planning/` 872 @ 0.1%.
- Head-term context (Google, 3 months to 2026-12-01): `plans/gsc-exports/2026-12-03/head-term-baseline.md`
  shows the phrase "bathroom renovations sydney" cluster at 0 clicks, 1.03K impressions, average
  position 45.2.

These are **Google** figures, not Bing. They cannot be compared to Bing until a Bing pull exists.

### Prioritised opportunities (≤10) — from the non-Bing evidence, each with its existing owner

| # | URL | Non-Bing evidence (GSC 28 days to 2026-12-09) | Existing owner |
|---|---|---|---|
| 1 | `/blog/bathroom-niche-design-ideas/` | 1,070 impr @ 13.6, 0.6% CTR | #115 edits shipped 2026-12-13; measure 2027-01-08 (tracked on #122) |
| 2 | `/blog/wet-room-bathroom-renovation/` | 903 impr @ 10.1, 0.4% CTR | #115; measure 2027-01-08 |
| 3 | `/blog/bathroom-colour-schemes-australia/` | 883 impr @ 11.4, 0.8% CTR | #115; measure 2027-01-08 |
| 4 | `/services/bathroom-renovations/randwick/` | 300 impr @ 18.1, 5.7% CTR | #115 (deliberately unchanged — best CTR in band) |
| 5 | `/services/` | 1,690 impr @ 53.8, 0% CTR | #132/#133 head-term owners; verdict recorded 2026-12-12: leave index page as-is |
| 6 | `/blog/ensuite-renovation-ideas-layout/` | 1,403 impr @ 21.2, 0.1% CTR | just outside the GSC band; watch next pull (#115 measurement) |
| 7 | `/services/bathroom-renovations/inner-west/` | 1,265 impr @ 38.6, 0% CTR | #130 closed; #142 link/authority work |
| 8 | `/services/bathroom-renovations/hills-district/` | 1,053 impr @ 32.3, 0% CTR | #142 |
| 9 | `/services/bathroom-renovations/eastern-suburbs/` | 990 impr @ 33.7, 0.2% CTR | #142 |
| 10 | `/blog/bathroom-waterproofing-explained/` | 916 impr @ 45.1, 0.1% CTR | #132/#133 content owners |

No row uses a Bing number and no estimate is presented as a Bing metric.

## Acceptance criteria status

- [ ] Dated report with a traceable **Bing** export/screenshots — **not met**: Bing access blocked.
- [ ] Prioritised list ≤10 with URL and existing owner — **prepared above from non-Bing evidence**;
  to be confirmed/re-ranked against the Bing pull.
- [x] Every number attributed — GSC numbers are labelled GSC.
- [x] No estimate presented as a Bing metric; no existing issue duplicated.
