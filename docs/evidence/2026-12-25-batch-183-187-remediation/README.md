# #187 remediation — fitted pixels, hero composition, Randwick grid — 2026-12-25

Second #187 pass on `design/batch-183-2026-12-24`, a separate commit after #188 `6d9dacf` (and after the
independent review of `7d324b5` returned FAIL). Branch only: no merge, deploy, PR change, baseline or
budget edit. The parent #188 commit is intact.

## What the failed review found, and what this pass changes

| Review finding | Remediation |
|---|---|
| Fitted enlargement remained above 1.15x: ContactSection selected 640/750px rasters for a 588×676 cover box; capped desktop heroes were 1.17–1.29x; Inner West secondary photos were 1.19–1.20x | ContactSection now asks for an 800px candidate at ≥1024 (`sizes`), selecting 828×611 → **1.11x** at 1440. Both proof-photo Image hints in the location template now request the larger candidate (`(min-width:1024px) 720px, 420px`) → Inner West secondary photo **0.71x @390 / 1.11x max route** (was 1.19/1.20). The 768 Then/Now hint is 480px → **0.68/0.70x** (was 1.14/1.17). |
| Hero photo became a short top band leaving a 571px/501px ink void, and the desktop 1240px cap left 88px ink gutters | Below 1024px home, page-backdrop and location heroes are now one flow composition: copy first on ink, then the photo in its own frame (home 4:3; page backdrop 3:2; location 16:10) at the bottom of the same rounded card. No absolute top band, no ink under the photo. At ≥1024, page-backdrop and location heroes are a centred **1280px** card with `min-height: 560px` and natural content height; the photo fills the whole card. The desktop home hero stays as before. |
| Randwick desktop grid lost column alignment and had a 240.82px row hole under the landscape while portraits were taller | A gallery with consecutive portrait images gets `et-photo-grid--portrait-pair`: its landscape spans the full 1200px row (1200×800) and the two portraits share equal 560px columns with their outer edges on the 120/1320 container edges (80px centre gap, 24px row gap). At 768 both portraits are equal 340×453.33 columns. Single trailing portrait galleries (Artarmon, Castle Hill) centre the last detail across the full row at ≤545px. Landscape `sizes` for a pair gallery requests 1200px at desktop. |
| `/ai/` is not a valid negative control because it also uses the changed backdrop path | `/ai/` is measured as an affected page (hero 0.62 / 0.94 / 0.98 screens at 1440/768/390). Untouched text-only service heroes `/services/laundry-renovations/` (hero 0.53 / 0.38 / 0.56) and `/services/powder-room-renovations/` (0.46 / 0.34 / 0.56) are the unchanged controls; both pass. |

No copy, links, prices, schema, tracking, client boundary, dependency or route was removed.

## Verification (fresh production build, 131 pages)

- `npm run build --ignore-scripts`: exit 0, 131 pages. `npm run typecheck`: pass.
  `npm run check:design` and `npm run check:instructions`: pass.
- **Full default gate** (`after-default-39-measurements.json`): 13 routes × 390/768/1440 = 39 rows,
  **exit 0**, 1 raw failure = the pre-existing recorded `/ @390 noImageRun` baseline (2.80); 0 unlisted.
  This matches the parent result; no baseline or budget changed.
- **Scoped 33-route gate** (`after-scoped-33-measurements.json`): 99 rows across every gallery, all
  service/location/hub routes and `/ai/`, **exit 0, 0 failures, 0 unlisted**.
- Key gate readings after (390 / 768 / 1440): home hero **0.95 / 0.96 / 0.97** screens; `/services/`
  **1.01 / 0.97 / 0.64**; bathroom **1.05 / 0.97 / 0.64**; Inner West **0.93 / 0.94 / 0.65**;
  Castle Hill **0.88 / 0.89 / 0.62**; `/ai/` **0.98 / 0.94 / 0.62**. All within the unchanging budgets.
- **Fitted-pixel audit** (`capture-review.mjs` on 16 affected routes × 390/768/1440, 393 images,
  DPR 1): before this pass **22 violations across 16 route/viewport rows**; after **0 violations**
  (`after-fitted-photo-summary.json`, full measurement in `after-fitted-photo-measurements.json`).
  Independent reviewer's DPR-2 desktop audit had 3 failed hero readings; this pass's DPR-2 @1440
  re-run across the same 16 routes/131 images has **0 violations**, worst fitted scale 1.14
  (`after-fitted-photo-dpr2-1440-summary.json`). Worst DPR-1 fitted scale after is 1.15, within budget.
- Representative before → after: `/about-us/` closing photo 640×472 → **828×611** in the same 588×676
  box, 1.43× → **1.11×**; `/services/` hero 1240×876/1126×748 → **1280×575.31/1126×748**, 1.17× →
  **1.14×** (crop 0.94 → 1.48); Inner West hero 1240×876/1180×680 → **1280×588.95/1180×680**, 1.29× →
  **1.08×** (crop 0.82 → 1.25); Inner West secondary 350×263/384×221 → **350×263/640×369**, 1.19× →
  **0.71×**. `/` @768 hero is 752×564 at 0.92× with the entire photo in the first fold. Randwick
  portraits remain **1.13× fitted / 1.13 crop**, now 560×746.66 in the two aligned columns; its
  landscape is 1200×800 at **1.07× fitted / 1.0 crop**.

## Visual records

Same names in `before/` (parent #188 build) and `after/` (this pass):

- Home: [390 fold](after/home__390__fold.jpg) · [768 fold](after/home__768__fold.jpg) ·
  [1440 fold](after/home__1440__fold.jpg) — before counterparts beside them.
- `/services/`: [390](after/services__390__fold.jpg) · [768](after/services__768__fold.jpg) ·
  [1440](after/services__1440__fold.jpg).
- Bathroom service: [390](after/services_bathroom_renovations__390__fold.jpg) ·
  [768](after/services_bathroom_renovations__768__fold.jpg) ·
  [1440](after/services_bathroom_renovations__1440__fold.jpg).
- Inner West: [390](after/services_bathroom_renovations_inner_west__390__fold.jpg) ·
  [768](after/services_bathroom_renovations_inner_west__768__fold.jpg) ·
  [1440](after/services_bathroom_renovations_inner_west__1440__fold.jpg).
- Randwick grid section: [1440 before](before/randwick-grid-1440.png) ·
  [1440 after](after/randwick-grid-1440.png) · [768 before](before/randwick-grid-768.png) ·
  [768 after](after/randwick-grid-768.png).
- Contact closing card at 1440: [before](before/closing-card-1440.png) ·
  [after](after/closing-card-1440.png). Full-page 1440 Randwick captures are also in both folders.

`before-fitted-photo-summary.json` records the 22 violations at the parent. The independent
reviewer's own before/after suite remains at `D:\tmp\etr-review-187-artifacts\`.

## Still open

This is implementation and self-verification evidence only. A **fresh independent ≥9.5 review** of
#187 is still required; #187 stays open. #188's independent review at `6d9dacf` separately failed on
PackageSwitcher mobile label sizing and closing-card coverage; that is being corrected in a following
#188 remediation commit, not in this commit.
