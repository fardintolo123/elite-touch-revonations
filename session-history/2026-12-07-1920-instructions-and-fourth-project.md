<!-- session-checkpoint:v1 -->
# Session checkpoint — instruction budget, deployment proof, and the fourth Ryde project

- **Repository / issue:** `fardintolo123/elite-touch-revonations` — #67 (Ryde photos), plus a `CLAUDE.md` repair.
- **Observed at:** 2026-12-07 19:20 Asia/Kabul.
- **Session:** DeepSeek Harness, root agent `lead`.
- **Mode requested / work performed:** the owner asked me to re-read `CLAUDE.md`, then clarified they meant the new *Autonomous prioritization*, *Continuous execution* and *Reporting Format* sections. Read them, named where the previous turn broke them, then worked on.
- **Ownership:** released for handoff. Files touched: `CLAUDE.md`, `docs/AGENT_TOOLING.md`, `lib/projects.ts`, `scripts/check-readability.mjs`, `docs/IMAGE_INVENTORY.md`, `MISSING_FACTS.md`, `public/images/projects/ensuite-ryde/`.
- **Code:** `main` at `8fb25c6`.

## 1. CLAUDE.md was over its own budget

It had reached **70,594 bytes** against a 65,536-byte cap, so the harness was silently truncating it
before any agent saw it — and the part being cut was the Next.js rules block at the end. This is the
exact failure the file warns about in *Documentation Workflow*.

Fixed by moving reference detail into `docs/AGENT_TOOLING.md`, which exists for the purpose: the
specialist routing table, the four design-plugin commands and caveats, the Task Depth method, and the
batch-mode command detail. `CLAUDE.md` keeps every rule and a pointer to each. Compressed the preamble,
Session/Chat Naming and Project knowledge sections. **No rule was deleted.**

Now **65,144 bytes, 392 headroom**, `npm run check:instructions` exit 0. Committed as `1a2a43c`.

⚠️ Headroom is thin. The next rule added needs another block moved out first. One hazard found while
editing: three of my early replacements used `\n` against a CRLF file and silently did nothing; a
second pass with `\r?\n` regexes worked, and two headings had to be restored by hand. Verify structure
after any bulk edit of that file.

## 2. Deployment and wiring proved, and one earlier claim corrected

Checked production rather than assuming "pushed" means "live": `bathroom-ryde`, `bathroom-putney` and
`ensuite-thornleigh` all return **200** on `www`, all carry their image references, all appear in
`sitemap.xml` (124 URLs, 87 image entries) and on `/gallery/`.

**Correction:** an earlier message in this session said Thornleigh is a North Shore suburb. It is in
**North-Western Sydney** in `service-areas.json`. The North Shore hub therefore does not link it and
should not; the North-Western hub links Putney, Ryde and Thornleigh correctly. A check against the
wrong hub had made a correct state look broken.

## 3. Fourth project shipped: `ensuite-ryde`

All three `Ensuite Ryde` photos were opened and were clean — no reflection, no person — so the set
shipped: `/gallery/ensuite-ryde/`, 3 photos, live on production with a sitemap entry and a hub link.

**A real defect surfaced while shipping it:** the gallery title fallback is
`${suburb} Bathroom Project` for any suburb with a published Tier-1 page, so an ensuite in Ryde was
titled "Ryde Bathroom Project" and duplicated the bathroom project's title. Fixed with the documented
`metaTitle` override (`Ryde Ensuite Renovation Project`), not by changing the shared rule. H1 and the
entry name stay factual. The trap is now recorded in `docs/IMAGE_INVENTORY.md` for future entries.

Gates: tsc clean; build green 131 pages; `check:readability` 125/125 with the new route added to the
hand-maintained list; `check:visual` exit 0 against a local production server; served HTML checked for
title, H1, gallery index, hub link and sitemap.

## 4. Last Ryde folder held, with named evidence

`Ryde Bathroom renovation 2` stays unpublished. Three files inspected — `20250804_175542.jpg`,
`20250804_175704.jpg` and `20250804_180009.jpg` — all show the photographer reflected in the mirror,
the last one more faintly in the shower glass. The vanity wall is the folder's subject, so cropping the
mirror out leaves a detail shot rather than a room. Recorded in `docs/IMAGE_INVENTORY.md`.

## Remaining / blocker

- **Owner decision:** approve or reject the four published project pages (contact sheet,
  `visual-report/contact-sheet.html`, D-199). Asked once and recorded; not repeated as a blocker for
  other work.
