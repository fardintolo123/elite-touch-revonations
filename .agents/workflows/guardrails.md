# Guardrails — work intake, recurring work and repeat mistakes

<!-- shared-core:v4 · Sections 1–4 are word-for-word the same in 4ElementsPainting,
     elite-touch-revonations and manawatu-car-removal. Change them in all three repos in the same
     session, or not at all. Section 5 belongs to this repo only. -->

Read this file once at every `sunrise`. Read §1 and §2 again before you create an issue, a batch, a
decision row, a plan file or a triage of outside material. Every rule here is mandatory. Each one
links to the doc that owns the detail; if this file and `CLAUDE.md` disagree, `CLAUDE.md` wins and
this file gets fixed.

## 1. Classify the work before you file it

Give every request, finding or piece of outside material exactly one type. The type decides where
it lives. Decide it before you write anything down.

| Type | How to recognise it | Where it lives | Never |
|---|---|---|---|
| **One-time** | It has a finish line that someone else can verify | One issue in a `Batch:` milestone | Reopen it every month, or bolt new scope onto it |
| **Gated one-time** | One-time, but it cannot start before a date or before data exists (28 days of clean GA4, a re-test date) | One issue with `(due YYYY-MM-DD)` in the title and a `Not before: YYYY-MM-DD` line in the body. The wake-up robot labels it `waiting`, then `ready-now` on that date (see Waiting work below) | Leave it open with no date, or turn it into a recurring row |
| **Event-triggered** | It happens whenever something else happens: a deploy, a new page or photo, a DNS change, new outside material | A step in the workflow or checklist that the event already runs (§5 lists them) | A scheduled issue, or a reminder that fires when nothing happened |
| **Recurring, mechanical** | It repeats on a clock, and a script can decide pass or fail without judgement | The robot (`.github/workflows/health-checks.yml`); it speaks only on failure | AI tokens, a POST, or a test lead written by a robot |
| **Recurring, judgement** | It repeats on a clock, and someone has to read numbers or decide | One row in `docs/recurring-tasks.md` plus one line in the matching cycle template | Its own never-closing issue, or a `Batch:` milestone |
| **Owner-only recurring** | It needs the owner's accounts, phone or customers (Business Profile posts, review asks) | The owner's calendar; the monthly cycle issue asks for the counts | An agent issue |
| **Inbox** | An owner one-liner such as "check this pdf" or "fix it" | Triage it in the session that sees it: rewrite it as one of the types above, or close it with the verdict | Leave it open and vague |

**Batches are always one-time.** A `Batch:` milestone holds 3–5 one-time issues and is deleted when
they have all closed. Recurring work lives only in the permanent milestone **"Recurring: maintenance
cycles"**. Never delete that milestone, even when it shows 0 open issues: the robot files every cycle
issue into it by name and fails without it. When you clean up finished milestones, delete only those
whose title starts with `Batch:`.

### Is it really recurring?

Make work recurring only when at least one of these is true. Otherwise it is one-time; write down the
event that would bring it back.

1. **It runs on a clock.** Data matures (28 days for GA4, about 90 for Search Console), something
   expires (a snapshot date, a key, a renewal), or demand changes with the season.
2. **It can break silently and cost leads or data,** and an incident has already shown it (a CSP
   blocking GA4, a consent banner that never loaded, a zero AI balance, a challenge page on the contact
   form).
3. **It has been needed twice.** The second time a one-time check or fix is needed, it becomes a row.

"Occasionally" and "from time to time" are not cadences. Turn them into an event trigger or a
quarterly line, or drop them.

### Picking the cadence

Use the slowest cadence that still catches the problem before it costs more than the check does.

