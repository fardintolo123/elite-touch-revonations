# Design, motion, safety and SEO videos — Elite Touch verdicts, 2026-12-15

The owner supplied 23 transcribed video summaries and asked for them to be checked against the three sites. The full
record, with the checks behind each verdict, is in the 4 Elements Painting repo:
`docs/reel-library/design-motion-safety-videos-2026-12-15.md`. This file holds the Elite Touch verdicts so the next
triage here finds them (guardrails §2 step 3).

Only transcripts were read; the key frames were not supplied, so there is no image description. Creator figures are
their claims, not data. The SL Media transcript is unintelligible.

**Result:** batch `Batch: Detail, access & form safety — 2026-12` with tracker #170 and members #166 (shared-component
detail), #167 (accessibility audits) and #168 (enquiry-photo content validation). The internal-link mention pass is
#169 in the existing `Batch: Buyer-intent & local SEO content` batch. Everything else is already met, rejected under
a standing rule, or not applicable.

## Verdicts (Elite Touch)

| # | Video | Lesson | Elite Touch |
|---|---|---|---|
| 1 | Charles Liu `1667459001450616` | DESIGN.md stop-list, references, familiar layouts, wireframes, variations | **Already met:** DESIGN.md, `design/references/`, distinctive design checklist, #73/#100/#136/#160 |
| 2 | Charles Liu `1178793264576048` | 20 UX laws | **Already met as review lenses:** `design/TASTE.md` rubric; no failure found |
| 3 | Charles Liu `1153308437107447` | Motion-effect menu | **Rejected:** no decoration; performance budget and `check:design` |
| 4 | Charles Liu `1115590641265228` | Concentric radius, alpha borders, OKLCH, icon weight, DVH, etc. | **Adapted:** #166 detail; DVH met #159; alpha/OKLCH/dark-mode/Multiply not adopted (DESIGN.md tokens) |
| 5 | Braxton Bruzzy `1686755149624976` | 14 web-app attacks | **Already met/n/a:** #101, #155, #165; CSP deliberately not planned (D-192); **new #168** photo bytes not validated |
| 6 | Ryan Naghibzadeh `1740899754056640` | 10 web motion effects | **Rejected:** performance/no-reason motion |
| 7 | Ryan Naghibzadeh `1517817833599927` | Tab-bar patterns | **Not applicable:** no app tab bar |
| 8 | Ryan Naghibzadeh `1192101363339142` | App safety list | **Already met/n/a** (self-hosted fonts, no SMS/bot/voice/MetaPixel); accessible-name audit is #167 |
| 9 | Neil Patel `1882863739406008` | AI summaries cut clicks | **Already tracked:** #128 AI baseline, #132 monthly report port, recurring checks; claim is the creator's |
| 10 | Mindset Affiliates `1488310493480288` | 12 motion concepts | **Mostly met:** motion tokens, active states, hover lift #148, reduced motion; no spring/pin/view-transition library |
| 11 | Matt Diamante `DcTW9_DRlMj` | Link pages that mention a money term to its owner | **New #169** (depends on #115/#135, same blog data) |
| 12 | Griffin Wooldridge `1425475502905857` | Seven UI libraries | **Rejected:** no second design system; Astryx reference only |
| 13 | Charles Liu `3092177387815264` | Optical alignment | **Adapted:** #166 |
| 14 | Charles Liu `29871213679178986` | Concentric radius | **Adapted:** #166 |
| 15 | Charles Liu `2179373636292582` | Thank-you screen design | **Rejected/deferred:** plain confirmation is honest; no evidence personalisation lifts enquiries |
| 16 | Charles Liu `2004792910191599` | AI-slop list A | **Mostly met/rejected:** `check:design` and the design checklist; pills/cards are DESIGN.md choices |
| 17 | Charles Liu `1968407237451998` | AI-slop list B | **Mostly met/rejected:** same; made-up stats already banned |
| 18 | Charles Liu `1861794128508931` | Motion micro-spec | **Mostly met:** tokens and active states exist (#148/#159); 0.97 press optional inside #166; no library |
| 19 | Charles Liu `1719911526161013` | Polish prompt | **Mostly met:** OG metadata, `.et-btn` nowrap, focus styles, visual-gate overflow |
| 20 | Arjaythedev `2163396154603741` | App speed | **Not applicable:** server-rendered site with no app session |
| 21 | SL Media `1531526858839660` | Unintelligible Persian transcript | **Deferred:** needs original or clear translation; no verdict |
| 22 | Motion Ui Interface `1672868617603233` | UX laws part 2 | **Mostly met as review lenses:** single focal action, short choices, progressive form |
| 23 | Charles Liu `2359770631503529` | Type/layout tips | **Mostly met:** #139 type scale, DESIGN tokens, labels above fields; detail into #166; no global sentence-case rewrite |

## Checks on 2026-12-15

- `main` = `origin/main` = `8a5441b`.
- `lib/actions.ts:128-135`: `extractValidPhotos` keeps `file.type.startsWith('image/')`; size and count are checked,
  the bytes are not. No existing issue covers upload validation.
- `design/tokens.css` carries the motion tokens; `app/globals.css` `.et-btn` has active/hover states and the
  reduced-motion block (#148/#159).
- `scripts/` has `check-design`, `check-readability`, `check-visual`, `check-head-terms`, `check-instructions`,
  `indexnow-ping`, redirects and recurring scripts. There are **no** focus, landmark or navigation audits; #167 ports
  the three 4EP scripts.
- Closed and not reopened: #101 (rate limit), #155 (spam trap), #165 (dependencies); #102 CSP is not planned
  (D-192/O-14). #156, #115 and #135 own the form and blog files this batch must not edit.

## Filed and changed

- #166 shared-component detail pass (design), #167 focus/landmark/navigation audits, #168 enquiry-photo validation;
  tracker #170.
- #169 internal-link mention pass, added to the Buyer-intent batch.
- Triage record added here; README-style index not present in this repo, so the batch tracker links this file.
