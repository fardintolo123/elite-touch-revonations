# Batch #178 · Enquiry form recovery

Worktree: `D:\tmp\etr-batch178-2026-12-24`
Branch: `conversion/enquiry-form-recovery-2026-12-24`
Base: `origin/main` at `27b9e0b`
Members: #179, #180, #181. #156 is not implemented (blocked on the #111 baseline).

No live enquiry, email, analytics write or storage upload was made. The browser
fixtures are synthetic: small JPEGs named A/B/C, `Test Visitor`, `0400000000` and
`test@example.com`. Normal POSTs were aborted; #181 stubs the server-action RSC
response to exercise server field errors, a server-only rejection, stale results
and a verified success without sending mail.

## Commits

| Issue | Commit | Outcome |
| --- | --- | --- |
| #179 | `ff102fb` | Latest photo selection owns the input, notice and Send button. Stale preparation cannot replace or release it; failed preparation clears the FileList and announces recovery. |
| #180 | `998543b` | Controlled room state. Back, Skip, same-radio re-activation, keyboard Space/Enter and hero/planner entry submit the intended choice once. |
| #181 | `2adc976` | Server-matching client validation on blur/edit, linked error summary, local correction state, stale-response protection and the existing analytics codes. |

`ff102fb` was followed by separate commits for #180 and #181 so each member
could be reviewed from its own diff. Only `components/EnquiryForm.tsx` and
`components/EnquiryForm.module.css` changed. No change was made to the server
action, rate limiter, upload policy, `ContactSection`, `app/page.tsx`, analytics
code, visual budgets or baselines.

## Before → after (measured)

The before run used a detached worktree at the same `27b9e0b` base on port 4338;
the after run used the final branch build on port 4337. Both are local production
builds at 390px, same synthetic inputs.

| Member | Before (observed) | After (observed) |
| --- | --- | --- |
| #179 | A slow, B fast: after both settled `input.files = [A.jpg]` and Send was enabled. Clear-during-preparation brought A back. Simulated DataTransfer failure left `preparingPhotos` true, Send disabled, `[A.jpg]` attached and no notice. | Both resolution orders end with only `B.jpg`; clearing leaves no file/notice; failure exits busy state with no file and announces retry or sending without photos. |
| #180 | Room → Back → Skip still submitted `Bathroom Renovations`. Back → same room left the form on step 1. | Both paths advance once; Skip submits the existing unsure value and retains other answers. |
| #181 | Invalid name blur produced no error. An invalid submit made one POST and showed no summary. | Invalid blur shows the server-matching inline error; a blocked attempt makes no POST and focuses the linked summary. |

Raw before observations: [`before-results.json`](before-results.json) and
[`before-run.log`](before-run.log). The after checks are below.

## After checks (final build, `2adc976`)

- `npm run typecheck` — passed.
- `npm run build --ignore-scripts` — passed.
- #179 Playwright: **19/19** passed. Both completion orders, clear during
  preparation, DataTransfer failure, fresh retry, Enter/activation while busy
  making zero POSTs, and one final submit carrying only B.
- #180 Playwright: **30/30** passed. Pointer Back → same/different room,
  Back → Skip matching a fresh Skip, all three entry paths, retained contact
  answers/timing/notes/photo, event counts, Tab + Space on an unchecked and a
  previously checked radio, and Enter never posting.
- #181 Playwright: **44/44** passed. Server-matching name/phone/email boundary
  cases, quiet first typing, blur/edit correction, linked summary and focus
  links, 200% reflow, Enter blocking, fake server field error with sorted codes,
  stale response not re-marking a fixed field, server-only rejection focus,
  one `generate_lead` on verified success, no personal data in analytics, and
  the no-JS native form still posting.
- `npm run check:design` — passed.
- `npm run check:visual` — **39/39** route/viewport measurements within budget or
  the recorded baseline. No baseline was added.
- `npm run audit:focus` — 15/15 source checks, 0 rendered findings across 20
  route/viewport pages (1222 visible controls).
- `npm run audit:landmarks` — 8/8, 0 rendered findings across 20 route/viewport pages.
- `npm run audit:navigation` — 11/11, 0 rendered findings across 20 route/viewport pages.
- `npm run check:readability` — 125/125 pages passed.

Gate logs and the raw result files are in this folder:
[`results-179.json`](results-179.json), [`results-180.json`](results-180.json),
[`results-181.json`](results-181.json), [`check-design.log`](check-design.log),
[`check-visual.log`](check-visual.log), [`visual-report.json`](visual-report.json),
[`focus.log`](focus.log), [`landmarks.log`](landmarks.log), [`navigation.log`](navigation.log),
[`readability.log`](readability.log), [`build.log`](build.log), [`typecheck.log`](typecheck.log).

## Blocker and what remains

- **#156 stays open and was not started.** Its 28-day proof-line experiment
  requires #111's recorded baseline. #111 is still open; no baseline report has
  been recorded. The GA4 connector in this session can read property `453254013`
  for `2026-11-26`→`2026-12-24` and returns `generate_lead` and `phone_call_click`
  event counts (`phone_call_click` is a key event; `generate_lead` is not marked
  yet), but no baseline has been substituted or fabricated. Resume #156 only
  when the #111 baseline is recorded and the measurement window is agreed.
- Independent review (`independent-review.md`): **PASS** for #179; **PASS with
  noted test-evidence residuals only** for #180 and #181 (no P0/P1/P2 code
  defect; reviewer reran all three suites plus 12 extra #179 gap checks). No
  merge or deploy has been performed.
- Draft PR **#209** is open against `main` for manager sign-off.

### GitHub CI note

GitHub `check-design` fails on PR #209 with `app/globals.css` hard-coded-hex
count 30 against baseline 24. The same workflow fails on `main` at `1522dda`
(run `51640220914`, 2026-12-24), without this branch. These commits do not touch
`app/globals.css` or the baseline, and the local Windows `check:design` prints
PASS; the failure is pre-existing at the PR base and needs a separate
owner-approved fix. No baseline was raised. `check-head-terms` and the Vercel
preview check pass.
