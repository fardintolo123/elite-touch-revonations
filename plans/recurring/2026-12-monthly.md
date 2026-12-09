# Monthly check — 2026-12

Five-line summary, 2026-12-07.

1. **Rating snapshot:** updated to 5.0 from 20 reviews (live-checked 2026-12-07) in `lib/businessInfo.ts`; the site now displays it and emits `aggregateRating` (D-52). Previous check read 5.0 from 19 on 2026-09-04.
2. **Readability:** `npm run check:readability` → **125/125 pages pass**, exit 0, inventory now covers `/gallery/ensuite-ryde/`.
3. **Design ratchet:** `npm run check:design` → **PASS**. It had been failing at 26 hard-coded hexes against a baseline of 25, caused by a second copy of `#b9bec7` added in #159; the payoff rule now shares the existing `.et-band-ink .et-lead` declaration, back to baseline.
4. **Dependencies:** `npm audit --omit=dev` → **1 critical, 2 high**: `next` (critical), `sharp` and `source-map-js` (high). All are self-hosted / Windows-hosted / dev-server or image-optimizer contexts; this site runs on Vercel. Triage recorded here; a single upgrade issue covers the bump.
5. **Housekeeping:** `session-history/` holds **41** files (was 95 on 2026-11-27; #120's target is 20 or fewer). **GA4 partial-month numbers** (users, leads, call clicks per 100 users from 2026-11-26) were **not** collected: no Analytics session was available in this run.

## Still open on #118

- **Owner block:** GBP Performance for September–November, today's rating and review count, posts and photos per month, and the GA4 key-event check.
- **Agent:** the GA4 partial-month figures, which need the Analytics tab.

The cycle issue stays open until those land.
