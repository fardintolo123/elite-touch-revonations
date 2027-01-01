# Session-history consolidation — 2027-01-01 (#122)

Trigger: monthly count found **65** checkpoint files against the **20 or fewer** rule.
After: **19** kept existing records plus this cycle's record = **20** (README, template and evidence excluded).

## Kept (19 existing)

- `2026-11-05-issue-session-inventory.md`
- `2026-11-28-0803-batch-buyer-intent-dsh-lead.md`
- `2026-12-05-1905-issue-112-conversion-batch.md`
- `2026-12-05-1915-issue-133-head-term-batch-complete.md`
- `2026-12-07-1205-photo-batch-ryde-putney-thornleigh.md`
- `2026-12-07-1845-no-issue-instruction-budget.md`
- `2026-12-07-1920-instructions-and-fourth-project.md`
- `2026-12-11-1835-disk-recovery-and-dependency-bump.md`
- `2026-12-15-2045-video-triage-issue-batches.md`
- `2026-12-16-2015-design-preapproval-rule-sync.md`
- `2026-12-16-2110-psi-audit-fixes.md`
- `2026-12-17-0930-owner-design-feedback-and-design-pdf-triage.md`
- `2026-12-17-1856-batch-170-closeout.md`
- `2026-12-20-1906-issue-119-quarterly-sweep.md`
- `2026-12-21-2010-batch-183-design-review.md`
- `2026-12-25-1528-batch-178-enquiry-form-recovery.md`
- `2026-12-26-1359-issue-188-plan-labels.md`
- `2026-12-28-1945-issue-214-guide-scroll-cue.md`
- `2026-12-30-1545-no-issue-gbp-hours-codex.md`

Why kept: the two cited by permanent docs (`2026-11-05-issue-session-inventory.md` — D-204; `2026-12-11-1835-disk-recovery-and-dependency-bump.md` — docs/recurring-tasks.md) and the latest resume record for open issues/batches as of 2027-01-01 (open issues with a record: #67 #80 #109 #111 #112 #115 #118 #119 #133 #135 #142 #145 #153 #156 #169 #178 #183 #211–#214; several records cover more than one). The newest closed-work records for #170/#188 were kept as active design/PSI context.

## Deleted (46)

All are recoverable from git history at parent `84d84ab` (or earlier):
`git show 84d84ab:session-history/<name>`

- `2026-11-11-ctr-batch-106-108.md`
- `2026-11-25-design-visual-audit-batch.md`
- `2026-11-26-1620-issue-80-batch-buyer-intent-verify.md`
- `2026-11-26-1628-batch-security-infra-closeout.md`
- `2026-11-26-1700-batch-buyer-intent-3186544e.md`
- `2026-11-28-0721-no-issue-directory-backlink-sweep.md`
- `2026-11-28-0959-issue-112-conversion-batch.md`
- `2026-11-28-1005-issue-72-hornsby-artarmon-pymble-close.md`
- `2026-11-28-1040-issue-121-recurring-batch.md`
- `2026-11-28-1956-no-issue-directory-evidence-codex.md`
- `2026-11-29-0822-no-issue-directory-submissions-codex.md`
- `2026-11-29-1328-find-renovator-au-submission.md`
- `2026-11-29-1415-directory-sweep.md`
- `2026-11-30-1420-issue-133-head-term-batch.md`
- `2026-11-30-1445-batch-136-visual-system.md`
- `2026-11-30-1835-batch-136-visual-system-round2.md`
- `2026-11-30-2030-batch-136-visual-system-round3.md`
- `2026-11-30-2055-batch-136-visual-system-round4.md`
- `2026-11-30-2115-batch-136-visual-system-round5.md`
- `2026-11-30-2125-batch-136-visual-system-approved.md`
- `2026-12-01-2320-issue-143-pills-surfaces-breadcrumbs.md`
- `2026-12-02-1020-issue-148-look-and-motion.md`
- `2026-12-02-1030-batch-136-visual-system-batch-complete.md`
- `2026-12-02-1545-issue-154-two-projects-published.md`
- `2026-12-02-sydney-local-security-check.md`
- `2026-12-05-1905-issue-134-numbers-first-close.md`
- `2026-12-06-1945-issue-114-ga4-gbp-listing.md`
- `2026-12-07-1850-issue-159-css-fixes.md`
- `2026-12-07-reel-look-160-handoff-to-deepseek.md`
- `2026-12-09-2030-batch-reel-look-verification.md`
- `2026-12-10-1710-batch-reel-look-approved.md`
- `2026-12-12-sydney-local-recheck.md`
- `2026-12-13-bing-places-check.md`
- `2026-12-13-buildies-signup-recheck.md`
- `2026-12-13-justlocals-coverage-check.md`
- `2026-12-13-western-sydney-guide-check.md`
- `2026-12-14-aussie-trade-leads-check.md`
- `2026-12-15-aussie-trade-leads-submission.md`
- `2026-12-15-construction-australia-recheck.md`
- `2026-12-15-creative-visibility-check.md`
- `2026-12-15-hireus-recheck.md`
- `2026-12-15-netsb-recheck.md`
- `2026-12-15-nsw-business-directory-check.md`
- `2026-12-15-pending-submissions-recheck.md`
- `2026-12-16-1900-batch-170-detail-access-form-safety.md`
- `2026-12-17-1850-psi-recheck.md`

No deleted record was the latest resume record for an open issue or cited by a permanent doc. Most were closed-issue handoffs or one-off directory/profile checks whose outcomes already live in the issue, DECISIONS/docs/plans or the code. The recurring directory sweep lives in `plans/free-directory-opportunities.csv`; the durable rules already sit in CLAUDE.md, DECISIONS.md and docs/.
