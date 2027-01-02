# Design, SEO and AI-search video summaries — Elite Touch verdicts, 2027-01-02

The owner supplied 29 transcribed video summaries and asked for them to be checked against the three sites.
The full record, including all three site columns, is in the 4 Elements Painting repo:
`docs/reel-library/design-seo-videos-2027-01-02.md`. This file holds the Elite Touch verdicts so the next triage
here finds them (guardrails §2 step 3).

Only the 29 `*_summary.md` files were read through markitdown; the referenced frame images were not attached and
no original video URLs were supplied. Creator figures are their claims, not data. The maktab_ai Persian
transcript is partly unintelligible. No application code changed.

**Result:** new batch `Batch: Reel follow-ups — 2027-01` (#21), tracker **#222**, with members **#219**
(ChatGPT retrieval trace), **#220** (current-page navigation marker) and **#221** (44px touch targets). A
comment on **#207** adds the Bing "Backlinks to any website" view. Everything else is already met, already
tracked or rejected. The matching 4EP batch is #753 (#750–#752); Manawatū needs no new issue.

## Verdicts (Elite Touch)

| # | Video | Lesson | Elite Touch |
|---|---|---|---|
| 1 | Mindset Affiliates `2242185926367100` | 20 type and layout rules | **Already met / covered:** DESIGN.md tokens, #139 type scale and #166 detail. Sentence-case rewrite not adopted; no dark mode |
| 2 | maktab_ai `7719082241518849288` | Five Claude skills; partly unintelligible Persian transcript | **No site action:** assistant tooling, not a website task |
| 3 | Borja Obeso `1157728173805915` | Paid click-and-stay "retention hack" | **Rejected:** paid engagement is search manipulation |
| 4 | Charles Liu `1372857304914399` | Design vocabulary (OG, microcopy, optical alignment, layout shift, colour roles, blur hash…) | **Already met / covered:** #20 OG, tokens, #166 optical detail, #156 proof under Send; CLS budget. No blur hash |
| 5 | Advik Jain `1483862713855750` | Competitor keyword gap + AI writes content | **Already covered:** #80, #115, #135, keyword map; auto-writing rejected |
| 6 | Pierre `DhU4ftwTj9J` | Real-estate hero teardown | **Rejected / not applicable:** no property search; aesthetic opinion |
| 7 | Your Local Site Design `DhJ4yH8xmxA` | Google Map embed with keyword alt text | **Rejected:** no ranking evidence; third-party iframe cost. Listing already in `sameAs` (D-200) |
| 8 | Tanumaya Ghosh `DgzA7F6TDuD` | Substack dofollow profile link | **Rejected:** self-placed profile link; same ruling as Thread Reader / D-198 |
| 9 | StefBuilds `1159858569714296` | Ten button effects | **Rejected:** decorative motion; performance budget |
| 10 | Scalio Media `1954657668823282` | Top installed Claude skills + PlugKit Instagram posting | **No site action:** tooling; no auto-posting |
| 11 | Ryan Darani `DhjQuxRhk4P` | Bing backlinks to any website | **Already tracked:** #207; comment added with the "any website" view |
| 12 | Neil Patel `1183483894594172` | 21-point conversion-leak checklist | **Already met / tracked:** #69, #156, #145; dynamic year (`SiteFooter.tsx:24`), no autoplay or stale copyright |
| 13 | nathancole.ai `4455632431417608` | Polish prompt | **Already triaged** on 2026-12-15 as Charles Liu `1719911526161013`; mostly met |
| 14 | Edward Sturm `DhiRo9lPlJU` | PDF backlinks / forum PDFs | **Rejected:** link scheme |
| 15 | Edward Sturm `Dg8euQevjb6` | Raw ChatGPT fan-out and retrieved/cited/dropped pages | **NEW #219:** retrieval trace on three #128 baseline questions (docs only) |
| 16 | David Roberts `DhGXOOgPF6N` | GSC queries with no content page | **Already covered:** #80, #115, #135; 2026-12-01 triage item 5 |
| 17 | Akhil Yash Tiwari `DhaWnHzo_xY` | SEO Autopilot: daily edits, weekly rewrites, 25 AI questions | **Covered / rejected:** #116/#117 robot, #118/#122 monthly, #115 page-two, #128 AI baseline; daily AI edits conflict with measurement holds |
| 18 | Ty Pryor `DhjuQjduWla` | Bing AI Performance + original expertise interviews | **Already tracked:** #208 (Bing AI), #128; original expertise is D-91 |
| 19 | StefBuilds `2009161767136448` | Marketing component gallery; partly garbled transcript | **Rejected mostly:** decorative/quote-wall parts; real reviews only |
| 20 | StefBuilds `1622922735823962` | Ten loader animations | **Rejected:** decorative loaders, performance |
| 21 | Ship Better UI `1010638011769345` | Ten UI fixes incl. 44px targets | **Mostly met:** #181 blur validation closed; Sending… state exists (`EnquiryForm.tsx:186-190`). **NEW #221:** standalone controls at 23–24px measured at 390px |
| 22 | Motion Reel `1155071754073194` | Press, springs, rubber band, interruptible motion | **Mostly met/rejected:** press in tokens/button work; springs and rubber band rejected |
| 23 | Edward Sturm `DhQ_2TOvseM` | Screaming Frog + SEO transcript → Pareto fixes | **Already covered:** #203–#207 audits; no new transcript supplied |
| 24 | DylanolivaGrows `1916341629395834` | GBP label keywords + map embed | **Rejected:** labels are not ranking; link already in `sameAs` |
| 25 | Charles Liu `2648479872319441` | AI-slop list C | **Mostly met/rejected:** DESIGN.md and #143/#166; no fake stats, logos or AI photos |
| 26 | Braxton Bruzzy `2750417118747769` | Twenty UI animations | **Rejected:** animation menu, performance |
| 27 | Charles Liu `1252324413985023` | Eleven UI animations | **Rejected:** animation menu |
| 28 | Mindset Affiliates `1732606955239590` | Twenty finish details incl. current-page menu marker | **Mostly met; NEW #220:** no `aria-current` and no active state in `SiteHeader.tsx:223/238`. OG, 404, icon, text-wrap balance, footer and thank-you all met |
| 29 | Charles Liu `1883137572814666` | Ten UI animations | **Rejected:** animation menu |

## Checks run on 2027-01-02

- Checked `origin/main` at `fc31a11c388a7cac421756c7cefc9e541863c660` (local `main` d2b06ac was ahead 4 / behind 9;
  untouched) and the live site at `https://www.elitetouchrenovations.au/`.
- **#220:** `components/layout/SiteHeader.tsx:223` (desktop items) and `:238` (mobile items) render plain links;
  `git grep aria-current origin/main -- components app lib` returns nothing. 4EP (`anime-navbar.tsx:289`) and
  Manawatū (`NavLinks.tsx:17`) both mark the current item.
- **#221:** `DESIGN.md:388` and `:558` require 44×44px. Playwright/Chrome at 390×844 measured 61 of 181 candidate
  boxes under 44px in at least one dimension. That raw figure includes inline sentence links (WCAG exception)
  and hidden inputs with larger labels. Standalone examples: footer "Bathroom Renovations"/"About us"/"Gallery"
  24px high (`SiteFooter.tsx:58-110`), footer email 23px, Google rating link 24px, "See everything in the Basic
  package" 24px. No existing tap-target issue was found in any state.
- **No new issue for the rest of clip 28/21:** #181 is closed (blur errors linked to fields); EnquiryForm has
  `Sending…` and disables only while pending (`:186-190`); `app/globals.css:1946,2073` has `text-wrap: balance`;
  `lib/metadata.ts` sets the default OG image; `app/not-found.tsx` and `app/icon.png` exist; `SiteFooter.tsx:24`
  uses the current year.
- **#219:** `plans/ai-answers/2026-11-baseline.md` and `.tsv` (#128) contain answers, businesses and cited URLs
  but no fan-out queries, dropped pages or content formats; #208 is Bing-only. Public repo — the issue forbids
  storing raw account data.
- **Duplicate checks:** all-state GitHub searches for ChatGPT retrieval, fan-out, AI answer sources, aria-current,
  active navigation, tap target and 44px, plus full-text issue-body search. None covered the three accepted
  items. Existing owners are linked, not duplicated: #207, #208, #142, #145, #128, #181, #115.
- **No code changed, no build.** Triage-only: this record plus the issues.

## Filed

- New milestone `Batch: Reel follow-ups — 2027-01` (#21); tracker **#222**; members **#219** (ChatGPT retrieval
  trace, `lane:claude`), **#220** (current-page marker, `lane:deepseek`), **#221** (44px touch targets,
  `lane:deepseek`).
- Comment on **#207** naming Bing Backlinks → "Backlinks to any website".
- **Next action:** start #219, #220 or #221; they own disjoint files. #221 must not edit `SiteHeader.tsx`.
