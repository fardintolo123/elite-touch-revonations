<!-- batch-checkpoint:v1 -->
# Batch checkpoint — Visual system: hero, type & gate (round 2)

- **Repository / batch:** `fardintolo123/elite-touch-revonations` · milestone "Batch: Visual system —
  hero, type & gate" (#10) · tracker #136
- **Observed at / session:** 2026-11-30 18:35 Asia/Kabul (UTC+04:30) · DeepSeek Harness, `deepseek-flash`,
  root agent, checkout `D:\1\elite-touch-revonations` at `main`
- **Members:**
  - **#137 ready for review** — `e8543f4`, plus the measuring-order fix in `c7dac14`. Gate, budgets,
    the 13-route baseline (93 entries), D-199 sign-off rule, seeded-violation test passed. The follow-up
    fix stops the full-page capture from being measured as the "first screen".
  - **#138 ready for review** — `6402fe7`. Artarmon hero (1.07× softness, was 1.71×), lighter directional
    scrim (contrast 7.0–12.7:1 measured at four widths), room panel with one magenta primary, call as a
    text link, menu in the header row. Open: event probe and LCP median vs D-187.
  - **#139 ready for review** — `4fc3d2d`. 16px prose everywhere, `--et-text-sm` 15px, section roles
    feature/body/tight, H1 first on every hero, `proseMin`/`proseFloor` budgets, tablet crop cap.
  - **#140 partly done, open** — `4fc3d2d`. Five photo-led bands built; the text-run budget now passes on
    Castle Hill (1.53) but not yet on laundry (4.65), the Inner West hub (4.65) or `/packages/` (4.45).
  - **#141 blocked (owner)** — needs the original 2,400px+ project photos; nothing to implement until
    they arrive.
- **Verified final run** (`--label final2`, 20 measurements at 1440 + 390, all page classes):
  **0 unlisted budget failures, gate exits 0.** H1 top 182px at 1440 and 148–158px at 390 on every
  route (hubs 194/138); prose mode 16px on every route; `check:design` passes; `check:readability`
  119/119; build green.
- **Main:** five local commits (`e8543f4`, `6402fe7`, `4fc3d2d`, `c7dac14` and the #137 commit before
  them), **not pushed** — tracker #136 says "Push only with the owner's OK". No deployment.
- **Stopped because:** owner decision needed — the four issues close on "approved" against their
  contact sheets (D-199), and #140 still has three routes over budget.
- **Contact sheets:** `D:\tmp\visual-before-137\contact-sheet.html` (the before baseline),
  `D:\tmp\visual-final-138\contact-sheet.html` (hero, before/after),
  `D:\tmp\visual-final2\contact-sheet.html` (the final run across page classes).
- **Next action:** `sunrise #136` → owner replies "approved" (or lists changes) on #137, #138 and #139;
  then finish #140's three remaining routes; #141 unblocks when the originals arrive.
