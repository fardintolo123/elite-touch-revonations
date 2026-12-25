# Batch: Enquiry form recovery (#178)

## Status — 2026-12-25

The three implementation members are committed on a fresh branch from `origin/main`
`27b9e0b`; independent review is complete (no code defects; two test-evidence
residuals noted). Draft PR **#209** is open for manager sign-off. The shared
owner checkout was not modified. PR #194 and PR #200 were not touched. Nothing
has been merged or deployed.

- Branch/worktree: `conversion/enquiry-form-recovery-2026-12-24` ·
  `D:\tmp\etr-batch178-2026-12-24`
- `ff102fb` **#179** — stale photo preparation results cannot replace the latest
  selection or release Send; failures clear the FileList and announce recovery.
- `998543b` **#180** — controlled room choice; Back/Skip and same-radio
  reactivation submit the intended value, including Space/Enter and hero/planner entry.
- `2adc976` **#181** — server-matching blur validation, linked error summary,
  local correction state, stale-response protection and existing analytics codes.

## Checklist

- [x] **#179** implemented and browser-verified on the production build.
- [x] **#180** implemented and browser-verified on the production build.
- [x] **#181** implemented, browser-verified, and passed typecheck, design,
      visual, focus, landmark, navigation and readability gates.
- [x] Independent reviewer reran all three suites (19/19, 30/30, 44/44) plus
      12 extra #179 gap checks. Verdicts: #179 PASS; #180/#181 PASS with noted
      test-evidence residuals only, no code defect. Report:
      `docs/evidence/2026-12-24-batch-178/independent-review.md`.
- [ ] **#156** proof line under Send — **blocked on #111 baseline**. #111 is
      still open and no baseline report exists. The available GA4 connector can
      read property `453254013` (it is not a recorded baseline); no substitute
      baseline has been invented. Do not merge a mixed pre/post comparison
      window. Resume only after the #111 baseline is recorded and the conversion
      measurement window is agreed.
- [x] Draft PR #209 opened for manager sign-off; nothing merged or deployed here.

## Files and gates

Changed files: `components/EnquiryForm.tsx`, `components/EnquiryForm.module.css`.
No changes to `lib/actions.ts`, `components/ContactSection.tsx`, `app/page.tsx`,
budgets, baselines, analytics code, or upload/rate-limit policy.

Verification: `npm run typecheck`; `npm run build --ignore-scripts`;
Playwright at 390px (19 checks #179, 30 checks #180, 44 checks #181);
`npm run check:design`; `npm run check:visual` 39/39 within budget/baselines;
focus 15/15, landmarks 8/8, navigation 11/11, readability 125/125.

## Evidence

`docs/evidence/2026-12-24-batch-178/` holds the check results and gate logs.
Producer browser logs live under `D:\tmp\etr-batch178-tests\`; final visual
report is under `D:\tmp\etr-batch178-gates\visual\`.