| Cadence | Use it for | Lane |
|---|---|---|
| Daily | Faults that lose leads the same day: sitemap URLs down, the lead form gone, a challenge page, the assistant balance | Robot only |
| Weekly | Silent configuration drift: the tag manager and CSP, the review-snapshot age, the AI and agent files | Robot; the owner's calendar for Business Profile work |
| Monthly | Anything that needs about 28 days of data: leads per 100 users, the page-two sweep, dependency and database advisors, the `session-history/` count | Monthly cycle issue |
| Quarterly | Anything that needs about 90 days, and the sweeps: competitor baseline, citable-page refresh, keyword map against live routes, link targets | Quarterly cycle issue |
| Yearly, or a fixed date | Security re-audit, renewals, keys that expire | A runbook row with the next due date; that month's cycle issue carries it |

- Never check judgement work more often than its data changes. A weekly rank check is noise.
- Robots never spend AI tokens, never POST, and stay silent when everything passes.
- Every runbook row names the cadence, who does it, how (a link, never copied steps) and where the
  result is written. It also says when it retires: if three runs in a row found nothing and another
  check would catch the same failure, slow it down or delete the row.
- A cycle issue still open after its period is a **missed cycle**. Link it from the next cycle issue,
  carry over what is unfinished, and close it. Do not keep it open "until done".

### Who does it: one lane label per issue

Every open issue except trackers and cycle issues carries exactly one lane label. It names who acts
**next**, so the owner can filter for what needs them. Swap the label when that changes (for example
from `lane:owner` to `lane:deepseek` once the owner has posted what the agent step needs).

| Label | Use it when the next step needs | Examples |
|---|---|---|
| `lane:owner` | The owner's accounts, money, ID, phone, customers, photos or a decision | Claiming a listing, an identity check, a DNS change in the owner's account, a real business fact |
| `lane:deepseek` | Code or document edits from a complete spec with an `## Execution` block, and nothing live to judge | An approved edit list, a data change, a template line |
| `lane:claude` | Live data gathering in a browser or a connector, judgement across sources or repos, or a review of another agent's diff | A Search Console or GA4 pull, an AI-answer check, a triage, reviewing a DeepSeek diff before it closes |

Do not hold a design/UI issue in `lane:owner` or `Ready for review` merely for an owner "approved" reply: the owner instruction of 2026-12-16 pre-approves design updates.

### Waiting work: dates and owner answers

Waiting issues stay open and look idle, so a robot (`.github/workflows/gated-wake.yml`) watches them
daily. It spends no AI tokens and comments only when something changes.

- **Dated work.** The robot reads the `Not before: YYYY-MM-DD` line (or `(due YYYY-MM-DD)` in the
  title). Before that date the issue carries `waiting`; on the date the robot swaps it for `ready-now`
  and comments once. Start `ready-now` issues in the next session, or put them in a batch. Never start
  a `waiting` issue early.
- **Owner answers.** A `lane:owner` issue with no new comment for 45 days gets `owner-stale` and one
  comment. The next monthly cycle issue lists every `lane:owner` issue in one checklist for the owner,
  and closes each `owner-stale` one as *not planned* with a line saying exactly what reopens it
  ("Reopen when the owner posts …"). A `waiting` issue is never stale. A new comment clears the label.
- **Things only the clock unblocks** (an API quota reset, a provider top-up) also get a `Not before:`
  line, so they wake up the same way instead of being forgotten.

## 2. Before you create anything: the duplicate check

Run this before every new issue, batch, decision row, plan file or triage. Work that already exists
gets a comment, not a twin.

1. **Issues, open and closed:** `gh issue list --state all --search "<two or three key words>"
   --limit 50`. A closed issue still counts. *Completed* means done; *not planned* means rejected or
   cancelled. Read its last comment before you raise the idea again.
2. **Decisions:** search `DECISIONS.md` for the topic, not only the ID. A rejected idea comes back only
   with new evidence, and the new issue names that evidence.
3. **Earlier triage:** check whether this exact material was triaged before, in the intake records
   listed in §5. Outside material (PDFs, videos, prompt lists, screenshots, mentor notes) has been
   re-triaged up to nine times because nobody found the earlier verdict.
