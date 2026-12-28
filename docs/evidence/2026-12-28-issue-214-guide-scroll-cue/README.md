# Issue #214 — mobile "In this guide" scroll affordance

**Base:** `origin/main` `1522dda7f90be37283002c3446c4fed1747fc072` (fresh isolated worktree)
**Branch:** `design/issue-214-guide-scroll-cue-2026-12-28`
**Status:** implemented and locally verified · **open for independent review and manager sign-off** (not merged, not deployed)

Scope: `.heroGuideLinks` rules in `app/blog/blog.module.css` plus the minimal markup in
`app/blog/[slug]/page.tsx`. No article copy, link label, destination or anchor changed.

## What changed

- The existing "In this guide" caption row is now a flex row (`.heroGuideHead`) so a short,
  secondary-text cue sits on the far right of the same line:
  **"Scroll for more →"**. It uses the existing `et-caption` type scale (13 px / 500),
  `--et-text-secondary` (#545c66) on the hero canvas (#fafafa): contrast **6.49:1**.
  Visual weight stays below the magenta links, so the reading order is still title → links.
- `.heroGuideCue` is displayed only at **≤597 px**. That ceiling is measured, not a guess:
  the 83 guide rows range from 558 px to 2,620 px of content width. At 360 and 390 **all 83
  overflow**; at 640, 80/83 overflow; at 767, 78/83 overflow. The three shortest rows
  (3 links, 558–586 px) fit from a 598 px viewport, so a cue shown up to 767 px would falsely
  claim there is more to scroll on those guides. At 768 px and above the existing `flex-wrap`
  wraps the row and the cue is `display:none` (desktop layout unchanged).
- The arrow is `aria-hidden`; the words are real text in the `<nav>` accessibility tree.
  The scroll list carries `aria-describedby="hero-guide-scroll-hint"`, so at phone widths its
  Chromium accessibility description is **"Scroll for more"** (the arrow is not included).
  No link label is duplicated.
- No gradient, mask, animation, JavaScript, new dependency or new token. The list's
  `flex-wrap`, `overflow-x`, gap, padding, 44 px link targets and DOM order are unchanged.

## Before / after measurements

Article `/blog/bathroom-renovation-timeline-sydney/`, fresh `npm run build --ignore-scripts`
(`node_modules` installed in the worktree with `npm ci`), production server on 127.0.0.1:3487.

| 390 × 844 | before | after |
|---|---|---|
| hero height below header | 764 px | **764 px** |
| hero section height | 764 px | **764 px** |
| guide nav height (caption line + list) | 78.2 px | **78.2 px** |
| list client / scroll width | 350 / 2044 px | **350 / 2044 px** |
| first three link x positions | 20, 159.1, 437.5 | **20, 159.1, 437.5** |
| page horizontal overflow | 0 px | **0 px** |
| cumulative layout shift | 0 | **0** |
| visible cue | — | **"Scroll for more →", 103.9 × 18.2 px, x 266.1, y 557** |

| other viewports | before | after |
|---|---|---|
| 360 × 800 hero / list | 720 px · 320 / 2044 | **720 px · 320 / 2044** ; cue 103.9 × 18.2 at x 236.1, y 557, visible |
| 768 × 1024 hero / list | 944 px · 704 / 704 (wrapped, no scroll) | **944 px · 704 / 704** ; cue `display:none` |
| 1440 × 900 hero / list | 804 px · 1200 / 1200 | **804 px · 1200 / 1200** ; cue `display:none` |

Health/date/CTA geometry above the guide, link text, hrefs and link rectangles are identical
before and after on all four viewports (`before/measurements.json` · `after/measurements.json`).

### Whole article route class — all 83 guide articles

Every built `/blog/<slug>/` route was loaded at 360×800, 390×844, 640×900, 767×1024, 768×1024
and 1440×900 before and after (`sweep-before.json` · `sweep-after.json`).

| viewport | rows overflow | cue visible after | hero / link count / client / scroll-width diffs |
|---|---|---|---|
| 360 × 800 | 83 / 83 | **83 / 83** | 0 |
| 390 × 844 | 83 / 83 | **83 / 83** | 0 |
| 640 × 900 | 80 / 83 | 0 (short guides fit; see 597 px ceiling) | 0 |
| 767 × 1024 | 78 / 83 | 0 | 0 |
| 768 × 1024 | 0 / 83 | 0 (row wraps) | 0 |
| 1440 × 900 | 0 / 83 | 0 | 0 |

Minimum content width is 558 px (`bathroom-renovation-essential-upgrades`), so with the fixed
40 px phone gutters every row overflows below a 598 px viewport. Page horizontal overflow is
0 on all 83 rows at every viewport. The 3 guides that fit at 640 and 5 that fit at 767 are
`bathroom-renovation-essential-upgrades`, `small-bathroom-storage-solutions`,
`bathroom-tiling-and-finishes-guide` (+ `bathroom-trends-australia-right-now`,
`fast-bathroom-renovation-what-to-expect` at 767).

## Accessibility and interaction evidence

**Keyboard at 390 px** (`interaction-after.json`):
- Tab reaches all **7/7** guide links (tabs 7–13 of the document), each `:focus-visible` with
  the 3 px magenta focus outline.
- The browser scrolls the row as focus advances: scrollLeft 0 → 402 → 737 → 1284 px.
- ArrowRight on a focused link scrolls the row 0 → 40 px; ArrowLeft returns it to 0.
- Enter on the last link resolves to its section; the heading lands at 95.5 px, 21.5 px below
  the 74 px header.
- Three long labels are only partly inside the 350 px box while focused (the longest is 431 px
  wide, wider than the box). They still have a scroll path, and the same three occurred before
  the change; nothing was clipped or hidden by the cue. This is unchanged from `interaction-before.json`.

**Touch at 390 and 360 px** (`interaction-after.json`, raw CDP touch drags):
- 390: scrollLeft 0 → **1694 = maxScroll** (2044 − 350); page scrollY stays 0; page overflow 0.
- 360: scrollLeft 0 → **1724 = maxScroll** (2044 − 320); page scrollY stays 0.
- At the end the last link's right edge is at 370.3 px against the list's 370 px edge
  (sub-pixel), i.e. its end is revealed. Its full 431 px label never fits in a 350 px box at once.
- Tap checks (`touch-activation-after.json`): tapping the first and last guide links sets the
  expected anchor hash and lands the section 22 px under the header. Same result before.

**Accessibility tree at 390** (`after/390-aria.txt`, Chromium AX tree):
- navigation "In this guide" → paragraph "In this guide" → paragraph "Scroll for more" → list
  of the same 7 links with the same names/URLs as before.
- Chromium list description: **"Scroll for more"** (the arrow is excluded). At 1440 the cue
  paragraph is `display:none` and absent from the tree; the list keeps its 7 visible links.
- `before/390-aria.txt` shows no extra paragraph and no described-by text.

## Visual gate and other checks

| check | result |
|---|---|
| `npm run build --ignore-scripts` (before → after) | PASS, exit 0 · **131 → 131** static pages · `npx tsc --noEmit` exit 0 |
| scoped visual gate — 4 blog articles × 390/768/1440 | **12/12 rows**, 0 unlisted failures, before and after (`gate-before/report.json`, `gate-after/report.json`, both `contact-sheet.html` with `shots/`) |
| default `node scripts/visual-gate.mjs http://127.0.0.1:3487` — 13 routes × 3 viewports | **39/39 rows**, 0 unlisted failures, exit 0 (`gate-default-after/report.json`; 49 pre-existing recorded-baseline items unchanged) |
| `node scripts/check-design.mjs` | PASS — no mechanical pattern count above baseline |
| `npm run check:readability` | PASS — 125/125 pages ≥ 60 |
| `npm run audit:focus` / `audit:landmarks` / `audit:navigation` | exit 0 · 15/15, 8/8, 11/11 source checks (rendered checks skipped without a base URL) |

Scoped gate routes: `/blog/bathroom-renovation-timeline-sydney/` (issue example),
`/blog/bathroom-renovation-essential-upgrades/` (shortest guide),
`/blog/bathroom-renovation-cost-sydney/` (default gate's guide route),
`/blog/bathroom-lighting-ideas/` (long guide with cover). No visual or budget number changed.

## Files in this pack

- `before/360-hero.png`, `before/390-hero.png`, `before/768-hero.png`, `before/1440-hero.png`
  and `before/*-guide.png` (2× close-up of the caption + row) — baseline.
- `after/…` — identical set after the change. Compare `before/390-hero.png` with
  `after/390-hero.png`; the only difference in the first screen is the cue at the right of
  "In this guide".
- `before/measurements.json` · `after/measurements.json` — geometry, styles, CLS, link rects.
- `before/390-aria.txt` · `after/390-aria.txt` (plus 360/768/1440) — accessibility snapshots.
- `sweep-before.json` · `sweep-after.json` — 83-route sweep.
- `interaction-before.json` · `interaction-after.json` — keyboard + touch drag.
- `touch-activation-before.json` · `touch-activation-after.json` — touch tap on anchors.
- `gate-before/` · `gate-after/` — scoped before/after visual-gate reports, contact sheets, shots.
- `gate-default-after/report.json` — default 39-row visual-gate report.

## Notes for the independent reviewer / manager

- **Not closed, not merged, not deployed.** Branch checkpoint only. The worktree is
  `D:\tmp\etr-issue214-2026-12-28` (branch `design/issue-214-guide-scroll-cue-2026-12-28`).
- The cue is intentionally restricted to ≤597 px because all 83 guides genuinely overflow
  there. At 598–767 px the row can still scroll for most guides, but no cue is shown because
  the three shortest rows fit — the same behavior those widths had before #214.
- Independent 9.5/10 design review on 390×844 and 1440×900, and manager sign-off, are still
  to be done. No owner decision is needed.
- Residual note: `aria-describedby` points at the cue paragraph. Chromium still exposes its
  text as the list description at ≥598 px, where the paragraph itself is `display:none`; this
  is the same hidden-hint pattern the site already uses for the packages comparison table.
  The visible cue and its paragraph are absent from the accessibility tree at 768/1440.
