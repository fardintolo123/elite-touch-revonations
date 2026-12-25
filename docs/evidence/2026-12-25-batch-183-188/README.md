# #188 card-role consolidation and packages hero trim — 2026-12-25

> **Review remediation:** the independent review of `6d9dacf` returned FAIL on the PackageSwitcher
> mobile label size and the unscoped closing-card tone change. This file records the first attempt;
> the corrective work and final evidence are in
> `docs/evidence/2026-12-25-batch-183-188-remediation/`.

Branch `design/batch-183-2026-12-24`, stacked on `6978b63`. Before this work the branch was
`7d324b5` (#187); this commit is separate and changes only the #188 surface rules listed below.
No merge, deploy, PR change or budget/baseline edit was made.

## Direction and role map

The pages keep their real project photography, magenta action hierarchy, Jost headings and flat white
paper surfaces. The consolidation maps each measured box to the job it does instead of leaving a
separate radius/padding pair per template:

- **Paper card** — the existing `.et-card` role: white surface, `radius-md` (20px), `shadow-card`,
  32px mobile / 40px desktop padding. Full-width `.et-media-card` cards (WorkStrip and location
  project cards), the PackageSwitcher panel and the BathroomPlanner shell now share that signature.
  The compact gallery `.et-tiles` grid keeps its denser 20px desktop / 12px mobile padding so the
  three-up photo grid is not squeezed.
- **Ink card** — `.et-card-dark` now uses the same radius-lg (28px), ink-800 surface and borderless,
  shadowless treatment as the closing photo card. At 1440 both measure as the identical ink-card
  signature. On mobile the closing card is intentionally photo-led and flush (padding 0) while the
  dark proof card keeps its 32px inset, so those are two of the three allowed mobile styles.
- **Tabular surface** — `.et-table-wrap` remains the border-led comparison-table shell. It is the
  third role on packages and service hubs and is not a rounded media card.
- **Photo frames and drawing fields are not cards** — the Then/Now frames, services image frame,
  location detail `.et-photo` and similar photo placeholders no longer paint a rounded grey fill.
  The photo itself is the content. The BathroomPlanner stage no longer paints its own inner rounded
  card or adds inner padding; the question panel uses the paper shell's padding directly.

The packages hero keeps its full content hierarchy (H1, lead, three from-prices with size bases,
two CTAs, Google rating, photo and project credit). Only at 390 and 768 does the pricing hero use
the tighter 20px stack/grid rhythm and 24px block inset; 1440 is unchanged. The hero remains a
bounded `et-hero--packages` section.

## Measurements (fresh production build)

`npm run build --ignore-scripts` completed with 131 pages (same route surface), exit 0.

### Full default gate — 13 routes × 390/768/1440 = 39 measurements

- Before (`7d324b5`, fresh run on port 3412): **10 failures**, 0 unlisted — 7 cardStyles, 2 packages
  heroScreens and the already-recorded `/@390` noImageRun baseline.
- After: **1 failure**, 0 unlisted — only `/ @390 noImageRun` (2.80 vs 2.5), which is already in
  `design/visual-baseline.json` under #163 (it was 2.82 before). No baseline or budget was raised.

| Surface | Viewport | Before | After |
|---|---:|---:|---:|
| `/` cardStyles | 390 | 9 | **3** |
| `/` cardStyles | 768 | 9 | **3** |
| `/` cardStyles | 1440 | 9 | **2** |
| `/packages/` cardStyles | 390 | 3 | **2** |
| `/packages/` cardStyles | 768 | 4 | **3** |
| `/packages/` cardStyles | 1440 | 4 | **3** |
| `/packages/` heroScreens | 390 | 1.24 | **1.14** (960.2 / 844) |
| `/packages/` heroScreens | 768 | 1.23 | **1.14** (1170.5 / 1024) |
| `/packages/` heroScreens | 1440 | 0.87 | **0.87** |
| `/services/bathroom-renovations/` cardStyles | 390 / 768 / 1440 | 4 / 4 / 4 | **3 / 3 / 3** |
| `/services/bathroom-renovations/inner-west/` cardStyles | 390 / 768 / 1440 | 4 / 4 / 4 | **2 / 2 / 2** |

The before and after report JSONs and logs are beside this file. The independent 33-route scoped
sweep is **99 measurements, 0 failures, 0 unlisted** after this work (`after-scoped-33-measurements.json`);
the inherited #187 scoped snapshot recorded the 12 cardStyles overruns that these rules remove.
Button styles are unchanged within budget (4 at home, 3 on package/service pages); no route was
removed and no new client boundary or dependency was added.

### Browser and guard checks

- `npm run typecheck`: pass. `npm run check:design`: pass, no pattern over committed baseline.
  `npm run check:instructions`: pass. `npm run check:readability`: pass, 125/125 pages.
  `check-design-review.mjs --self-test`: pass.
- `interaction-checks.json`: at 390 (touch) and 1440 (keyboard) the planner is prominent
  (350×758 at 390 / 1200×489 at 1440), advances room → size → timing on keyboard and touch, goes Back
  to the previous question, and hands the selected room, timing and rough-size note into the existing
  enquiry form; the `#enquiry-form` target is focused. The checked radio exposes a 3px solid focus
  ring under keyboard navigation. The already-separate "re-pick the same radio after Back" room
  state remains untouched and is owned by #180.
- Package tabs on the home page: ArrowRight → Standard, End → Premium, Home → Basic at 1440, with
  the matching panel visible and focus on the tab; at 390 a touch tap selects Standard. The packages
  page still shows four table body rows at 1440 and three stacked tier cards at 390, all three from
  prices present. Primary CTA goes to `/contact-us/`; browser Back returns to `/packages/`.
- One activation of a tel: link produced exactly one `phone_call_click` dataLayer event at both
  viewports. Reduced-motion context: planner pieces report `animationName: none` and the planner
  still completes; the hero CTA lands at `#enquiry-form` with the target visible.
- No pre-existing baseline failure was made worse: only `/ @390 noImageRun` remains and it moved
  2.82 → 2.80. The 33-route gate includes every gallery, service, district, hub and `/ai/` route.

## Visual records

Selected gate captures (same names in `before/` and `after/`):

- Home full page: [390 before](before/home__390__full.jpg) · [390 after](after/home__390__full.jpg) ·
  [1440 before](before/home__1440__full.jpg) · [1440 after](after/home__1440__full.jpg)
- Packages first screen: [390 before](before/packages__390__fold.jpg) ·
  [390 after](after/packages__390__fold.jpg) · [768 before](before/packages__768__fold.jpg) ·
  [768 after](after/packages__768__fold.jpg) · [1440 full after](after/packages__1440__full.jpg)
- Bathroom service full page: [390 before](before/services_bathroom_renovations__390__full.jpg) ·
  [390 after](after/services_bathroom_renovations__390__full.jpg) ·
  [1440 before](before/services_bathroom_renovations__1440__full.jpg) ·
  [1440 after](after/services_bathroom_renovations__1440__full.jpg)
- Inner West: [390 before](before/services_bathroom_renovations_inner_west__390__full.jpg) ·
  [390 after](after/services_bathroom_renovations_inner_west__390__full.jpg) ·
  [1440 before](before/services_bathroom_renovations_inner_west__1440__full.jpg) ·
  [1440 after](after/services_bathroom_renovations_inner_west__1440__full.jpg)

The complete fresh gate captures and reports are in the scratch output directories used for the
commands (`D:\tmp\etr-b188-before-default`, `D:\tmp\etr-b188-after-default`,
`D:\tmp\etr-b188-after-scoped`); selected records are committed here.

## What remains

Independent design review (a different reviewer, ≥9.5 on all eight criteria at both viewports)
has **not** yet been completed for #188. This is implementation/gate evidence, not sign-off.
#187's independent review returned FAIL at `7d324b5`; its fitted-pixel, hero-composition and
Randwick-grid remediation is tracked separately and must be reviewed fresh.
