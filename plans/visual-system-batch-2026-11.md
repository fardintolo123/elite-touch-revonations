# Visual system — hero, type & gate (tracker #136)

**Status:** active — #137, #138, #139 built and measured; #140 partly built; #141 blocked on the owner's
photo originals. Owner approval is pre-approved (owner instruction 2026-12-16; D-208 supersedes the
approval wait in D-199): members close once their rendered-page gate passes and evidence is posted.

**Owner instruction 2026-11-30:** "run all and at the end i will approve".

**Batch:** milestone "Batch: Visual system — hero, type & gate" (#10) · tracker #136 ·
order #137 → #138 · #139 → #140 → #141. One member at a time, one build at a time,
"Push only with the owner's OK" (tracker #136 "Batch execution").

## Checklist

### #137 — visual gate and owner sign-off — DONE, awaiting approval
- [x] `scripts/visual-gate.mjs` + `"check:visual"`, `design/visual-{routes,budgets,baseline}.json`
- [x] Owner sign-off rule (D-199) in the checklist, runbook, guardrails §5 and `CLAUDE.md`
- [x] Baseline recorded (94 entries) and mapped to its owning issue
- [x] Seeded violation failed the gate as designed (2.6× upscale → exit 1 → reverted)
- [x] Owner approval — pre-approved by owner 2026-12-16 (D-208; no reply required)

### #138 — homepage hero — DONE, awaiting approval
- [x] Sharpest whole-room photo within the budget (Artarmon, 1.07×), art-directed crop per breakpoint
- [x] Lighter directional scrim; contrast measured 7.0–12.7:1 at 390/768/1024/1440
- [x] Room choices as one panel with a magenta primary; call as a text link; caption bottom-right
- [x] Menu control in the header row; hero starts 48px higher on phones
- [ ] Event probe and the LCP median vs D-187 (need a deployment)
- [x] Owner approval — pre-approved by owner 2026-12-16 (D-208; no reply required)

### #139 — type scale and rhythm — DONE, awaiting approval
- [x] 16px prose (`.et-body`), 15px secondary (`--et-text-sm`), 13px captions; DESIGN.md §3 + D-201
- [x] Section roles feature / body / tight, applied on the homepage and the service template
- [x] H1 top passes on all 39 measurements (182/148 on `/`, 158–194 elsewhere)
- [x] `check:visual` `proseMin` / `proseFloor` budgets; `check:design` passes; readability 119/119
- [x] Owner approval — pre-approved by owner 2026-12-16 (D-208; no reply required)

### #140 — photo-led bands — PARTLY DONE
- [x] Homepage three-questions band → two-column panel with a Castle Hill photo
- [x] Homepage proof band → Randwick photo beside the heading
- [x] Contact band (every page) → documented Artarmon photo
- [x] Service review band → quote beside that service's project photo; project row always early
- [x] Region list renders as a closing tight list on the homepage
- [x] Run without an image: `/` 5.92 → 2.65 · bathroom 6.46 → 2.68 · Castle Hill 3.16 → **1.53 (passes)**
- [ ] Laundry 4.65, Inner West hub 4.65 and `/packages/` 4.45 are still over their budgets
- [ ] Region strip is not yet photo-per-region
- [x] Owner approval — pre-approved by owner 2026-12-16 (D-208; no reply required)

### #141 — owner photo originals — BLOCKED (owner)
- [ ] Owner sends originals (≥3000px long edge); then the image pipeline, `lib/projects.ts`, the hero
      and band swaps, and `check:visual` on `/`

## Verification per member
`npm run build --ignore-scripts` → `npm run start -- -p 3215` → `npm run check:visual -- <url>` →
`check:design` → `check:readability` → contact sheet on the issue → close on gate pass (D-208; no owner approval wait).

## Notes / decisions taken this session
- The batch runs in the main checkout, which is current `origin/main`; a second agent session works a
  different batch in the same checkout, so every commit uses an explicit pathspec and no `git add -A`.
- `CLAUDE.md` has no literal "Definition of done" section; its Review Checklist is this repo's UI
  definition of done, so the gate and the sign-off were added there.
- One PowerShell round-trip corrupted the encoding of two documentation files; both were restored from
  the committed version and re-applied. All committed files were re-scanned for mojibake.
