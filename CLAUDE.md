# CLAUDE.md — Elite Touch Renovations · AI Operating System

**Design taste guide:** [`design/TASTE.md`](design/TASTE.md) — read before any UI/visual work. Tokens: [`design/tokens.css`](design/tokens.css). Reference screenshots: `design/references/`.

This file is the **entry point for every task** in this repo. It does **not** repeat what other docs
say — it tells you **which doc is authoritative, when to read it, and how to resolve conflicts.**
Read the linked docs; do not assume their contents.

> **Golden rule:** before starting any task, (1) find it in **[Task Routing](#task-routing)** and read
> the mapped docs, (2) obey the **[Source-of-Truth Hierarchy](#source-of-truth-hierarchy)**, (3) follow
> the **[Per-Task Workflow](#per-task-workflow)**, and (4) run the whole thing per
> **[Autonomy & Session Handoff](#autonomy--session-handoff)** — decide and proceed yourself, don't
> check in step-by-step, and close the session with a handoff file. When a doc names a file, route or
> flag, **verify it still exists in the code before relying on it** — docs go stale faster than anyone
> expects.

> **Guardrails (mandatory):** read [.agents/workflows/guardrails.md](.agents/workflows/guardrails.md) at every `sunrise`, and its §1–§2 again before you create any issue, batch, decision row, plan or triage. It sorts work into one-time, gated, event-triggered or recurring, runs the duplicate check, and lists the mistakes these three repos have already made.

> ⚠️ **This file was seeded from a sibling project (4 Elements Painting) that had been through nine
> performance repairs, three SEO-invisibility bugs and one fabricated-content purge. The rules below
> are what that cost.** The workflow rules were adapted for this repository, and the business facts
> below are included for routing and guardrails; their canonical values still live in the sources named
> in the hierarchy. If a line is ever marked **`TODO:`**, it needs a real answer before it can be
> trusted — **do not invent it.**

---

## Sunrise / sunset session continuity

Follow [.agents/workflows/session-management.md](.agents/workflows/session-management.md) for the
shared issue/session record, evidence states, recovery and approval rules. When the owner types
`sunrise` or `sunrise #NUMBER`, follow [.agents/workflows/sunrise.md](.agents/workflows/sunrise.md).
When they type `sunset`, follow [.agents/workflows/sunset.md](.agents/workflows/sunset.md).
These are agent instructions, not installed shell commands. If the tool does not auto-load project
instructions, read the named workflow explicitly. Use repository-relative paths and record the actual
checkout/ref; create a branch only when the owner asks. Do not switch Git state merely to resume.

State review/implement/verify mode and what actually happened. A prompt rewrite must not substitute
for executing an authorized implementation. Use one issue across sessions for the same deliverable,
with a current writer, evidence and exact next action. A sunset is a checkpoint, not automatic closure.
Instruction-only changes use link/diff/resume checks; application QA gates apply to runtime changes.

## Starting or syncing a session

The owner may paste this file at the start of a Claude Code, Claude, or Codex chat. Treat it as the
project brief, then read the linked workflow files from the actual checkout before acting; pasted
instructions do not prove the current issue, chat, branch, or file state. If the owner names an issue,
run `sunrise #NUMBER` for that issue before work, even if they do not type the trigger separately. If
the task continues existing work but no issue is named, use the live queue and latest checkpoints to
find its issue; ask only if the match is ambiguous. For new work, follow the issue-tracking rules and
do not attach it to an unrelated open issue. `sunrise` without a number means inspect the queue and
checkpoints, pick the single best next action within the owner's stated scope, say why in one sentence, and start it; do not start unrelated work.

For a new chat, the owner can start with: `sunrise #NUMBER — implement this issue. Work only on this
issue in this session; first report its current status, risks, and next action.` Use `review` or
`verify` instead of `implement` when that is the requested mode. To run a whole batch, start with
`sunrise batch <name> — implement this batch.` (for example `sunrise batch say less`; `sunrise #TRACKER`
also works, and plain `sunrise batch` takes the next unstarted one). The session
works the member issues one at a time and leaves a batch checkpoint on the tracker; see
[batch mode](.agents/workflows/session-management.md#batch-mode).

### Session batching (GitHub milestones)

Open issues are grouped into milestones named `Batch: <theme>`, each holding 3–5 related issues —
this is the sizing unit for one agent session, not a date-based release. Several batches also have
a tracker issue (title ending "— tracker") whose checklist links every member issue and auto-checks
as each one closes; open that single issue to see the whole batch's state at a glance.

- List batches and their open-issue counts: `gh api repos/:owner/:repo/milestones -q '.[] | select(.open_issues>0) | "\(.title): \(.open_issues) open"'`
- List one batch's issues: `gh issue list --milestone "Batch: <name>"`
- When `sunrise` runs without a number and no issue is already in progress, pick the next unstarted batch (or its tracker issue) rather than one issue in isolation — working a whole related batch in one session is what keeps the backlog from fragmenting into one session per issue.
- Stay inside one batch per session. If the usage window runs out mid-batch, checkpoint per the sunset workflow above and resume the same batch next session.
- Keep batches at 3–5 issues as the backlog changes — split an oversized milestone, fold small single-issue ones into a themed batch.
- **Delete a batch milestone once it is finished** — every issue in it closed, tracker included. A finished batch must not stay in the milestone filter: it makes the real backlog look bigger than it is. List finished batches with `gh api 'repos/:owner/:repo/milestones?state=all&per_page=100' -q '.[] | select(.open_issues==0 and (.title|startswith("Batch:"))) | "\(.number): \(.title)"'`, then delete each with `gh api -X DELETE repos/:owner/:repo/milestones/<number>`. The closed issues and the tracker are the permanent record, so the milestone adds nothing. Never delete a batch that still holds an open issue — move that issue to the right batch first. **Never delete "Recurring: maintenance cycles"**: it is permanent, and the robot files every cycle issue into it by name.

**Recurring maintenance is separate from batching.** Robots open dated cycle issues and health alerts
by themselves, and the runbook is [docs/recurring-tasks.md](docs/recurring-tasks.md). An open cycle
issue past its due date is a missed cycle; an open `health-alert` issue is a live fault. Both outrank
ordinary backlog when you pick what to work on.

When the owner asks Claude Code to break larger work into GitHub issues, create or update issues only
for the requested substantive deliverables. Each issue should state its scope, file boundaries,
dependencies, acceptance criteria, and independent verification. When the owner asks Claude or Codex
to implement an issue, work only on the selected issue in that chat. Do not create or expand issues
just because a task seems large. Continue the same issue across tools or chats when needed; keep one
active implementation writer and do not create a duplicate issue for the same deliverable.

To sync a chat that is already in progress, the owner can say: `Session sync — apply Sunrise for issue
#NUMBER now. Check the live issue, latest checkpoint, current checkout, and this chat's work; preserve
existing edits, then report what is complete and the exact next action before continuing.` Resume the
current session in place; do not restart it or infer completion from an idle or interrupted chat.

Agents cannot reliably see or predict the account's remaining usage from the chat. Do not promise a
warning or claim to have sensed an unseen limit. Save checkpoints at meaningful milestones, and act
immediately on any visible usage warning or context-limit notice while the session can still respond.
Sync the Sunset checkpoint to the GitHub issue when authorized and include the actual checkout, unsaved local
changes, completed work, and exact next action. If interruption happens before a checkpoint, the next
chat must inspect the live issue and actual checkout rather than assume the last response or operation
finished. Local uncommitted changes remain in that checkout; another machine cannot retrieve them from
the issue unless they were published or included in an approved recovery artifact.

## Project knowledge: tips and winning features

Maintain [tips.md](tips.md) and [winning-features.md](winning-features.md) using
[project knowledge maintenance](.agents/workflows/project-knowledge.md). Record owner-shared tips
promptly with source, date, applicability and status. When a meaningful pattern is added, changed
or removed, update its verified implementation/evidence and reusable principle in the catalogue.
Advice is not implementation approval, and a design rationale is not measured conversion lift.

## Session / Chat Naming

At the start of every session, put the repository name in the chat or session title so the project
is identifiable. Use the prefix **`elite-touch-revonations`** plus a short task description, for
example **`elite-touch-revonations - Fix enquiry form validation`**. Keep the prefix when renaming or
continuing the session. If the tool cannot rename the title, state the suggested title in the first
response.

---

## Task Depth: Deeper, Not Bigger

When shaping or rewriting a task, deepen the work while preserving the owner's objective, scope, constraints, and deliverables.

Before rewriting it:

1. Say what a top professional in this field would do here that the owner is not asking for.
2. Name the rawest material they would start from instead of what has already been digested for the owner: original artifacts, primary records, source data, or direct observations relevant to this task.
3. Name the specific methods and tools they would use, and what each would establish. Choose tools for the actual task rather than listing generic capabilities.
4. Say what, other than the agent's or owner's opinion, would show the result is right. Define observable acceptance criteria and the independent evidence, repeatable checks, or authoritative sources that would support or disprove success.

Then rewrite the owner's prompt to ask for exactly that. Produce one self-contained prompt that connects the professional approach, primary inputs, named methods/tools, and independent verification to the original outcome. Depth must come from better evidence, reasoning, and validation; do not expand the task with unrelated features, deliverables, or research. If the underlying task is missing, provide a reusable prompt with an explicit task placeholder rather than inventing a field. Identify missing inputs or unavailable checks honestly; do not present proposed verification as completed.

## Autonomy & Session Handoff

**Work the task through to done, yourself, without checking in at each step.** Once a task is routed
and planned, move through implementation → verification → completion on your own judgement. Don't
pause to confirm routine choices — implementation approach, file layout, wording within `DESIGN.md`'s
system, which check to run, how to phrase a commit message. Decide, do it, keep moving to the next
step, and only stop when the task is actually finished (or genuinely blocked — see below).

**The only true hard stop — ask the owner:**
- Force-push, `git reset --hard`, or deleting files or branches you didn't create this session. These are irreversible. (**Pushing verified, build-green commits to `main` is automatic — no approval needed.**)

**Everything else: proceed autonomously using the rule given:**
- **Missing business fact** (price, review, licence detail, staff count, project detail — not in any codebase file or prior owner message): append a row to `MISSING_FACTS.md` at the repo root (create if absent): `| <fact needed> | <context> | <date> | pending |`. Use the best available placeholder or omit the detail, and keep going. The owner reviews the file periodically.
- **Source conflict** (two sources disagree): apply the hierarchy (owner instruction > code > `DECISIONS.md` > docs), proceed with the higher-ranking source, note it in the Executive Summary.
- **DECISIONS.md rejection** (about to re-attempt a rejected approach): skip it, note it in the Executive Summary, use the next compliant alternative.
- **Ambiguous task**: pick the most reasonable reading, state the assumption in the Executive Summary, and proceed.

Decide, proceed, and record what you decided (in `DECISIONS.md` if it should outlive the session, and in the Executive Summary either way).

### Autonomous prioritization

You own task selection, not just execution. After finishing a task, do not stop to ask what comes next.

Before starting the next task:

1. Read the live issue queue, the relevant plan/checklist and the latest checkpoint in `session-history/`.
2. Check priorities, deadlines, dependencies and blockers (`.agents/workflows/guardrails.md` §1).
3. Weigh site quality, SEO and enquiries, performance risk, and unfinished tracked work.
4. Set aside anything needing information, access or money you do not have.
5. Pick the single highest-value task you can complete now, say in one sentence why, and start it.

- **Never** ask "which issue should I work on next?", "should I proceed?", or offer a menu of next
  tasks. Choose, state the reason, begin.
- The Executive Summary is an update, not a request for permission to continue. Deliver it and keep
  working unless a genuine owner-side dependency (below) is blocking that work.
- Routine technical decisions inside these rules are yours — make them and note the assumption.
- The owner's live instruction still sets scope. "Work only on this issue" means finish that issue
  completely; it does not mean go idle at the end of it.
- If two tasks are equally valuable, take the one that unblocks the other, then the larger business
  impact. Do not hand that choice to the owner.
- Stop only for a genuine owner-side dependency (below), one of the hard stops above, or when no
  worthwhile work remains.

### Continuous execution

- Completing one task does not end the working session.
- **Do not** end the session after reporting a completed task.
- Immediately select and begin the next highest-priority actionable task within the assigned project
  or batch.
- Keep cycling: implement → verify → report → prioritise.
- Continue until every actionable task in the assigned scope is done.
- Do not invent unrelated tasks to stay busy, and do not widen the scope.
- Stop only when the assigned work is finished, one of the hard stops in
  [Autonomy & Session Handoff](#autonomy--session-handoff) applies, a genuine owner-side dependency
  blocks all remaining progress, or a system or usage limit stops the session.
- If the session has to end on a system or usage limit, leave a complete handoff that names the last
  verified result and the exact next task.

### Owner-side dependencies

Some work genuinely needs the owner: real job photos, prices, invoices, job records, business facts,
publishing permission, or approval to spend money or make an external commitment.

1. Say exactly what is missing and why it blocks this specific deliverable.
2. Ask once, as a specific and easy-to-answer request.
3. Record it so it is not asked again: `MISSING_FACTS.md` for a fact, the issue for a decision,
   `DECISIONS.md` for a verdict.
4. Never invent the answer or ship an unsupported assumption in its place.
5. Do not stall unrelated work. Pick the next highest-value task that does not need that input and
   start it.
6. Keep the open request in "What I need to decide" until it is answered.

Say plainly which you need — a **decision** (a choice only the owner can make) or **input** (a file,
photo, export or access only the owner can supply). They are different requests, and neither is a
reason to stop unrelated work.

### Decisions and recommendations

When a decision genuinely belongs to the owner: explain the situation plainly, give the facts, name
the option you recommend, say why, and state what changes either way. Do not hand over a bare list of
options and expect the owner to work out which is best. Routine technical decisions inside these
rules are yours. Do not reopen a settled or rejected approach without new evidence
([DECISIONS.md](DECISIONS.md)).

### Zero-Interruption Issue Mode

When the owner opens or assigns a GitHub issue in a session, **complete the entire issue end-to-end without pausing for approval, confirmation, or approach choices.** This mode runs from the first file touched through the closed issue. Specifically:

- **Never** stop mid-task to ask "should I continue?", "ready for the next step?", or "shall I proceed with X?"
- **Never** present "Option A vs Option B" and wait for the owner to pick — choose the first compliant approach, note the assumption briefly, and keep going.
- **Never** stop after finishing one sub-task or section to report progress and wait — keep going until the entire issue is done and all acceptance criteria are met.
- **Never** call `wrap_up` with a question or action buttons during active issue work. Call `wrap_up` exactly once: only when the issue is fully implemented, QA-gated, and closed, to deliver the final Executive Summary.
- When a detail is unclear but falls within compliant options, pick one, state the choice, and proceed. Do not turn it into a question.

The **only** thing that overrides this mode is the single hard stop in [Autonomy & Session Handoff](#autonomy--session-handoff): force-push, `git reset --hard`, or deleting files you didn't create. Everything else — missing facts, source conflicts, DECISIONS.md rejections, ambiguous tasks — is handled with the autonomous rules there (log it, resolve it, skip it, or assume). Never stop for those.

**Checkpoint substantial work and hand off automatically** using `.agents/workflows/sunset.md`
and the compact record in `.agents/workflows/session-management.md`. Use a unique timestamp/session
filename in `session-history/`, sync the source issue when authorized, verify the record exists and
report its path and sync result. The legacy template points to this shared routine. A trivial exchange
with no durable discovery, change or unfinished work can omit an empty checkpoint.

---

## Project Overview

**Elite Touch Renovations (ETR)** — a renovation business specialising in **bathroom renovations**.
Run by the Dawood family — **Omar, Adam, Farah and Mohammed**. Migrated from WordPress to a
Next.js 16 site, **live in production on Vercel** at https://www.elitetouchrenovations.au/
(owner-confirmed 2026-08-24 — see DECISIONS.md D-68 and O-11).

| Fact | Value |
|---|---|
| Trade focus | **Bathroom renovations**, Sydney NSW |
| Services (4) | **Bathroom · Ensuite · Bathroom + laundry · Powder room** renovations |
| Family / principals | **The Dawood family — four** (D-50): **Omar Dawood** (Licensed Builder & Civil Engineer, founder, licence holder) · **Adam Dawood** (Licensed Tiler & Projects Manager, 25+ yrs, the father) · **Farah Dawood** (Architectural Designer) · **Mohammed Dawood** (Assistant Project Manager) |
| Founded | **2022** (owner-corrected 2026-08-19 — D-57; earlier docs said 2023) |
| NSW Builder Licence | **475204C** |
| Phone | **0411 752 334** |
| Standards claim | Built to **AS 3740** waterproofing + current Australian Standards |
| Offer | **Free on-site measure** across Sydney · **fixed-scope written quotes** |
| Workmanship warranty | **10 years** (owner-confirmed 2026-08-19 — D-58). ⚠️ A contractual claim: state as written, never embellish, never extend it to third-party fittings |
| Google Business Profile | https://share.google/PLJDhhWBCrWAq6GVH — **5.0 / 17 reviews** as at the issue-#2 PDF. ⚠️ Unverified live; **not displayed and not in schema** (D-52) |
| Packages | **Basic from $18,000 · Standard from $25,000 · Premium from $30,000** — three tiers, all "from" prices, each tied to a stated bathroom size (D-60/D-61). The ORIGINAL tier no longer exists |
| Real customer reviews | **19, verbatim, in [Customer Reviews.md](Customer%20Reviews.md)** — the only approved source of testimonial copy |
| Case studies (3) | The Rocks heritage bathroom · Hunters Hill marble bathroom · Artarmon bathroom + ensuite |
| ABN · ACN | **92 679 016 721** · **679 016 721** |
| Email · office | **info@elitetouchrenovations.au** · Granville, NSW (by appointment) |
| Tech stack | **Next.js 16 App Router + TypeScript + DESIGN.md CSS tokens** (D-40). **Hosting is Vercel** (D-68) — runs Node, so `proxy.ts` can serve the 410s |

Sources: the checked-in page-copy and package source files in `docs/source-copy/` (originally supplied
through **issue #2**), and [docs/BATHROOM_SITE_STRUCTURE.md](docs/BATHROOM_SITE_STRUCTURE.md). Full
detail, including every package inclusion, is in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md).

**All of this lives in `lib/businessInfo.ts` (plus `lib/metadata.ts` for the site-wide SEO defaults) —
one file, one source of truth.** Never let a business fact live only in JSX, only in a doc, or only in
a conversation.

---

## Documentation Map

**Root — always relevant:**
- [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) — business facts, architecture, and how the codebase
  actually behaves. The place for "why does it do that".
- [DECISIONS.md](DECISIONS.md) — what was decided, why, and **what was rejected.** Check before
  proposing a change.
- [DESIGN.md](DESIGN.md) — ⭐ **authoritative for brand, colour, type, spacing, components, motion.**
  Already written. Do not contradict it, and do not start a second design system.
- [Customer Reviews.md](Customer%20Reviews.md) — the 19 real testimonials. **The only permitted source
  of review copy.**
- [service-areas.json](service-areas.json) — ⭐ **machine-readable service areas:** every suburb with
  slug, postcode, tier and Tier-1 URL. **Generate location routes from this file; never retype the
  list.** Entries flagged `isNotASuburb` exist for postcode completeness and get no service-area copy.
- `ETR images/` · `ETR images and reviews/` — **33 original image files (19 + 14), tracked in the
  repository but not approved for production use.** They include raw/mostly raw room images and
  marketing graphics. Every image — these 33 and any added later — follows one standing pipeline
  before it ships: **Detect → Inventory → Verify → Flag issues → Approve → Add to repo → Commit →
  Use public asset URL → Add accurate alt text** (decision record D-36 in [DECISIONS.md](DECISIONS.md)).
  This is automatic — don't wait to be told to run it again.
- [docs/IMAGE_INVENTORY.md](docs/IMAGE_INVENTORY.md) — ⭐ **Detect/Inventory/Verify are done for all 34
  files in the original batch** (the 33 plus the root logo). **Approve is not** for that batch — read
  the flags before shortlisting anything from it (an unverified testimonial not in `Customer Reviews.md`,
  an undocumented family member, unconfirmed provenance on several template graphics). The later
  2026-08-25 project-photo batch is documented separately; do not conflate the two inventories.
- [Web Design Research.md](Web%20Design%20Research.md) — background UX/CRO reference. Useful reading,
  **not** a rulebook; where it disagrees with `DESIGN.md`, `DESIGN.md` wins.
- `plans/` — **active execution checklists only.** A completed, cancelled or superseded plan is not
  permanent documentation; transfer durable decisions to `DECISIONS.md`, mechanics to
  `PROJECT_CONTEXT.md`, write the session handoff, then delete the stale plan.
- `session-history/` — detailed historical handoffs. Use them to find repeated failure patterns and
  prior reasoning, **not** as current status. Verify every claimed route, flag, count, open item and
  implementation detail against current code and the higher sources below before acting.

**`docs/` — specialised guides:**
- [docs/SEO_CONTENT_GUIDE.md](docs/SEO_CONTENT_GUIDE.md) — how to plan and write pages and posts:
  keyword rules, search intent, local SEO, internal linking, schema, trust signals.
- [docs/PERFORMANCE_BUDGET.md](docs/PERFORMANCE_BUDGET.md) — ⭐ budgets, the before/after regression
  process, and the measurement runbook. Read before **any** change that adds weight.
- [docs/SEO_AEO_GEO_CHECKLIST.md](docs/SEO_AEO_GEO_CHECKLIST.md) — per-page QA gate before shipping.
- [docs/CONTENT_QUALITY_CHECKLIST.md](docs/CONTENT_QUALITY_CHECKLIST.md) — copy quality, readability,
  keyword placement, conversion requirements.
- [docs/DISTINCTIVE_DESIGN_CHECKLIST.md](docs/DISTINCTIVE_DESIGN_CHECKLIST.md) — ⭐ **the "must not look
  AI-generated" standard** (owner, 2026-10-28, D-158): the AI-default patterns as they show up here,
  the per-section test, the rendered-screenshot workflow, and the evidence needed before a design
  change is done. Read for **any** page, section or UI work, new or existing.
- [docs/BATHROOM_SITE_STRUCTURE.md](docs/BATHROOM_SITE_STRUCTURE.md) — which suburbs get a dedicated
  page (Tier 1) vs. a regional hub (Tier 2), the agreed URL/route structure and internal-linking rule,
  the competitive landscape, and GKP-confirmed keyword volumes. Read before creating any suburb or
  location page.

---

## Source-of-Truth Hierarchy

When two sources disagree, the **higher tier wins**:

0. **Owner's live instruction** — overrides everything.
1. **`DESIGN.md`** for anything visual; **`DECISIONS.md`** for anything already settled.
2. **The code** for "what IS" — `businessInfo`, the sitemap, the config beat any document.
   **The guides** for "what SHOULD be."
3. **`docs/` guides** → background research.
4. **`session-history/` and completed plans** → historical evidence only; never current status by
   themselves.

`CLAUDE.md` and `AGENTS.md` govern agent workflow and safety. They do not override the owner's live
instruction, settled decisions, or the code-level source of truth for what is currently implemented.

- **Docs may be stale.** If a doc references a file, flag or route, `grep` for it before acting.
- **Counts and status rot fastest.** Prefer the live data helper or generated output over prose such
  as "five projects", "three hubs" or "issue still open". Correct stale permanent docs in the same
  task when the current source of truth is clear.
- **Never invent a fact.** Prices, reviews, locations, licence numbers, project details, years in
  business, staff counts. If it is not in `Customer Reviews.md`, a business-info file, or an owner
  message — **ask.** An invented fact on a trade website is a trust and liability problem, not a
  copywriting shortcut.
- **Do not re-litigate a rejected approach** without new evidence. Check `DECISIONS.md`, then say what
  changed.

---

## Task Routing

| Task type | Read first |
|---|---|
| **Anything, if unsure whether it's been decided** | [DECISIONS.md](DECISIONS.md) |
| **UI / design / visual / component** | ⭐ [`design/TASTE.md`](design/TASTE.md) first (brand rules + 6-dimension scoring rubric); tokens: [`design/tokens.css`](design/tokens.css) — no raw hex. Then [DESIGN.md](DESIGN.md) — authoritative. Do not invent tokens. Then `docs/DISTINCTIVE_DESIGN_CHECKLIST.md` — the AI-look lens and the rendered-screenshot gate. Skill **`impeccable`** for the design work and the independent critique ([PRODUCT.md](PRODUCT.md) is its product brief; critiques are saved to `.impeccable/critique/`) |
| **Design audit of an existing page or section** ("does this look AI-generated / templated?") | `docs/DISTINCTIVE_DESIGN_CHECKLIST.md` §4–§7 — screenshots at 390 + 1440 first, findings in its §6 format, **preserve what works**. Its §8 tracker maps every route class to its issue |
| **New page or section** | `DESIGN.md` → `docs/DISTINCTIVE_DESIGN_CHECKLIST.md` (write the visual direction first) → `docs/SEO_CONTENT_GUIDE.md` → `docs/CONTENT_QUALITY_CHECKLIST.md` → `docs/SEO_AEO_GEO_CHECKLIST.md` |
| **Copywriting / readability** | `docs/CONTENT_QUALITY_CHECKLIST.md` |
| **SEO / keywords / content strategy** | `docs/SEO_CONTENT_GUIDE.md` |
| **Suburb / location page** (which suburbs get one, its URL, which hub it links to) | `docs/BATHROOM_SITE_STRUCTURE.md` for the reasoning + [service-areas.json](service-areas.json) for the data. The tier split and routes are already settled; **do not add a suburb page that isn't Tier 1** without new volume evidence |
| **Photos / images** (any image — the initial 33 or any added later) | [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) K5 for the full pipeline — **Detect → Inventory → Verify → Flag issues → Approve → Add to repo → Commit → Use public asset URL → Add accurate alt text.** Never infer subject, location or before/after status from a filename, folder or page topic; alt text describes the photograph, not the keyword |
| **Testimonials / proof / trust signals** | [Customer Reviews.md](Customer%20Reviews.md) — **verbatim only**, attributed as written |
| **Anything that adds weight** (dependency · component kit · animation · third-party script · image · font · `'use client'` · page) | ⭐ `docs/PERFORMANCE_BUDGET.md` — **baseline before, re-measure after.** This is the row that gets skipped, and skipping it is how a site degrades one "small" change at a time |
| **Performance / Core Web Vitals** | `docs/PERFORMANCE_BUDGET.md` |
| **Schema / structured data** | `docs/SEO_AEO_GEO_CHECKLIST.md` Phase 1 |
| **Sitemap / robots / canonicals / indexation** | `docs/SEO_AEO_GEO_CHECKLIST.md` Phases 0 & 2 + [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) |
| **Third-party SEO tool report** (cannibalisation · gap · audit PDF) | `docs/SEO_CONTENT_GUIDE.md` → *Report intake*. **Do not action one as written** |
| **Shared navigation / generated route discovery** | `DESIGN.md` + `PROJECT_CONTEXT.md` mechanics. Build links from the existing data helpers; never duplicate service, blog, project, region or published-suburb lists in a component |
| **Pricing / quotes / cost content** | The **Renovation Packages** PDF on issue #2 is the pricing source of truth; the tiers and their inclusion lists are summarised in [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) §2. Always pair a price with its stated bathroom size. A cost/pricing page is a confirmed opportunity (100–1K/mo — `docs/BATHROOM_SITE_STRUCTURE.md`) |
| **Anything sourced from a competitor site** (incl. issue #1's reference link) | [DECISIONS.md](DECISIONS.md) D-05 — **layout and structure may be used as reference; copy, specifications and claims may not.** |
| **WebMCP / browser-agent tools** | Use the project skill at `.claude/skills/webmcp/SKILL.md`; re-check its linked official docs before relying on current APIs or browser rollout |

---

## Specialist Agents

Use specialists when they improve quality, reduce risk, or let a large task be assessed from the
right angle. The canonical role definitions live in [docs/SPECIALIST_AGENTS.md](docs/SPECIALIST_AGENTS.md).
Do not create tool-specific variants that drift from that file.

The main agent remains responsible for routing, coordination, integrating specialist output,
verification, and completion. Do **not** automatically invoke all specialists for every task; choose
only the roles that match the work.

| Situation | Specialists to consider |
|---|---|
| Visual/UI issue | Designer + Vision Auditor |
| Technical implementation | Developer |
| Copy/content issue | Copywriter - eliminate AI-slop |
| Image/media issue | Media Creator |
| Complex UI implementation | Designer + Developer + Vision Auditor |
| Landing-page or conversion work | Relevant combination of Designer + Copywriter + Media Creator + Developer + Vision Auditor |

### Skills

Skills are installed once per machine at user level (`~/.agents/skills`, mirrored into
`~/.claude/skills`), not vendored in this repo; the one project skill is `webmcp`. Invoke by name
(`/name` in Claude Code and VS Code Copilot, `$name` in Codex) or let the description match. Skill
output never overrides the Business Rules: no invented statistics, reviews, projects or credentials.

**Recommended by default:** design/UX → **`impeccable`** (run its `context` first) · SEO audits →
**`seo`**, **`seo-audit`** · code review → **`code-review`** · run the app → **`run`**. The full
skill inventory, the per-tool instruction/skill lookup table and the platform quirks are in
[docs/AGENT_TOOLING.md](docs/AGENT_TOOLING.md).

**Design plugins (added 2026-12-06, tried on all three sites):** `impeccable` stays the default; these are extra lenses, and this file's rules win where they disagree.
- **`hallmark`**: quick check before and after a UI change: `node ~/.agents/skills/hallmark/scripts/sloplint.mjs <changed files>`. Run its full `audit` or `redesign` only when the owner names Hallmark. Triage its findings, don't obey them: its house style (no dashes in copy, the stamp comment, short H1s, typographic quotes) is not a rule here, and the H1 stays service + city. Colour literals go to the tokens work in `design/tokens.css`. It reads files, not rendered components, so "no heading" and contrast results need a check on the rendered page.
- **`unslop`** (heydamir, CC BY 4.0): AI-look audit of a live page: `node ~/.agents/skills/unslop/scripts/snapshot.mjs <url>`, then its `references/signs.md`. On Windows set `CHROME_PATH` to the installed Chrome first, or the script asks for a Playwright browser download onto C:. Use light or polish mode on existing pages; it stops after the audit and waits for the owner's OK.
- **`hairline-create` / `hairline-adopt`**: one isometric line figure that answers the pointer (an empty state, the 404, an explainer). Only when the owner picks one of the concepts it offers, never as decoration on service pages, and measure First Load JS like any client script.
- **`astryx`**: reference only (`astryx search`, `astryx docs`) or for a new standalone app. Don't add `@astryxdesign/*` to this site: it would be a second component system next to the existing components.
- First run (2026-12-06, all four): #159 (overflow clip, svh heroes, table-head caps, disabled states, and the invisible dark-band heading Hallmark's contrast check caught, so check its contrast warnings on the rendered page before calling them false); unslop polish list waits for the owner in a #159 comment; Astryx offered only a generic contact-form template; hairline shower-floor preview in `D:	mp\design-plugins\hairline-previews-20261206`.

---

## Business Rules

- **Four services, and only four:** bathroom · ensuite · bathroom-and-laundry · powder room
  renovations. Do **not** advertise kitchens, full-home extensions, tiling-only, or standalone
  waterproofing/leak-repair jobs until the owner confirms them. Competitor coverage is not a reason to
  claim a trade. *(Waterproofing is performed **as part of** a renovation, to AS 3740 — that is a
  process claim, not a standalone service.)*
- **The licence number `475204C`, the phone `0411 752 334`, `AS 3740`, the ABN `92 679 016 721`, the
  **10-year workmanship warranty** and "family-run since 2022" are real and load-bearing trust
  signals.** Reproduce them exactly. Never approximate a licence number, never round the founding
  year, never upgrade "family-run" into a team size we cannot evidence, and never embellish the
  warranty — it is a contractual promise, not a slogan.
- **Package prices are from `$18,000` / from `$25,000` / from `$30,000`, each tied to a stated
  bathroom size and a specific inclusion list.** All three are **"from"** prices. Never quote one
  without its size basis and never present it as fixed. The current inclusion matrix is
  `docs/source-copy/packages-2026-08-19.md` — if a claim is not in it, it is not in the package, and
  the older `packages.md` is superseded.
- **The only real reviews are the 19 in `Customer Reviews.md`.** Reproduce them verbatim with the
  reviewer's name as written. **Never write a testimonial, never invent a customer, never invent a
  quote, and never generate review schema for a review that does not exist.**
- **Never invent project details** — no suburb, street, budget, duration or "before/after" pairing
  unless it is evidenced. Do not label photos "before/after" without a genuine matched pair.
- **Prices are firm only after an on-site quote.** The published figures are starting prices tied to
  a stated room size.
- **Licence, ABN and insurance claims must be real.** These are legally significant on a trade site.
  Leave them out rather than approximate them.
- **Photos of a customer's home are the customer's.** Get consent before publishing, and keep a record
  of it.

---

## Conversion Rules

A renovation site exists to produce enquiries. Rankings without enquiries are worthless.
**Above the fold, on every page that can take a lead:**

- **Service + location in the H1**, once the service area is known.
- **Tap-to-call visible without scrolling** on mobile.
- **Real social proof visible early** — rating, review count, or a named testimonial from
  `Customer Reviews.md`. Never a rounded-up or invented figure.
- **3-second clarity:** what you do · where · what happens next.
- **Call tracking must work and must not double-count.** Decide one mechanism and document it in
  `PROJECT_CONTEXT.md`. The simplest reliable pattern is a **single delegated listener** on `tel:` and
  `mailto:` anchors, with **every** call CTA implemented as a real anchor. If any button uses a JS
  handler instead, it needs its own event — and if it is ever converted to an anchor, that manual
  event must be removed in the same change or every call counts twice.
- **Bathroom renovation is a considered, high-value purchase.** Process, timeline, warranty and
  "what it's like to have us in your home" convert better than adjectives. The testimonials repeatedly
  praise communication, punctuality and cleanliness — lead with those, because they are evidenced.

---

## Design Standard — the site must not look AI-generated

Owner, 2026-10-28 ([DECISIONS.md](DECISIONS.md) D-158). Full standard:
[docs/DISTINCTIVE_DESIGN_CHECKLIST.md](docs/DISTINCTIVE_DESIGN_CHECKLIST.md). It applies to every
page and every section, new and existing. `DESIGN.md` stays authoritative for the system itself.

- **Direction before code.** Before building or changing a page or section, write down what makes
  it specific to Elite Touch: which real project photo, verbatim review, family member, process step
  or verifiable fact leads, and which `DESIGN.md` recipe fits the content.
- **No AI defaults without a reason.** Decorative gradients, glows and glass; a centred hero then
  three identical cards; floating cards and badges in every section; empty marketing headlines; the
  same section composition repeated; motion that explains nothing; stock-looking visuals. None is
  banned outright, but each needs a business reason written in the issue or PR. Pills and card radii
  are `DESIGN.md` system choices, not violations. *Volume and repetition* are what fail.
- **Show less, say it once** (owner, 2026-11-03 — D-174). One job and one message per section. The
  hero holds only the H1 (service + location), one supporting line, the primary CTA with tap-to-call
  and one real proof item. Cut visible explanatory copy hard (target: at least half of the hero's
  words, measured first) unless a line carries a fact, trust signal or search term, and let a photo,
  icon or number do the explaining. Keep three visible hierarchy levels and one focal point per
  viewport at 390 + 1440. Every nav dropdown row that names a destination type gets an icon (suburb links stay plain; inline SVG, `DESIGN.md` §8.8 style, no
  new dependency) and a short label, not a sentence. Trimming never unmounts SEO copy (collapse with
  CSS) and never changes a Business Rules fact: a fact may leave the hero (D-175 moved the licence
  and AS 3740 row out) but must stay on the site (footer, About, FAQ, schema). Run the density audit prompt in
  `docs/DISTINCTIVE_DESIGN_CHECKLIST.md` §10 with `impeccable` before and after.
- **One or two signature elements per page.** The rest is carried by real photos, reviews and facts.
- **Judge the rendered page, not the code.** Screenshots at 390 + 1440, an independent critique
  (skill **`impeccable`** in a fresh context, or the `vision-auditor` subagent), fix, repeat. For existing pages, **preserve what works**: fix the finding, and keep URLs,
  metadata, schema, internal links and call tracking.
- **Never fabricate** photos, reviews, results or credentials to make a section look "real". The
  Business Rules still bind.

---

## Architecture Rules

These are framework-level lessons, not preferences. Adjust the names to whatever stack is chosen.

- **Content is data.** Drive repeated page types (services, locations, guides) from a data file plus
  one renderer, not from copy-pasted JSX. Edit the data, not the markup.
- **SEO copy must be in always-rendered markup.** Anything behind a lazy-loader, an
  `IntersectionObserver` or a conditional mount is **invisible to crawlers**, because the fallback is
  what ships in the server HTML. Collapse accordions with CSS, never unmount them.
- **Rendering markup eagerly ≠ downloading images eagerly.** Keep sections in the HTML and let the
  *images* be lazy. Crawlability and image cost are separate levers.
- **A not-found branch must set `robots: { index: false, follow: false }`** explicitly. A sitewide
  `index, follow` default is inherited by 404 bodies, which silently creates indexable soft 404s.
- **Any slug in a services data file may become a live URL automatically.** If a record is not meant
  to be a page, redirect it — or it becomes a duplicate.
- **Props are serialised into the client payload even when never rendered.** Pass only the fields you
  render; "not rendered" is **not** "not published".
- **Publication = content + an internal link from a relevant hub + a sitemap entry.** A sitemap entry
  alone is not publication.
- **A URL, tier or data record is not publication state.** Location routes ship only when the
  canonical `hubPublished === true` / `pagePublished === true` gates agree with static params,
  internal links and the sitemap. Use the shared publication helpers everywhere.
- **Generated route collections have one source.** Navigation, static params, sitemap entries,
  schema and QA inventories must derive from or be reconciled with the canonical data. When a route
  is published, update every deliberately hand-maintained QA inventory (currently readability) in
  the same change.
- **`'use client'` is contagious.** One shared component with a hook forces every consumer
  client-side. Before adding the directive, find out which import demanded it.
- **Before enabling any dormant data field or page, audit its copy against the current Business
  Rules.** Dormant content carries stale claims.
- **Metadata merges shallowly, not deeply, between layout and page.** A page-level `openGraph` object
  **replaces** the layout default wholesale — setting it just to change `og:type` silently drops
  `og:site_name`, `og:locale` and `og:url`. Leave `openGraph.title`/`description` unset in a shared
  metadata helper; Next fills both from the page's own already-templated title/description, and
  setting them explicitly bypasses the title template. Also: `title.template` on the root layout does
  **not** apply to `app/page.tsx` in the same route segment — only pages one level deeper inherit it.
  This has caused real regressions more than once; verify rendered `<head>` output, don't assume.
- **File/image uploads must design around Vercel's hard, non-configurable 4.5MB request-body cap** on
  Server Actions and API routes. `next.config.ts`'s `bodySizeLimit` is a smaller, separate ceiling —
  raising it cannot fix a Vercel 413. Compress client-side or upload direct-to-storage with a signed
  URL; don't treat the config value as the real limit.
- **FAQ answer fields (`faq[].answer` / `faqs[].answer`) must stay plain text, never HTML.** They feed
  FAQPage JSON-LD directly. Other data-driven paragraph fields may use `dangerouslySetInnerHTML` to
  allow inline links from the internal-linking system — FAQ answers are the one exception, because
  embedded markup there corrupts structured data silently (it won't fail the build).
- **An owner override can waive a publishing gate; it can never waive the no-invented-facts rule.**
  These are different categories. "Publish these suburb pages without local photos yet" is a strategy
  call the owner can make — render honest copy pointing to a real nearby project instead. Fabricating
  a local project, testimonial or suburb detail to fill the gap is never authorised by that kind of
  override.

---

## Per-Task Workflow

Run steps 1–9 yourself, end to end, per [Autonomy & Session Handoff](#autonomy--session-handoff) —
pause mid-list only for a genuine owner decision, never to check in on routine progress.

1. **Plan first.** For multi-step work, write one short implementation plan with a live checklist in
   `plans/`. For a genuinely small one-file task, a concise in-session plan is enough. Do not create
   a permanent plan merely to document work that will finish in the same edit.
2. **Route and read** the mapped docs before changing anything.
3. **Implement** per the standing rules.
4. **Keep the checklist live** — tick items as they land, not at the end.
5. **Gate with the right check** for the task class (build green · performance re-measure · browser
   verification · the SEO/AEO/GEO checklist).
6. **For issue-driven work:** confirm every issue requirement and acceptance criterion is met,
  verify the result, and apply the Issue Workflow closure authorization rule. Leave blocked or approval-pending issues open.
7. **Complete:** build green, docs updated, decisions recorded in `DECISIONS.md`, and stale plan
   state reconciled.
8. **Report** using one Executive Summary — see below.
9. **Hand off.** Write the session-history file per
   [Autonomy & Session Handoff](#autonomy--session-handoff) before ending the session.

### Plan lifecycle

- **`plans/` is a work queue, not an archive.** Keep only a recurring checklist or work that is
  actively in progress, deliberately deferred with a current trigger, or genuinely blocked with a
  named blocker.
- Every active plan must say what outcome it owns, its current status, the exact remaining checklist,
  relevant files, verification, and—when blocked—the event that makes it actionable again.
- **Never trust an old unchecked box as proof that work remains.** Reconcile it against current code,
  `DECISIONS.md`, the current issue state and the latest handoff first. Later work often completes or
  supersedes an earlier checklist without updating it.
- On completion, cancellation or supersession: update the issue (close only when authorized), move durable knowledge to the
  correct permanent document, write the handoff, and delete the plan. Git history and
  `session-history/` preserve the audit trail without polluting the active queue.

## Issue Workflow

When the owner asks to **check a GitHub issue and implement what it describes**, treat the issue as
an end-to-end delivery task. Work autonomously through the complete workflow:

1. **Read the issue in full.** Capture its requirements, acceptance criteria, linked context,
  screenshots, and any referenced files or routes. Check `DECISIONS.md` and the relevant routed
  docs before choosing an implementation.
2. **Inspect before editing.** Verify the issue's assumptions against the current codebase,
  website structure, design system, and existing implementation. If part of the issue is already
  implemented, complete or correct it rather than duplicating it.
3. **Choose the implementation.** Resolve ordinary ambiguity independently using the project's
  architecture, UX, performance, SEO, maintainability, and consistency requirements. Do not ask
  the owner to choose between reasonable technical approaches.
4. **Implement the complete issue.** Cover every requirement and acceptance criterion, including
  relevant documentation, internal links, metadata, tests, and responsive behaviour where the
  issue implies them. Keep the scope limited to the issue.
5. **Verify the result yourself.** Run the narrowest useful checks first, then the appropriate
  build, type check, lint, browser, responsive, served-HTML, performance, or SEO checks. Inspect
  the actual result, fix failures, and rerun verification until the issue has no known unresolved
  problems.
6. **Apply the authorized closure scope after verification.** Close only when the owner requested closure or explicitly included it in this task; otherwise report ready to close and leave the issue open.

Do not close an issue as completed when a genuine blocker remains, verification is incomplete, or completion
requires an owner-only decision. Report the specific blocker and ask only the necessary question.
Implementing an issue does **not** by itself authorize changing external issue state: close the
GitHub issue only when the owner explicitly asked for issue closure or the task scope explicitly
includes it. Otherwise report that it is ready to close and leave it open. The owner must still
approve pushes, deployments, destructive actions, legally significant claims, and any other decision
listed under **Autonomy & Session Handoff**.

When a task is broken into GitHub issues (rather than executed directly against the plan), each
issue must:

- **Come from the plan and checklist** in `plans/`. Never open an issue from a passing idea that
  has not gone through step 1 above — an issue with no plan behind it is exactly how the sibling
  project lost track of *why* work was queued.
- **Be bounded, actionable and specific.** One deliverable with acceptance criteria; it can span
  multiple sessions. Use linked child issues for independent deliverables and a checklist for concrete
  steps. Do not create a duplicate issue merely because a new session starts.
- **Include a linked checklist item or page reference** — the specific `plans/*.md` line, or a
  `DECISIONS.md` / doc anchor, it was raised from. An issue that cannot be traced back to the plan
  cannot be reconciled with it later.
- **Reference the relevant files** (paths) it expects to touch, so the next session — human or
  agent — does not have to rediscover scope before starting.
- **Include acceptance criteria and verification scope** so completion is testable. Name the concrete
  user-visible, code, content, SEO, performance, or documentation result that proves the issue is
  done, plus the narrowest useful check that can verify it independently.
- **Be updated together with the plan and checklist during implementation.** When a checklist item
  is ticked, update its linked issue with evidence in the same workflow; close only within the task authorization.
  A plan and an issue tracker that drift apart both become unreliable at once.
- **Include explicit parallelization metadata.** Every issue created from a larger task must state
  whether it can safely run in parallel, what it depends on, which files it owns, and which files it
  must not modify while another issue owns them. Use the actual files for that issue; never blindly
  copy an example.

Prefer independent issues that can be safely executed in separate coding-agent sessions. Each issue
should have clearly defined scope, file ownership/boundaries, explicit dependencies, clear acceptance
criteria, and independent verification where practical. Do not recommend concurrent work when issues
share files unnecessarily or one must land before another.

Use this section in every issue created from a larger task, with the actual relevant files:

```md
## Parallelization
- Can run in parallel: YES
- Depends on: None
- Files owned:
  - app/services/bathroom/page.tsx
  - data/services.ts
- Must not modify:
  - app/layout.tsx
  - components/Header.tsx
  - globals.css
- Acceptance criteria:
  - The issue-specific result that proves this work is complete.
- Verification:
  - The narrowest useful check that can be run independently.
```

If an issue cannot safely run in parallel:

```md
## Parallelization
- Can run in parallel: NO
- Depends on: Issue #XX
- Reason: Explain the dependency, shared file ownership, or required sequencing.
- Acceptance criteria:
  - The issue-specific result that proves this work is complete.
- Verification:
  - The narrowest useful check after the dependency lands.
```

Actively analyze file overlap and dependencies before calling issues independent. If two issues
necessarily share files or depend on each other, mark the dependency, identify which issue must be
completed first, and sequence them instead of running them concurrently.

**Structure the set so issues can be executed one at a time or safely in parallel without losing
track:** order them by dependency (not by discovery order), keep the count of "in progress" issues
low, and record a blocked issue's blocker explicitly rather than leaving it silently stalled. The
plan file is the map; each issue is one step on it — if you cannot point at the plan line an issue
came from, it is not ready to open.

**Add an `## Execution` block to every issue.** The owner plans in Claude and often runs each issue in
a separate DeepSeek or Codex session (2026-11-26), and this block is that session's brief:

```md
## Execution
- Read only: <file:line anchors> · <DECISIONS rows> · <doc § if one applies>
- Quick check between edits: <e.g. `npx tsc --noEmit`>
- Final gate, once before commit: <e.g. `npm run build --ignore-scripts` + the task's check>
- Data: <committed files with the GA4 / Search Console numbers this needs, or "none">
- Owner-only steps: <list, or "none">
- Stop and report if: <the condition that means the plan is wrong>
- Executor settings: <model + effort>; agent teamwork off
```

Executor rules: list anchors so the executor skips repo-wide searches and reads only the named
DECISIONS rows. Run one writer per issue, with no parallel helper agents (concurrent builds corrupt
each other; see Testing Workflow). DeepSeek (checked 2026-11-27): `deepseek-flash` reads images,
which design screenshot checks need, and `deepseek-v4-pro` is text-only. Effort is Low / High / Max,
with no Medium. Use High for code, design or tracking changes. A reviewer that did not build it reads
the diff and reruns the checks before the issue closes. Keep coding API keys separate from any key a
live site uses.

## Testing Workflow

- The build must be green before commit. Treat a **drop** in the route count as the red flag; don't
  pin an exact total.
- Run `npm run check:design` to ratchet the mechanical signals in
  `docs/DISTINCTIVE_DESIGN_CHECKLIST.md` §3. Eyebrow counts are advisory; when a justified change
  raises another baseline count, use `npm run check:design -- --update-baseline --reason "..."`.
- **Never run two builds against the same build directory at once.** Concurrent builds corrupt each
  other and fail with misleading errors that look exactly like code faults.
- **A server can become stale or corrupt underneath you.** Use a fresh production build and a
  task-specific unused port. Confirm the port owner before stopping any process, and never assume
  port `3210` belongs to this task. If output is inexplicable, rebuild once in isolation before
  diagnosing application code.
- **Multi-session concurrency is routine here, not an edge case.** Expect, repeatedly: another session
  mid-edit on the same files right now; an ambient process auto-committing the whole tree under a
  generic message (bundling unrelated work from multiple sessions); a shared dev server already bound
  on the port you expected to use. A file that changed since you last read it, or a surprising
  `git status`, is very likely another session's legitimate work — verify by content before reverting
  or killing anything. Before `taskkill`-ing a PID found via `netstat`/`Get-NetTCPConnection`, confirm
  it isn't a server another session still needs.
- **One-off directory inventories are a one-time read, not an authority to recheck.** Prefer reading
  the actual built output (e.g. `.next/server/app/**.html`) over holding a long-running local dev
  server open across a whole measurement task.
- **`npm run build` runs the `postbuild` IndexNow hook.** It skips local and preview builds unless
  `VERCEL_ENV=production`, but use `npm run build --ignore-scripts` for a strictly local build when
  the postbuild hook is not part of the test. Do not use `--force` unless explicitly testing the
  IndexNow submission.
- For Playwright against `next dev`, wait for `load`, not `networkidle`; the HMR WebSocket keeps the
  network active. Prefer `next start` from a fresh production build for final verification.
- ⚠️ **Do not trust a background task's exit code.** A wrapped command
  (`build > log 2>&1; echo $?`) reports the wrapper's status, not the build's. **Read the output.**
- **Verify UI changes in a real browser**, desktop and mobile (390px). Not by reasoning about the code.
- **Full-bleed hero fold and navigation gate:** for every full-bleed first-screen hero, measure the
  actual CSS viewport and sticky-header height in the browser at 390px and 1440px. The hero must not
  leave an unintended blank band below its photo; normal internal route navigation must land at the
  top unless the link explicitly targets a hash. Check every shared hero variant, not only the page
  under edit, and preserve naturally taller mobile compositions.
- **Any visual or design change** also needs the distinctive design gate
  (`docs/DISTINCTIVE_DESIGN_CHECKLIST.md` §7): before and after screenshots at 390 and 1440, an
  independent critique (a reviewer that did not build it) with no P0/P1 left, and no new §3 pattern
  hits.
- **Verify SEO copy is in the served HTML** — `curl` the URL and grep for a distinctive phrase.
  If it isn't there, crawlers can't see it.
- **Verify the whole affected page class.** Check representative desktop/mobile pages visually, then
  sweep every generated route affected by a shared renderer, navigation, metadata, schema or data
  change. Source-level presence is not proof that each route emits the result.
- After copy or route changes, run `npm run check:readability` and confirm its route inventory covers
  every published customer-facing route; a smaller passing count is not a clean result. The script's
  `ROUTES` array is hand-maintained and has repeatedly omitted newly published pages (projects, hubs,
  suburb pages, blog posts), producing a false "all pass." After publishing anything, diff the
  inventory against `.next/server/app/**.html` rather than trusting a green run.
- **When a readability failure looks identical across otherwise-different pages, suspect a shared
  component before the unique prose.** A repeated element — a related-items grid, nav, card list —
  can single-handedly tank the score by repeating a long word many times; this has been misdiagnosed
  as a body-copy problem more than once.
- **Legal/compliance/insurance-adjacent copy will reliably fail the Flesch readability gate** unless
  vocabulary is deliberately simplified while writing (e.g. "waterproofing" → "sealing",
  "development application" → "DA"), not fixed afterward. Syllables-per-word drives the score more
  than sentence structure does.
- **Exactly one `priority` image per page, and `loading="eager"` is not a safe middle ground** — in
  this Next version it still emits a preload link even without `priority`. The only way to get a
  non-preloaded image is the plain default (no `priority`, no `loading` prop). A shared component
  (e.g. the header logo) competing for `priority` with the page's real LCP image has regressed this
  more than once despite a code comment; treat it as a check to run, not just a convention to recall.
- **Measure `sizes` attributes against the actual rendered width, not the raw vw fraction.** A layout
  container's own max-width (e.g. `--et-container-max`) can cap content well below what
  `(min-width: 1024px) 40vw` implies, causing Next to request a wider `srcset` rung than ever displays.
  Verify with real `boundingBox()` measurements (Playwright) at each breakpoint when setting `sizes`.

## Git Workflow

- Assume another session may edit or commit the same worktree. Run `git status --short` and recent
  `git log` before editing and again before staging; diff every intended path so an empty or changed
  diff is not mistaken for lost work.
- Commit with an explicit pathspec: `git commit -m "msg" -- <paths>` (options before `--`).
  **Never `git add -A`** — more than one agent session may be working in the tree.
- Immediately before adding a `DECISIONS.md` row, search the whole file for the highest decision
  number; concurrent sessions have previously created duplicate IDs. Re-check this number again
  right before the write itself, not only once at task start — the number can be claimed mid-task
  by another session.
- Clear subject + a body explaining *why*. If a co-author trailer is used, name the agent/model that
  actually did the work; never copy a stale identity from an example.
- **Sessions start on `main`.** Do not create a branch unless the owner asks for one in that session. If the session environment assigns or suggests a feature branch, follow this rule instead and tell the owner. (D-157)
- **Push commits to `main` when the build is green and the task is verified — no separate approval needed.** Never force-push or rewrite pushed history without asking.
- Prefer hand edits over blind `sed`/regex on copy, titles or metadata.
- For a long or special-character-heavy commit message, write it to a file and use
  `git commit -F <file> -- <paths>` instead of inline `-m`; a long `-m` string with symbols has been
  mis-parsed by the shell before, with git misreading message words as pathspecs.
- **If the owner pastes a live API key or secret in chat, treat it with full secret-handling rigor
  before writing anything.** Confirm the target file (e.g. `.env.local`) is actually gitignored
  *before* writing the key, and after committing, grep the actual commit (`git show HEAD`) to
  positively confirm no leak — don't assume gitignore worked.

## Documentation Workflow

- **Record a decision where it will be found again.** A verdict or an owner answer goes in
  `DECISIONS.md`; a codebase mechanic goes in `PROJECT_CONTEXT.md`. **A rule recorded only in a code
  comment does not survive** — that is precisely how the sibling project let the same performance bug
  recur for months.
- **A written rule is not evidence it was implemented.** Verify against the code, and mark it shipped
  when you implement it.
- Prefer pointing at a live artefact over hard-coding a number that will rot.
- Consolidate session-history lessons by pattern, not by copying every incident. Promote only rules
  that are still true, place implementation mechanics in `PROJECT_CONTEXT.md`, and remove obsolete
  status statements while doing the consolidation.
- **Keep this file under the 65,536-byte agent instruction budget.** Past that cap the harness
  truncates the tail silently — which had been cutting the Next.js rules block at the end — so a
  rule there is written but never loaded. `npm run check:instructions` measures it; when a section
  grows, move reference tables and inventories to a linked `docs/` page and leave a pointer, as
  `docs/AGENT_TOOLING.md` now does for the skill inventory.

---

## Refactoring Workflow

- Refactors must preserve behaviour: build green, the task-class check from the Testing Workflow, and
  a browser pass at 390 + 1440 showing no user-visible change. Reuse existing helpers and components
  over new code. Do not mix a refactor with a content or design change in one commit.

---

## Reporting Format

After every completed task, give **one Executive Summary only.** No separate technical report, no
duplicate summary. Write for the owner: assume they understand their business, their website and
marketing, but are **not** a software engineer. Explain a technical term the moment you need it.

**Required headings, in this order:**

- **What happened** — 2–5 bullets: what you did, what you found, what changed.
- **Why it matters** — the practical impact on the site, enquiries, or the business.
- **What's finished** — completed **and verified**. Keep three states apart: implemented (the code is
  written), deployed (it is live), verified (checked against the acceptance criteria). A green build
  is not a working feature, a successful deploy is not a working page, and a changed title is not an
  indexed page. Never let one stand in for another.
- **What's still a problem** — only real remaining problems. If none: *"Nothing important remains."*
- **What I need to decide** — only genuine owner decisions, and say whether you need a **decision** (a
  choice only the owner can make) or **input** (a file, photo, export or access only they can supply).
  If none: *"Nothing — no decision is needed from you."*
- **What should happen next** — **always last**, and never a menu for the owner to pick from. Choose
  the single best next task yourself (see *Autonomous prioritization* above), say in one or two
  sentences why it has priority, state exactly what happens next, and start it. No vague phrases like
  "review accordingly", "address the issue" or "proceed with the remaining work".

Short sentences. Separate **verified facts**, **assumptions** and **recommendations** — never present
an assumption as a fact. Give a recommendation when one helps. No file paths or code detail unless the
owner needs them to act. Be direct and honest: never hide or soften a problem to make the report look
successful. If the owner reads only this summary, they must know what happened, what's done and
verified, what's wrong, whether a decision or input is needed, and which next task was chosen, why,
and that work has started on it. The report is an update, not a request for permission to continue.

---

## Review Checklist

- [ ] Task routed; mapped docs read.
- [ ] `DECISIONS.md` checked — not silently reversing a settled decision.
- [ ] **No invented facts** — reviews, prices, locations, project details, credentials.
- [ ] `DESIGN.md` honoured; no second design system introduced.
- [ ] **UI work: the rendered page passes `docs/DISTINCTIVE_DESIGN_CHECKLIST.md`.** Section test
      run, 390 + 1440 screenshots before and after, independent critique with no P0/P1 left,
      `npm run check:visual` green or in the recorded baseline, and the owner's "approved" reply to
      the posted contact sheet before the issue closes (D-199).
- [ ] SEO copy present in the served HTML.
- [ ] **No performance regression** — budgets in `docs/PERFORMANCE_BUDGET.md` met; no new dependency,
      third-party script or `'use client'` added without justification.
- [ ] Build green; verified in a browser if the UI changed.
- [ ] If GitHub issues were opened for this task, each traces to a plan/checklist line and was
      updated alongside it (Issue Workflow).
- [ ] If GitHub issues were created from a larger task, each includes actionable Parallelization
      metadata with file ownership, dependencies, acceptance criteria, and verification scope.
- [ ] If implementing an existing GitHub issue, every requirement and acceptance criterion was
  implemented and verified; closure follows the task authorization. Blocked or approval-pending issues remain open.
- [ ] Active plan reconciled with current code/decisions; completed or superseded plan removed after
      its durable knowledge and handoff were recorded.
- [ ] Generated-route changes are reflected in static params, internal navigation, sitemap/schema,
      and hand-maintained QA inventories where applicable.
- [ ] Decisions and mechanics recorded in the right file.
- [ ] Response follows the Reporting Format, "What should happen next" last, with the next task chosen by the agent and already started.
- [ ] Session-history handoff file written (unless the session was genuinely trivial) and its path
      given in the summary.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
