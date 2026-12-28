# Issue #214 — mobile "In this guide" scroll affordance

**Base:** `origin/main` `1522dda7f90be37283002c3446c4fed1747fc072` (fresh isolated worktree)
**Branch:** `design/issue-214-guide-scroll-cue-2026-12-28`
**Status:** round-1 review at `d31e8ce` failed one P1 (the hidden hint was still announced at ≥598 px); fixed in `90830d3` · **awaiting independent re-review and manager sign-off** (not merged, not deployed)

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
- The arrow is `aria-hidden`; the words are real text in the `<nav>` accessibility tree and
  precede the list in reading order. There is **no `aria-describedby`** association: CSS hides
  the cue above 597 px and the row wraps from 768 px, and a static reference would keep computing
  "Scroll for more →" from the hidden hint where no scroll exists (round-1 review P1, fixed in
  `90830d3`). The cue text is exposed to assistive tech only at widths where it is visible; the
  list's accessible description is empty at every width. No link label is duplicated.
- No gradient, mask, animation, JavaScript, new dependency or new token. The list's
  `flex-wrap`, `overflow-x`, gap, padding, 44 px link targets and DOM order are unchanged.

## Round 2 — accessibility fix (after independent review)

- Independent review of `d31e8ce` (comment 8156166193) passed the visual, layout, keyboard,
  touch and gate checks but failed 1440×900 Smooth interactions (9.0): the unconditional
  `aria-describedby` still gave all 83 guide lists the description "Scroll for more →" at
  1440/768, where the cue is hidden and the row no longer scrolls — and on short rows at
  598–767 that fit.
- Fix commit `90830d3b9e3c6cbc039ae95da82ce41998dfa5e4`: removed `aria-describedby` from the
  guide list. The cue remains real text before the list in reading order. No CSS, layout or
  visual change. Full post-fix audit: `round2/README.md`.
- Post-fix, all **83 articles × 8 widths** (360–1440, 664 rows): **0** elements with
  `aria-describedby`, **0** lists with any description, 0 accessibility nodes mentioning
  "scroll"; the cue text "Scroll for more" is in the accessibility tree exactly when the cue is
  visible (83/83 at 360/390/597, 0/83 at 598/640/767/768/1440); the arrow is never exposed;
  page overflow is 0 at every width.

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

**Accessibility tree at 390** (`round2/after/390-aria.txt`, Chromium AX tree):
- navigation "In this guide" → paragraph "In this guide" → paragraph "Scroll for more" → list
  of the same 7 links with the same names/URLs as before.
- The cue text reads "Scroll for more" without the arrow (the arrow span is `aria-hidden`).
  The list's accessible description is **empty**; there is no `aria-describedby` at any width.
- At 768/1440 the cue paragraph is `display:none` and absent from the tree; the list keeps its
  7 visible links and its description is empty. `round2/aria-audit.json` confirms this on all
  83 articles × 8 widths (664 rows). `before/390-aria.txt` shows the baseline has no cue
  paragraph.

## Visual gate and other checks

| check | result |
|---|---|
| `npm run build --ignore-scripts` (before → after) | PASS, exit 0 · **131 → 131** static pages · `npx tsc --noEmit` exit 0 |
| scoped visual gate — 4 blog articles × 390/768/1440 | **12/12 rows**, 0 unlisted failures, before and after (`gate-before/report.json`, `gate-after/report.json`, both `contact-sheet.html` with `shots/`) |
| default `node scripts/visual-gate.mjs http://127.0.0.1:3487` — 13 routes × 3 viewports | **39/39 rows**, 0 unlisted failures, exit 0 (`gate-default-after/report.json`; 49 pre-existing recorded-baseline items unchanged) |
| `node scripts/check-design.mjs` | PASS — no mechanical pattern count above baseline |
| `npm run check:readability` | PASS — 125/125 pages ≥ 60 |
| `npm run audit:focus` / `audit:landmarks` / `audit:navigation` | after round-2 fix, run with the base URL: exit 0 · 15/15 + 20 pages / 1222 controls · 8/8 + 20 pages · 11/11 + 20 pages · **0 rendered findings** (`round2/audit-*.log`) |

Scoped gate routes: `/blog/bathroom-renovation-timeline-sydney/` (issue example),
`/blog/bathroom-renovation-essential-upgrades/` (shortest guide),
`/blog/bathroom-renovation-cost-sydney/` (default gate's guide route),
`/blog/bathroom-lighting-ideas/` (long guide with cover). No visual or budget number changed.
Round-2 re-run after the accessibility fix: scoped gate **12/12 rows**, default gate **39/39
rows**, 0 unlisted failures; build 131→131 pages; readability 125/125; design scan PASS
(`round2/gate-scoped/report.json`, `round2/gate-default/report.json`, `round2/*.log`).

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
- `round2/` — post-fix evidence: `README.md`, recaptured `after/` (same geometry and pixels),
  `aria-audit.json` + `aria-audit-summary.json` (83×8), `sweep-after.json`,
  `interaction-after.json`, `touch-activation-after.json`, `audit-*.log`, `readability.log`,
  `gate-scoped/report.json`, `gate-default/report.json` and their logs.

## Notes for the independent reviewer / manager

- **Not closed, not merged, not deployed.** Branch checkpoint only. The worktree is
  `D:\tmp\etr-issue214-2026-12-28` (branch `design/issue-214-guide-scroll-cue-2026-12-28`).
- The cue is intentionally restricted to ≤597 px because all 83 guides genuinely overflow
  there. At 598–767 px the row can still scroll for most guides, but no cue is shown because
  the three shortest rows fit — the same behavior those widths had before #214.
- Round 1 independent review of `d31e8ce` failed only the P1 fixed above. Independent re-review
  of `90830d3` on 390×844 and 1440×900, and manager sign-off, remain. No owner decision is needed.
- Round 2 (fix commit `90830d3`): the round-1 `aria-describedby` association was removed. The
  cue paragraph is still in reading order at phone widths and is absent from the accessibility
  tree when hidden; the list accessible description is empty at all widths. Awaiting
  independent re-review and manager sign-off.
