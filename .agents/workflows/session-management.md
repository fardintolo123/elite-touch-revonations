# Session management

Repository: `fardintolo123/elite-touch-revonations`.

## How to use

Type `sunrise` to recover the queue, `sunrise #NUMBER` to recover one issue, `sunrise #TRACKER` or
`sunrise batch [name]` to run a batch, and `sunset` to save the current session. These are plain-language agent instructions, not installed shell commands.
If your tool does not load the repository instructions, tell it to read
[`sunrise.md`](sunrise.md) or [`sunset.md`](sunset.md). A slash-command integration is optional.

## Project rules

- Read [CLAUDE.md](../../CLAUDE.md) and applicable decisions before implementation.
- Create a branch only when the owner asks. Record the existing branch or detached HEAD truthfully;
  do not switch branches, create worktrees, pull, reset, stash or merge merely to run sunrise/sunset.
- Push to `main` when the build is green and the task is verified is **automatic — no separate owner approval needed** (per CLAUDE.md Zero-Interruption Issue Mode). The only actions that still require owner approval before proceeding are: force-push, `git reset --hard`, rewriting pushed history, or deleting a file you didn't create this session.
- For an authorized end-to-end issue implementation, close the issue once every acceptance criterion passes — no separate owner authorization for the closure step is required. Closure as completed requires every acceptance criterion and required verification to pass; owner-authorized cancellation is a separate outcome below.
- For changes limited to these instruction files, validate links, scoped diffs and resume behavior.
  Application build/browser/performance gates still apply when application behavior is affected.
- Owner-authorized cancellation, duplication or supersession is a separate outcome: record the
  instruction and closure reason (for example, not planned), and keep unperformed checks unverified.
  Do not describe cancelled work as a completed implementation or close it as completed.

## Durable records and evidence

GitHub issues and published repository files are the shared project record. Live owner instructions
remain highest priority. Record local changes as unpublished; verify actual code against its checkout
and revision, and live behavior against deployment evidence. An old handoff or index is a pointer,
not proof that the state is still current. Missing evidence means unknown, not not-started or complete.
Never copy secrets or customer data into a checkpoint or recovery bundle.

Keep confirmed decisions and rejections in the existing decision register. Use targeted code searches
first. Graphify/MemPalace are optional if available and current; an index must identify its source
revision and cannot override the actual source or a superseding decision.

Reuse one issue for the same deliverable across sessions. Check for an existing issue before creating
another. Track substantive deliverables, not every question, plan file or session checkpoint. Use one
current implementation owner per issue and coordinate shared files across issues. Claims in comments
are not atomic locks: re-read before editing, do not take over solely because a timestamp is old, and
preserve other sessions' work. Independent read-only review can run alongside implementation.

**When another session holds uncommitted hunks in the same file.** `git commit -- <path>` takes the
whole working-tree file, so their edits ride along in your commit. Stage only your own hunks and commit
the index instead:

```sh
git diff --no-color -- <file> > mine.patch   # then delete the hunks that are not yours
git apply --cached mine.patch
git diff --cached --name-only                # confirm only your files are staged
git commit -m "…"                            # no pathspec: commits the index
```

Check the index is otherwise empty first: a path-limited commit takes the whole file, an index commit
takes whatever else is staged. Never `git stash` or revert another session's work to get a clean
commit, and never `git add -A`.

State the task mode: review, implement or verify. A prompt rewrite supports an authorized implementation;
it does not replace execution. Record what actually happened, separately from what was requested.
GitHub open/closed state, task progress, chat read state and agent running/idle/error state are distinct.

## Project learning

Read and maintain this repository's [tips and pattern records](project-knowledge.md) during work.
Keep advice, verified implementation and measured outcomes distinct.

## Batch mode

A batch is a milestone named `Batch: <theme>` with a tracker issue (title ending "— tracker") whose
checklist links every member issue. The owner usually runs a whole batch in one session, often in a
separate DeepSeek or Codex chat. `sunrise #TRACKER` runs that batch. `sunrise batch <words>` finds it
by name: match the words against open `Batch:` milestone titles, ignoring case and punctuation (for
example `sunrise batch say less`). One match: run it. Several: list them and ask. None: list the open
batches. Plain `sunrise batch` picks the next unstarted batch.

- **One batch per session, one member at a time,** in the tracker's checklist order (dependency order).
  Never run two members, two builds or two writers in parallel.
- **Read first:** the tracker body and its latest "Batch execution" or batch-checkpoint comment. Read
  each member's body and `## Execution` block when you reach it, not all of them up front.
- **Per member:** claim it with a comment, implement it, run its own gates, commit and push under the
  project rules, and post its issue checkpoint. A member is finished for the batch when it is closed,
  or labelled "Ready for review" when the batch instructions ask for review before closure.
