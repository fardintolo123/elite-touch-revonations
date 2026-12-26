# #188 round-3 remediation — PackageSwitcher plan geometry and rendered label size — 2026-12-26

Follow-up to the independent round-2 FAIL at `f9630fe` (#188 issue comment 8070484816). One new
commit on `design/batch-183-2026-12-24`; parent `f9630fe` and the earlier `ac4921e`/`6d9dacf`/`7d324b5`
history are untouched. Only #188: no #187 hero/gallery file is edited, no budget or baseline is
changed, nothing merged or deployed. Work started 2026-12-25 and, after a host pause, finished and
verified 2026-12-26.

## Root cause and fix

The `.plan` SVG has a **square** viewBox (`span + 2 × PAD`: 268 for Basic, 328 for Standard/Premium),
but the CSS gave it `aspect-ratio: 360 / 340`. At 390 the box was therefore height-limited to
286×270.11, and Chromium scaled the 328-unit Standard/Premium frame by **0.823504** (12px label =
**9.88px**), not by the width ratio 0.872 that the previous evidence reported. Basic scaled by
1.007871 (12.09px). At 1440 the real values were 15.20px (Standard/Premium) and 18.61px (Basic).

- [`components/PackageSwitcher.module.css`](../../../components/PackageSwitcher.module.css):
  `.plan` `aspect-ratio: 360 / 340` → **`1 / 1`**, matching its square viewBox. The box is now
  286×286 at 390 and 440×440 at 1440; the CTM scale equals the width ratio (0.871951 / 1.341463 for
  the 328-unit frames, 1.067164 / 1.641791 for the 268-unit Basic frame).
- The 328-unit Standard/Premium frames now use `.label` **14px** and `.dimText` **15px** (from
  12/13), so after that scale the rendered text is **12.21px** labels and **13.08px** dimensions at
  390 — above the 12px floor. At 1440 those are 18.78px and 20.12px.
- The 268-unit Basic frame keeps 12/13 units through `.planCompact` (set in
  [`components/PackageSwitcher.tsx`](../../../components/PackageSwitcher.tsx) when
  `span < 240`): it already scales up at 390, so its labels render at **12.81px** (dimensions
  13.87px; 19.70 / 21.34px at 1440). At 14 units the Basic "600 mm vanity" label crosses the shower
  screen, which the prototype showed; the compact class avoids that.
- Nothing else changes: no card role, colour, padding, radius, heading, copy, CTA, tab behaviour or
  dependency. `.panel` still computes 20px radius, white, card shadow, 32px (390) / 40px (1440)
  padding; `.drawing` still computes zero padding/radius and a transparent background. Caption
  heights are unchanged at 39px (2 lines) / 19.5px (1 line).

## Measured with `getScreenCTM()` after real click/tap on every tab

| Viewport | Tier | viewBox | SVG box | CTM scale | Label CSS → effective | Dimension CSS → effective | Min all text |
|---|---|---:|---:|---:|---:|---:|---:|
| 390×844 | Basic | 268 | 286×286 | 1.067164 | 12px → **12.81px** | 13px → 13.87px | 12.81px |
| 390×844 | Standard | 328 | 286×286 | 0.871951 | 14px → **12.21px** | 15px → 13.08px | 12.21px |
| 390×844 | Premium | 328 | 286×286 | 0.871951 | 14px → **12.21px** | 15px → 13.08px | 12.21px |
| 1440×900 | Basic | 268 | 440×440 | 1.641791 | 12px → **19.70px** | 13px → 21.34px | 19.70px |
| 1440×900 | Standard | 328 | 440×440 | 1.341463 | 14px → **18.78px** | 15px → 20.12px | 18.78px |
| 1440×900 | Premium | 328 | 440×440 | 1.341463 | 14px → **18.78px** | 15px → 20.12px | 18.78px |

Before, at `f9630fe` (the round-2 reviewer's `getScreenCTM()` readings): Basic 12.09px / dimension
13.10px, Standard and Premium **9.88px** / dimension **10.71px** at 390; Basic 18.61px / 20.16px and
Standard/Premium **15.20px** / 16.47px at 1440. The earlier remediation README's
"10.46–12.81px" and "16.1–19.7px" were width ÷ viewBox width and ignored the height limit; that
file and its `recheck-188.json`/`.log` are now marked corrected, with the old figures kept as
`widthRatioLabelPx` beside the true CTM fields.

`recheck-188.json` holds the full per-text record (`cssFontPx`, `uniformScale` from each text's
`getScreenCTM()`, `effectiveFontPx`, rendered box, SVG box/viewBox, caption, panel role) for all six
tab/viewport combinations, and **48/48 assertions pass**. `measure-tabs.cjs` is the script that
produced it (`node measure-tabs.cjs <base-url> <out-dir>`).

## Visual evidence

All six were captured after activating the tab by real tap (390, touch) or click (1440):

| Tier | 390 figure (clean drawing + caption) | 1440 figure |
|---|---|---|
| Basic | [home-390-basic-figure.png](panels/home-390-basic-figure.png) | [home-1440-basic-figure.png](panels/home-1440-basic-figure.png) |
| Standard | [home-390-standard-figure.png](panels/home-390-standard-figure.png) | [home-1440-standard-figure.png](panels/home-1440-standard-figure.png) |
| Premium | [home-390-premium-figure.png](panels/home-390-premium-figure.png) | [home-1440-premium-figure.png](panels/home-1440-premium-figure.png) |

`panels/` also has the full `*-panel.png` and section `*-section.jpg` captures (`section`/`panel`
are Playwright element captures, so the sticky site header appears where it crossed the viewport;
the `figure` captures are the clean crop).

## Final verification on a fresh production build (131 pages)

- `npm run build --ignore-scripts`: exit 0, 131 pages. `npm run typecheck`: exit 0.
  `npm run check:design`, `npm run check:instructions` pass; `npm run check:readability` 125/125.
- **Full default gate:** 39 measurements, **exit 0**, 0 unlisted. The only raw failure is the
  previously recorded `/ @390 noImageRun` baseline (2.80 vs 2.5 budget), unchanged. Home
  cardStyles **3/3/3**, buttonStyles 4/4/4, hero 0.95/0.96/0.97; `/packages/` card 2/3/3,
  buttons 3/3/3, hero 1.14/1.14/0.87; bathroom card 3/3/3; Inner West 2/2/2 (390/768/1440).
  No budget or baseline file changed.
- **Scoped 33-route gate:** 99 measurements, **exit 0**, 0 failures, 0 unlisted.
- **Interaction suite (40/40, 0 failures):** three package tabs by touch and keyboard
  (ArrowRight/End/Home), planner, Back, handoff, focus, comparison, CTA `/contact-us/` + browser
  Back, one `phone_call_click` per viewport, reduced motion at both widths.
- Reports/logs here: `after-default-39-measurements.json`, `after-default-gate.log`,
  `after-scoped-33-measurements.json`, `after-scoped-gate.log`, `interaction-checks.json`,
  `interaction-checks.log`, `build.log`, `typecheck.log`, `check-design.log`,
  `check-instructions.log`, `check-readability.log`.

## Out-of-scope note: 320px

The manager relayed (2026-12-26) that the #187 reviewer saw 16px of home overflow at 320px. Checked:
at a 320px viewport the document is 336 wide because the three-tab tablist is 315.95px inside the
280px content column. It is **unchanged by this commit**: overriding the new `aspect-ratio` and
label/dimension font sizes back to `f9630fe` values still gives the same 16px. 320px is outside
the 390×844 / 1440×900 acceptance sizes, so this change neither fixes nor worsens it and does not
expand #188.

## Next step

#188 stays open for a fresh independent review of the new commit. #187 is a separate earlier commit
and its own reviewer decision.
