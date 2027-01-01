# Monthly check — 2027-01

Five-line summary, 2027-01-01 (work in progress; #122 stays open).

1. **Rating snapshot:** not run — the owner's live rating and review count have not been posted; the block in `lib/businessInfo.ts` is unchanged.
2. **Readability:** `npm run check:readability` → **125/125 pages pass**, exit 0, against `origin/main` `84d84ab`.
3. **Design ratchet:** `npm run check:design` → **PASS**, no mechanical pattern count exceeds the committed baseline.
4. **Dependencies:** `npm audit --omit=dev` → **0 critical, 0 high, 0 total** (the December check recorded 1 critical and 2 high). No new audit issue needed.
5. **Housekeeping:** `session-history/` consolidated from **65 checkpoint files to 20** on this branch; **GA4**, the **page-two sweep** and the **#115 re-measure** were not collected (no Analytics session, no fresh GSC pull, owner inputs not posted).

## Still open on #122

- **Owner block:** GBP performance for the last three months, today's rating and review count, posts/photos added this month, and the GA4 Admin key-event check.
- **Agent, needs fresh GSC data:** the monthly page-two sweep (positions 8–20, ≥10 impressions, excluding owned queries and pages changed in the last 28 days) and the first real re-measure of `bathroom-niche-design-ideas` and `wet-room-bathroom-renovation` against the 2026-12-11 before tables (scheduled check 2027-01-08). The last sweep covers 2026-11-12 → 2026-12-09 and predates the 2026-12-13 edits, so it cannot be used.
- **Agent, needs GA4:** users, leads, call clicks and leads per 100 users from the first clean day after 2026-11-26.

The cycle issue stays open until those land.
