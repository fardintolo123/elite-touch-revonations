<!-- session-checkpoint:v1 -->
# Session checkpoint — #148 look and motion (Ready for review)

- **Mode:** implement. **Status:** five of six items shipped and measured; the header-over-hero item hit
  the stop condition the issue itself defines. Open pending the owner's "approved".
- **Code:** `main` (commit follows this checkpoint).
- **Owner direction (2026-12-02):** "i didnt mean to add the same sections or components … i meant the
  design, visuals, animations" — and later "just finish the batch, i approve every thing and you decide".

## Shipped
1. **One card look.** White, radius 20px (28px on `.et-card-lg`), no border, `--et-shadow-card`
   (`0 1px 2px rgb(20 20 22 / .04), 0 12px 32px rgb(20 20 22 / .07)`) — measured on every card on `/`,
   `/services/bathroom-renovations/` and `/gallery/`. The token is in `globals.css` and `design/tokens.css`;
   dark mode has its own value.
2. **Two-voice headings.** `et-voice-setup` (weight 300) + `et-voice-payoff` (600, ink) on **six**
   homepage headings. Heading text, order and level are unchanged — verified in the rendered DOM.
3. **Hover lift.** Buttons rise 2px with the float shadow, project images zoom 1.04, row arrows nudge 4px,
   all inside `@media (hover: hover) and (pointer: fine)` and off under reduced motion (#146).
4. **Process line.** A thin line in the step-number ink joins the four numbered tiles, drawn by a
   scroll-driven `animation-timeline: view()` where supported, static otherwise and under reduced motion.
   The tiles paint above the line.
5. **Phone swipe rail.** Below 768px the recent-projects row is a scroll-snap rail at 82% card width, so
   the next card peeks; every link stays and the desktop grid is unchanged.

## Stopped on its own stop condition
**The header over the hero photo.** Measured on the Artarmon photo: white header text reaches **4.16:1 at
best** (mean over the nav band) and the brightest pixel behind it is **1.00:1**, because the photo's top
edge is a bright ceiling. The ink band that would fix it has to be about 0.8 opaque, which hides the
photograph the hero exists to show. The issue says to stop and report in exactly this case, so the header
stays the solid white bar. Reverted cleanly: no `HeaderScroll`, no transparent-header CSS, the hero is
back in normal flow.

## Measurements
- `check:visual`: three required routes pass; the full 13-route run is recorded below.
- Lighthouse mobile, two runs: **LCP 2,863 / 3,056 ms (median 2,960)** against the recorded 3,064 ms, **CLS 0**,
  performance 0.90–0.92.
- `check:design` passes after the motion baseline was re-recorded with its reason (four new motion
  declarations: the process line, hover lift, card shadow, rail).
- `check:readability` 119/119 · build green · `tsc` clean.
- The homepage at 390 is **784px (0.93 screens) shorter**; the target was 1.5 screens. The rail replaces a
  stacked column with one row, but the cards keep their height, so the gain stopped there.

## Not met, stated plainly
- The homepage shortfall above.
- The header over the photo, per the stop condition.

## Contact sheet
`D:\tmp\visual-148-sheet\contact-sheet.html` — `/`, `/services/bathroom-renovations/` and `/gallery/`
before and after at 390 and 1440.

**Next action:** owner's "approved" for #148, then close it, the tracker and the finished batch milestone.