- **Owner decision:** the 11 videos (1.28 GB, no pipeline).
- **Owner input:** budget and weeks on site for the four new projects, and whether the last Ryde folder
  is re-shot or a cropped detail is approved. Both rows are in `MISSING_FACTS.md`.
- **Gated:** #115 opens **2026-12-09** (corrected from 2026-12-15 earlier in the session); #135 follows
  it because both write `lib/blog.ts`.

## Next action

`sunrise #115` on or after 2026-12-09 — it is the last dated item in the buyer-intent batch and it now
opens a week earlier than the issue recorded. Before then, the only unblocked agent work in that batch
is the closed content set; the rest needs owner input listed above.

## 5. Later the same evening — health alert fixed, and a contradicted line in CLAUDE.md

**#144 `rating snapshot age` was failing** (88 days against a 60-day threshold). The snapshot drives a
published claim, so the fix was to re-verify, not to bump the date: the public HomeDone "Top 100
Bathroom Renovators In NSW" listing (updated November 2026) shows **5.0 from 20 reviews**, where the
snapshot recorded 5.0 from 19 on 2026-09-04.

- `lib/businessInfo.ts` now: 5.0 / 20, `verifiedAt: 2026-12-07`, both checks named in
  `verificationSource`.
- The check's own logic passes at 0 days; the robot should post "recovered" on its next run.
- Built output renders "5.0 out of 5 … from 20 Google reviews"; no built page still says 19.
- `main` at `b45539f`. Comment posted on #144.

**Then a contradiction surfaced:** `CLAUDE.md` described the profile as "5.0 / 17 … **not displayed and
not in schema** (D-52)", but **D-52 itself says the rating and count ARE displayed and emitted as
`aggregateRating`**, and the site renders them. The decision register outranks the summary, so the
CLAUDE.md row now matches D-52 with the verified figure. `main` at `f3f9eb9`; CLAUDE.md 62,047 bytes,
3,489 headroom.

**Residual, worth knowing:** three published counts now exist in history — 17 (issue-#2 PDF), 19
(2026-09-04 ProvenExpert), 20 (2026-12-07 HomeDone). All say 5.0. The count is a floor from
third-party mirrors, not a Google API read.
## 6. 2026-12-10 — #115 gated on data, #159 found already done

**#115 (page-two push):** the robot released it on the corrected `Not before: 2026-12-09`, and it is now
`ready-now` / `lane:claude`. Step 1 cannot run here: the repo has **no Search Console API access** —
`scripts/gsc-money-keywords.mjs` documents the standing method as "the owner's-Chrome method; no API
key, no service account", and raw exports are not committed because the repo is public. The newest
committed data (`plans/gsc-exports/2026-12-03/head-term-baseline.md`) is 3-month aggregates, not a
28-day query × page pull. Posted the exact export request on the issue (Queries + Pages tab CSV, last
28 days, Web). **Blocked on input, not on a date.** Do not fabricate a band from the aggregate file.

**#159 (five CSS fixes):** verified against source *and* the built bundle — all five were already
implemented by the 2026-12-06 pass, which left `#159:` comments. Item 1 is not applicable: there is no
page-root `overflow-x: hidden`; the only instance is `.et-nav-panel-services`, a nav dropdown with no
sticky descendants, so it was deliberately left alone. The band payoff contrast is ~9.9:1 on
`--et-ink-900`. The issue had **already been closed** by another session before my comment landed —
two sessions converged on the same conclusion independently.

**Lesson worth keeping:** both issues' file:line anchors were stale by the time they were worked.
`app/globals.css:1390` is `.et-nav-panel-heading`, not an overflow rule. Re-derive anchors with a grep
before acting on any issue older than a few days.
## 7. Why the agent queue is exhausted on 2026-12-10

Chose `#156` next, read it, and **backed out**: it carries `Not before: 2026-12-24` because starting it
early would muddy the #111 conversion baseline. Checked `#118` instead (overdue cycle): its agent item —
the rating snapshot — was already done in `b45539f`, so the cycle is recorded as open pending owner
numbers only.

Then `#164`: **the branch it wants reviewed does not exist.** `reel-look-160` is absent locally and on
origin, and the diff command fails with *unknown revision*. #161–#163 have not been pushed. Blocked on
upstream, recorded on the issue.

Remaining queue, all blocked for a named reason: #115 and #135 (Search Console export), #156 (24 Dec
gate), #164 (missing branch), #67 (owner photos), #131/#111/#109 (GA4 / GSC data), #142/#145/#153
(owner outreach and account access), #122/#119 (later cycle dates).

