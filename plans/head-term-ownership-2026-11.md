---
milestone: "Batch: Head-term ownership & rank tracking"
status: Active — #129 and #130 closed 2026-11-30 after independent review (D-200; `ee8784e`, `8d76b5c`,
  `cd29ea4`); #131 complete except its 2026-12-12 re-check; #132 guard and report both built and verified,
  with only the first real report (data) and the 2027-01-05 cycle run left
author: Claude (Opus 5.5), 2026-11-29
data: the owner's Search Console UI export (28 days, 2026-10-31 → 2026-11-27) plus UI pulls made the same day. Raw
  files are kept off this public repo; the figures the issues need are quoted below.
---

# Head-term ownership & rank tracking (2026-11)

## The owner's question
ETR isn't on page one for "bathroom renovations Sydney" and related searches, and the average position looks worse
than it should. Find the root causes from the data, fix them, and add safeguards so they don't come back.

## What the data shows (verified 2026-11-29)
1. **Google ranks the wrong page for the head term.** For "bathroom renovations sydney" (28 days), Google showed
   `/services/` (a 495-word services index) 233 times at position 55.3. The www homepage and `/services/bathroom-renovations/`
   did not appear at all. In the 2026-08-05 → 11-02 pull, the homepage held this query at position 9.0 on 47 impressions (#108).
2. **Four pages claim the phrase.** Live crawl titles and H1s:
   - `/`: "Bathroom Renovations Near You in Sydney" (`app/page.tsx:54`, H1 `:285`)
   - `/services/`: "Bathroom Renovations Across Sydney" (`app/services/page.tsx:28`, H1 `:62`)
   - `/ai/`: "Bathroom Renovations Sydney" (`app/ai/page.tsx:362`, H1 `:67`)
   - `/services/bathroom-renovations/`: H1 "Bathroom Renovations Sydney" (`lib/businessInfo.ts:381`)
   D-71 wanted exactly one page for this term. In practice it now has four.
3. **Tier-1 suburb pages are nearly orphaned.** In-content inlinks (live crawl, 119 URLs):
   Baulkham Hills 2, Castle Hill 3, Kellyville 2, Marrickville 2, Ryde 2, Randwick 4. Gallery projects get 12–32.
   For "bathroom renovations castle hill", Google shows `/gallery/castle-hill-bathroom/` (429 impressions @ 35.6) over the
   suburb page (44 @ 38.9).
4. **Local strength sits around the Business Profile address (Granville).** The apex URL `https://elitetouchrenovations.au/`
   keeps getting impressions every day (3 months, still on 11-27) at local-pack-style positions: Westmead 47 @ 7.0,
   Parramatta 48 @ 9.2, Oatlands 49 @ 21.0, Pendle Hill 42 @ 22.9. No page serves that area (D-188 holds Parramatta and
   Westmead pending Keyword Planner volume). #114 confirmed the Business Profile links to **www**, so the apex
   surface's source is not yet identified.
5. **The property average is the wrong KPI.** "renovation" queries, 28 days: desktop 8,169 impressions @ 41.5 (82%) against
   mobile 1,755 @ 33.0. Australia 9,631; every other country ≤87. Blog guides and national searches
   ("bathroom waterproofing" @ 68) pull the average down further.
6. **Entity signal:** the business node's `sameAs` uses the `share.google` short link (`lib/businessInfo.ts:323`), not the
   canonical Maps URL.

## Owner decision (2026-11-29, in chat)
- **The homepage owns "bathroom renovations Sydney"** and its variants. `/services/`, `/ai/` and the bathroom hub stop using
  it as their title or H1. The hub keeps the full-renovation service intent and stays the parent of the location tree (D-71).

## Root causes → safeguards
| # | Root cause | Fix now | Safeguard |
|---|---|---|---|
| A | Four pages claim one head term | #129 | #132 (port of 4EP #639) |
| B | Suburb pages get almost no links | #130 | The guard's ≥3-inlinks warning |
| C | The strongest local area has no page | #131 | — |
| D | No per-URL rank tracking | — | #132 (port of 4EP #638) |

## 30-point SEO framework (owner paste, 2026-11-29)
It produced the `sameAs` fix (entity corroboration) and the measurement rule: owner-URL share and mobile position, not
one average. Everything else is already tracked: #128 AI answers, #67 local photos, #111 leads by landing page, and the
directory work in `docs/`.

## Checklist
- [x] 1. Homepage owns "bathroom renovations Sydney" + `sameAs` — #129 (closed 2026-11-30, review PASS, D-200)
- [x] 2. Tier-1 suburb page links — #130 (closed 2026-11-30, review PASS: 9–11 inlinks, was 2–4)
- [x] 3. Granville-area volume test — #131 (D-197; the 2026-12-12 apex re-check stays open)
- [ ] 4. Monthly report + build guard — #132 (guard `7d8b8d9`, report `6e9f447`; both verified 2026-12-05, only the first data pull and the dated cycle run remain)
- [x] Guardrails §3 rows (shared-core:v2) — done 2026-11-29
- Tracker: #133
- [ ] Re-measure 28 days after item 1 deploys (**2026-12-24**): query × page for "bathroom renovations sydney" — the homepage should hold it and `/services/` fall away (#129) — and the suburb page's share of impressions should rise for the five suburb queries (#130). Both issues close on review; these measurements are carried here. Search Console state on 2026-12-01: sitemap Success, 119 discovered, last read 2026-11-28; "Request indexing" queued for `/`, `/services/`, `/ai/` and the hub (recorded on #129).
