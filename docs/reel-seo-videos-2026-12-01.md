# SEO video summaries, map listings and two tools — triage of 2026-12-01

The owner supplied nine transcribed SEO video summaries and asked for issues across the three sites without
duplicating open work, plus a check of where the business is missing from map platforms. The full record for all three
sites lives in the 4 Elements Painting repo (`docs/reel-library/seo-videos-2026-12-01.md`); this file holds the
Elite Touch verdicts so the next triage here finds them (guardrails §2 step 3).

Only transcripts were read. Creator figures are their claims, not data.

## Verdicts

| # | Video | Lesson | Elite Touch |
|---|---|---|---|
| 1 | HeyTony `1209669620913109` (25 ChatGPT prompts) | Prompts for titles, metas, FAQs, gaps, schema, audits, outreach | Covered: titles #106 #135, suburb links #130, buyer queries #80, competitor map #99, unlinked mentions #142. Rejected: outlines copied from the top three pages' headings |
| 2 | HeyTony `1840441376677301` (SEO in 2026) | Every platform, local first, AI as a helper, solve problems, prove it | Covered: #134 (numbers first), #135 (titles), #142 (profiles and links). Reviews after each job stay on the owner's calendar |
| 3 | Getting Named `Df74-zmDrAz` (Search Console regex) | Long, question-like queries with impressions and no clicks → a direct answer on the page that already ranks | Adapted: added to the page-two sweep row as a lens. Long buyer queries were already worked in #80 and #92–#96 |
| 4 | Edward Sturm `DgVC5Uoougw` (competitor link gap) | Find the competitor's links you could also earn | Run with OpenSEO (#142 comment). The map-pack leader has 4 weak links, so its lead comes from its Business Profile → **#145** |
| 5 | Edward Sturm `DgGON-QR0OQ` (queries without content) | Find searches you appear for but have no page for | Covered: #80, #92–#96 |
| 6 | Matt `DgVEUZlRygK` (visual enquiry buttons) | Tap buttons for the job before asking for contact details | Already met: `components/HomeEnquiryStarter.tsx`. The 2026-10-20 reel review's "not committed" status line is out of date |
| 7 | Matt `DgSumt-xHyl` (headline formula) | Service + place → problem fixed + time frame → guarantee → proof | Met by the homepage title and head-term work (#129) |
| 8 | Matt Diamante `DgDUJIkhWdn` (the trust gap) | Chamber, suppliers, sponsors, local news, content worth citing | Covered: #142 rows 4–6; citable figures #134 |
| 9 | Matt Diamante `DgaBsT3BJGK` (ask AI what the top three do better) | Compare your page with the top three results | Covered: #99 |

## Map listings (2026-12-01)

| Platform | State |
|---|---|
| Google Business Profile | Public Granville profile (20 reviews) unclaimed, links the bare domain; an unverified duplicate exists (`fea17b0`) |
| Bing Maps | Listed as "Elite Touch Renovations Pty Ltd", 86 Elizabeth St, Granville, bare domain, no verified tick |
| Apple Maps | Listed at 86 Elizabeth St, Granville |
| Directories | 11 linking sites; Houzz and ProductReview missing (#142) |

Filed as **#145**. It lifts the D-142 deferral of #45's Bing and Apple scope: the owner asked for this check on
2026-12-01, which is the change of priority D-142 waited for.

## Tools

- **GEO Optimizer** (`geo audit`): 83/100 on 2026-12-01. llms.txt passes (111 links). Notes: "bathroom" at 3.9% of
  homepage words, no visible date or author. Ignore its `ai.txt` and `/ai/*.json` suggestions; no engine reads them.
  From an overseas machine the homepage can take about 5 seconds, so retry once if the audit times out.
- **OpenSEO** project "Elite Touch Renovations" (`4cca7a21-eb1e-4c7c-8c63-efe4cf17f585`): live local results
  (`get_serp_results`, ~5 credits a keyword) and backlink profiles (`get_backlinks_profile`, ~30 credits a site) are
  useful. AI-visibility tracking is paid per check and not needed while the quarterly AI-answer row exists.

## Runbook changes (`docs/recurring-tasks.md`)

- Page-two sweep: the 7+ word regex lens.
- AI-answer check: record the `geo audit` score.
- New quarterly row for the link review that #142 describes but the runbook never had.