4. **The other two repos:** if the idea is not specific to this site, run step 1 in the other two repos
   as well. Open one issue in each repo that really needs the work and link them to each other
   (`owner/repo#N`). Do not copy an issue into a repo that does not need it.
5. **Batches:** add the issue to an open batch with the same theme and room for it (3–5 members) before
   opening a new batch. Check that it does not touch files another open issue owns (`## Parallelization`).

Record every triage verdict where step 3 will find it next time. Accepted items become issues.
Rejected items become a decision row or a line in the intake record, with the source and the date.

A triage report to the owner always contains, in this order: a plain summary of the material; a
description of every image, slide or screenshot in it (and, for a private repo, the image itself in
the intake record); a verdict for each of the three sites (adopt, adapt, reject, defer or already
met); and, for every action, its lane (owner, DeepSeek or Claude). Each new issue gets its lane label
when it is filed.

## 3. Repeat-mistake register

Each row has already happened in one of these repos. The rule is mandatory. The check is how you show
you followed it.

| What went wrong | Rule | Check before you finish |
|---|---|---|
| A session copied whole files from an old branch onto `main` (4EP `1428bc5`). Deploys failed for three days and a stale image component went live | Port a change as a diff against current `origin/main`. Never copy a file from another branch, worktree or old checkout | `git diff origin/main -- <path>` shows only your change |
| A folder's name was trusted as its state. The main 4EP folder has sat on another branch, dozens of commits behind `main` | Before editing, record the branch, `HEAD` and the ahead/behind count. Work meant for `main` happens in a checkout of current `origin/main` | `git rev-list --left-right --count origin/main...HEAD` is `0 0`, or the difference is explained |
| Another session's files were swept into a commit, or yours into theirs | Commit with an explicit pathspec, never `git add -A`, and re-read `git status` right before staging | `git show --stat HEAD` lists only your files |
| Two sessions wrote the same decision number, or opposite decisions on one topic (4EP #624; D-99 against D-103) | Look up the highest ID again right before you write the row. Search the topic, and mark the older row SUPERSEDED in the same commit | One row per ID, and one live row per topic |
| "It is in the code" was taken to mean "it works". A consent tag that 404'd blocked analytics for six weeks, a heatmap stored zero rows, a CSP blocked GA4 for about 90 days, and leads never reached the owner | For forms, email, CSP, consent, tags, heatmaps and chat, check the result where it lands | A GA4 hit reaching `collect`, a database row, an email in the inbox, or the health check passing |
| Two builds ran against the same build folder at once and failed with errors that looked like code faults (at least six times in 4EP) | One build at a time per checkout. Rebuild alone before you believe a strange failure | No other `next build` or `next start` holds the folder |
| A background task's exit code reported a failed build as passing | Read the captured output, not the wrapper's status | The last lines of the log show the real result |
| Tests from the agent machine were read as the customer's experience. The machine connects from outside Australia and New Zealand, and Cloudflare applies country rules | Treat results from this machine as overseas traffic. Before calling a page blocked or slow, check `/cdn-cgi/trace` and any country rule | The `loc=` value is noted next to the finding |
| A zero AI-provider balance looked like broken chat code, and a Search Console quota ran out mid-task | When a live AI or API feature fails with a generic message, check the balance, the quota and any open `[Health]` issue before touching code | The balance or quota is noted in the issue |
| A company registration detail went into a public Elite Touch issue (ETR #153, removed the same day), and ETR's Search Console query × page file is world-readable. Elite Touch is a **public** repo | In Elite Touch, never write owner screenshots, identity or registration details, account emails, money figures from the owner's accounts or third-party images into issues, comments or committed files. Put them in the 4EP private record and link to it | Before posting in Elite Touch, the text names no person, registration number, account or private figure |
| A live API key sat in committed report files | Never commit generated output (Lighthouse JSON, HAR files, traces, exports) without scanning it | `git diff --cached` contains none of `AIza`, `sk-`, `re_`, `eyJ` or `service_role` |
| A schedule written into a plan never ran. Monthly and quarterly local-SEO reviews were due from 2026-09, and none happened | A recurring task exists only as a runbook row with a lane (§1) | The row is in `docs/recurring-tasks.md`, or, before a runbook exists, in the issue that will build it |
| A rule added in one repo never reached the other two | When you add a guardrail, check the other two repos in the same session. Add it there, or record why not | Sections 1–4 of this file are identical in all three repos |
| An instruction file grew past what agents load, so the rules at its end were never read | Keep `CLAUDE.md` under 65,536 bytes and `AGENTS.md` under 32,768. New rules go into a linked workflow file like this one | The byte count was checked before and after the edit |
| A finished-batch cleanup could delete the permanent recurring milestone | Delete only milestones whose title starts with `Batch:` | The delete command filters on the title |
| One search was claimed by several pages. The 4EP keyword map gave "painters in Newcastle" to the homepage but "house painters" and "Newcastle painters" to the hub, and four ETR pages were titled for "bathroom renovations Sydney". Google rotated them and often showed the weaker page, at positions 27–59 (4EP #637, ETR #129) | One owner page per search cluster. Word order, singular and plural, and "in <place>" forms count as one search. Decide the owner from a query × page pull, then keep its head term out of every other page's title and H1 | A crawl, or `audit:head-terms` / `check:head-terms` where it exists, finds the head term in no other page's title or H1 |
| The property's average position was read as "our ranking". It mixed guides, national searches and desktop impressions, and fell from about 11 to 17 while the 4EP homepage held its place (2026-11-29) | Judge a ranking per money search: the owner URL, on mobile, in the home country. The property average is context only | Every position quoted in a report or issue names its URL, device and country |
| One business showed three locations. The 4EP Business Profile, its directory listings, the ABN register and the site schema disagreed (4EP #640) | Name, address, phone and website are one record. Change them on the site, the Business Profile and the citation tracker in the same task. Claim no new listing (ChatGPT Business Hub, Bing, Apple, a directory) until that record is settled, and give every listing a tracker row | The site schema, the profile and the citation tracker show the same values |
| A design system existed only in documents. 4EP's `design/tokens.css` was imported nowhere (3 `var(--4ep-` uses in `src/`), so one page carried 10 button and 12 heading styles; Manawatū had two token files until D-53 | A token or component rule counts only when the code reads it and a check fails on a violation | The check fails on a seeded violation |
| Design issues closed on the builder's own score while the owner still saw weak heroes, footers and text walls (4EP #542–#545 and #612–#615; ETR #73 and #100) | A UI issue closes once the rendered-page gate passes (`audit:visual` or `check:visual`, 4EP #652) and the before/after evidence is posted — no owner "approved" reply is required (owner instruction 2026-12-16; D-113's gate is retained) | Gate output and sheet/evidence are on the issue; the implementing session closes it |
| WhatsApp-compressed photos (1,600px at most) were used full-bleed, so heroes looked soft (ETR's 1,125px hero shown 1,440px wide) | A hero or full-bleed photo needs a source at least twice its displayed width (2,400px or more for a 1,440px hero). Otherwise use a framed layout | The visual gate's upscale budget passes |

Two more are written out in every repo already, so follow them where they live: one writer per issue,
no parallel helper agents and a review before closing (the `## Execution` block rules in `CLAUDE.md`
or the issues guide), and live data gathered before hand-off (batch mode in `session-management.md`).

## 4. Adding a lesson

- **When:** the same mistake happens a second time, or once with real damage (lost leads, a broken
  deploy, a leaked secret, wrong facts shown to customers).
- **Where:** a codebase mechanic goes in the repo's mechanics doc, a verdict in `DECISIONS.md`, and a
  process rule in this file. A rule that lives only in a code comment, a plan or a session checkpoint
  is not read again.
- **How:** add one row to §3, or to §5 if it applies only to this repo: what went wrong (with the issue
  or commit), the rule, and the check. If a script could run the check, propose a robot check (§1)
  instead of relying on memory.
- **Everywhere:** a change to §1–§4 is made in all three repos in the same session.

## 5. This repo: elite-touch-revonations

**Where each type lives here**

| Type | Here |
|---|---|
| One-time | A `Batch: <theme>` milestone with a tracker (`CLAUDE.md` → Session batching) |
| Gated one-time | Stays in its theme batch with a `Not before:` line. Example: #111 and #109 wait for 28 days of clean GA4 after the 2026-11-26 CSP fix, so not before 2026-12-24 |
| Recurring | [docs/recurring-tasks.md](../../docs/recurring-tasks.md) · robot `health-checks.yml` + `recurring-issues.yml` · templates in `.github/ISSUE_TEMPLATE/recurring-*.md`. The quarterly sweep opens on the 20th of Mar/Jun/Sep/Dec |
| Owner calendar | Business Profile posts, review asks and replies (runbook rows marked Owner) |

**Event triggers, and the step each one runs**

| Event | Step |
|---|---|
| A copy or route change | `npm run check:readability`, then diff its route inventory against `.next/server/app/**.html` (`CLAUDE.md` → Testing Workflow) |
| A visual or design change | `npm run check:design` and the distinctive design gate (`docs/DISTINCTIVE_DESIGN_CHECKLIST.md` §7) |
| A new page, template, shared component or photo swap | `npm run check:visual` on the affected page classes, post the before/after contact sheet and gate output on the issue, then close once it passes (D-199 gate retained by D-208; §3 shared-core row); no owner approval wait |
| A local build | `npm run build --ignore-scripts`, unless the IndexNow `postbuild` hook is what you are testing |
| An edit to `CLAUDE.md` or `AGENTS.md` | `npm run check:instructions` before and after. `CLAUDE.md` had about 3.4 KB of headroom on 2026-11-29 |
| A meaningful pattern added, changed or removed | [project-knowledge.md](project-knowledge.md) → `winning-features.md` |
| The owner pastes a key or secret | `CLAUDE.md` → Git Workflow, secret handling |

**Intake records (§2 step 3)**

- Third-party SEO tool reports: `docs/SEO_CONTENT_GUIDE.md` → Report intake.
- Owner videos and reels: the `docs/reel-*.md` reviews.
- Owner-supplied copy, package sources and PDFs: `docs/source-copy/`.
- Owner tips, mentor notes and pasted playbooks: [tips.md](../../tips.md). Verdicts: `DECISIONS.md`
  (for example D-183).

**Repeat mistakes specific to this repo**

| What went wrong | Rule | Check |
|---|---|---|
| **This repository is public.** Everything committed, including `session-history/` and evidence files, is readable by anyone | Commit nothing that is not fit for a public web page: no customer names, phone numbers, emails or enquiry contents, no secrets or account IDs. Analytics and Search Console data go in as aggregated figures, and only when the owner has agreed | The staged diff was read for personal data and keys before committing |
| The Supabase project also holds another app's tables, so deny-all RLS is the only thing keeping them apart | Confirm the project ref before any database change. Never add a permissive policy without the owner | The project ref is written in the issue |
| Next 16's Turbopack rejected a `node_modules` junction pointing outside the worktree | In a new worktree, run `npm ci` instead of linking `node_modules` | The build ran from the worktree's own `node_modules` |
| A directory sign-up form cleared itself silently, and it was read as automation being blocked | A silent reset usually means the email is already registered; check the inbox for a welcome mail first | The inbox was checked before the listing was marked blocked |

**This machine:** C: keeps filling up, so put worktrees, build copies and scratch checkouts under
`D:\tmp\`.
