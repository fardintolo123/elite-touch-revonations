# Recurring tasks

One table for every task on this site that has to happen again: what it is, how often, who does it,
where its instructions live, and where the result is recorded. If a task is not in this table, nothing
will remind anyone to do it.

This file is the runbook (#116). The mechanical checks it names are built in #117.

## Who does what

- **Robot** — a scheduled GitHub Action. Runs the mechanical checks for free and stays silent unless
  something breaks. No AI calls, no secrets.
- **Agent** — the coding agent working the dated cycle issue. Judgment work: read the numbers, decide,
  write the summary.
- **Owner** — Omar or the family. Business facts, the Google Business Profile, prices and photos.

## The table

| Task | Cadence | Who | How — instructions live here | Where the result goes |
|---|---|---|---|---|
| Open the monthly cycle issue | Monthly, 1st, 20:00 UTC | Robot | [recurring-issues.yml](../.github/workflows/recurring-issues.yml) | A new `[Recurring] Monthly check — YYYY-MM` issue in the "Recurring: maintenance cycles" milestone |
| Open the quarterly cycle issue | Quarterly, 20th of Mar/Jun/Sep/Dec, 20:00 UTC | Robot | [recurring-issues.yml](../.github/workflows/recurring-issues.yml) | A new `[Recurring] Quarterly sweep — YYYY-Qn` issue |
| Every URL in the live sitemap returns 200, with no Cloudflare challenge and no redirect loop | Daily, 19:00 UTC | Robot | [health-checks.yml](../.github/workflows/health-checks.yml) — check `sitemap` | An `[Health]` issue labelled `health-alert`, only on failure |
| `/contact-us/` still renders the enquiry form (GET only) | Daily, 19:00 UTC | Robot | [health-checks.yml](../.github/workflows/health-checks.yml) — check `contact-form` | Same |
| Waiting issues: `waiting` → `ready-now` on the `Not before:` date; a `lane:owner` issue with no comment for 45 days → `owner-stale` | Daily, 21:00 UTC | Robot | [gated-wake.yml](../.github/workflows/gated-wake.yml) · guardrails §1 "Waiting work" | Labels plus one comment on the issue; the monthly cycle acts on them |
| The homepage `Content-Security-Policy` still allows `analytics.google.com` and `google.com`, unconsented HTML carries the default-denied consent gate and no GTM loader, and a consented browser test can load GTM | Weekly, Monday 19:00 UTC | Robot plus a periodic browser spot-check | [health-checks.yml](../.github/workflows/health-checks.yml) — check `analytics-csp` for the HTML/CSP half; see [docs/heatmap-setup.md](heatmap-setup.md) for the consented verification | Same |
| Cloudflare email obfuscation has not returned (`/cdn-cgi/l/email-protection` absent from the homepage) | Weekly, Monday | Robot | [health-checks.yml](../.github/workflows/health-checks.yml) — check `email-obfuscation` | Same |
| The rating snapshot in `lib/businessInfo.ts` is under 60 days old | Weekly, Monday | Robot | [health-checks.yml](../.github/workflows/health-checks.yml) — check `rating-age` | Same, low priority |
| Design-pattern ratchet (`check:design`) | Every push | Robot | [check-design.yml](../.github/workflows/check-design.yml) | A failed check on the commit |
| Instruction files stay inside their byte caps | Every change to them | Robot (CI) or agent | `npm run check:instructions` | A failing command; see the note below the table |
| Google Business Profile post | Weekly | Owner | The owner's calendar | GBP; the counts are reported in the monthly issue |
| Ask each finished customer for a review, and reply to every review | Weekly | Owner | The owner's calendar | GBP; the counts are reported in the monthly issue |
| GBP performance: calls, direction requests, website clicks, top search terms | Monthly, first week | Owner | [recurring-monthly.md](../.github/ISSUE_TEMPLATE/recurring-monthly.md) → Owner block | A comment on the month's cycle issue |
| Today's Google rating and review count | Monthly | Owner | Same | A comment on the month's cycle issue |
| Confirm `generate_lead` and `phone_call_click` are still GA4 key events | Once, then monthly | Owner | Same — GA4 property 453254013 | The month's cycle issue |
| Confirm the published package prices still hold | Quarterly, before the sweep | Owner | [recurring-quarterly.md](../.github/ISSUE_TEMPLATE/recurring-quarterly.md) | The quarter's cycle issue |
| Refresh the rating snapshot in `lib/businessInfo.ts` | Monthly, only if the owner's number changed | Agent | [recurring-monthly.md](../.github/ISSUE_TEMPLATE/recurring-monthly.md) | A separate commit, noted on the cycle issue |
| GA4 read: users, leads, call clicks, leads per 100 users | Monthly | Agent | Same → Agent block | The cycle issue, then the monthly summary |
| Page-two sweep: positions 8–20 with at least 10 impressions. Also the long-query lens: Query → Custom (regex) `^(?:\S+\s+){6,}\S+$` (7+ words), impressions with near-zero clicks → a direct answer on the page that already ranks ([2026-12-01 record](reel-seo-videos-2026-12-01.md)). And the question lens (owner tip 2026-12-05): Query → Custom (regex) `^(who|what|when|where|why|how|which|can|could|should|would|will|do|does|did|is|are|was|were|has|have)\b`; for a question with impressions and few clicks, open Pages, and if the question fits that page and its answer is missing, make it a heading with the answer directly under it. If one question shows several pages, fix which page owns it first. Before writing an answer, search the question in Google Images (`udm=2&gl=au`) and read the topic buttons along the top: name only the sub-topics the guide's own sources cover ([2026-12-06 record](reel-seo-videos-2026-12-06.md)). First run 2026-12-05: the permits guide and the timeline question, #157 | Monthly, from January 2027 | Agent | Same | The cycle issue; the sweep that owns it first (#115) |
| `npm run check:readability` and `npm run check:design` against `main` | Monthly | Agent | Same | The cycle issue — new failures only |
| `npm audit --omit=dev`, recording the high and critical count | Monthly | Agent | Same | A new issue for each new finding |
| Disk: free space on the drive holding npm's cache, and `npm cache clean --force` when the cache is large | Monthly | Agent | Same → Agent block | The cycle issue. `ENOSPC`, a `.next` that empties itself, or a phantom "another build is already running" all mean this was skipped ([2026-12-07 record](../session-history/2026-12-11-1835-disk-recovery-and-dependency-bump.md)) |
| Count the files in `session-history/` | Monthly | Agent | Same; the rule is 20 or fewer | The cycle issue |
| Write the monthly summary | Monthly | Agent | `plans/recurring/YYYY-MM-monthly.md` | That file, then close the cycle issue |
| AI-answer check: rerun the 12 questions from #128 signed out (ChatGPT, Gemini, Google AI Mode, Perplexity if a person ticks its check); skip a quarter that falls under 60 days after the last run; record the `geo audit` (GEO Optimizer) score, baseline 83 on 2026-12-01; whether ChatGPT Business Hub now lets Australian local businesses claim or add a listing or publish a business agent (#153) | Quarterly | Agent (Claude in the app browser, not DeepSeek) | [2026-11-baseline.md](../plans/ai-answers/2026-11-baseline.md) method | A new dated file in `plans/ai-answers/` |
| Link review: Search Console Links totals (baseline 20 links / 11 sites, 2026-11-30); Google `"Elite Touch Renovations" -site:elitetouchrenovations.au` mentions without a link; OpenSEO competitor gap (`get_backlinks_profile`, us and the map-pack leader, ~60 credits; sort into real profiles / paid or swapped links (D-198, rejected) / spam) | Quarterly | Agent (Claude with the owner's Chrome) | #142 "Quarterly re-run" | The quarter's cycle issue |
| Quarterly SEO freshness review | Quarterly | Agent | [plans/seo-quarterly-review.md](../plans/seo-quarterly-review.md) | A dated section in that plan, then close the cycle issue |
| Re-check what the last quarter changed against fresh Search Console data | Quarterly | Agent | Same | A keep-or-iterate comment on each closed issue |
| Review every page on current main at both widths, including utilities and runtime URLs. Record gaps in coverage. | Quarterly | Agent | [9.5/10 standard and visual gate](../design/REVIEW.md) | Post the inventory and evidence on the cycle issue. Update existing issues first and batch distinct defects. |
| Consolidate `session-history/` when it passes 20 files | When the monthly count says so | Agent | [session-management.md](../.agents/workflows/session-management.md) | #120 |
| Head-term ownership check: `npm run check:head-terms -- <base>` on a production build (#132) | Monthly + every PR (CI) | Agent | [check-head-terms.yml](../.github/workflows/check-head-terms.yml), [money-terms.json](../scripts/data/money-terms.json) | A collision or orphan fails the PR; in-content inlink warnings print in the job log |
| Money-keyword report: owner URL, its share of each money query's impressions, and its mobile Australia position — `npm run audit:money-keywords -- <export.tsv>` (#132) | Monthly, with the cycle issue | Agent | [gsc-money-keywords.mjs](../scripts/gsc-money-keywords.mjs) — the pull method is in its header | `plans/money-keywords/YYYY-MM.md` plus its `.json` sibling, linked from the cycle issue |

**Instruction files are capped.** The harness truncates `CLAUDE.md` past 65,536 bytes and Codex caps
`AGENTS.md` at 32 KiB, both silently — a rule past the cap is written but never loaded. Run
`npm run check:instructions` after adding to either, and move reference material to a linked `docs/`
page rather than growing the entry point.

## The cycle issues

Every month and every quarter gets its own dated issue, and it closes when the work is done. An open
one past its due date means a missed cycle — that is the whole point: the backlog shows it without
anyone remembering.

- **Titles.** `[Recurring] Monthly check — YYYY-MM` and `[Recurring] Quarterly sweep — YYYY-Qn`, both
  labelled `recurring` and filed in the milestone "Recurring: maintenance cycles". That milestone is
  permanent — unlike a `Batch:` milestone, never delete it.
- **The robot never duplicates.** It matches the exact title across open *and* closed issues, so a
  manual run on the same day, or a second dispatch, creates nothing.
- **A missed cycle gets flagged, not skipped.** When the robot opens a new cycle issue and an older
  cycle issue of the same kind is still open, it comments on the older one so the gap is visible in
  the backlog.
- **The body comes from the template.** `.github/ISSUE_TEMPLATE/recurring-monthly.md` and
  `recurring-quarterly.md` are the single source for the checklist; the robot fills in `{{PERIOD}}`,
  `{{DATE}}` and `{{DUE}}`. Edit the template, not a past issue.

## Running a robot by hand

Both robots accept a manual dispatch, which is how to test a change without waiting for the clock:

```sh
# Create this period's cycle issue (a no-op if it already exists).
gh workflow run recurring-issues.yml --field cycle=monthly

# Open a future cycle early, e.g. to prove the duplicate check:
gh workflow run recurring-issues.yml --field cycle=monthly --field period=2027-01

# Health checks, and a deliberate failure for testing:
gh workflow run health-checks.yml --field checks=daily
gh workflow run health-checks.yml --field force_fail=sitemap
```

The cycle robot can also be checked without touching GitHub at all:

```sh
node scripts/recurring-cycle-issue.mjs --cycle monthly --period 2026-12 --repo <owner>/<repo> --dry-run
```

A dispatch that finds the cycle issue already exists is a pass, not a failure: it writes "already
exists" to the run summary and exits clean.

## Adding or retiring a task

First decide whether it is recurring at all, and at what cadence: [guardrails.md §1](../.agents/workflows/guardrails.md#1-classify-the-work-before-you-file-it).

Add a row when a task becomes recurring, and put its instructions in the file the row links to — never
copy the steps into the table. Delete the row when the task stops being needed, and delete the
instructions it pointed at if nothing else uses them. A task that only one person remembers is not
recurring; it is a note.
