<!-- batch-checkpoint:v1 -->
# Batch checkpoint — Visual system: hero, type & gate (round 5, all work pushed)

- **Repository / batch:** `fardintolo123/elite-touch-revonations` · milestone "Batch: Visual system —
  hero, type & gate" (#10) · tracker #136
- **Observed at / session:** 2026-11-30 21:15 Asia/Kabul (UTC+04:30) · DeepSeek Harness, `deepseek-flash`,
  root agent · owner instruction: "you run all and i will approve all at the end".
- **Publication:** every commit is on `origin/main` — `51374b3` was pushed as the last code commit.
  Nothing is deployed; deployment remains the owner's call.

## What changed since round 4
Four more pages were still running two to six phone screens with no photograph. They now carry a
credited project band, and every customer-facing route except the two blog pages keeps a photograph
within 2.5 phone screens:

| Route | 390 run without an image, before → after |
|---|---|
| `/about-us/` | 6.22 → 2.45 |
| `/services/` | 2.96 → 1.41 |
| `/gallery/` | 3.73 → 2.35 |
| `/contact-us/` | 2.62 → 0.71 |

Full set at 390: `/` 1.53 · `/services/` 1.41 · bathroom 1.98 · laundry 2.37 · Inner West 1.68 ·
Castle Hill 1.53 · `/gallery/` 2.35 · Randwick 2.42 · `/packages/` 2.45 · `/about-us/` 2.45 ·
`/contact-us/` 0.71.

Still in the recorded baseline: blog index 21.8 and one blog post 5.67 (prose route, 4-screen
allowance, outside #140's stated scope).

## Members
| Issue | State | Commit |
|---|---|---|
| #137 gate + sign-off | Ready for review | `e8543f4`, `c7dac14` |
| #138 homepage hero | Ready for review | `6402fe7` (probe + LCP recorded in the issue) |
| #139 type scale + rhythm | Ready for review | `4fc3d2d` (D-201) |
| #140 photo-led bands | Ready for review | `4fc3d2d`, `cc06882`, `51374b3` |
| #141 photo originals | Blocked (owner) | — |

## Verification
Build green · `check:design` passes · `check:readability` 119/119 · `check:visual` with nothing
unlisted on 13 page classes at 1440 and 390 · Lighthouse mobile median LCP 2,950 ms against the
recorded 3,064 ms · event probe: room choice starts the enquiry, `phone_call_click` fires once.

## Next action
Owner replies "approved" for the four buildable members; then they close and the finished batch
milestone is deleted. #141 starts when the originals arrive.
