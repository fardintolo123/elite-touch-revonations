<!-- batch-checkpoint:v1 -->
# Batch checkpoint — Visual system: hero, type & gate

- **Repository / batch:** `fardintolo123/elite-touch-revonations` · milestone "Batch: Visual system —
  hero, type & gate" (#10) · tracker #136
- **Observed at / session:** 2026-11-30 14:45 Asia/Kabul (UTC+04:30) · DeepSeek Harness, `deepseek-flash`,
  root agent session, checkout `D:\1\elite-touch-revonations` at `main`
- **Members:**
  - **#137 ready for review** — `e8543f4`. Gate, budgets, 13-route baseline (93 entries after #138
    removed one), D-199 sign-off rule in the checklist/runbook/guardrails/CLAUDE.md. Seeded-violation
    test passed (2.6× upscale → exit 1 → reverted).
  - **#138 ready for review** — `6402fe7`. Photo, scrim, room-choice hierarchy, call link, mobile
    header row, caption. `check:visual` exits 0, contrast 7.0–12.7:1 measured, H1@390 213 → 178px.
    Open items: event probe and the LCP median against D-187.
  - **#139 not started** — type scale, section rhythm by role, H1 position on `PageHero`/`LocationHero`,
    raw hex → tokens.
  - **#140 not started** — sparse bands and text tables become photo-led sections.
  - **#141 blocked (owner)** — needs the original 2,400px+ project photos; the swap step runs after that.
- **Main:** two local commits above, **not pushed** — tracker #136 says "Push only with the owner's OK".
  No deployment evidence; nothing deployed.
- **Stopped because:** owner decision needed — the contact sheets for #137 and #138 need "approved"
  before those issues close (D-199), and the next member (#139) is a large cross-page change that
  should be measured against the approved hero.
- **Also found (not fixed here):** `design/visual-baseline.json` records 39 H1-top failures sitewide
  (229–241px at 1440, 213–230px at 390) — that is #139's whole first item, not a regression from this
  batch. `/blog/` at 390 runs 24 screens, of which 22.4 have no image (#140).
- **Next action:** `sunrise #136` → owner replies "approved" (or lists changes) on the #137 and #138
  contact sheets at `D:\tmp\visual-before-137\contact-sheet.html` and
  `D:\tmp\visual-final-138\contact-sheet.html`; then run `#139`, then `#140`, then `#141`'s swap.
