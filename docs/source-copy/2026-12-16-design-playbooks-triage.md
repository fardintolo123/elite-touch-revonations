# Design PDF triage — 2026-12-16

Owner instruction: run the three design PDFs against Elite Touch, then create issues/batches.
The PDFs were read from the owner's attachment store; they are not committed to this public repository.

## Sources

| File | Pages | SHA-256 |
|---|---|---|
| `website_typography_visual_design_playbook.pdf` | 13 | `81e0f99d9ec34c938a76542cd546ce6505e6a7ec76d33cf0e592d9372b9dbaea` |
| `service_business_anti_ai_slop_conversion_brief.pdf` | 5 | `ff8c28fcb4208cb6a979983016769c24f5861164cc8488c4ddc334a4dca03094` |
| `website_colour_strategy_three_brands.pdf` | 9 | `44f11924ad270140db68d4fb62a44a493e60a4f2d2a2b12186ca8cf5864f9b98` |

**Images, slides and screenshots:** all 27 pages contain no raster images (zero images per page in
the PDF). They contain vector colour swatches, rules and chart panels only; no owner screenshots,
identity images or third-party photographs are reproduced. The only factual claims from the PDFs
about this business (free on-site measure, written fixed-scope quote, AS 3740 waterproofing, 10-year
workmanship warranty, four wet-area services) match `lib/businessInfo.ts` and the existing public copy.

## What the material says

- The typography playbook gives a shared scale (H1 36–42 mobile / 52–60 desktop, body 17–18px,
  1.55–1.7 line-height, 58–68ch measure), then recommends DM Serif Display + DM Sans and a deep
  green / warm ivory / brass palette for Elite Touch.
- The conversion brief recommends real project photography, readable scope and pricing, one primary
  measure CTA, a shorter enquiry route and restrained motion.
- The colour strategy recommends warm ivory, deep teal, stone and a small brass accent, with the teal
  button as the only strong action colour. It does not certify the live CSS.

## Verdicts

| Recommendation | Verdict | Action |
|---|---|---|
| DM Serif Display + DM Sans | **Reject** | Jost is the approved identity in `DESIGN.md`; no font change or extra font download. |
| Teal / ivory / brass palette | **Reject** | Magenta is the established one-accent identity; the colour strategy's own principle — one action colour and disciplined neutrals — is already met. |
| 58–68ch measure, 17–18px reading type, clear paragraph rhythm | **Adapt** | #174: article prose is 17px / 1.65 with a 60ch measure; the `et-measure` utility is 60ch and FAQ rows are one fixed height (96px mobile / 86px desktop). |
| One primary CTA ("arrange a free on-site measure"), quieter call | **Already met** | The shared hero and ContactSection use one measure CTA and a secondary call anchor. Keep the existing label; no copy churn without an owner request. |
| One enquiry form on every page | **Adapt** | #173: ContactSection is the single form section on every page, including `/contact-us/`; page-specific props removed. |
| Blog/article hero fits one screen | **Adapt** | #172: blog and article heroes fill the viewport below the header; topic/guide navigation stays usable on mobile. |
| FAQ rows same size | **Adapt** | #174: every `.et-faq-question` has one fixed row height that fits the longest question at 390 and 1440 (96px mobile, 86px desktop). |
| One light page background; cards stay white | **Adapt** | #171: `.et-band-surface` resolves to canvas; the intentional ink band and photo bands remain. |
| Real project photography, no stock or AI imagery | **Already met** | `lib/projects.ts` photographs; #141 remains the owner-side request for full-size originals (the current home hero is an existing-optimised owner photo). |
| Package price shown with room-size basis | **Already met** | `lib/packageStarts.ts` + package page; no change. |
| Warranty, licence, AS 3740 facts | **Already met** | `lib/businessInfo.ts` and existing copy; no invented facts. |
| Accessibility and motion reduction | **Already met / tracked** | Existing audits and reduced-motion rules; #167 closed. |
| Hero image resolution | **Deferred to #141** | The published home hero uses an owner photo copy; replacing it with a larger original is an owner input, not a PDF-only code change. |

## New work and lanes

| Issue | Title | Lane | Batch |
|---|---|---|---|
| #171 | One light page background: retire the second band surface | `lane:deepseek` | Batch: Owner design feedback — 2026-12-16 |
| #172 | Blog and guide heroes fill one screen; keep topic navigation inside the hero | `lane:deepseek` | same |
| #173 | One enquiry form section on every page | `lane:deepseek` | same |
| #174 | Long-form reading rhythm and equal FAQ rows | `lane:deepseek` | same |
| #175 | Batch tracker | `lane:deepseek` | same |

Related existing issues, not duplicated: #141 (owner photo originals), #156 (trust proof beside the
form after the analytics baseline), #167 (closed accessibility audits). The accepted and rejected
parts are recorded in `DECISIONS.md` D-210. Design closure follows D-208: rendered-page gate and
390/1440 evidence, not an owner reply.
