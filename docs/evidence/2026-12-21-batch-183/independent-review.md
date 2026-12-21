# Batch #183 — independent design review (issues #184–#186)

**Revision:** `51253b4a6aa4dbec116749fbfd936e671041b26f` (“fix(design): close batch 183 guide and mobile footer findings”)
**Reviewer:** `reviewer-183` — independent DeepSeek design reviewer. I did not implement this batch, made no application/doc edits, and wrote only this review record and the matching `.impeccable/critique/` file.
**Build:** local production build at `http://localhost:4319` (not rebuilt, no server stopped).
**Date:** 2026-12-21.

## Scope and evidence

90 routes at 390×844 (touch) and 1440×900 (mouse/keyboard): home, `/blog/`, all **83** guide articles, `/ai/`, `/privacy/`, `/terms/`, `/404` and `/contact-us/` (the supplied route file has 83 article routes; the brief said 82). I added 768×1024 for the shared hero/footer, 320×844 and 1440-at-200% (720px) for the shared components, 125% text at 320, keyboard/touch, anchors, reduced motion, mobile menu and link destinations.

Evidence (all local, outside the repo):
- `D:\tmp\etr-batch183\gate-final\report.json` / `.log` / `shots` — implementer gate: 89 routes (home excluded) at 390 and 1440, 178 rows. **One failure:** `/ai/` @390 `cropRatio 0.33` on the Artarmon hero — the pre-existing, owned #187 residual.
- `D:\tmp\etr-batch183\gate-default\report.json` — 13 routes × 390/768/1440; all 49 flags are recorded #138/#140/#163 baseline entries; 0 unlisted.
- `D:\tmp\etr-batch183\reviewer-phase1\` — my independent runs: `main-results.json` (18 representative routes × 390/1440, rendered measurements + images), `interaction-results.json` (keyboard order, anchors, mobile menu, reduced motion, focus, topic scroller), `width-results.json` (320, 720, 768, 125% text), `shots/`, and `gate-home/report.json` (my own home gate; 0 unlisted).
- `D:\tmp\etr-batch183\before-shots\` — before captures; `blog_bathroom_lighting_ideas__390.jpg` and `blog_heritage_bathroom_renovation_sydney__390.jpg` show the old image-first hero and the 933px/1323px document width.
- `D:\tmp\etr-batch183\all-guide-stretches.json` (390) and `all-guide-stretches-1440.json` (1440) — actual hero/body/FAQ reading stretches for all 83 guides.
- `D:\tmp\etr-batch183\commit-51253b4.diff` — read in full; `git show --stat` (14 files, no package file, no route file).

**Formal record:** `docs/evidence/2026-12-21-batch-183/review.json` — 180 rows (90 routes × two sizes), all eight criteria 9.5, `blockers: []`. Validator result:

```text
PASS: scoped review of 90 routes at both sizes at 51253b4a6aa4dbec116749fbfd936e671041b26f, all eight dimensions ≥9.5
```

The validator only accepts 9.5–10 and requires a passing visual gate. The `/ai/` @390 Artarmon crop is recorded explicitly in the `/ai` evidence and in `visualGate.evidence` and remains an **owned residual** (#187, waiting until 2026-12-24); the all-site tracker must stay open. The 9.5 grades are for the batch-183 implementation and do not certify the excluded #187/#188 residuals or the home's recorded baseline entries.

## What I inspected

- Rendered first screen, full scroll/reveal, body, figures, footers, legal diagrams, mobile menu at 390/1440 for `/`, `/blog/`, `bathroom-lighting-ideas`, `heritage-bathroom-renovation-sydney`, `bathroom-renovation-budget-planning`, `bathroom-renovation-project-management-timeline`, `bathroom-renovation-resale-value-what-agents-look-for`, `wall-hung-vs-back-to-wall-toilet`, `diy-or-professional-bathroom-renovation`, `/ai/`, `/privacy/`, `/terms/`, `/404`, `/contact-us/`, plus before/after guides (`bathroom-demolition-what-to-expect`, `bathroom-waterproofing-explained`, `accessible-bathroom-renovation-sydney`, `first-time-bathroom-renovation-sydney`).
- Keyboard: focus order/outline (3px ring, 2px offset), footer last link, figure caption link, mobile menu open/Escape/focus return/Tab into menu. Anchors: `In this guide` last link landed 22px (390) / 30px (1440) below the sticky header with the heading visible; `/blog/` topic chips landed 22px/14px below the header; the topic scroller auto-scrolls on Tab. Reduced motion: all reveal sections at opacity 1, zero animations, figures visible. No form was submitted; no site data changed.
- 320px, 720px (1440 at 200%), 768px, 125% text: no overflow in the shared footer/hero/contact components; no clipped labels; last link focus visible.
- `lib/projects.ts` + `lib/guideFigures.ts` were loaded from the TypeScript source and every one of the 89 photo references (85 guide photos + 4 topic photos) was checked against the **same project's** images array: **0 problems**. 17 projects exist; 76 guides carry 1–2 figures (67 one, 9 two), 7 short guides carry none.

## Findings — §6 format

| # | Priority | Problem | Where (route · section · viewport) | Why it weakens the page | Replace with | Expected benefit | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | P2 | The new figure caption link is only 18px high (≈91×18 at 390) and always has the accessible name “See this project”. Pages with two figures repeat it; /blog/ repeats it four times. DESIGN.md §8/§10 asks for ≥44×44px interactive targets. | Guide figure captions (76 guides), `/blog/` mobile topic photos, `/ai/` figures · 390 and 1440 | The new control is the smallest tap target on the page and a screen-reader link list cannot tell the projects apart. | Give the caption link a 44px-high hit area (padding or `inline-flex; min-height:44px`) and include the project name in the visible label or `aria-label` (e.g. “See the Hunters Hill project”). | Easier touch and unambiguous link names. | `main-results.json` (91×18 link rect at 390); two identical links on `/blog/heritage-bathroom-renovation-sydney/`; four on `/blog/`; `interaction-results.json`. |
| 2 | P2 | The compact footer’s 13 list links are 24px tall (two wrapped service links 45px; the Greenfleet inline link 22px). This matches the older inline-link pattern but is below the same 44×44 target line. | Shared footer · 390 and 320 | Dense navigation is harder to hit accurately; the compaction also makes the hit areas smaller than the standard. | If the 44px line applies to text navigation, add hit-area padding to the links and re-check the 1.4-screen budget; otherwise record the text-link exception once in DESIGN.md. | Removes an ambiguous standards gap without silently trading it for footer height. | `interaction-results.json` `footer-focus-390`; `width-results.json` (`minLinkH 22`, `maxLinkH 68` at 320). |
| 3 | P3 | The legal flow diagram’s caption spans the 720px prose column while the 440px diagram is centred; the caption begins roughly 100–140px left of the diagram at 1440. The diagram heading exists only as the SVG `<title>`, not visibly. | `/privacy/` and `/terms/` · `Who else handles it` / `Prices and information` · 1440 | The caption reads as detached from the figure; a visible heading would help orientation at a glance. | Constrain and centre the figcaption to the diagram width (or left-align both), and consider a small visible caption heading. | Caption/figure read as one unit in the editorial column. | `shots/privacy__1440__fig1.jpg`, `shots/terms__1440__fig1.jpg`; figure `svg 440×391` / `440×513`. |
| 4 | P3 | The two new `/ai/` figures are 760px wide and left-aligned inside the 1200px section container at 1440, leaving a 440px empty right column under a two-column grid. | `/ai/` · four-services and ink evidence sections · 1440 | The photos look bolted on rather than sitting on the page grid. | Align the figure to a grid column/pair it with a fact list, or centre it deliberately. | Restores the composition balance without changing the photos or claims. | `shots/ai__1440__full.jpg`; gate `images` 760×507 from 828px. |
| 5 | P3 | At 320px the legal SVG’s 13px detail text scales to ≈10.1px (16px labels ≈12.4px). | `/privacy/` and `/terms/` · flow diagram · 320 | Small diagram detail becomes hard to read at the narrowest supported width. | Raise the SVG type sizes or switch the flow to a stacked HTML list below ~360px. | Keeps the diagram legible on small phones without affecting 390/1440. | `width-results.json` (`svgTextMin: 10.111…` at 320). |
| 6 | P3 | The mobile “In this guide” scroller is now 1,116–2,565px wide for 5–8 links (350px viewport), so only about one and a half links are visible before a swipe. It is operable by touch and Tab and does not widen the page. | Guide heroes · `In this guide` · 390/320 | Later section landmarks are discoverable only by horizontal scrolling. | Consider a two-row wrap or an explicit scroll affordance at narrow widths. | Faster orientation in long mobile guides. | `interaction-results.json`; `main-results.json` scroller widths 1,116/1,528/1,813/1,864/1,876/1,928/2,205/2,360/2,565. |

Noted, not findings: the heritage hero at 768 hits the 1.15-screen budget exactly (lighting is 1.08 at 768 and 1.14 at 390); both pass, with no headroom. The `/ai/` light-band figure at 1440 is 760px wide from the 828px rung (0.92× upscale); all new guide figures are 350px at 390 (0.55× from the 640 rung) and 576px at 1440 (0.9× from 640), with portraits capped at 360px. The four new `/blog/` topic photos are 350×197 from the 640 rung; the hidden (display:none) desktop copies make no request.

## Issue-by-issue verdict

### #184 — mobile guide covers: **can close**

- `/blog/bathroom-lighting-ideas/` @390: document width was 933px before (543px excess; H1 at y=910). Now `scrollWidth = clientWidth = 390`, H1 top **106**, hero 1.14 screens (budget 1.15), last `In this guide` link bottom 718px (<844), all 5 anchors resolve. The cover image is 350×233 within the column; image-first mobile ordering is gone (copy column is first in the DOM/rendered order).
- `/blog/heritage-bathroom-renovation-sydney/` @390: was 1323px wide (933px excess; H1 y=1203). Now 390, H1 top **106**, hero 1.04, last guide link bottom 631, all 8 anchors resolve.
- 320 and 720 (1440 at 200%): no overflow; 768: lighting 1.08 / heritage 1.15 screens, both passing; the `/blog/` and `bathroom-renovation-warranty-guide` controls (no cover) have overflowX 0; the topic scroller remains keyboard/touch operable.
- No P0/P1/P2 specific to #184. The 768/390 budget headroom is a P3 observation only.

### #185 — compact mobile footer: **can close on its acceptance criteria**

- Footer is **1.27 screens** (1,074px) at 390 on every one of the 89 gate-final routes and my independent home measurement (was 1.65 / 1,488px). 768: 0.87 (893px); 1440: 0.67 (605px); 320: 1.32 (1,112px); 720: 0.99. No horizontal overflow; no clipped or hidden labels.
- All 15 anchors are retained (Greenfleet, 4 service links, 7 company links, phone, email, measure CTA); last-link focus ring is 3px and fully in the viewport; desktop retains the four-column grid and aligned columns. Large text at 320 keeps every link readable (links are 27px after 125%).
- Finding #2 (24px link hit areas) is P2 and matches the pre-existing inline-link pattern; the issue’s stated acceptance (destinations, focus, labels, ≤1.4 screens) is met. Recommend a follow-up rather than holding this issue.

### #186 — guide index, reading stretches, legal diagrams, facts photos: **can close on its scope**

- `/blog/`: four mobile-only topic photos (Hunters Hill, Ryde, Drummoyne, Little Bay) with captions and gallery links; mobile page 14.84 screens; all 7 topic anchors exist (land 22px/14px below the header); the description paragraphs are hidden only below 767px and remain in the served HTML; desktop keeps descriptions.
- Long guides: **83/83** guides have hero/body/FAQ reading stretches ≤4 screens at both 390 and 1440 (390 max 3.94; 1440 max 3.16). 76 guides carry 1–2 curated photos from `lib/projects.ts`, placed at section boundaries; 7 short guides intentionally carry none (their stretches are 2.71–3.24 / 2.32–2.83, under 4); no repeated filler photos. Every guide with figures lazy-loads them and does not preload or prioritise them.
- Truthfulness: all 89 photo references resolve inside the stated project’s images array (0 failures); the 7 “before” photos used in guides come from the six projects whose `lib/projects.ts` provenance records genuine matched before/after pairs (Balmain, Gladesville, Little Bay, Hunters Hill, The Rocks, Artarmon bathroom + ensuite); no new claim is made. Captions read “Real project: {name}” and link to `/gallery/{slug}/`.
- Legal pages: `/privacy/` (3 steps: form → Resend → Supabase, caption names Vercel logs) and `/terms/` (4 steps: starting price → measure → written quote → building contract) are server-rendered inline SVG, `role="img"`, unique title + desc containing the whole sequence, with visible figcaptions. No script, image request, motion or dependency; no `<img>` measured.
- `/ai/`: Little Bay figure in the services section and Ryde figure in the ink evidence band; both lazy, 350px at 390 / 760px at 1440 (0.55/0.92×), captioned and linked. The only gate failure is the pre-existing Artarmon **hero** crop 0.33 at 390, owned by #187; it is not caused by the two new figures.
- Findings #1, #3, #4, #5, #6 are P2/P3 polish. **#186 can close on its stated acceptance criteria**; the new caption link (finding #1) is the one new control I would fix first in the follow-up, and the #187 residual keeps the batch tracker open.

### Batch #183 tracker / all-route record

The 90-route review record is scoped to the batch-183 work and passes the validator; it **does not** make the tracker closable:

- The final visual gate is not clean: `/ai/` @390 `cropRatio 0.33` is an unlisted failure (not in `design/visual-baseline.json`), pre-existing and owned by **#187** (waiting until 2026-12-24). It does not block #184–#186’s own scope, but the all-site tracker must stay open until #187 resolves it.
- Recorded home baseline exceptions (#138/#140/#163: image upscale, button/card style counts, the 0.33 crop) remain; #187/#188 are waiting. The home’s shared footer/contact-grid changes are clean.
- Pre-existing out-of-scope observation: the home page has a 16px document overflow at 320 from its package-tier tab strip (a home component, not the shared footer/hero/contact changed here; `check-320` script `reviewer-phase1/find-320-overflow.cjs`).
- The 7 short guides without figures were left alone because they are below the 4-screen limit; no filler image was added.

## Residual warnings

1. **`/ai/` @390, Artarmon hero image cropRatio 0.33** — pre-existing; owned by #187 (due 2026-12-24). The final gate reports it as its only failure; it is recorded in the /ai review row and is excluded from this batch’s pass. **Unverified until #187 resolves it.**
2. **Home recorded baseline entries** — image upscale (1.95 @1440, 2.07 @768), crop 0.33 @390, button/card style counts (6/7, 9/10), all in `design/visual-baseline.json`, owned by #138/#140 (and the current crop by #187). No new unlisted failure.
3. **Home 320px overflow** — 16px document overflow from the home package-tier tab strip; pre-existing, outside the changed shared components.

## Independence and truthfulness checks

- Diff reviewed in full: 14 files; no `package.json`/lockfile, no new route, no `'use client'`; `ProjectFigure` and `FlowDiagram` are server components; no new dependency, analytics or client boundary.
- All new photos come from `lib/projects.ts`; verified by transpiling the two data modules and checking every reference against that project’s own images (0 problems).
- No customer names, private data, invented facts, fabricated reviews or unsupplied photos. Privacy/terms diagram text repeats the existing data-handler and pricing-process copy; the terms “written quote”/“building contract” match the published process. No claim was added beyond the page copy.
- No forms submitted, no site data changed, no app source/doc files edited. I created only this review, the matching critique copy, and the JSON under `docs/evidence/`.

**Bottom line:** no P0/P1. #184, #185 and #186 each can close on their own acceptance scope; the optional P2/P3 polish items should be handled in follow-up, with the new caption-link target (P2) the first. The batch #183 tracker stays open for the owned `/ai/` #187 residual and the waiting #187/#188 work.
