# Issue #166 audit and verification — 2026-12-16

Shared-component detail pass: concentric corners, optical alignment, icon weight. Audited on a
local production build at 390 and 1440 against `DESIGN.md`, `design/TASTE.md` and
`docs/DISTINCTIVE_DESIGN_CHECKLIST.md` §6–§7.

**Result:** two clear failures fixed in `app/globals.css` (media-frame corners; bold nav-index icon
stroke, plus the nav-row corner radii measured with them). Everything else measured was already
met or the rule does not apply. No component markup changed. Owner approval of the contact sheet is
still required (D-199); issue #166 stops under **Ready for review**.

## Audit table

| Rule | File:line | Verdict | Measurement / evidence |
|---|---|---|---|
| Concentric corners — `.et-media-frame` inside `.et-card.et-media-card` (WorkStrip, gallery / project tiles) | `app/globals.css:2445-2471`, `:2514-2518` | **Fixed** | 1440: card radius 20px, padding 20px, border 0 → ideal inner 0px; was 20px (corner gap 20px), now 0px. 390 gallery tiles: padding 12px → ideal 8px; was 20px (gap 12px), now 8px. 390 WorkStrip: padding 20px → 0px, now 0px. Evidence: `before/after-gallery-tile-1440.png`, `before/after-gallery-tile-390.png`, `before/after-workstrip-card-1440.png`, `before/after-workstrip-card-390.png`. |
| Concentric corners — `.et-nav-panel a` rows inside `.et-nav-panel` | `app/globals.css:1261-1334`, `:1412-1422`, `:1498-1508`, `:1714-1726` | **Fixed** | Standard panels (Blogs, About, compact): outer 28px, padding 12px, border 1px → ideal 15px; was 12px (3px off), now 15px. Services panel: outer 28px, zone padding 20px, border 1px → ideal 7px; was 12px (5px off), now 7px. 1024–1151px zone padding 16px → ideal 11px; now 11px. Mobile panel is square in flow (radius 0), so the rule does not apply; rows stay 12px. Hover-only surface (not visible at rest). |
| Concentric corners — `.et-table-wrap` inside `.et-blog-quick-answer` tinted card | `app/globals.css:845-852`, `:697-703` | **n/a** | Parent card radius 20px but padding 32px at 390 and 40px at 1440 exceeds its radius, so the inner corner does not sit on the parent curve (measured at both widths: inner 28px, parent 20px, padding 32/40px). Kept the DESIGN.md §8.11 radius-lg wrapper. |
| Concentric corners — `.et-photo-frame` (ProjectPhotoBand, home proof, service quote photo) | `components/ProjectPhotoBand.tsx:32`; `app/globals.css:2450-2456` | **n/a** | Frame radius 20px sits in an unrounded `<figure>` / container (measured parent radius 0 at 390 and 1440). No nested parent corner. |
| Concentric corners — `.et-price-strip` (`PriceStrip`) | `components/PriceStrip.tsx:16-30`; `app/globals.css:2183-2219` | **n/a** | Ruled strip has radius 0 and no radiused parent (measured at 390 and 1440). |
| Concentric corners — `.et-nav-icon` tile inside a nav row | `app/globals.css:1358-1364`, `:1344-1352` | **n/a (no visible nesting)** | The 32px tile is inset 8px vertically / 12px horizontally, at or beyond the row's 7px corner curve (Services) / 15px curve (standard panels, where row and tile share the same hover surface). No corner-on-corner mismatch; tile remains 32px / radius-sm. |
| Concentric corners — logo + call button inside `.et-header` | `components/layout/SiteHeader.tsx:227-239`, `:277-286`; `app/globals.css:2887-2897` | **n/a** | Logo is an unrounded image; the call CTA is the DESIGN.md pill button, which the issue says not to change. Header is radius-md with the bar's own padding; controls are not concentric with its corners. |
| Optical alignment — nav dropdown icon + label rows | `components/layout/NavIcon.tsx:45-63`, `SiteHeader.tsx:52-66`; `app/globals.css:1344-1352` | **Met** | Measured all 16 icon rows across Services / Blogs / About at 1440: max built-in `getBBox` centre offset **0.75px x, 0.38px y** at 18px render — sub-pixel, no visible offset, no nudge added. |
| Optical alignment — nav menu chevrons | `app/globals.css:1220-1235`, `:1249-1260`; `.et-more` chevron `:2250-2257` | **Met** | 7px chevrons already rotate 45° with `translateY(-2px)` for optical centring; rendered aligned in the open-panel screenshots; `.et-more` uses 2px strokes matching its 600-weight label. |
| Optical alignment — shared `.et-btn` icon + label | `app/globals.css:530-551` | **n/a** | Current shared buttons are text-only (no icon or arrow markup); the 8px gap token is in place for any future pair. |
| Optical alignment — mobile menu icon | `SiteHeader.tsx:251-271`; `app/globals.css:1627-1637` | **Met** | 20px hamburger SVG path bounds x 4–20, y 7–17 (centre 12,12 = viewBox centre); 48px summary control. No nudge needed. |
| Icon weight — bold nav-index rows ("All services" / "All guides") | `app/globals.css:1401-1403`; `NavIcon.tsx:57` | **Fixed** | Labels are weight 600. Icon 18px with viewBox stroke 1.6 rendered **1.2px**; now CSS `stroke-width: 2` renders **1.5px** (computed style verified). Regular 400 rows stay 1.2px. Evidence: `before/after-nav-services-1440.jpg`, `before/after-nav-blogs-1440.jpg`. |
| Icon weight — regular nav rows (400) and panel icons | `NavIcon.tsx:57`; `app/globals.css:1401-1403` | **Met** | 18px icons render 1.2px beside 400-weight labels; only the 600-weight index rows were adjusted. |
| Icon weight — NavIcon `lg` (service index cards / planner) | `NavIcon.tsx:45-57`; `app/services/page.tsx:81` | **n/a** | 24px icon with 1.6px stroke sits above the card heading (not inline beside bold type); icon set unchanged, no dependency. Planner is an approved reel-look component and was not edited. |
| Icon weight — mobile menu icon | `SiteHeader.tsx:254-266` | **Met** | 20px SVG with stroke-width 1.8 → 1.5px effective, beside the header's bold call control; unchanged. |
| Press-scale detail — `.et-btn:active` | `app/globals.css:2863-2865` | **Met / already present** | `.et-btn:active { transform: scale(0.98) }` already exists; the optional 0.97 variant was not adopted. #166 touches no `.et-btn` rule. **Pre-existing (not fixed, out of scope):** the computed hover on the header primary CTA is `translateY(-1px)` with no float shadow; the #148 `.et-btn:hover` media rule is nested inside the `.et-link {` block (`app/globals.css:647-672`) and does not apply globally. This predates #166. |
| Forms / blog / copy / data / tracking | — | **Untouched** | `components/EnquiryForm.*`, `lib/actions.ts`, `lib/blog.ts`, copy, headings, metadata, schema, links and tracking were not modified. |

