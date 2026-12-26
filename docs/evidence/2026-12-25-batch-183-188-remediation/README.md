# #188 review remediation — PackageSwitcher mobile labels and closing-card coverage — 2026-12-25

> **CORRECTION (2026-12-26).** The effective-label figures recorded below for `f9630fe` were
> computed as width ÷ viewBox width. That ignores the 360/340 height limit: the `.plan` box rendered
> 286×270.11, so Chromium's real `getScreenCTM()` scale was 1.007871 (Basic) and 0.823504
> (Standard/Premium) at 390 — not 1.067 / 0.872 — and 1.550548 / 1.266911 at 1440. The actual
> effective 12px labels at `f9630fe` were **12.09 / 9.88 / 9.88px at 390** and **18.61 / 15.20 /
> 15.20px at 1440**; the width-based figures in this file were wrong and the typography blocker was
> not cleared. The round-2 review (comment 8070484816) found the same. The corrected sizing is
> measured with `getScreenCTM()` in
> [`../2026-12-26-batch-183-188-plan-labels/`](../2026-12-26-batch-183-188-plan-labels/README.md),
> and `recheck-188.json` here now keeps the old numbers as `widthRatioLabelPx` beside the true
> `ctmScale` / `effectiveLabelPx` values.

Follow-up to the independent FAIL of `6d9dacf` (#188 issue comment 8067285615). This commit is
separate from the preceding #187 remediation (`ac4921e`) and leaves both earlier commits intact.
No merge, deploy, PR change, budget or baseline change.

## Fixes

- **PackageSwitcher mobile plan geometry.** Removed the inner `.drawing` field's remaining
  `padding:16px`, `border-radius:20px` and `background:canvas`, the last leftover of the old
  nested-card treatment (BathroomPlanner's stage is already plain). The plan now uses the paper
  panel's own padding directly, like the planner drawing. At 390 the plan width is **286px** across
  all three tabs, up from **254px** after `6d9dacf` and above the **278px** parent width. **Corrected
  (see the notice above):** this width did not produce 10.46–12.81px effective labels, because the
  360/340 box still height-limited the square viewBox to 286×270.11. By `getScreenCTM()` the
  `f9630fe` labels were **12.09px Basic and 9.88px Standard/Premium at 390** (dimension text 13.10 /
  10.71px), and **18.61 / 15.20 / 15.20px at 1440** (dimensions 20.16 / 16.47px) — so the 390
  Standard/Premium labels stayed below the 12px floor. Caption height is 39px at 390 and 19.5px at
  1440. All three tabs were measured after clicking/tapping each one; `recheck-188.json` records
  raw widths/viewBoxes plus the corrected CTM fields and `panels/` has all six tab captures.
- **Closing-card coverage gap closed by reverting the global change.** `.et-closing-card` is back on
  `--et-ink-900` (`rgb(20,20,22)`) on every route, exactly as before #188. Its #188 background
  change is gone, so routes outside the 41-route gate surface cannot be affected. `.et-card-dark`
  keeps the new borderless, shadowless `radius-lg`/`ink-800` role; the home card count is still
  within budget (3 / 3 / 3 at 390/768/1440, budget 3). The dark proof card and the restored closing
  card are deliberately two of the three allowed home styles at 1440.
- **Controls and docs.** `/privacy/` and `/terms/` (outside both visual gates) contain no closing
  card and remained unchanged; the out-of-gate blog details
  `/blog/bathroom-renovation-cost-sydney/` and
  `/blog/underfloor-heating-bathroom-renovation/` both still report closing card background
  `rgb(20,20,22)` equal to the token (overflow 0, no bounded hero). `.et-media-frame`'s leftover
  placeholder fill was also removed so the photo-frame statement in `DESIGN.md` is true. The stale
  `space-12` "card padding" row (48px) now points to the 40px paper-card rule, and the card
  variant paragraph records the restored closing surface and the three-role home budget.

## Final verification (fresh production build, 131 pages)

- `npm run build --ignore-scripts`: exit 0, 131 pages. `npm run typecheck`: pass.
  `npm run check:design` and `npm run check:instructions`: pass.
- **Full default gate:** 39 measurements, exit 0, **0 unlisted**, 1 raw recorded baseline
  (`/ @390 noImageRun` 2.80). Final home cardStyles **3/3/3**; `/packages/` **2/3/3** and hero
  1.14/1.14/0.87 at 390/768/1440; bathroom **3/3/3**; Inner West **2/2/2**. No budget or baseline
  changed. See `after-default-39-measurements.json` and `after-default-gate.log`.
- **Scoped 33-route gate:** **99 measurements, exit 0, 0 failures, 0 unlisted**
  (`after-scoped-33-measurements.json`, `after-scoped-gate.log`). Together this is the complete
  affected surface; unchanged out-of-gate routes are covered by the revert-to-parent negative
  controls above rather than by a global style change.
- **Interaction recheck on the final build** (`interaction-checks.json`): 390 touch and 1440
  keyboard planner still advance, Back works, handoff carries room/timing/size note to the form,
  the required focus ring is visible, package tabs work, comparison table/cards retain all three
  prices, CTA `/contact-us/` and browser Back work, and one tel activation produces exactly one
  `phone_call_click`. Reduced-motion planner completes with animations off.
- The independent reviewer's remaining #188 criterion was typography at `/ @390`. **At `f9630fe` it
  was still failing** (the corrected numbers are in the notice above); the fix landed in the next
  commit and is evidenced in `../2026-12-26-batch-183-188-plan-labels/`. The #187 remediation
  preceding this commit separately re-runs full/scoped gates and fitted-photo audits (22→0
  violations DPR1, 0 DPR2 desktop).

## Files and next step

Evidence: this README, `recheck-188.json`, `recheck-188.log`, `interaction-checks.json`, `panels/`,
`after-default-39-measurements.json`, gate/build/check logs. Screenshots `home-390-fold-after.jpg`
and `home-1440-fold-after.jpg` show the restored homepage above the fold.
#188 stays open; a fresh independent review of the amended branch is requested. #187 remains a
separate preceding commit for its own fresh review.
