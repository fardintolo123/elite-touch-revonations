# Owner visual review triage — 2026-12-22

Owner review supplied by the central manager from
`D:\1\4ElementsPainting\ai-management\evidence\design-review-2026-12-22\owner-review.md`
(SHA-256 `a1c804046cb1ddb8d91115f44e500573ac24d2326c9d003b99a58651e6d6d4db`). The
source was a 4 Elements Painting audit. It is not committed to this public repository.

**Material:** a text owner message, no attached images, slides or screenshots.

The review asked for the same check on ETR, Manawatu and Voice-to-Invoice, with batches for
Manawatu and implementation for ETR. ETR was audited on current `origin/main` (commit
`27b9e0b`) at 390×844 and 1440×900. The four accepted items are in milestone 17,
batch #189: #190–#193. Existing #187/#188 stay in #183 and are linked, not duplicated.

## Verdicts

| # | Owner recommendation | ETR verdict | Action / reason |
|---|---|---|---|
| 1 | Remove the 3D image effect on the hero | **Not present** | No 3D/WebGL/canvas hero exists. Do not add or remove anything. |
| 2 | Remove the scroll animation that only changes an image | **Not present as described; adjacent effect handled** | ETR has no image-changing scroll sequence. The separate scroll-drawn process line is decorative and becomes #193. |
| 3 | Remove the cursor effect in the before/after | **Apply** | #190 replaces the X-ray lens on the home Then/Now section with a static, server-rendered The Rocks before/after pair. Keep the section, facts and gallery link. |
| 4 | Replace the gallery glass pane with a simple infinite marquee | **Not present** | ETR gallery is a real-image grid/work strip with no glass pane. The existing TrustMarquee is a factual content strip with pause/reduced-motion and is kept. |
| 5 | Remove the thick gradient outline on review cards | **Not present** | ETR review cards use the flat card system; no gradient outline exists. |
| 6 | Remove the site-entry loading animation; fade-in on appear/scroll is enough | **Already met** | No site loader or route curtain exists. The existing hero/section fade-in is the allowed pattern and stays. |
| 7 | Remove all em dashes | **Apply with verbatim-review exception** | #191 fixes the 11 visible code strings found in blog copy (9), the form success message (1) and the missing-year fallback (1). Customer reviews stay verbatim; their display formatter already replaces em dashes. |
| 8 | Remove the sticky bottom bar | **Not present** | Only the sticky header exists. `ScrollToTop` is a hidden route announcer, not a visible bar. |
| 9 | Cut hero copy and use at most two CTAs | **Apply** | #192 makes the home hero two CTA links: Book a free on-site measure and See our services. The four-button room picker and separate call link leave the hero. The header call remains; the room picker remains in the form/planner. The H1 and proof stay. |
| 10 | Remove the licence mention | **Reject for ETR** | NSW Builder Licence 475204C, AS 3740, insurance and the 10-year workmanship warranty are core trust/compliance facts (D-04, business rules), not decoration. No decorative licence badge was found; no licence copy removed. |
| 11 | Header: CTA on right, phone left of it | **Already met / no duplicate phone** | The header's single right-aligned call CTA carries the phone number. ETR does not have a second quote CTA with a separate phone beside it; adding one would add the clutter the review is reducing. |
| 12 | Make the four metrics below the hero social proof (max 4) | **Not present / do not invent** | ETR has no four-metric strip. The Google rating is already in the hero and the marquee carries six factual trust lines. No client count exists to evidence, so no invented metric was added. |
| 13 | Service section: image cards with short descriptions | **Not applied** | ETR already uses one approved project photo with a four-row ruled service list; there are no approved powder-room/laundry project photos for four equal cards, and the distinctive-design standard rejects a repeated stack of look-alike cards. #188 owns the remaining card-role consolidation. |
| 14 | Delete "From the first visit to the final walk-through"; enlarge the next heading | **Not present** | That 4EP section does not exist here. ETR's process section ("Know what happens before the bathroom comes out") is useful, has a consistent H2 and stays. #193 only removes its decorative scroll-drawn line animation. |
| 15 | Rework visual hierarchy and keep title sizes consistent | **Already met; remaining work already queued** | ETR uses the DESIGN.md clamp scale and D-139/D-174 hierarchy. The remaining cross-template button/card role count is #188 (waiting); not duplicated. |
| 16 | Remove "What Does a Fresh Coat Change?" | **Not present** | No such section; do not invent a removal. |
| 17 | Gallery: infinite marquee instead of glass pane | **Not present** | See #4. No glass effect; no new marquee added. |
| 18 | Reviews: remove the thick gradient outline | **Not present** | See #5. |
| 19 | Remove "What salt air does to paint, and what we do first" | **Not present** | No such section; do not invent a removal. |
| 20 | Make hover animations smoother | **Already met** | Hover states are CSS transform/colour transitions on shared token durations and only on fine pointers. No cursor/scroll hover exists after #190/#193; no new motion was added. |
| 21 | Fix "Painting guides & resources" title and add blog images | **Already met / not a defect** | ETR's title is "Bathroom Renovation Advice, Sydney" with H1 "Bathroom renovation guides for Sydney homeowners". 76 guides carry curated in-body project evidence and the mobile index has four topic photos; no evidenced per-post cover exists for all 83, so adding 83 fills would be filler. #186 owns the reading-path presentation; no duplicate issue. |
| 22 | Rework individual pages for obvious mistakes | **No concrete defect supplied** | Apply only evidenced issues. #187/#188 and the live #183 tracker remain the current route-level queue; a vague rewrite is not filed. |

## New work and lanes

| Issue | Title | Lane | Batch |
|---|---|---|---|
| #189 | Owner review tracker | `design` | milestone 17 |
| #190 | Remove the cursor lens from the home Then/Now section | `lane:deepseek` | same |
| #191 | Remove visible em dashes from site copy and responses | `lane:deepseek` | same |
| #192 | Cut the home hero to two actions and remove the room picker | `lane:deepseek` | same |
| #193 | Stop the rotating hero word and scroll-drawn process line | `lane:deepseek` | same |

Related, not duplicated: #183 (9.5 batch tracker), #187 (waiting image fitting),
#188 (waiting button/card role consolidation), #176/#177 (live deployment health).
The accepted/rejected verdicts are also recorded in `DECISIONS.md` D-212.

## Evidence and acceptance

The batch branch is `design/owner-review-2026-12-22`. Every issue requires rendered evidence
at 390×844 and 1440×900, the native visual gate, and an independent 9.5/10 review before
closure. The triage does not authorise removing core licence, waterproofing, insurance or
warranty facts, and does not authorise deleting pre-session files. The XRayLens files and
`HomeEnquiryStarter.tsx` are retained unused on disk; only their use was removed.

**Independent review:** PASS at code revision `e984a90`. Reviewer `reviewer-189` checked
7 affected route classes × 390×844 and 1440×900; all 14 rows score 9.5 on all eight criteria,
with no blockers. Evidence: `docs/evidence/2026-12-22-owner-review/review.json` and
`.impeccable/critique/2026-12-22-owner-review.md`.