## Gates

- `npm run typecheck` — exit 0.
- `npm run build --ignore-scripts` — exit 0, **131/131** static pages, no route drop.
- `npm run check:design` — PASS before and after; no pattern count above baseline.
- `npm run check:visual -- http://localhost:3411 --baseline <before> --out <after> --label after` (final build) —
  **39/39 route/viewport measurements within budget or recorded baseline**; before 64 known
  failures / 0 unlisted, after 64 known / 0 unlisted; 0 new. Report: `D:\tmp\etr-visual-166-final\report.json`
  (before: `D:\tmp\etr-visual-166-before\report.json`).
- Rendered audit at 390 and 1440: `D:\tmp\etr-166-audit\after\audit.json` (before: `...\before\audit.json`).
- Before/after screenshots at 390 and 1440: `contact-sheet.html` in this folder plus the image files.
- Independent critique (fresh context, read-only, did not build the change): **PASS — no P0/P1 findings**; computed-style probe confirmed 15px / 7px / 12px row radii, 0px / 8px media frames, and 2px stroke / 1.5px effective on index icons. P2 notes recorded: pre-existing `.et-btn:hover` nesting bug above; DESIGN.md §8.4/§9 wording still says media images are `radius-md`/rounded (stale after this fix; doc follow-up, not edited here per file scope); audit evidence note that `audit.json` reads the SVG attribute while computed style is 2px (`check-stroke` probe).
- Owner approval of the contact sheet (D-199) is still open; issue #166 is **Ready for review**.
