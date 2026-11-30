<!-- batch-checkpoint:v1 -->
# Batch checkpoint — Visual system: hero, type & gate (round 3, complete pending approval)

- **Repository / batch:** `fardintolo123/elite-touch-revonations` · milestone "Batch: Visual system —
  hero, type & gate" (#10) · tracker #136
- **Observed at / session:** 2026-11-30 20:30 Asia/Kabul (UTC+04:30) · DeepSeek Harness, `deepseek-flash`,
  root agent, checkout `D:\1\elite-touch-revonations` at `main`
- **Owner instruction this session:** "run all and at the end i will approve".

## Members
| Issue | State | Evidence |
|---|---|---|
| **#137** gate + sign-off | **Ready for review** | `e8543f4`, fix `c7dac14`. 13 page classes measured at 390/768/1440; 93 baseline entries mapped to their owning issue; seeded 2.6× upscale failed the gate as designed; D-199 sign-off rule recorded in five places. |
| **#138** homepage hero | **Ready for review** | `6402fe7`. Artarmon photo 1.71× → 1.07× softness; contrast measured 7.0–12.7:1 at four widths; one magenta primary room action; menu in the header row. Open: click probe and LCP median (need a deployment). |
| **#139** type scale + rhythm | **Ready for review** | `4fc3d2d` + D-201. Prose 16px on every route; `--et-text-sm` 15px; three section roles; H1 top 182px at 1440 and 138–158px at 390 everywhere (was 226–852); `proseMin`/`proseFloor` budgets; readability 119/119. |
| **#140** photo-led bands | **Ready for review** | `4fc3d2d` + `cc06882`. All six named routes now pass the text-run budget: `/` 5.92→1.53, bathroom 6.46→1.98, laundry 5.84→2.37, Inner West 6.28→1.68, Castle Hill 3.16→1.53, `/packages/` 4.45→2.45. No title/meta/H1/JSON-LD change; areas suburb links verified. |
| **#141** owner photo originals | **Blocked (owner)** | Its owner steps (send originals at ≥3000px) have not happened. Nothing to implement until they arrive; the agent steps are the swap and a `check:visual` re-run. |

## Verified final run
`--label final3` on a fresh production build: **26 measurements** (13 routes × 1440 and 390),
**0 unexplained budget failures**, gate exits 0. Build green · `check:design` passes ·
`check:readability` 119/119.

Still in the recorded baseline and outside this batch's scope: `/about-us/` 6.22 and `/blog/` 21.8
screens without an image (blog is a prose route with a 4-screen allowance and is not in #140),
`/gallery/` 3.73, and `/services/` at 2.96 — the services index is not one of the six routes #140 names.

## Publication
All commits are on `main`; `e8543f4`, `6402fe7`, `4fc3d2d` and `c7dac14` reached `origin/main` (another
session pushed while this batch ran), `cc06882` and this checkpoint's commit are local. Nothing deployed;
tracker #136 still says "Push only with the owner's OK".

## Stopped because
Owner decision needed: all four built members close on "approved" against their contact sheets (D-199).
#141 needs the owner's photos.

## Next action
`sunrise #136` → owner replies "approved" (or lists changes) on #137, #138, #139 and #140; then finish
#138's two deployment checks and run #141's swap when the originals arrive.
