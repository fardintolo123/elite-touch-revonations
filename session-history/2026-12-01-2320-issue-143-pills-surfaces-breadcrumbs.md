<!-- session-checkpoint:v1 -->
# Session checkpoint — #143 pills, background set, breadcrumbs (Ready for review)

- **Mode:** implement. **Status:** implemented and measured; open pending the owner's "approved".
- **Code:** `main` at `c5de174`.
- **Owner instructions recorded:** "ai slop and should be deleted" (2026-11-30, the two homepage pills) and
  "i dont want the Breadcrumbs" (2026-12-01).

## What changed
1. **Pills removed.** `.et-eyebrow` deleted with every use. The facts stay as plain text: "Family-run
   since 2022" is in the hero trust line beside "Quotes: fixed scope, in writing" and the 10-year
   warranty; "The Rocks · Bathroom renovation" is a caption line above its H2; Privacy, Terms and 404 lose
   the label because their H1 says it. The project-card suburb badge was a pill too, so it is plain
   uppercase caption text now.
2. **One background set.** White / `#fafafa` / one ink band per page, hero and photo bands exempt. The pink
   accent band is retired and its class deleted; "The three questions we put in writing" keeps its #140
   composition on a set surface. `sameBackgroundRun` is gone — neighbouring sections may share a surface.
3. **Breadcrumbs removed.** The component, its seven uses, the props on `PageHero`/`LocationHero`/
   `SchemaGraph`, and the `BreadcrumbList` schema node. This reverses the `BreadcrumbList` half of D-92 and
   supersedes D-180.
4. **Gate enforces it.** `offSetSurfaces` (0), `surfaceStyles` (≤3), `labelPills` (0), plus `--self-test`.

## Verification
- `git grep et-eyebrow` → **nothing**. `git grep -E "Breadcrumbs|BreadcrumbList" -- app components lib` →
  **nothing**.
- `--self-test`: off-set surface `0 → 1 DETECTED`, label pill `0 → 1 DETECTED`, **PASS**.
- `check:visual`: **26 route/viewport measurements, nothing unlisted** (13 page classes, 1440 + 390).
- `check:design` passes · `check:readability` **119/119** · build green · `tsc` clean.
- SEO diff on `/`, `/services/bathroom-renovations/`, `/about-us/`, `/privacy/`, `/gallery/`, `/packages/`:
  title and meta unchanged, one valid JSON-LD block per page, **no `BreadcrumbList`**, H1 intact.

## Known, unchanged by this issue
- `/privacy/` at 390 runs 4.61 screens without an image (0.61 over the legal-route allowance) and the
  phone footer is 1.73 screens tall on it — the footer condition is baselined on 13 other routes and is a
  site-wide design item, not something this issue introduced. The privacy page is not one of the 13
  audited routes, so it is not in the baseline.
- The surface check only counts full-width bands: a tinted card inside a band is a card, not a section
  colour. That distinction is in the code and in DESIGN.md §2.7.

## Contact sheet
`D:\tmp\visual-143-sheet\contact-sheet.html` — homepage before (`D:\tmp\visual-final3\shots`) and after at
390, 768 and 1440, with the footer crop.

**Next action:** owner's "approved" for #143, then close it and the tracker, and delete the finished batch
milestone.
