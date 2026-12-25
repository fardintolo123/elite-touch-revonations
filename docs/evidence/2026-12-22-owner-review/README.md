# Owner visual review batch — 2026-12-22

Source: owner review supplied to ETR by the central manager on 22 December 2026
(`owner-review.md`, SHA-256 `a1c804046cb1ddb8d91115f44e500573ac24d2326c9d003b99a58651e6d6d4db`).
ETR applicability: `docs/source-copy/2026-12-22-owner-review-triage.md`.
Decision: `DECISIONS.md` D-212. Batch: #189, milestone 17.

## Code commits

| Issue | Commit | Change |
|---|---|---|
| #190 | `501cdaf` | Then/Now cursor lens removed; kept The Rocks section as a static, labelled before/after pair |
| #191 | `2e3f606` | Visible em dashes removed from blog copy, the form success message and the missing-year fallback |
| #192 | `ea7d253` | Home hero reduced to two actions; four-button room starter and separate call link removed |
| #193 | `9bba46a` | Rotating hero word and scroll-drawn process line removed |
| Compliance | `e984a90` | Restored the now-unused XRayLens and HomeEnquiryStarter files per the central manager's pre-session-file decision; no page imports or renders them |

The batch branch is `design/owner-review-2026-12-22`, based on `origin/main` `27b9e0b`.
Setup/triage commit: `7ef000e`.

## Acceptance checks

- `npm run typecheck`: pass.
- `npm run build --ignore-scripts`: pass.
- `npm run check:design`: pass; baseline lowered after removing the lens, rotator and
  scroll-driven line. No new design-pattern hits.
- `npm run check:readability`: pass, 125/125 pages at or above 60.
- `npm run check:instructions`: pass.
- Full rendered visual gate: 13 default routes at 390/768/1440, 39 measurements, all
  within budget or recorded baseline, 0 unlisted failures
  (`full-visual-gate-report.json`, `full-visual-gate.log`).
- Scoped visual gate: the seven affected route classes at 390/768/1440, 21 measurements,
  0 unlisted failures (`report.json`, `scoped-visual-gate.log`, `shots/`).
- Built HTML scan: 127 HTML files, zero `—` occurrences. `/llms.txt` also has zero.
  The 19 approved review bodies remain verbatim in `Customer Reviews.md`; the existing
  display formatter continues to replace em dashes in displayed review copy.
- Browser acceptance (`browser-acceptance.json`): at 390 and 1440 the home hero has
  exactly two CTA links and no room picker; no `.et-rotator`; the process line reports
  `animationName: none`; no visible or metadata em dashes on the seven reviewed routes;
  no horizontal overflow at 390 or 1440. Keyboard, focus ring, form anchor and mobile
  menu checks are in `keyboard-focus.json`.
- No new dependency, route, client boundary or image was added. The homepage no longer
  imports or mounts the XRayLens client island; the unused files are retained on disk and
  are not in the route bundle. Current build measurement from `firstLoadChunkPaths`, gzip -9:
  `/` ≈160.8 kB (recorded 162.4 kB, budget 230 kB), shared baseline ≈144.4 kB (budget 150 kB).
- Pre-existing 16px home overflow at 320px remains (recorded in the #183 handoff); it is
  outside this batch's 390/1440 acceptance scope. #187/#188 remain waiting in #183.

## Independent review

**PASS.** An independent reviewer (`reviewer-189`, distinct from the implementer)
reviewed revision `e984a908cdf713603824661751101466cdc61f39` and recorded 14 rows
(7 routes × 390×844 and 1440×900). Every row scores 9.5 on all eight criteria, with
no blockers and no P0/P1 findings. The validator reports
`PASS: scoped review of 7 routes at both sizes at e984a90, all eight dimensions ≥9.5`.
See `review.json`, the `.impeccable/critique/2026-12-22-owner-review.md` copy and
`independent-review.md`. Pre-existing #138/#140/#187/#188 baseline items on the home
page are recorded in the critique and are not cleared by this batch.

## Visual records

- `before/home-390-fold.jpg`, `before/home-1440-fold.jpg`: old home hero with the
  room starter and call link.
- `after/home-390-fold.jpg`, `after/home-1440-fold.jpg`: two-action home hero.
- `before/then-now-390.jpg`, `before/then-now-1440.jpg`: X-ray lens section.
- `after/then-now-390.jpg`, `after/then-now-1440.jpg`: static labelled pair.
- `shots/`: scoped visual-gate captures for home and the six affected blog routes
  at 390, 768 and 1440.