- **Design/UI members are not held for owner sign-off:** owner instruction 2026-12-16 (ETR D-208)
  pre-approves design updates, so a UI member closes once its rendered-page gate passes and the
  before/after evidence is posted.
- **Stop the batch** when a member fails its gates and the fix would go outside its files, when an
  Execution block's stop condition is hit, or when an owner decision is needed. Never start the next
  member on top of a broken `main`. Report the stop reason in the batch checkpoint.
- **Members outside the batch stay untouched,** even when they look related.
- **Live data is gathered before hand-off, not mid-batch.** GA4, Search Console, Keyword Planner and
  Business Profile numbers are pulled in the planning session (Claude, with the owner's browser access)
  and committed as dated files that the member's Execution block names. If a member needs data that is
  not committed, mark it `needs data` in the batch checkpoint, then move on to the next member. Don't
  stop to ask the owner for an export. Post-deploy measurements ("28 days after deploy") are not the
  executor's job: leave them unchecked with their due date.

Batch checkpoint, posted on the tracker at `sunset` (the member being worked also gets its own issue
checkpoint):

```md
<!-- batch-checkpoint:v1 -->
# Batch checkpoint
- Repository / batch: owner/repo · milestone "Batch: …" · tracker #N
- Observed at / session: date, time and timezone · tool + session ID
- Members: #A closed (SHA) · #B ready for review (SHA) · #C in progress, see its checkpoint · #D not started · #E blocked (reason)
- Main: pushed SHA; deployment evidence or "not checked"
- Stopped because: finished | usage limit | blocker (exact) | owner decision needed (exact)
- Next action: `sunrise #N` → continue #C at <step>
```

## Compact checkpoint format

Use the same fields in the source issue's progress comment and the saved handoff. Start with
`<!-- session-checkpoint:v1 -->` so another agent can locate checkpoints. Keep it short; include only
applicable detail. Use repository-relative paths for files; a machine path is an additional local locator.

```md
<!-- session-checkpoint:v1 -->
# Session checkpoint
- Repository / issue: owner/repo #NUMBER (or no issue, with reason)
- Observed at: date/time and timezone
- Session: tool + session ID; exact chat title and link if available
- Mode requested / work performed: review | implement | verify; describe actual activity
- Ownership: active | released for handoff; named session; files owned and overlapping claims
- GitHub state / closure reason / work status: open or closed, with actual closure reason; unknown | not started | reviewed only | in progress | blocked | awaiting approval | complete | cancelled/superseded
- Code: actual ref or detached HEAD; full commit SHA; relevant local edits
- Publication: local-only | committed locally | pushed to ref/SHA | deployed ID/SHA; evidence
- Recovery: published ref or verified local bundle path; what is unavailable on another machine
- Completed / takeaways: concrete changes and decisions; link durable decisions/rejections
- Verification: result, command/record, code revision and evidence; required unavailable checks stay pending
- Remaining / blocker: exact unfinished criterion, missing access or resume date
- Next action: one concrete action, with file/command or evidence to inspect first
- Approval: action and recorded authorization, or approval still required
- GitHub sync: posted comment URL, no issue, or failed/offline with local checkpoint location
```

Save meaningful checkpoints to
`session-history/YYYY-MM-DD-HHMM-issue-N-short-session-id.md` (use `no-issue` when applicable).
Include time, timezone and a session suffix to avoid same-day collisions. Link the latest record from
the issue; never overwrite another session's record. Save at useful milestones, before long/rate-limited
operations and at handoff. No routine can promise a save after its process has already crashed or stopped.

A required check marked unavailable is unfinished. A successful push is not deployment evidence, and
deployment is not proof of the task's measured outcome. For completion, keep the issue open while required criteria or
required publication remain pending. Owner-authorized cancellation follows the separate outcome above. Reconcile previous completed/cancelled work by evidence; never
close another issue as a side effect of a queue snapshot.

Publish a concise checkpoint to the issue when the authorized task includes tracking. If GitHub is
unavailable, save locally and report sync failure; retry at the next connected sunrise. Local-only files,
patches and chat links cannot be assumed accessible from a second computer. Never publish unapproved
code to make a handoff portable. If changes cannot yet be shared, record the actual recovery location
and the approval needed to publish them.

Inventories are dated snapshots derived from live issue queries and inspected messages. State source,
query, retrieval scope, cursors/pagination and unavailable chat systems. A title/list summary alone does
not prove execution. Retain important evidence while consolidating old notes; update incoming links
before retiring a duplicate template. Use a fresh-context resume drill after changing this protocol.
