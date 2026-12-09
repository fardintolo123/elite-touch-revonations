# IMAGE_INVENTORY.md — ETR photo & graphic audit

**Purpose.** The Detect → Inventory → Verify → Flag record for every image currently sitting in
`ETR images/`, `ETR images and reviews/`, and the repo root, per the image workflow in
[PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md) K5 (standing rule D-36 in [DECISIONS.md](../DECISIONS.md)).

**Status:** inventory, provenance review and consent are complete for the original 33 images (plus
the former repo-root logo); see D-37–D-39. The site and asset pipeline now exist, but these original
project images still have no reliable suburb/project attribution. They remain an unused source pool:
shortlist and approve each intended use, describe only what the photograph shows, and never infer a
location or case-study match. Flags 3, 5 and 6 remain standing production notes.

---

## Third batch — "etr new images" (2026-12-07)

Owner-supplied folder `D:\downloads\etr new images` — **72 files, 1,391 MB**: 61 phone photos
(4000×3000 JPEG) and **11 MP4 videos** (47–169 MB each), in five suburb-named folders. There are
**no Project Info documents** for this batch, unlike the 2026-08-25 one.

| Folder | Photos | Videos | Dates |
|---|---:|---:|---|
| `Ryde Bath renovation` | 10 | 1 | 2025-08-04 |
| `Ryde Bathroom renovation 2` | 12 | 1 | 2025-08-04 |
| `Ensuite Ryde` | 3 | 2 | 2025-08-04 |
| `Putney Bathroom renovation` | 17 | 4 | 2026-06-13 → 2026-09-13 |
| `Master ensuite Thornleigh` | 22 | 4 | 2026-06-18 → 2026-09-26 |

**Shipped: 4 projects, 11 photographs** — `bathroom-ryde`, `bathroom-putney`,
`ensuite-thornleigh`, `ensuite-ryde`. Every published image was opened individually before its alt
text was written (D-36 step 9).

**Flags — read these before reusing anything from this folder**

1. **People appear in some photos.** The photographer is reflected in the mirror in
   `Ryde Bathroom renovation 2/20250804_175542.jpg`, and a person is in frame in
   `Putney Bathroom renovation/20260913_155737.jpg`. Neither was published. Every image that ships
   must be one someone has actually looked at.
2. **All sources are portrait phone photos; the gallery tiles are 4:3 landscape.** Publishing the
   raw files put the tile crop at **2.0 against a 0.55–1.8 budget** and failed `npm run check:visual`.
   They are converted with a deliberate 4:3 crop (long edge 1400, quality 82). **The crop anchor
   matters:** sharp's `attention` strategy kept the ceiling and sliced off the vanity, so room shots
   crop low (`position: south`) and detail shots stay centred (`centre`). Alt text describes the
   cropped photograph, not the original frame.
3. **A stale image cache hides a re-crop.** Next caches optimised variants by URL, so re-writing a
   file under the same name keeps serving the old crop. Clear `.next/cache/images` before trusting
   `check:visual` after a re-conversion.
4. **The 11 videos are not published.** They are 1.28 GB of the 1.39 GB total; the site has no video
   pipeline, and shipping them would break the performance budget. Held pending an owner decision.
5. **No budgets, durations or scope documents exist for these three jobs**, so the project pages carry
   no price, no weeks on site and no story — only what the photographs show and the year the
   photograph was taken (`completedByYear`).
6. **The three Ryde folders were all shot on 2025-08-04 between 17:55 and 18:08.** They may be three
   rooms in one home rather than three separate jobs; the folder names are the only evidence and they
   say three. The copy therefore never claims separate customers, and `Ryde Bathroom renovation 2` and
   `Ensuite Ryde` were **not** published in this pass.

**Still held from this folder:** `Ryde Bathroom renovation 2` and all 11 videos. `Ensuite Ryde`
shipped on 2026-12-07 as `ensuite-ryde` — all three of its photos were clean.

