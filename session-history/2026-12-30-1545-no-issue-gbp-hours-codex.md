<!-- session-checkpoint:v1 -->
# Session checkpoint

- Scope: owner-confirmed hours reconciliation following the local-profile audit; related owner input recorded on #109. This does not take over or close that analytics issue or the #145 verification work.
- Owner input: “GBP is right” after the explicit comparison. Monday–Friday 07:00–19:00, Saturday 07:00–17:00, Sunday 09:00–17:00. D-51 and the matching-hours guide now record the superseding fact.
- Changes: `lib/businessInfo.ts` supplies the three displayed slots and schema weekdays; `lib/schema.ts` derives structured times from that same schedule. Footer, contact and AI facts pages inherit the Sunday entry. No GBP change.
- Verification: `npm run build --ignore-scripts` completed; exact schedule verified in business schema across all 125 generated HTML pages. Readability passed 125/125 pages and mechanical design check passed. Contact hours inspected in Chrome at 390 and 1440 widths.
- Publication at checkpoint: scoped commit prepared; production verification will be reported on #109. Existing local history includes unrelated unpublished documentation. Publish this hours change from a detached checkout of origin/main to avoid including that history; application code before this change is identical to origin/main.
- Recovery: the scoped commit contains all changes. No credentials, account identifiers, private screenshots or enquiry data included. Temporary publishing worktree and logs are removed at handoff.
- Remaining outside this change: Google profile verification, URL tagging and other audit findings retain their existing issues. No new issue or batch.