**Do not manufacture work to stay busy.** The next real action is the owner's export, and everything
downstream of it is already specified.
## 8. 2026-12-11 — #115 unblocked from live GSC; band pulled and committed

The owner opened a Search Console session ("for now I have just GSC"), so the export request became
unnecessary — the pull was done directly in the browser. Web, last 28 days
(**2026-11-12 → 2026-12-09**), Pages tab, sorted by **Impressions** (not clicks: clicks return the
pages already winning, which is the wrong list for a position-band issue).

Committed: `plans/gsc-exports/2026-12-11/position-band-2026-11-12--2026-12-09.md` (`a851d71`).
Aggregated figures only, since the repo is public.

Property: **184 clicks · 30,857 impressions · 0.6% CTR · average position 22.8.**

Band (8–20, ≥10 impressions): `bathroom-niche-design-ideas` **1,070 impr @ 13.6, 0.6%** ·
`wet-room-bathroom-renovation` 865 @ 10.2 · `bathroom-colour-schemes-australia` 816 @ 13.2 ·
`randwick` 235 @ 17.4 · `artarmon-bathroom` 119 @ 11.3 (11.8% CTR — the control) · apex 177 @ 15.1 ·
www 188 @ 18.0.

**Dropped with reasons, recorded in the file:** `/services/` at **53.8** with 1,690 impressions, and
`inner-west` 38.6, `hills-district` 32.3, `eastern-suburbs` 33.7, `waterproofing` 45.1. Those are page
four to six — an authority problem, not metadata. Rewriting their titles is the exact failure #115
exists to prevent. The two homepage variants are a canonical/D-197 question, not a title test.

**Correction made before committing:** my first draft claimed "all four region hubs" sit at 32–54 and
that "every other gallery page" was in the band. Neither was supported by the captured rows — hubs
absent from the pull fell below the impression cut and are *unmeasured, not fine*. Softened to what the
rows show.

**Next concrete step:** for each selected page, open the Queries tab filtered to that page and read the
queries it ranks for, *then* write the title/H1/first sentence. Editing without the query list would be
guessing the intent — the one thing this repo does not allow.
## 9. 2026-12-12 — the internal-link half of #115 shipped

Owner approved the recommendation ("go ahead"), so both halves ran together. Committed `0b7faf0`,
live on production.

Before: 231 blog internal links, almost all blog → blog. `/services/` 0 inbound, bathroom hub 8,
region hubs 1. After: bathroom hub **11**, via one contextual link each in `splashback` (880 @ 8.9),
`demolition` (709 @ 9.2) and `wet-room` (865 @ 10.2). Gates: tsc clean, build 131 pages, readability
125/125, links confirmed in served HTML and on the live site.

**Recommendation revised by its own evidence:** I had proposed linking the region hubs too. The guides
mention "North Shore" once and "Inner West" twice, and the other four regions never. There is no local
prose to anchor those links, so they were not added. Region-hub authority belongs to #142 (earn real
links). Do not retry internal links for them.

**Still open:** the four title/H1/first-sentence edits. They need per-page query lists, and the shared
GSC browser session is now pointed at `4elementspainting.com.au` — the owner's live session for the
sibling site. Deliberately not navigated away. Next session needs a tab on
`sc-domain:elitetouchrenovations.au`, Queries tab, filtered to each selected page.
## 10. 2026-12-12 — `/services/` verdict: not cannibalisation, leave it

Investigated the consolidation idea the owner approved. Disproved it: `/services/` already defers the
head term (title "Our four renovation services", H1 the four service types) because issue #38 changed
the old "Bathroom Renovations Across Sydney" title when Google treated it as the same page as the hub,
and D-200 settled homepage ownership afterwards. It is ~820 words, so not thin, and it has **1** internal
link from `app/`/`components/` and **0** from 83 blog posts — it earns 1,690 impressions unassisted.

Committed `9c97fb8`. Verdict and the condition that would overturn it are in the evidence file. Do not
re-open without a `/services/`-filtered Queries pull showing overlap with the homepage.

**#115's remaining work is unchanged:** the four title/H1/first-sentence edits, gated on a per-page query
pull. The shared GSC tab is on `4elementspainting.com.au`; do not hijack the owner's live session.
## 11. 2026-12-13 — first of the four #115 edits shipped (`a10c5cc`)

