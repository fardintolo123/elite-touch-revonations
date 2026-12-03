# Head-term baseline — 2026-12-03 (issue #129 / batch #133)

Pulled from Google Search Console (property `sc-domain:elitetouchrenovations.au`) on
2026-12-03 by the owner-authorised agent session. Aggregated figures only; no raw export
is committed to this public repo.

## The head query, filtered

Method: Performance → date range **Last 3 months** → `+ Add filter` → **Query · Queries
containing** → `bathroom renovations sydney` → **Queries** tab, then **Pages** tab.
URL after applying: `…/performance/search-analytics?num_of_days=90&breakdown=…&query=*bathroom%20renovations%20sydney`

| Metric | Value (to 2026-12-01, the last day GSC had) |
|---|---|
| Clicks | **0** |
| Impressions | **1.03K** (≈1,030) |
| Average CTR | **0%** |
| Average position | **45.2** |

This is a cluster of queries containing the phrase, not one query. The owner's 28-day
view of the single exact query (to 2026-11-27, before the change deployed) read
**233 impressions at 55.3** — consistent: the site is on page five or worse, not page two.

## Context: the whole property, last 3 months, all queries

Totals: **383 clicks · 58,853 impressions · 0.7% CTR · average position 25.6**.

Top pages (unfiltered, so they include non-head terms):

| Page | Clicks | Impressions | CTR | Position |
|---|---:|---:|---:|---:|
| `/blog/shower-seat-bench-bathroom-design/` | 58 | 2,268 | 2.6% | 6.3 |
| `/blog/bathroom-splashback-ideas-renovation/` | 23 | 1,048 | 2.2% | 10.4 |
| `/` (www homepage) | 19 | 926 | 2.1% | 30.2 |
| `https://elitetouchrenovations.au/` (apex) | 18 | 851 | 2.1% | 13.0 |
| `/blog/bathroom-demolition-what-to-expect/` | 16 | 1,122 | 1.4% | 13.1 |
| `/blog/bathroom-ventilation-sydney-renovation/` | 16 | 1,105 | 1.4% | 4.9 |
| `/blog/bathroom-renovation-contract-guide/` | 13 | 543 | 2.4% | 6.4 |
| `/blog/bathroom-renovation-neighbours-noise/` | 12 | 508 | 2.4% | 6.1 |

Two things this shows:

1. **The guides rank; the money pages do not.** Nine blog posts sit at positions 4.9–13.1
   while the homepage sits at 30.2 and the service pages are not in the top rows at all.
   That is a relevance/authority pattern, not a metadata pattern.
2. **The apex URL still earns more impressions at a better average position (13.0) than
   the www homepage (30.2).** That is the Granville profile's website link (D-197), which
   is still unclaimed, so the site is being represented by a page it does not control.

## What to compare on 2026-12-24

Same filter, 28-day window, plus these two additions:

- **Pages** tab for the filtered query: the homepage should hold the majority of the
  cluster's impressions; `/services/` should fall away from where it was (233 impressions
  at 55.3 in the 28 days to 2026-11-27).
- The five suburb queries (#130): `bathroom renovations castle hill`, `… baulkham hills`,
  `… kellyville`, `… marrickville`, `… ryde` — the suburb page's share should rise.

## Caveat

GSC data lags 2–3 days and this pull is a 3-month window that is mostly *pre-change*
(change deployed 2026-11-30, recrawl requested 2026-12-01). It is a baseline, not a result.
No claim about post-change movement is possible from it.
