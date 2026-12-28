# #214 round 2 — accessibility description fix

**Reviewed revision (failed):** `d31e8ce3f28f3db8d0d00bcea4eb6bc9e35a0008` — independent review
comment 8156166193: 1440×900 Smooth interactions **9.0** / P1; all other criteria and checks passed.
**Fix revision:** `90830d3b9e3c6cbc039ae95da82ce41998dfa5e4` on
`design/issue-214-guide-scroll-cue-2026-12-28` (branch checkpoint; **not merged, not deployed**;
#214 stays open for independent re-review and manager sign-off).

## What was wrong

`app/blog/[slug]/page.tsx` carried `aria-describedby="hero-guide-scroll-hint"` on the guide
`<ul>` unconditionally. `.heroGuideCue` is `display:none` above 597 px and the list wraps from
768 px, but Chromium still computed the list description from the hidden hint:

- 1440×900: cue not rendered (zero box), list 1200/1200 (all 7 links visible), yet accessible
  description **"Scroll for more →"** on 83/83 articles.
- 768×1024: same on 3/3 sampled guides.
- 640/767: same on the 3/5 short guides whose rows fit.

## Fix

Removed `aria-describedby="hero-guide-scroll-hint"` from the guide list in
`app/blog/[slug]/page.tsx` (commit `90830d3`; one file, 4 lines changed — the attribute and a
comment). CSS is unchanged from `d31e8ce`. The cue is real text that precedes the list in
reading order; a static `aria-describedby` cannot follow a CSS-only breakpoint, so the
association is removed everywhere while the visible cue and its reading-order text remain
exactly where they are shown (≤597 px). No JavaScript, no visual or layout change.

## Post-fix accessibility audit — all 83 articles × 8 widths = 664 rows

Fresh `npm run build --ignore-scripts` of `90830d3` (131/131 pages) served on 127.0.0.1:3487.
Fresh Chromium context per width, `document.fonts.ready` + 80 ms, DOM + CDP
`Accessibility.getFullAXTree`; script: `D:\tmp\etr-214-evidence\aria-audit-r2.cjs`, raw data:
`aria-audit.json`, summary: `aria-audit-summary.json`.

| viewport | rows | cue visible | AX text "Scroll for more" | `aria-describedby` | any list description | AX nodes mentioning "scroll" | rows overflowing | page overflow max |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 360×800 | 83 | 83 | 83 | **0** | **0** | **0** | 83 | 0 |
| 390×844 | 83 | 83 | 83 | **0** | **0** | **0** | 83 | 0 |
| 597×844 | 83 | 83 | 83 | **0** | **0** | **0** | 82 (>1 px; the shortest spills 1 px: 558 in 557) | 0 |
| 598×844 | 83 | 0 | 0 | **0** | **0** | **0** | 82 | 0 |
| 640×900 | 83 | 0 | 0 | **0** | **0** | **0** | 80 | 0 |
| 767×1024 | 83 | 0 | 0 | **0** | **0** | **0** | 78 | 0 |
| 768×1024 | 83 | 0 | 0 | **0** | **0** | **0** | 0 | 0 |
| 1440×900 | 83 | 0 | 0 | **0** | **0** | **0** | 0 | 0 |

- Every width: `ariaDescribedBy=0`, `listDescriptions=0`, `nodesWithDescriptionMentioningScroll=0`,
  and the arrow never appears as accessibility text (`staticTextHasArrow=0`).
- The cue text is exposed **exactly when visible** at all 664 rows
  (`cueTextExposureMatchesVisibility=true` for every width): 83/83 at 360/390/597, 0/83 at
  598/640/767/768/1440.
- Hero heights per width (px) are the same set as the pre-fix sweep: 360 `720, 896.8, 944.9`;
  390 `764, 877.7, 964.9`; 640 `820, 984.3, 1018.8`; 767 `944, 1048.3, 1076`; 768
  `944, 1101.4, 1177.7`; 1440 `804, 839.9`. Link counts 3–10 per article, unchanged.
- Chromium snapshots (`after/390-aria.txt`, `after/1440-aria.txt`): 390 → navigation
  "In this guide" → paragraph "In this guide" → paragraph "Scroll for more" → same 7 links;
  1440 → only paragraph "In this guide" + the wrapped list; list description empty at both.
  `after/measurements.json`: `ariaList.description` is `""` at 360/390/768/1440;
  `paragraphTexts` is `["In this guide","Scroll for more"]` at 360/390 and `["In this guide"]`
  at 768/1440.

## Width, layout and interaction re-checks after the fix

- `sweep-after.json` — 83 articles × 360/390/640/767/768/1440: **0 diffs vs the pre-fix sweep**
  (hero height, hero below header, link count, list client/scroll width, overflow, page
  overflow, cue visibility). 83/83 cue visible at 360 and 390; 0 at 640+; page overflow 0.
- `after/measurements.json` — timeline article: hero below header 764 (720 @360, 944 @768,
  804 @1440); guide nav 78.2; list 350/2044 @390 (320/2044 @360, 704/704 @768, 1200/1200
  @1440); cue "Scroll for more →" 103.9×18.2 at x 266.1, y 557 (390); page overflow 0; CLS 0.
- `interaction-after.json` — keyboard 390: 7/7 links tabbed, `:focus-visible` 3 px ring,
  browser scrolls row 0→402→737→1284, ArrowRight/Left 0→40→0, Enter lands heading below header.
  Touch: drags reach maxScroll 1694 @390 (1724 @360), page scrollY stays 0, last link's end
  reaches the list edge. `touch-activation-after.json`: first and last taps resolve to the
  expected anchors below the header.
- `gate-scoped/report.json` — 4 articles × 390/768/1440: **12/12 rows**, 0 failures, 0 unlisted.
  `gate-default/report.json` — 13 routes × 3 viewports: **39/39 rows**, 0 unlisted (49 recorded
  baseline items unchanged), exit 0.
- `audit-focus.log` — 15/15 source checks + 20 rendered route/viewport pages, **1222 visible
  controls** focus-tested, 0 findings. `audit-landmarks.log` — 8/8 + 20 pages, 0 findings.
  `audit-navigation.log` — 11/11 + 20 pages, 0 findings. `readability.log` — 125/125 pages ≥ 60.
- Build after fix: exit 0, 131→131 static pages; `npx tsc --noEmit` exit 0; `check:design` PASS
  (no count above baseline).

## Files here

- `after/` — recaptured 360/390/768/1440 screenshots, `measurements.json`, ARIA snapshots.
  Pixels are unchanged from the round-1 `after/` because the fix is attribute-only.
- `aria-audit.json` / `aria-audit-summary.json` — 664-row post-fix accessibility audit.
- `sweep-after.json`, `interaction-after.json`, `touch-activation-after.json`.
- `gate-scoped/report.json`, `gate-default/report.json`, `gate-scoped.log`, `gate-default.log`.
- `audit-focus.log`, `audit-landmarks.log`, `audit-navigation.log`, `readability.log`.
