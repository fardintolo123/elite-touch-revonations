<!-- session-checkpoint:v1 -->

# #119 — quarterly sweep 2026-Q4 (agent-side review)

- Observed at: 2026-12-20 19:06 +04:30 (Asia/Kabul) · DeepSeek Harness root agent · worktree of fetched `origin/main` at `7d13fbf`
- Mode: review, then one content fix. The main checkout was not edited (it had another session's `plans/free-directory-opportunities.csv` change and untracked `session-history/` files).
- Issue: **#119 stays open** — owner, Search Console and GA4 inputs are missing.

## Done

- Worked through `plans/seo-quarterly-review.md` on a local production build (131 pages, `next start`; the live site is 402 `DEPLOYMENT_DISABLED`).
- Checked the four services and owner facts; hub editorial content, suburbs, internal links and project coverage; the 17-project gallery list and its image files; `app/sitemap.ts`; served HTML for `/packages/`, one gallery project and one hub; and `/sitemap.xml` (125 URLs, 91 image entries, two fetches byte-identical).
- **Found one stale fact:** the Ryde suburb FAQ still said no photographed Ryde job was published, while two approved Ryde projects have been live since 2026-12-07. Replaced it with the project facts (plain text, so FAQPage schema stays valid).
- Gave the Ryde suburb a real `updated` date (`2026-12-20`) and made `app/sitemap.ts` prefer `suburb.updated`, then `project.updated`, then the content pass. Only that one sitemap date changed.
- Recorded the full review, changes, observations and unavailable inputs in the dated section of `plans/seo-quarterly-review.md`.

## Gates

- `npm run build --ignore-scripts` green: 131 pages, TypeScript step passed.
- `npm run check:readability` 125/125.
- Served HTML confirmed: Ryde FAQ replaced; Ryde sitemap lastmod `2026-12-20`; packages/hub/project spot-checks pass.

## Open / blockers on #119

- Owner: confirm the August 2026 package prices and inclusions still hold; confirm completion years for Drummoyne and Enmore; any newly approved project photos.
- Search Console unavailable (connector disconnected, owner browser session ended, service-account key file missing): the #107/#108 before/after comparison, the 28-day high-intent review and the Generative AI performance report could not run.
- GA4 unavailable: calls/enquiries versus search landing pages not compared.

## Recorded observations (not changed)

- Hub `updated` dates (Sept) predate later local project additions (latest 2026-12-02 / 2026-12-07); the visible "Reviewed September 2026" and hub sitemap dates follow the editorial date. No hub copy changed in this sweep.
- The three published suburbs with no local project (Baulkham Hills, Kellyville, Marrickville) use the 2026-08-31 content-pass fallback in the sitemap even though their notes record publication on 2026-10-01.
- `public/images/projects/mosman-bathroom-ensuite` is an unreferenced legacy folder (Drummoyne was published under its document location).
- Held "North Ryde" laundry remains unpublished (K14 conflict).

## Exact next action

Owner posts the price confirmation and the GSC/GA4 access or numbers on #119 (or the next monthly cycle), then re-run the three unavailable review items and the 28-day comparison; close #119 after that.
