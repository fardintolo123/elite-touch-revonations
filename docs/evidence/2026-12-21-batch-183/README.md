# Batch 183 — 9.5/10 design review evidence

**Code reviewed:** `51253b4a6aa4dbec116749fbfd936e671041b26f` · 2026-12-21
**Scope:** issues #184, #185 and #186 in milestone #16.

This record covers the three ready members of the batch. **The batch tracker
stays open** for #187 and #188, both `Not before: 2026-12-24`, and for the
known `/ai/` hero-crop residual owned by #187.

## What changed

- **#184** — the full guide hero and the shared contact grid can no longer
  widen the page. The copy and all section links lead on mobile; the desktop
  order is unchanged.
- **#185** — the shared mobile footer is a compact two-column group at ≤1023px.
  All 15 destinations remain; desktop is still the same four-column footer.
- **#186** — 76 of the 83 guide articles carry one or two curated project
  photos from `lib/projects.ts`, inserted at section boundaries. The 7 short
  guides were left without a figure. The mobile index is compact, with four
  mobile-only real-project topic photos. Privacy and terms carry accessible
  server-rendered flow diagrams, and `/ai/` carries two real-project figures.

## Verification

| Check | Result |
|---|---|
| `npm run typecheck` | PASS |
| `npm run build --ignore-scripts` | PASS, route inventory stayed whole |
| `npm run check:visual` (default 13 routes, 390/768/1440) | 39/39 within budget or recorded baseline; 0 unlisted |
| Scoped gate, 89 routes × 390/1440 | **one unlisted failure**: `/ai/` @390 Artarmon hero `cropRatio 0.33`, pre-existing and owned by waiting #187 |
| Independent review, 90 routes × 390/1440 | PASS — all eight criteria ≥9.5, no blockers; reviewer did not implement the batch |
| `node scripts/check-design-review.mjs docs/evidence/2026-12-21-batch-183/review.json --routes …` | PASS |
| `npm run check:design` | PASS, no new pattern over baseline |
| `npm run check:readability` | 125/125 pages ≥60 |
| `npm run audit:focus` / `audit:landmarks` / `audit:navigation` | 15/15, 8/8, 11/11 source checks; no rendered findings |
| Reduced motion / mobile menu at 390 | no running animations; menu opens and closes |
| 320px, 768px, 720px (1440 at 200%), 125% text | shared hero/footer/contact no overflow; footer 1.32 screens at 320 |

Independent detail and the P2/P3 follow-ups are in
[`independent-review.md`](independent-review.md) and
[`.impeccable/critique/issue-183-independent-review.md`](../../../.impeccable/critique/issue-183-independent-review.md).
The independent review says no P0/P1 findings and that #184, #185 and #186 can
each close on their own acceptance scope.

### Measured outcomes

- Guide cover pages at 390×844: `scrollWidth == clientWidth == 390`, H1 top
  106px (was 910px on lighting and 1,203px on heritage). 320px and 720px have
  no overflow.
- Footer at 390×844: 1,074px = **1.27 screens** (was 1,488px = 1.76), 15/15
  anchors, no clipped labels, last-link focus visible. Desktop remains 605px
  and 0.67 screens.
- `/blog/` mobile: **14.84 screens** (was 21.45). The longest topic section is
  3.5 screens. Descriptions are hidden only below 768px and remain in the
  served HTML.
- All 83 guide articles: longest hero/body/FAQ stretch without a visual is
  ≤4 screens at both 390 and 1440.
- `/privacy/` and `/terms/`: no-image runs fall to 2.13 and 1.51 screens.
- `/ai/`: no-image runs fall to 1.6 screens.

## Evidence files

- [`review.json`](review.json) — the independent 90-route, 180-row 9.5 review.
- [`independent-review.md`](independent-review.md) — findings and verdicts.
- [`visual-gate-report.json`](visual-gate-report.json) — scoped 89-route gate.
- [`default-visual-gate-report.json`](default-visual-gate-report.json) — the
  default 13-route gate, including home and the 768px tablet sweep.
- [`comparison.html`](comparison.html) — representative first-screen
  before/after pairs with links to full-page evidence copies.
- `before/` and `after/` — 36 representative full-page and fold captures at
  390×844 and 1440×900.

The **full** before/after capture set (90 routes × 2 viewports, plus the
representative 768 checks) is kept in the local evidence workspace at
`D:\tmp\etr-batch183\` (`before-shots/`, `gate-final/shots/`,
`gate-default/shots/`, and `reviewer-phase1/`). It is not committed because
the public repository does not need another ~150 MB of generated screenshots.

## Residual warnings

1. **`/ai/` @390, Artarmon hero `cropRatio 0.33`** — pre-existing, outside the
   #186 changes, owned by waiting #187. The scoped gate reports it as its only
   failure. Unverified until #187 resolves it.
2. **Home recorded baseline entries** — image upscale, the recorded 0.33 crop
   and button/card style counts are in `design/visual-baseline.json` and owned
   by #138/#140 (crop/current design work by #187/#188). The shared
   footer/contact changes introduce no new unlisted home finding.
3. **Home 320px overflow** — 16px from its package-tier tab strip; pre-existing
   and not in the shared footer/hero/contact changed here.
4. **P2/P3 follow-ups** — new caption link hit area (18px) and repeated “See
   this project” names, compact footer link hit areas (24px), legal diagram
   caption alignment and 320px text scale, `/ai/` 760px figures left-aligned
   in a wide section, and the mobile In-this-guide scroller width. These are
   recorded in the independent review, not fixed in this batch.

## Next trigger for the batch

On or after **2026-12-24**, run `sunrise #183`, then #187 and #188 in order.
Do not start either early. After #187/#188 land, re-run the full inventory
gate and review, then delete the `Batch:` milestone only when it is empty.