Owner supplied a GSC tab (it was on the sibling property; navigated to this one deliberately, and the
sibling's saved URL is recoverable from the session record).

Page: `bathroom-niche-design-ideas`, 28 days to 2026-12-11 — 6 clicks, 1,222 impressions, 0.5% CTR,
average position 12.3.

**The queries redirected the fix.** Intent is inspiration ("niche design", "niche ideas") plus size, and
five of ten rows use **"shower recess"** — a term absent from both the H1 and the description. The
`metaTitle` already matched, so the leak was the H1 ("recessed shelves", unsearched) and the
description. Changed both; left the 57-character title tag alone.

Verified live: H1 and description confirmed on production, tsc clean, build 131 pages, readability
125/125 (page 71.5), `×` confirmed U+00D7.

**Method that works for the remaining three:**
`?resource_id=sc-domain%3Aelitetouchrenovations.au&breakdown=query&num_of_days=28&page=*<encoded URL>`

Remaining: `wet-room-bathroom-renovation` (865 @ 10.2), `bathroom-colour-schemes-australia` (816 @ 13.2),
`randwick` (235 @ 17.4). Then the 4- and 6-week re-measure on 2027-01-08 and 2027-01-22.
## 12. 2026-12-13 — second #115 edit shipped (`aeb6db8`)

`wet-room-bathroom-renovation`: 4 clicks, 903 impressions, 0.4% CTR, average position 10.1. Queries are
"wet room" (138) and "wet room bathroom" (132) plus a definitional group ("what is a wet room",
"wet area bathroom", "wet zone bathroom"). The 72-character description answered none of them.

Changed H1 to lead on "wet room bathroom", title tag to "What Is a Wet Room? Bathroom Guide" (60 chars
with tail — at the cap, do not extend it), description to a definition-first sentence.

Verified live on production; readability 125/125, page 74.6; build 131 pages.

**Stopped here deliberately at a verified boundary.** Two of four pages are done; the remaining two
(`bathroom-colour-schemes-australia` 816 @ 13.2, `randwick` 235 @ 17.4) need the same six-step cycle and
stopping mid-cycle would leave the tree dirty. Re-measure all four on 2027-01-08 and 2027-01-22.
## 13. 2026-12-13 — the last two #115 pages are blocked on GSC access again

The owner approved finishing the remaining two pages. The shared browser tab now reports "navigated to an
unsupported URL", so the Queries pull cannot be run.

**Deliberately did not guess.** Both completed pages proved the queries decide the fix: the niche guide's
H1 missed "shower recess" (5 of 10 rows), and the wet-room snippet answered none of "what is a wet room".
Rewriting the last two from page copy alone would add two more unmeasured changes.

**Re-measure now tracked:** extended the page-two sweep line on #122 (January cycle) to name both edited
pages with their baselines (niche 6 clk / 1,222 impr / 0.5% / 12.3; wet-room 4 / 903 / 0.4% / 10.1) and
point at `plans/gsc-exports/2026-12-11/`. Edits went live 2026-12-13; the January pull is their first
meaningful result.

**Blocked on:** a GSC session on `sc-domain:elitetouchrenovations.au`. Working URL pattern and the two
baselines are in #115's latest comment. Do not re-open this without the pull.
## 14. 2026-12-15 — #115's four pages all resolved

Owner re-shared the GSC tab on the ETL property. Pulled the last two and finished.

**`bathroom-colour-schemes-australia`** (7 clk / 883 impr / 0.8% / 11.4): all top nine queries returned
zero clicks, 268 impressions on "bathroom colour schemes" alone; old description named no colour.
H1 now includes "ideas"; description names only the colours the post covers (warm neutrals, sage green,
charcoal). `b830cd2`, live.

**`randwick`** (17 / 300 / 5.7% / 18.1): **deliberately unchanged** — 16 of 17 clicks from "bathroom
renovations randwick" (20% CTR). Other queries are tiling-only, regrouting and full-home work, outside
the four permitted services. Do not "fix" it.

#115 left **open**: acceptance includes 4- and 6-week measurement. Re-measure is named in #122 (January
cycle) with all baselines. Edits live 13–15 Dec; nothing is measurable before 2027-01-08.

**The band method is now complete and documented** — pull queries per page, edit to match, verify live,
re-measure in January. Three pages done; the control (artarmon) and randwick untouched by design.