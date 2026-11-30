# Visual system — hero, type & gate (tracker #136)

**Status:** active — member 1 (#137) in progress.
**Owner outcome:** the owner finds the homepage hero unappealing; each design issue closes only on their
"approved" reply to a before/after contact sheet.

**Batch:** milestone "Batch: Visual system — hero, type & gate" (#10) · tracker #136 ·
order #137 → #138 · #139 → #140 → #141. Owner rule: one member at a time, one build at a time,
"Push only with the owner's OK" (tracker #136 "Batch execution").

## Checklist

### #137 — visual gate and owner sign-off
- [x] Port the capture/measure logic to `scripts/visual-gate.mjs`
- [x] `design/visual-routes.json` (13 audited routes) and `design/visual-budgets.json` (ETR settings:
      homepage hero 1.0 screen per D-186, not 0.92)
- [x] `"check:visual"` script, `/visual-report/` gitignored
- [x] Owner sign-off rule recorded: `DECISIONS.md` row, `docs/DISTINCTIVE_DESIGN_CHECKLIST.md` §7,
      `docs/recurring-tasks.md` quarterly row, `.agents/workflows/guardrails.md` §5 event trigger,
      `CLAUDE.md` Review Checklist
- [x] Run the gate on a fresh production build, record `design/visual-baseline.json`, map every
      failure to #138/#139/#140/#141 — 94 entries (139: 45, 140: 43, 138: 6)
- [x] Seeded-violation test: a 2.6x upscale failed the gate on `/` @390 (`imageUpscale 2.6 > 1.15`,
      exit 1) and was reverted; the unseeded run then exited 0
- [x] Contact sheet written to `D:\tmp\visual-before-137\contact-sheet.html`; #137 left open as
      "Ready for review" (owner approval outstanding)

### #138 — homepage hero (depends on #137) — implemented, awaiting approval
- [x] Photo: largest existing landscape frame within the 1.15× budget while #141's originals are
      outstanding (artarmon `full-room-shower-toilet`, 1348×995 → 1.07× at 1440), art-directed
      `object-position` per breakpoint
- [x] Scrim: directional gradient behind the text column only; text contrast ≥ 4.5:1 measured; right
      half of the photo ≥ 80% brightness
- [x] Hierarchy: the four room choices become one primary group (solid panel, magenta selected state,
      single label); Call becomes a text link with an icon; rating and the two facts stay
- [x] Mobile: menu control in the header row, separate "Menu" row dropped, `<details>` behaviour kept
- [x] Caption to bottom right; D-186 one-screen bounds hold at 390×667, 390×844 and 1440×900
- [x] Gates: build green, `check:visual` (all within budget/baseline), `check:design` (baseline +1
      hex with a reason), `check:readability` passes, hero text contrast measured (mean 7.0-12.7:1)
- [ ] Event probe (`phone_call_click`, room-choice click) and LCP median vs D-187 — still to run

### #139 — type scale and rhythm (depends on #137; #138 owns `.et-hero-backdrop*`)
- [ ] 16px prose floor, 15px secondary, 13–14px captions; DESIGN.md §3 table + DECISIONS row
- [ ] Section roles `feature` 120 / `body` 96 / `tight` 56 desktop, scaled on mobile; a role per section
- [ ] H1 within 200px at 390 / 220px at 1440 on `PageHero` and `LocationHero`
- [ ] Raw hex moved to tokens; `check:design` fails on a seeded raw hex

### #140 — sparse bands and text tables become photo-led sections
- [ ] Homepage, service and suburb pages: the measured text runs (4.6–6.5 phone screens without an image)
      gain real project photos or lose the table

### #141 — owner photo originals
- [ ] Owner supplies originals (2400px+); the swap step runs once they arrive. Nothing to implement
      before then.

## Verification per member
`npm run build --ignore-scripts` → `npm run start -- -p 3215` → `npm run check:visual -- http://localhost:3215`
→ `check:design` → `check:readability` → contact sheet on the issue → owner "approved" before closing.

## Notes / decisions taken this session
- The batch runs in the main checkout, which is current `origin/main` — the Execution blocks' worktree
  was there to avoid a stale branch; this checkout is not stale (verified `git rev-list` 0 ahead/0 behind
  after a fast-forward). A second agent session is working a different batch in the same checkout, so
  every commit uses an explicit pathspec and no `git add -A`.
- `CLAUDE.md` has no literal "Definition of done" section; its Review Checklist is this repo's UI
  definition of done, so the gate and the sign-off were added there.
