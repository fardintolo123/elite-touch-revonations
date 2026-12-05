# Session handoff — head-term batch finished except the dated/data items (#133)

<!-- session-checkpoint:v1 -->

- Repository / issue: `fardintolo123/elite-touch-revonations` · tracker #133 · #132 (report half)
- Observed at: 2026-12-05 19:15 +04:30 (Asia/Kabul)
- Session: DeepSeek Harness root agent, checkout `D:\1\elite-touch-revonations`, branch `main`
- Mode: implement. Owner instruction: *complete the batch except the issues that need a time, date or data.*
- Ownership: released for handoff.
- GitHub state: #129 **closed**, #130 **closed**, #131 **open (date-gated 2026-12-12)**, #132 **open (data + date only)**, tracker #133 open
- Code: `main` @ `6e9f447`; the guard half had already landed in `7d8b8d9` (a parallel session, 2026-12-02)

## What this session added

- `scripts/gsc-money-keywords.mjs` + `audit:money-keywords` — the monthly report the batch was missing:
  owner share per money term, impressions-weighted position labelled mobile-AU only when the export
  really has Mobile + Australia rows, every other URL ≥15%, the Generative AI section (D-198), and two
  alert rules (head row <60%, repeat split ≥25% two months running).
- `--self-test`, 14 cases, no network or files. It earned its keep: the first end-to-end fixture showed
  that treating "near me" as stopwords collapsed a homepage variant to "bathroom renovation", which then
  matched every suburb query (the homepage read 35% where it truly held 100%). Grammar words only are
  stripped now, with two regression cases pinning it.
- `docs/recurring-tasks.md` — the #132 runbook row had been appended *after* the table with "npm"
  truncated to "pm"; it is now inside the table, with the report row beside it.

## Verified, with the numbers

| Check | Result |
|---|---|
| Report self-test | **14/14** |
| Report on a clean fixture | exit 0, report + JSON written; head share 70% |
| Report on a 50% head share | exit 1 with the expected FAIL |
| `--previous` comparison | repeat-split alerts fire; a recovered split stops firing |
| Guard self-test | **8/8** |
| Guard on a fresh production build of `main` | 0 collisions, 0 orphans, 2 documented exceptions, 8 unowned claims (blogs/gallery), 2 inlink warnings |
| Guard revert test (old `/services/` title) | **exit 1**, `1 collision: /services claims "bathroom renovations sydney", owned by /` |

The two inlink warnings (homepage and `/services` at 0 in-content inlinks) are structural: both are
reached through the header navigation, which sits outside `<main>`. Left visible, not exempted.

## What is left, and why it is not doable now

1. **The first real report** — needs one month's query × page × device export. No raw export may be
   committed to this public repo; only the rendered summary and JSON shares. Method is in the script
   header. This is the *data* item the owner excluded.
2. **CI's first real run** — the workflow fires on the next PR; it cannot be exercised on `main`.
3. **The December run on the 2027-01-05 cycle issue** — a date item.
4. **#131's apex re-pull** — 2026-12-12.

## Next actions

1. Pull the export, run `npm run audit:money-keywords -- <export.tsv> --genai <genai.tsv>`, commit
   `plans/money-keywords/YYYY-MM.md` + `.json`, and compare the three spot-check queries by hand against
   the Search Console UI (the issue's acceptance wording).
2. `sunrise #131` on/after 2026-12-12.
3. The 2026-12-24 measurement carried on the plan (head query + five suburb queries).
4. When #131 and #132 close, delete the `Batch:` milestone.

## Environment notes

- The checkout's `node_modules` still has **no** `.d.ts` files for Next, so `npx tsc --noEmit` is unusable;
  the Next build's own TypeScript step passes. Builds were run in an isolated worktree (`D:\tmp\etr-132-…`,
  `npm ci` inside it) because other sessions keep servers on 3325/3327 and build in the main tree.
- `package.json` was reformatted by another session (double spaces, deep indent) — edit it by matching the
  exact line, not by re-serialising it.
