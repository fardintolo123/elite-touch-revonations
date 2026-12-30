# #187 image-framing fixes — ETR batch #183 — 2026-12-25

> **Superseded for review:** the independent review of `7d324b5` returned FAIL (fitted pixels, hero
> composition and Randwick grid). This file records the first attempt only. The corrective work and
> fresh evidence are in `docs/evidence/2026-12-25-batch-183-187-remediation/`.

Source branch: design/batch-183-2026-12-24 stacked on 6978b63. Local production build
(131/131 pages), Node server port 3411. Chrome via scripts/visual-gate.mjs.

## What changed

- `components/WorkStrip.tsx`: sizes hint `(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw`
  → `(min-width: 1024px) 33vw, 100vw`. At 768 the strip stacks to one column (664px displayed)
  but the hint asked for 384px, so three project photos enlarged 1.73×.
- `app/gallery/[slug]/page.tsx` + `app/globals.css`: portrait detail photos
  (`height > width`; four exist: artarmon 656×1002, castle-hill 493×747, randwick 497×749 and
  496×750) get `.et-photo--portrait` — a 3:4 frame with a 545px max-width at ≥1024 — instead of
  the 3:2 landscape frame that produced cropRatio 2.26-2.27 and 1.18-1.19× on Randwick.
- `app/globals.css` (`et-hero-backdrop-photo`, `et-location-hero-media`) and
  `app/page.module.css` (`.heroMedia`): the full-bleed photo slot is bounded — 66vw top band at
  ≤1023px and `max-width: 1240px` centred at ≥1024 — so the 4:3 photos are not cropped to
  0.30-0.33 strips on a phone and the 1126-1180px originals are not enlarged on a 1440 screen.
- `app/globals.css` (`.et-hero` mobile padding): bottom gap 80px → 48px, so The Rocks gallery
  hero (before/after pair) is 1.13 screens at 390 (was 1.17, budget 1.15).

## Before / after (gate measurements, real values)

| Route | Viewport | Budget | Before | After |
|---|---|---|---|---|
| `/` | 390 | cropRatio | 0.33 | fixed (no failure) |
| `/services/` | 390 | cropRatio | 0.30 | fixed |
| `/services/bathroom-renovations/` | 390 | cropRatio | 0.30 | fixed |
| `/services/` | 1440 | imageUpscale | 1.26 | fixed |
| `/services/bathroom-renovations/` | 1440 | imageUpscale | 1.26 | fixed |
| `/services/bathroom-renovations/castle-hill/` | 1440 / 768 | upscale 1.26 / cropRatio 0.5 | | fixed |
| `/services/bathroom-renovations/inner-west/` | 1440 / 768 | upscale 1.2 / cropRatio 0.43 | | fixed |
| `/gallery/randwick-bathroom/` | 390/768/1440 | cropRatio 2.26-2.27, upscale 1.18-1.19 (1440) | | fixed |
| `/`, `/about-us/`, `/packages/`, `/services*` | 768 | imageUpscale 1.73 (WorkStrip photos) | | fixed |
| `/gallery/the-rocks-bathroom/` | 390 | heroScreens | 1.17 | **1.13** |

## Gates

- Default `npm run check:visual` (13 routes × 3 viewports = 39 results): **exit 0**, all within
  budget or recorded baseline. Failures 43 → 10; the remaining 10 are cardStyles (owned by #188),
  one noImageRun on `/` @390 (pre-existing recorded baseline), and `/packages/` heroScreens
  1.23-1.24 (owned by #188, still open).
- Scoped gate over 33 routes (all gallery projects, all /services/ pages and /ai/) × 3 viewports
  = 99 measurements: **zero cropRatio or imageUpscale failures**. Only #187 item outstanding was
  `/gallery/the-rocks-bathroom/ @390 heroScreens 1.17`; fixed to 1.13 and re-verified on a
  scoped re-run of 7 routes (exit 0, no crop/upscale failures, the-rocks 1.13).
- Negative control: `/ai/` (unchanged code path) passes at all three viewports, hero 0.97/0.70/0.98.

## Still open at this commit

- **#188 is not implemented in this commit.** cardStyles remain: `/` 9 at 1440 & 390,
  `/packages/` 4 at 1440, `/services/bathroom-renovations/` 4 at 1440 & 390,
  inner-west 4 at 1440 & 390; `/packages/` mobile hero 1.24 and tablet 1.23 still over 1.15.
- Independent design review (a different reviewer at ≥9.5 across eight criteria per viewport)
  has **not** been completed; no before/after screenshots were captured in this run (numbers only).
- Not merged; branch only. #178 untouched.
