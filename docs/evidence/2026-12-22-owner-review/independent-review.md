# Independent design review: ETR owner-review batch #189

**Verdict: PASS.** The 14 required route/viewport rows all score 9.5 for all eight criteria. No P0, P1 or new P2 finding remains. Blockers: none. Lowest score: 9.5.

**Review provenance.** Code reviewed: `e984a908cdf713603824661751101466cdc61f39` (#190, #191, #192, #193 and the compliance restore). The branch later gained `39816ab` while this review was running; that commit changed documentation and evidence only, not application code. Implementer: DeepSeek implementer. Reviewer: reviewer-189, independent of the implementation. The local production server at `http://localhost:4330` was used for a fresh Playwright pass at 390x844 and 1440x900; I did not edit application code or commit anything.

## Scope and checks

- **#190, Then/Now.** `git diff 7ef000e..e984a90` removes the `XRayLens` and `HomeEnquiryStarter` imports from the homepage. No other route imports either file; the only remaining source references are inside the retained files, their documentation and a CSS comment. `XRayLens`, `et-room-starter` and `HomeEnquiryStarter` are absent from the built chunks. Both live viewports report 0 X-ray elements, and the section now renders the genuine The Rocks pair as flat 350x263px frames at 390 and 323px-wide frames at 1440. The images are labelled "Before" and "After" and carry the honest supplied-B&W/different-spot note. The facts and gallery link remain.
- **#191, em dashes.** All 127 built HTML files contain zero `—`. The 14 live route/viewport rows have zero in body text, title, meta content and JSON-LD. `Customer Reviews.md` still contains 19 approved reviews and its original em dashes (two inside review bodies plus the heading); `lib/reviews.ts` is unchanged and its display formatter replaces the review-body dashes for showing. The 19 reviews were not edited.
- **#192, hero.** At both home widths the live DOM has exactly two `.et-hero-cta` links: "Book a free on-site measure" to `#enquiry-form` and "See our services" to `/services/`. The four-button room starter is gone, the separate hero call is gone, and the sticky header call remains. The form and BathroomPlanner still render. Clicking the primary CTA lands on the form with `formTop` 160px and `#enquiry-form`.
- **#193, motion.** The live pages have 0 `.et-rotator` elements and no `et-rotator` rules in the built CSS. The home process line's `::after` reports `animationName: none`, `transform: none`, and the scroll keyframes were deleted. With reduced motion the home page reports 0 animations, the marquee track has `animationName: none`, and an article and the blog hub also report 0 animations. The remaining normal-motion items are the allowed trust marquee, hero fade-ins and hover states.
- **Trust facts.** The served homepage still contains NSW Builder Licence `475204C` (10 occurrences), `AS 3740` (18), `Public Liability` (4), `Workers Compensation` (4) and `10-year workmanship warranty` (6). The about page contains Public Liability and insurance copy. The footer retains licence, ABN, waterproofing standard and warranty. No licence, insurance or warranty claim was removed.
- **Keyboard, focus and navigation.** Independent checks show a 3px solid focus outline on the home primary CTA and a 44px-high guide link. The mobile menu opens, Escape closes it and focus returns to the "Menu" summary. The focus audit tested 1,214 visible controls across 20 route/viewport pages with 0 rendered findings; landmark and navigation audits also report 0. Focus, landmark and navigation source checks are 15/15, 8/8 and 11/11. No image is missing alt text on the checked routes.
- **Visual gate.** `report.json` is the scoped seven-route gate at 390/768/1440: 21 measurements, 6 recorded baseline flags and 0 unlisted failures. `full-visual-gate-report.json` is the 39-measurement full gate: 45 recorded baseline flags and 0 unlisted failures. The scoped report was measured at 2026-12-22T13:59:21Z, after the compliance commit. The earlier full report predates that commit, but the compliance commit only restored unused files; it did not alter rendering. Independent Playwright found `overflowX: 0` on all 14 rows.
- **Performance.** Recomputed from `.next/diagnostics/route-bundle-stats.json` with gzip -9: `/` is 164,673 bytes (160.8kB, cap 230kB), the blog template is 159,042 bytes (155.3kB), and the shared baseline is 147,864 bytes (144.4kB, cap 150kB). No dependency, route, image file or new `'use client'` boundary was added; the homepage no longer loads the two removed client islands.

## Route and viewport scores

Each cell is the eight-criterion result (impression, type, composition, identity, interaction, responsive, conversion, performance). Full supporting text is in `docs/evidence/2026-12-22-owner-review/review.json`.

| Route | 390x844 | 1440x900 | Measured observation |
|---|---|---|---|
| `/` | 9.5 across all 8 | 9.5 across all 8 | Hero 0.98/0.97 screens; H1 at y=99/125; 17.74/12.83 screens; static pair 350px/323px. |
| `/blog` | 9.5 across all 8 | 9.5 across all 8 | 14.84/12.32 screens; 83-guide counts 31/8/2/3/12/2/25; 5 mobile project images. |
| `/blog/bathroom-lighting-ideas` | 9.5 across all 8 | 9.5 across all 8 | Hero 1.14/0.89 screens; 10.46/7.28 screens; 5 guide links; 3 project images. |
| `/blog/bathroom-renovation-checklist-sydney` | 9.5 across all 8 | 9.5 across all 8 | 11.97/8.55 screens; 7 guide links; 3 project images; 16-17px prose. |
| `/blog/common-bathroom-problems-what-a-renovation-fixes` | 9.5 across all 8 | 9.5 across all 8 | 12.17/8.90 screens; 6 guide links; Hunters Hill before/after pair. |
| `/blog/diy-or-professional-bathroom-renovation` | 9.5 across all 8 | 9.5 across all 8 | 11.34/7.88 screens; 7 guide links; 2 project images; NSW licensing copy. |
| `/blog/small-bathroom-renovation-without-feeling-cramped` | 9.5 across all 8 | 9.5 across all 8 | 10.55/7.47 screens; 8 guide links; Ryde ensuite image; no overflow. |

## Findings

- **P0: none.**
- **P1: none.**
- **P2: none introduced by #190-#193.** The page-level gate still records pre-existing home residuals: 390 cropRatio 0.33, 390 noImageRun 2.82 and cardStyles 9; 768 imageUpscale 1.73 (two images); 1440 cardStyles 9. These belong to the recorded #138/#140/#187/#188 baseline, are unchanged by this diff, and remain waiting in #183. They are not cleared by this review.
- No 4EP-only hero, glass, gradient-outline, sticky-bottom-bar, service-card glass or Fresh Coat/salt-air section was added. The visible additions are the static The Rocks pair and the two replacement hero CTA links, not new sections or effects.

## Result

`node scripts/check-design-review.mjs docs/evidence/2026-12-22-owner-review/review.json --routes '/,/blog/,/blog/bathroom-lighting-ideas/,/blog/bathroom-renovation-checklist-sydney/,/blog/common-bathroom-problems-what-a-renovation-fixes/,/blog/diy-or-professional-bathroom-renovation/,/blog/small-bathroom-renovation-without-feeling-cramped/'`

**PASS: scoped review of 7 routes at both sizes at e984a908cdf713603824661751101466cdc61f39, all eight dimensions >=9.5.**

The ledger has 14 rows, two per required route. Lowest score: 9.5. Blockers: none.