`Ryde Bathroom renovation 2` is held because **the photographer is reflected in the mirror** in every
file inspected: `20250804_175542.jpg` and `20250804_175704.jpg` show him plainly, and
`20250804_180009.jpg` shows a fainter reflection in the shower glass. The vanity wall is the subject
of this folder, so cropping the mirror out would leave a detail shot rather than a room. It needs
either a re-shoot without the reflection or an owner decision to publish a cropped detail. Do not
publish the mirror shots.

**Title trap for future project entries:** the gallery title fallback is `<suburb> Bathroom Project`
whenever the suburb has a published Tier-1 page. An ensuite or laundry project in such a suburb gets
the wrong noun and a duplicate title unless it sets `metaTitle`. `ensuite-ryde` does.
---

## Second batch — "Projects Before & After (1)" (2026-08-25)

A separate, later-supplied folder — 9 named projects, 38 photos, each with a written Project Info doc
(budget, timeframe, scope of works, outcome). ⚠️ **The folder has moved:** it was recorded at
`C:\Users\Administrator\Downloads\Projects Before & After (1)\` and now lives at
`D:\downloads\Projects Before & After (1)\` (90 files, 35.5 MB when re-read on 2026-11-28). Full
triage is preserved in
the 2026-09-05 project-photo intake record (consolidated; see [session-history/README.md](../session-history/README.md));
decisions in [DECISIONS.md](../DECISIONS.md) §3j (D-99–D-103); open items in
[PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md) K14.

**Status: consent confirmed by the user 2026-08-25 and re-confirmed 2026-11-28. Detect → Inventory →
Verify → Flag → Approve → Add to repo → Commit → asset URL → alt text all complete for 6 of the 9
projects** — Balmain, Gladesville, Little Bay, Hunters Hill, The Rocks, and Artarmon (bathroom +
ensuite). 30 photos converted to WebP (≤1400 px, quality 82) into
`public/images/projects/{slug}/`, each individually viewed before its alt text was written, and added
to `lib/projects.ts`. Live at `/gallery/{slug}/` once built and deployed.

**3 of the 9 remain held, not published:**
- **Enmore, and the "North Ryde" laundry project** — both are standalone laundry renovations, no
  bathroom involved. D-01/D-45 don't currently permit a standalone laundry service claim (D-101).
- **The "Mosman" folder (doc says Drummoyne) and the "North Ryde" folder (doc says North Sydney)**
  — folder name and the project's own document disagree on the suburb, and the user could not
  resolve either. Not published under either label pending confirmation (D-102). (Note: the
  "North Ryde" laundry project is blocked on both grounds.)

**Do not re-open the two location questions without new evidence.** D-102 records that the owner was
asked directly and did not know; they were asked again on 2026-11-28 and gave the same answer.
Re-reading this folder rediscovers the same conflict every time, because the folder name and the
project's own document are the only two sources and they contradict each other. It is settled as
*unknown, therefore held*. What would actually resolve it: the job file or invoice for that address,
the customer's own confirmation, or the original files' photo metadata. Nothing weaker than that.

**Dormant assets left in the repo:** `public/images/projects/mosman-bathroom-ensuite/` holds four
converted WebP files (`before-ensuite`, `ensuite-vanity-wide`, `main-bathroom-detail`,
`main-bathroom-vanity-wide`) from the held "Mosman" project. No page, data file or component
references them, so they are served but unlinked. They are kept rather than deleted so a future
decision can publish without re-converting — but the path itself says **Mosman**, so if the true
location turns out to be Drummoyne, that folder must be renamed in the same change as any
`lib/projects.ts` entry, or the public URL will carry the wrong suburb.

**This is a different source folder from the 33/34 files above** — do not conflate the two
inventories.

---

## Flags — resolved and standing

1. ✅ **RESOLVED 2026-08-17.** The "Kieran C" testimonial is a genuine 19th review — owner-confirmed.
   Added verbatim to `Customer Reviews.md`; review count updated to 19 across `CLAUDE.md`,
   `DECISIONS.md` (D-03), `PROJECT_CONTEXT.md` and `docs/SEO_CONTENT_GUIDE.md`.
2. ✅ **RESOLVED 2026-08-17.** Farah Dawood is a genuine third principal (Architectural Designer) —
   owner-confirmed. Recorded as D-37 and added to the family/principals fact in `CLAUDE.md` and
   `PROJECT_CONTEXT.md`.
3. **Standing note, not a blocker.** The Peta Grund and Ken Chen graphics still don't match
   `Customer Reviews.md` word-for-word (Peta Grund's graphic drops "with the" before "tiling"; Ken
   Chen's adds "in" before "renovating"). D-03 requires verbatim reproduction — **if either review is
   ever used, copy the text from `Customer Reviews.md`, never from the graphic.**
4. ✅ **RESOLVED 2026-08-17.** All seven "___ Luxe" template graphics with no matching raw photo are
   confirmed genuine ETR project photography, not stock/licensed imagery — owner-confirmed. Recorded as
   D-38. Consent is confirmed, but they may be used only as unattributed project photography unless
   the owner supplies a reliable project/location mapping; each intended use still needs a fresh
   shortlist and accurate alt text (K5, O-4).
5. **Standing note, not a blocker.** Two before/after collages are genuine matched pairs (same window,
   same room) but the "after" side is a mid-construction shot, not a finished result — recessed lighting
   and boarding are in, but fixtures, vanities and final tiling are not. Fine to use as *progress*
   proof, but do not caption either "after" photo as a completed bathroom.
6. **A photographer's hand/phone is visible, reflected, in a couple of mirror shots** (raw files
   `7.40.12 AM.jpeg` and `7.40.12 AM (1).jpeg`). Not a consent problem, but crop or choose a different
   angle before using either on the site.
7. ✅ **RESOLVED.** The former repo-root `.jpg` was the ETR logo, not a project photo. Its processed
   brand assets now live in `public/brand/`, and the legal entity details are recorded in the business
   source of truth (D-79).

---

## `ETR images and reviews/` (14 files) — all pre-made marketing graphics, none are raw photos

| File | What it shows | Notes |
|---|---|---|
| `…7.37.02 AM.jpeg` | Testimonial card — **Peta Grund**, 5★ | Text drifts slightly from `Customer Reviews.md` — see Flag 3 |
| `…7.37.03 AM.jpeg` | Testimonial card — **Ken Chen**, 5★ | Text drifts slightly from `Customer Reviews.md` — see Flag 3 |
| `…7.37.03 AM (1).jpeg` | Testimonial card — **"Kieran C"**, 5★, praising Carrara marble tiling | Owner-confirmed and added to `Customer Reviews.md` (Flag 1). If quoted, copy from the Markdown source—not the graphic. |
| `…7.37.03 AM (2).jpeg` | "Welcome to Elite Touch" collage — 3 circular crops of finished bathrooms (grey-tile double vanity, light-timber double vanity, teal-tile tub) | Composite promo graphic, not a standalone photo |
| `…7.37.04 AM.jpeg` | Package pricing promo — Standard/Premium/Basic cards, each with a small finished-bathroom thumbnail | Repeats the package prices already in `PROJECT_CONTEXT.md` §2 — no new figures |
| `…7.37.04 AM (1).jpeg` | "Meet Our Family Team" graphic — Adam Dawood & Omar Dawood (Projects Managers), **Farah Dawood (Architectural Designer)** | **Undocumented third principal — see Flag 2** |
| `…7.37.05 AM.jpeg` | Before/after collage — stud-frame/insulation stage → grey-tiled small room mid-fitout (recessed lights in, fixtures not yet installed) | Genuine matched pair, same window; "after" is mid-construction — see Flag 5 |
| `…7.37.05 AM (1).jpeg` | Before/after collage — exposed brick + timber framing → finished grey-tiled powder room/ensuite (toilet, floating vanity, walk-in shower) | Genuine matched pair, same window; this "after" reads as finished |
| `…7.37.05 AM (2).jpeg` | "Golden Luxe" template — close crop, gold tapware + white vessel basin, blurred beige background | Generic ad caption; provenance unconfirmed — see Flag 4 |
| `…7.37.06 AM.jpeg` | "Green Luxe" template — green square-tile double vanity, twin mirrors, brass fixture | Generic ad caption; provenance unconfirmed — see Flag 4 |
| `…7.37.06 AM (1).jpeg` | "Modern Bespoke Luxe" template — twin oval backlit mirrors, timber double vanity, wall-hung toilet | **Matches raw files `7.40.13 AM (1)` / `7.40.13 AM (2)` — same room, confirmed ETR job** |
| `…7.37.06 AM (2).jpeg` | "Monochromatic Luxe" template — round black-framed mirrors, white square vessel basins, subway tile | Generic ad caption; provenance unconfirmed — see Flag 4 |
| `…7.37.07 AM.jpeg` | "Pink Luxe" template — pink vertical tile shower, gold rain shower, tiled niche | **Matches raw file `7.40.18 AM.jpeg` — same room, confirmed ETR job** |
| `…7.37.07 AM (1).jpeg` | "Seaside Luxe" template — teal vertical tile shower recess, black handheld shower, round mirror | **Matches raw files `7.40.13 AM (1)` and `7.40.18 AM (1)` — same room, confirmed ETR job** |

Plus three more CTA/promo graphics embedded in the raw folder (see below — `7.40.14 AM`, `7.40.15 AM`,
`7.40.15 AM (1)`, `7.40.16 AM (1)`) that carry the same "Transform your bathroom today!" ad treatment.

---

## `ETR images/` (19 files) — mostly raw finished-room photos, a few templated promo graphics

| File | Type | What it shows | Notes |
|---|---|---|---|
| `7.39.33 AM.jpeg` | Raw photo | Ribbed white tile walls, skylight, gold tapware, round vessel basin on floating timber vanity, wall-hung toilet, frameless shower, tiled niche | No ETR watermark; distinct room, no match found elsewhere in the set |
| `7.40.11 AM.jpeg` | Raw photo | Tan/beige terrazzo-look tile floor + half-wall, frameless glass divider, chrome fixtures, round mirror, ribbed white vanity | No ETR watermark; tones echo "Golden Luxe" but not a confirmed match |
| `7.40.12 AM.jpeg` | Raw photo | White hexagon marble-look tile, black-framed mirror/shelf cabinet, twin white vessel basins on dark green vanity, black tapware | Photographer's hand/phone visible in mirror — see Flag 6 |
| `7.40.12 AM (1).jpeg` | Raw photo, ETR-watermarked | Twin oval backlit mirrors, twin white vessel basins, light timber vanity | Same room as `7.40.13 AM.jpeg`; faint hand/phone reflection — see Flag 6 |
| `7.40.13 AM.jpeg` | Raw photo, ETR-watermarked | Same room as above, angle toward toilet + shower (screen still masking-taped) | Same job as `7.40.12 AM (1).jpeg` |
| `7.40.13 AM (1).jpeg` | Raw photo | Teal vertical tile, round mirror, black tap, honey-timber vanity, tiled bath surround with niche | **Matches the "Seaside Luxe" and "Seablue Luxe" templates, and `7.40.18 AM (1)` — same room** |
| `7.40.13 AM (2).jpeg` | Template graphic — "Seablue Luxe / Seablue Style" | Close crop of the same shower recess as `7.40.13 AM (1).jpeg`, colour-boosted | Confirmed ETR job (see above) |
| `7.40.14 AM.jpeg` | Template graphic — "Transform your bathroom today!" | Travertine-look tile, twin round mirrors, oak vanity with folded towels, roses in a vase | Distinct room, no raw-photo match found in this set |
| `7.40.14 AM (1).jpeg` | Template graphic — "Modern Bespoke" | Close crop, dark grey polished-concrete-look shower, black fittings | No confirmed match to another photo |
| `7.40.14 AM (2).jpeg` | Template graphic — "Modern Bespoke" | Freestanding bath, beige stone-look tile, small pedestal vanity | Palette loosely resembles `7.40.16 AM (1).jpeg`; not confirmed as the same job |
| `7.40.15 AM.jpeg` | Template graphic — "Transform Your Bathroom Today!" | Charcoal stone tile, twin round LED mirrors, black oval vessel basins, white vanity | Distinct room, no match found |
| `7.40.15 AM (1).jpeg` | Template graphic — "Dream of a luxury bathroom? Visit Our Lookbook!" | Pale-blue herringbone tile, brushed-gold fixtures, navy vanity, styled robe/towel | Most heavily "editorial" image in the set — provenance unconfirmed, see Flag 4 |
| `7.40.16 AM.jpeg` | Raw photo | Warm-grey stone tile bath surround, wall-mounted grab rail near tub, black vessel basin, floating vanity | Accessibility grab rail is notable; no ETR watermark; distinct room |
| `7.40.16 AM (1).jpeg` | Template graphic — "Modern Bespoke" | Light stone-tile ensuite, freestanding tub, small vessel basin on slim vanity | Loosely resembles `7.40.14 AM (2).jpeg`; not confirmed same job |
| `7.40.16 AM (2).jpeg` | Raw photo | Freestanding oval tub in front of a bay window with tree views, dark timber-tone tile, round backlit mirror | No ETR watermark; distinctive bay window, no match elsewhere |
| `7.40.17 AM.jpeg` | Raw photo | Twin oval backlit mirrors, wood vanity, taupe stone-look tile, black tapware, plantation shutters | No ETR watermark; distinct from `7.40.17 AM (1).jpeg` despite similar mirror style — different tile/basin colour |
| `7.40.17 AM (1).jpeg` | Raw photo | Twin oval backlit mirrors (darker grey-marble tile), black round vessel basins, toilet + tub visible | No ETR watermark; genuinely uncertain whether this is the same job as `7.40.17 AM.jpeg` — flag if either is shortlisted for use |
| `7.40.18 AM.jpeg` | Raw photo | Pink vertical tile shower, gold rain shower + handheld, tiled niche with amber bottles | **Matches "Pink Luxe" template — same room, confirmed ETR job** |
| `7.40.18 AM (1).jpeg` | Raw photo | Teal vertical tile, full-room angle including tub | Same room as `7.40.13 AM (1).jpeg` — near-duplicate crop |

---

## Repo root (1 file)

| File | What it shows | Notes |
|---|---|---|
| `e8a4cc58-d775-486b-9222-c040657c82df.jpg` | **ETR logo** — line-art wordmark on white, "Elite Touch Renovations Pty Ltd" | Not a project photo. Reveals the full legal entity name — see Flag 7. Route to a brand/logo asset location once one exists, not the project-photo folder |

---

## What's confirmed vs. still open

**Confirmed genuine ETR project photography (owner-confirmed 2026-08-17, D-38 — safe to shortlist once
consent and case-study mapping land):**
- All 19 raw photos and 14 template graphics in both folders, including the seven "___ Luxe" templates
  with no raw-photo match.
- Specific same-room groupings identified: the "oval mirror / light timber vanity" ensuite
  (`7.40.12 AM (1)`, `7.40.13 AM`, "Modern Bespoke Luxe" template); the teal vertical-tile bathroom
  (`7.40.13 AM (1)`, `7.40.18 AM (1)`, "Seaside Luxe" + "Seablue Luxe" templates); the pink
  vertical-tile shower (`7.40.18 AM`, "Pink Luxe" template); both before/after collages (progress-stage
  use only, per Flag 5).

**Resolved 2026-08-17 — consent.** The owner confirmed he has customer consent to publish every photo
in this inventory (D-39, resolves K6).

**Still open, and likely to stay open — no suburb or project mapping exists or is coming:**
- The owner does not know which suburb, street, or project any individual photo belongs to, and none
  of the three documented case studies (The Rocks, Hunters Hill, Artarmon) can be matched to a specific
  photo here. **Do not invent, infer, or guess an attribution** — per D-06, these are unattributed and
  must stay that way unless the owner later supplies the detail. Use them as general "our work" / gallery
  photography, not as evidence for a specific case-study page.
- Whether the seven "Luxe" template graphics with no raw-photo match are genuine ETR jobs or licensed
  stock/content-pack imagery (Flag 4).
- Where approved assets will physically live in the repo (K9) — blocked on the stack/hosting choice (K3).

**Approve has not happened for any file.** No image from this inventory should be added to the repo,
committed, or referenced by URL until the owner has answered Flags 1, 2 and 4 at minimum.
