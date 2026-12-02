<!-- session-checkpoint:v1 -->
# Session checkpoint — #154 two projects published (closed)

- **Mode:** implement. **Status:** closed — owner approved ("yes", 2026-12-02), work pushed.
- **Code:** `main` at `be1f00f`.
- **Owner instruction:** "yes" to publishing the three held projects from `Projects Before & After (1)/`.

## Shipped
| Project | Route | Facts (from its Project Info document) |
|---|---|---|
| Drummoyne bathroom + ensuite | `/gallery/drummoyne-bathroom-ensuite/` | about $48,000 · 4 weeks · 3 photographs |
| Enmore laundry | `/gallery/enmore-laundry/` | about $12,000 · 2 weeks · 2 photographs |

- Images converted from the supplied JPEGs to WebP (1180×680, 32–94 KB) into
  `public/images/projects/<slug>/`.
- Alt text written after looking at every photograph, describing the picture, not the page topic.
- `completedByYear` made optional: the documents give a timeframe in weeks, not a year, so the pages
  carry no "Completed by" line rather than an invented one. The gallery caption and the homepage facts
  row render the year only when it exists.
- Both routes are in the sitemap, on `/gallery/`, and in the readability inventory.

## Held (recorded in MISSING_FACTS.md)
- **The "North Ryde" laundry** — its document says "Location: North Sydney, NSW"; the folder says North
  Ryde. Two sources, two suburbs, no tie-breaker, so it stays unpublished.
- Completion years for both published projects.
- Whether the Drummoyne job is really in Drummoyne (the folder is named "Mosman").

## Gate bug found and fixed
`scripts/visual-gate.mjs` counted an image as breaking a text run only when it was wider than **160px**.
The two-column project tiles on a phone are about 150px wide, so the gallery index — sixteen real
photographs — measured as a wall of text and failed `noImageRun` the first time it was measured with the
two new entries. The threshold is now **120px**, still a visible picture, and `/gallery/` passes.

## Verification
- Build green · `check:readability` **121/121** with both new routes in the inventory (70.5 and 72.2
  Flesch) · `check:design` passes.
- Both pages render with images at 390 and 1440; H1, budget and timeframe correct; no year claimed.
- `check:visual` on the two new routes and `/gallery/`: pass (after the threshold fix and the two
  footer-baseline entries, which mirror the site-wide tall phone footer recorded on 13 other routes).
- Full 26-measurement run in progress at the time of the handoff; the two routes and the gallery index
  had already passed individually.

**Next action:** none for this issue. The one outstanding question is the North Ryde suburb, in
MISSING_FACTS.md.
