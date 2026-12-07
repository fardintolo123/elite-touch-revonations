/**
 * Photographed projects.
 *
 * PROVENANCE: 30 photographs supplied by the owner in a `Gallery/` folder on
 * 2026-08-19, organised into five named, suburb-identified projects, each with
 * a written description. 23 are used here.
 *
 * This CLOSES the long-standing blocker in DECISIONS.md O-4 / D-39 — that
 * "neither the owner nor the repo knows which suburb or project any individual
 * photo belongs to". These photos arrived already attributed, so unlike the
 * earlier 33 they CAN carry a suburb.
 *
 * ⚠️ D-36 / PROJECT_CONTEXT.md §4.9 — ALT TEXT RULES, and they are not optional:
 *   - Alt text describes THE PHOTOGRAPH. Not the page topic, not the target
 *     keyword, not the marketing description of the project.
 *   - Every `alt` below was written after actually looking at the image.
 *   - Where the owner's written description disagreed with the photograph, the
 *     PHOTOGRAPH wins. (Example: the Hornsby description says "a black
 *     countertop"; the photos clearly show a WHITE stone top on a black gloss
 *     cabinet. The alt text says what is there.)
 *   - Nothing here is labelled "before" or "after" — no matched pairs were
 *     supplied, and inventing one would breach D-06.
 *
 * `blurb` is the owner's own description, lightly trimmed. `blurb` is marketing
 * copy; `alt` is a factual description. Do not swap their jobs.
 *
 * SECOND BATCH (2026-08-25): 6 more projects — Balmain, Gladesville, Little
 * Bay, Hunters Hill, The Rocks, Artarmon (bathroom + ensuite) — added from a
 * separate "Projects Before & After (1)" folder, each with its own written
 * Project Info document and a genuine matched before/after photo pair
 * (consent confirmed by the user 2026-08-25). Full intake triage is preserved in the
 * 2026-09-05 project-photo intake record (consolidated; recover it from git history).
 * Three projects from that same folder were held back at the time. Two of them shipped on 2026-12-02
 * (#154): Enmore laundry and Drummoyne bathroom + ensuite — the owner approved them, and standalone
 * laundry is a service page now, so the old scope objection no longer applied. The third ("North Ryde" /
 * "North Sydney") is still held on a location conflict. See PROJECT_CONTEXT.md K14. The `before.webp` in
 * each of these six IS labelled as the pre-renovation state, because the source folder supplied genuine
 * matched pairs — unlike the first batch above, where no pairing was evidenced (D-06).
 */

export type ProjectImage = {
  /** Public asset URL. Never a filesystem path (D-36 step 8). */
  src: string
  /** Describes the photograph itself. See the rules above. */
  alt: string
  width: number
  height: number
}

export type Project = {
  slug: string
  /** Suburb as the owner supplied it. */
  suburb: string
  name: string
  /**
   * `<title>` tag override (tech-audit M-5). Optional: when absent, the page
   * derives its title from `name` and publication context. Set it when the
   * template tail would exceed the 60-char SERP guide or when a project page
   * needs to be distinguished from a dedicated commercial service page. The
   * H1, breadcrumb schema and `/gallery/` card keep using `name`; only the
   * `<title>` changes.
   */
  metaTitle?: string
  /** Which of the four services this job was. */
  service: string
  /** Last meaningful content review for the project page and sitemap lastmod. */
  updated: string
  /**
   * Latest evidenced completion year. Exact calendar completion dates are not recorded in the repo, so
   * page copy says "Completed by {year}". Optional: when the source states only a timeframe in weeks and
   * no year, it is omitted rather than invented (D-06, #154).
   */
  completedByYear?: number
  /**
   * Optional owner-supplied historical project budget. Keep the original
   * qualifier (for example, "about") and never infer a range or package tier.
   */
  priceRange?: string
  /** Optional owner-supplied time on site in weeks. */
  weeksOnSite?: number
  blurb: string
  /**
   * SERP meta description (<=155 chars). Optional: when absent, the page falls
   * back to the `blurb` trimmed at a word boundary. `blurb` is the visible lead
   * paragraph and the `/gallery/` card text and is NEVER shortened for display;
   * this field exists only so the `<meta name="description">` / `og:description`
   * do not truncate (issue #39 / audit M-3). Every fact here must still trace to
   * the `blurb` / `story` above or an owner source (D-06).
   */
  metaDescription?: string
  /** Owner-supplied project notes, condensed into one mini case-study paragraph. */
  story?: string
  images: readonly ProjectImage[]
}

const DIR = '/images/projects'

export const projects: readonly Project[] = [
  {
    slug: 'artarmon-bathroom',
    suburb: 'Artarmon',
    name: 'Artarmon bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-09-14',
    completedByYear: 2026,
    blurb:
      'Brushed gold taps and warm, sandy tiles give the room a rich, easy feel. A freestanding bath sits at the centre, calm and simple, and a wall-hung vanity keeps the floor clear and the room open.',
    metaDescription:
      'Artarmon bathroom renovation with brushed gold tapware, warm sandy stone-look tiles, a central freestanding bath and a wall-hung vanity.',
    story:
      "The design focuses on warm sandy-toned floor and wall tiles, brushed gold fixtures and a freestanding bath as the room's calm centrepiece. The wall-hung vanity was used for storage without crowding the floor, and the lighting was kept soft so the gold, timber and stone textures feel balanced.",
    images: [
      {
        src: `${DIR}/artarmon-bathroom/full-room-shower-toilet.webp`,
        alt: 'Bathroom in sandy beige stone-look tiles, with a walk-in shower behind a gold-trimmed glass screen, wall-hung toilet, gold flush plate and timber shelves in a white tiled recess.',
        width: 1348,
        height: 995,
      },
      {
        src: `${DIR}/artarmon-bathroom/freestanding-bath-window.webp`,
        alt: 'White freestanding oval bath beneath a long horizontal window, with a gold wall-mounted bath spout, beige stone-look floor and wall tiles, and a wall-hung toilet with timber shelves to the right.',
        width: 1349,
        height: 996,
      },
      {
        src: `${DIR}/artarmon-bathroom/vanity-round-mirror.webp`,
        alt: 'Dark teal wall-hung vanity with two drawers and long gold handles, a white round vessel basin, gold wall-mounted mixer, and a large round gold-framed mirror above.',
        width: 1341,
        height: 997,
      },
      {
        src: `${DIR}/artarmon-bathroom/basin-gold-tapware.webp`,
        alt: 'Overhead view of a white round vessel basin on a white benchtop, with a gold wall-mounted spout and mixer and a gold pop-up waste, against sandy beige tiles.',
        width: 1342,
        height: 974,
      },
      {
        src: `${DIR}/artarmon-bathroom/timber-shelves-niche.webp`,
        alt: 'Three staggered solid timber floating shelves mounted in a white-tiled recess, with a white textured pineapple-shaped vase on the lowest shelf.',
        width: 1331,
        height: 993,
      },
      {
        src: `${DIR}/artarmon-bathroom/shower-rail-handheld.webp`,
        alt: 'Gold shower rail with a handheld shower head and hose mounted on pale stone-look tiles, with a gold wall mixer and a tiled niche to the left.',
        width: 656,
        height: 1002,
      },
    ],
  },
  {
    slug: 'castle-hill-bathroom',
    suburb: 'Castle Hill',
    name: 'Castle Hill bathroom renovation',
    metaTitle: 'Castle Hill Bathroom Project',
    service: 'Bathroom renovation',
    updated: '2026-09-28',
    completedByYear: 2026,
    blurb:
      'A family bathroom in soft grey, crisp white and light wood, with brushed nickel taps. Large floor and wall tiles, a double vanity and a frameless glass shower keep the layout open.',
    metaDescription:
      'Project photos from a Castle Hill family bathroom in soft grey, crisp white and light wood, with brushed nickel taps and a frameless glass shower.',
    story:
      'A family bathroom, rebuilt around soft greys, crisp whites, light wood finishes and nickel tapware. Large-format tiles were used on the floors and walls to keep the space open, with a frameless glass shower completing the clean, uncluttered finish.',
    images: [
      {
        src: `${DIR}/castle-hill-bathroom/double-vanity-led-mirror.webp`,
        alt: 'Light oak wall-hung double vanity with white stone top, two round vessel basins, brushed nickel wall mixers and a wide LED backlit mirror.',
        width: 1127,
        height: 750,
      },
      {
        src: `${DIR}/castle-hill-bathroom/shower-toilet-heated-rail.webp`,
        alt: 'Frameless glass shower with rain head and handheld rail beside a white close-coupled toilet and stainless steel ladder heated towel rail.',
        width: 1129,
        height: 751,
      },
      {
        src: `${DIR}/castle-hill-bathroom/shower-rain-head.webp`,
        alt: 'Shower area with a brushed nickel rain head on a riser rail with a handheld shower, a frameless glass screen, and an obscured-glass window with two amber bottles on the sill.',
        width: 1127,
        height: 748,
      },
      {
        src: `${DIR}/castle-hill-bathroom/toilet-heated-towel-rail.webp`,
        alt: 'White close-coupled toilet beside a frameless shower screen, stainless steel ladder heated towel rail and light oak vanity with round basin.',
        width: 1127,
        height: 748,
      },
      {
        src: `${DIR}/castle-hill-bathroom/basin-nickel-tapware.webp`,
        alt: 'Angled close view of two round white vessel basins on a white benchtop, with brushed nickel wall-mounted spouts and mixers and an LED backlit mirror reflecting a heated towel rail.',
        width: 1130,
        height: 751,
      },
      {
        src: `${DIR}/castle-hill-bathroom/basin-detail.webp`,
        alt: 'Close-up of a round white vessel basin on a white benchtop with a brushed nickel wall-mounted spout and mixer against speckled stone-look tiles.',
        width: 493,
        height: 747,
      },
    ],
  },
  {
    slug: 'hornsby-bathroom',
    suburb: 'Hornsby',
    name: 'Hornsby bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-09-20',
    completedByYear: 2026,
    blurb:
      'Marble-style walls and black fittings create a clear contrast. A frameless shower and wall-hung vanity keep the floor open, with storage built into the vanity.',
    metaDescription:
      'Hornsby bathroom renovation in a bold black-and-white scheme: marble-look walls, black fittings, a frameless shower and a wall-hung vanity.',
    story:
      'This was a full change from an outdated bathroom to a black-and-white room with large white tiles, black fittings and hidden storage. The bathroom and ensuite were planned as a matched set, with the frameless shower, wall-hung vanity and dark towel rails carrying the same clean line through both spaces.',
    images: [
      {
        src: `${DIR}/hornsby-bathroom/vanity-marble-storage-tower.webp`,
        alt: 'Bathroom with white marble-look tiles, black gloss wall-hung vanity, white stone top, two rectangular basins, matte black wall mixers, LED mirror and tall black storage tower.',
        width: 1126,
        height: 748,
      },
      {
        src: `${DIR}/hornsby-bathroom/shower-bath-lit-niche.webp`,
        alt: 'Walk-in shower behind a black-framed glass screen, with black rain head, handheld shower, LED-lit niche and inset bath below a window.',
        width: 1125,
        height: 749,
      },
      {
        src: `${DIR}/hornsby-bathroom/twin-basins-led-mirror.webp`,
        alt: 'Two white rectangular vessel basins on a white stone top with matte black wall-mounted mixers, an LED backlit mirror above reflecting a window and greenery, and a black gloss cabinet to the right.',
        width: 1258,
        height: 745,
      },
      {
        src: `${DIR}/hornsby-bathroom/basin-black-tapware.webp`,
        alt: 'Close-up of a white rectangular vessel basin with a black pop-up waste and a matte black wall-mounted spout and mixer, against white marble-look tiling.',
        width: 1128,
        height: 745,
      },
    ],
  },
  {
    slug: 'hornsby-ensuite',
    suburb: 'Hornsby',
    name: 'Hornsby ensuite renovation',
    service: 'Ensuite renovation',
    updated: '2026-09-14',
    completedByYear: 2026,
    blurb:
      "This ensuite continues the same home's black-and-white look, so both rooms feel like one. A frameless shower and a wall-hung vanity keep the small room feeling open.",
    metaDescription:
      "Hornsby ensuite renovation matching the home's black-and-white bathroom, with a frameless shower and a wall-hung vanity to keep it open.",
    story:
      'The ensuite was written up as part of the same black-and-white design as the main bathroom, so the two rooms read as one. Large white tiles keep the small room bright, while black tapware, towel rails and the frameless shower give the compact space a clear edge.',
    images: [
      {
        src: `${DIR}/hornsby-ensuite/vanity-window-greenery.webp`,
        alt: 'Ensuite with white marble-look tiles, black gloss wall-hung vanity, two white vessel basins, matte black tapware, LED mirror, black towel rails and corner window.',
        width: 1125,
        height: 748,
      },
      {
        src: `${DIR}/hornsby-ensuite/towel-rails-shower.webp`,
        alt: 'Three black towel rails mounted on white marble-look tiling beside a frameless glass shower with a black rain head, handheld shower and black wall mixer.',
        width: 1119,
        height: 743,
      },
    ],
  },
  {
    slug: 'randwick-bathroom',
    suburb: 'Randwick',
    name: 'Randwick bathroom renovation',
    metaTitle: 'Randwick Bathroom Project',
    service: 'Bathroom renovation',
    updated: '2026-09-28',
    completedByYear: 2026,
    blurb:
      'A family bathroom in soft neutral tones with matte black fittings. A custom angled shower screen fits the room, while the wall-hung vanity keeps the floor clear and adds daily storage.',
    metaDescription:
      'Project photos from a Randwick family bathroom in soft neutral tones, with matte black fittings, a custom angled shower screen and wall-hung vanity.',
    story:
      'A neutral family bathroom, with matte black fittings and a custom angled shower screen as the main feature. The wall-hung vanity keeps the floor open while adding storage, and softer lighting was used to keep the room calm rather than stark.',
    images: [
      {
        src: `${DIR}/randwick-bathroom/shower-vanity-round-mirror.webp`,
        alt: 'Warm grey bathroom with an angled black-framed corner shower, black rain head, timber-look wall-hung vanity, white basin and round LED mirror.',
        width: 1130,
        height: 749,
      },
      {
        src: `${DIR}/randwick-bathroom/freestanding-bath-vanity.webp`,
        alt: 'White freestanding bath with a matte black wall-mounted spout beneath an obscured-glass window, next to a timber-look wall-hung vanity with a white basin, black tap and a round LED backlit mirror.',
        width: 1128,
        height: 750,
      },
      {
        src: `${DIR}/randwick-bathroom/shower-black-rail-niche.webp`,
        alt: 'Shower with a matte black square rain head and handheld shower on a riser rail, a black wall mixer, and a black-trimmed recessed niche holding two pale bottles, against warm grey stone-look tiles.',
        width: 497,
        height: 749,
      },
      {
        src: `${DIR}/randwick-bathroom/basin-black-tap-detail.webp`,
        alt: 'Close-up of a matte black basin mixer on a white rectangular basin, with a lit white candle beside it and the lower edge of a round mirror above.',
        width: 496,
        height: 750,
      },
    ],
  },
  {
    slug: 'balmain-bathroom',
    suburb: 'Balmain',
    name: 'Balmain bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-10-29',
    completedByYear: 2026,
    priceRange: 'about $30,000',
    weeksOnSite: 3,
    blurb:
      'A concrete-look bathroom with warm, timber-look floors for contrast. A custom vanity and matching tall cabinet add storage, and the built-in bath stays part of the layout.',
    metaDescription:
      'Balmain bathroom renovation pairing concrete-look walls with warm timber-look floors, a custom vanity, a matching tall cabinet and a bath.',
    story:
      'This full bathroom renovation ran for three weeks on a budget of about $30,000. The work paired full-height concrete-look porcelain wall tiles with timber-look floor tiles, a custom vanity, a matching tall cabinet and a bath. The main challenge was making the custom storage cabinet match the vanity cleanly.',
    images: [
      {
        src: `${DIR}/balmain-bathroom/vanity-bath-window.webp`,
        alt: 'Bathroom with grey concrete-look wall tiles, timber-look floor tiles, dark timber wall-hung vanity, white top, chrome tap, wall-hung toilet and built-in bath.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/balmain-bathroom/vanity-storage-cabinet.webp`,
        alt: 'Dark timber tall storage cabinet beside a matching wall-hung vanity with a white top and chrome tap, a wall-hung toilet, and a window set into grey concrete-look wall tiles.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/balmain-bathroom/freestanding-bath-towel-rail.webp`,
        alt: 'White built-in bath below a window, with a chrome wall-mounted mixer, grey concrete-look tiles, timber-look floor, and a ladder-style towel rail holding two dark grey towels.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/balmain-bathroom/before.webp`,
        alt: 'Black-and-white before photo showing cream wall tiles, dark patterned floor tiles, a built-in bath with chrome taps and a white vanity beside the toilet.',
        width: 873,
        height: 508,
      },
    ],
  },
  {
    slug: 'gladesville-bathroom',
    suburb: 'Gladesville',
    name: 'Gladesville bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-10-29',
    completedByYear: 2026,
    priceRange: 'about $26,000',
    weeksOnSite: 3,
    blurb:
      'A crisp white bathroom in classic subway tiles. A frameless glass shower and a floating vanity keep the floor clear and the room bright.',
    story:
      'This full bathroom renovation ran for three weeks on a budget of about $26,000. The scope included a full strip-out, waterproofing, white subway wall tiling, floor tiling, a new shower, custom vanity storage and upgraded plumbing and electrical work. The challenge was tiling around the existing bath so the finish still looked seamless.',
    images: [
      {
        src: `${DIR}/gladesville-bathroom/full-room-toilet-tub-vanity.webp`,
        alt: 'White subway-tile bathroom with frameless glass shower screen, wall-hung toilet, built-in bath below patterned blinds and white vanity with chrome tap.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/gladesville-bathroom/shower-niche-detail.webp`,
        alt: 'Corner of a frameless glass shower with a chrome rail shower and handheld head, a recessed tiled niche holding a dark bottle, and white subway tile walls.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/gladesville-bathroom/tub-vanity-window-plant.webp`,
        alt: 'White built-in bath below a window with patterned blinds, a potted plant with red flowers on the tiled ledge, and the edge of a white vanity with a chrome tap.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/gladesville-bathroom/tub-vanity-mirror.webp`,
        alt: 'White built-in bath and a white vanity with a chrome tap, reflected in a wall mirror, with white subway tile walls and a window with patterned blinds.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/gladesville-bathroom/before.webp`,
        alt: 'Black-and-white photograph of the bathroom before renovation, showing small dotted-pattern wall tiles with a black trim border, black floor tiles, a glass shower screen, and a wall-hung toilet.',
        width: 887,
        height: 508,
      },
    ],
  },
  {
    slug: 'little-bay-bathroom',
    suburb: 'Little Bay',
    name: 'Little Bay bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-10-29',
    completedByYear: 2026,
    priceRange: 'about $32,000',
    weeksOnSite: 4,
    blurb:
      'A bright white bathroom with a bold turquoise basin and a freestanding bath. Timber shutters and a frameless shower keep the room feeling open.',
    story:
      'This full bathroom renovation ran for four weeks on a budget of about $32,000. The work included demolition, waterproofing, plumbing and electrical upgrades, wall and floor tiling, a new shower, custom vanity, toilet, lighting and bespoke bathroom sinks. The key constraint was limited space, so the layout had to work hard without losing daily function.',
    images: [
      {
        src: `${DIR}/little-bay-bathroom/shower-vanity-tub-wide.webp`,
        alt: 'White bathroom with large-format tiles, a frameless glass shower with a rain head, a floating vanity with a turquoise vessel basin, and a freestanding bath below timber plantation shutters.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/little-bay-bathroom/vanity-blue-basin-shower.webp`,
        alt: 'Floating white vanity with a turquoise vessel basin and a chrome wall-mounted tap, folded blue towels on the open shelf below, beside a frameless glass shower with a tiled niche.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/little-bay-bathroom/freestanding-tub-towel-rail.webp`,
        alt: 'White freestanding bath below timber plantation shutters, with a ladder-style heated towel rail holding a teal towel on the tiled wall beside it.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/little-bay-bathroom/shower-niche-bottles.webp`,
        alt: 'Recessed tiled shower niche with a patterned grey feature tile, holding two turquoise pump-bottle toiletries.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/little-bay-bathroom/blue-basin-tap-detail.webp`,
        alt: 'Close-up of a turquoise glass vessel basin with a chrome wall-mounted spout, a white orchid and a shell-shaped dish on the vanity beside it.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/little-bay-bathroom/shower-vanity-mirror-wide.webp`,
        alt: 'Frameless glass shower with a rain head and tiled niche, beside a wide mirrored cabinet, a floating vanity with a turquoise vessel basin, and timber plantation shutters reflected in the mirror.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/little-bay-bathroom/vanity-toilet-doorway.webp`,
        alt: 'Floating white vanity with a turquoise vessel basin, a close-coupled toilet beside a woven storage basket, a wall-mounted heated towel rail, and an open door leading to an adjoining bedroom.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/little-bay-bathroom/before.webp`,
        alt: 'Black-and-white photograph of the original vanity before renovation, cluttered with toiletries and a tray on a curved laminate benchtop, with an oval mirror above.',
        width: 874,
        height: 601,
      },
    ],
  },
  {
    slug: 'hunters-hill-bathroom',
    suburb: 'Hunters Hill',
    name: 'Hunters Hill bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-10-29',
    completedByYear: 2026,
    priceRange: 'about $45,000',
    weeksOnSite: 4,
    blurb:
      'Full-height marble-look tiles, a double vanity and a freestanding bath beneath timber shutters. Matte black fittings create contrast across the bath, basins and shower.',
    metaDescription:
      'Hunters Hill bathroom renovation with full-height marble-look tiles, a double vanity, a freestanding bath under timber shutters and black fittings.',
    story:
      'This full bathroom renovation ran for four weeks on a budget of about $45,000. The scope included full-height marble tiling, a freestanding bath, custom double vanity, integrated basins, frameless shower screen, matte black tapware and a heated towel rail. The detailed part was hand-cutting the marble cleanly around fixtures, corners and fittings.',
    images: [
      {
        src: `${DIR}/hunters-hill-bathroom/freestanding-bath-shutters.webp`,
        alt: 'White freestanding bath beneath timber plantation shutters, with marble-look wall tiles, matte black ladder towel rail and frameless glass shower edge.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/hunters-hill-bathroom/double-vanity-marble.webp`,
        alt: 'Double vanity with two rectangular basins on a white stone top, matte black wall-mounted mixers, a wide mirrored cabinet, and full-height white marble-look wall tiles.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/hunters-hill-bathroom/tapware-detail.webp`,
        alt: 'Close-up of a matte black bath spout and mixer on white marble-look tiling, beside a potted rubber plant.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/hunters-hill-bathroom/vanity-shutters-shower-wide.webp`,
        alt: 'Double vanity with matte black tapware and a round LED mirror reflecting a frameless glass shower, beside a freestanding bath below timber plantation shutters looking onto greenery.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/hunters-hill-bathroom/shower-head-detail.webp`,
        alt: 'Close-up of a matte black loop-handle handheld shower head on a rail, mounted on a frameless glass shower screen.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/hunters-hill-bathroom/before.webp`,
        alt: 'Black-and-white photograph of the bathroom before renovation, showing a dated built-in bath with two chrome taps and a tiled surround, viewed through a window with venetian blinds.',
        width: 876,
        height: 602,
      },
    ],
  },
  {
    slug: 'the-rocks-bathroom',
    suburb: 'The Rocks',
    name: 'The Rocks heritage bathroom renovation',
    // `name` + tail = 64 chars; drop "heritage" for the <title> only — the H1
    // and the "About this project" copy keep it (tech-audit M-5).
    metaTitle: 'The Rocks bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-10-29',
    completedByYear: 2026,
    priceRange: 'about $32,000',
    weeksOnSite: 4,
    blurb:
      'A bathroom in a heritage terrace, built around an original leadlight window. A freestanding bath, patterned floor tiles and a frameless shower bring a modern finish, but the house still feels like itself.',
    metaDescription:
      'Bathroom renovation in a heritage terrace in The Rocks, built around an original leadlight window, with a freestanding bath and a frameless shower.',
    story:
      'This full bathroom renovation ran for four weeks on a budget of about $32,000. The work combined large-format wall tiles, encaustic-look floor tiles, matte black fittings, a freestanding bath, a floating vanity and a frameless shower screen. The important constraint was protecting the original heritage window throughout the renovation.',
    images: [
      {
        src: `${DIR}/the-rocks-bathroom/shower-window-tub-wide.webp`,
        alt: 'Bathroom with frameless glass shower, patterned floor tiles, original leadlight window, colourful portrait artwork and white freestanding bath with black spout.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/the-rocks-bathroom/tub-vanity-black-door.webp`,
        alt: 'White freestanding bath with black wall spout, portrait artwork, round vessel basin on a black wall-hung vanity, sliding barn door and patterned floor tiles.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/the-rocks-bathroom/shower-handheld-detail.webp`,
        alt: 'Close-up of a matte black square rain head and handheld shower on a riser rail, mounted in a glass-walled shower.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/the-rocks-bathroom/before.webp`,
        alt: 'Black-and-white photograph of the bathroom before renovation, showing a chrome-framed shower screen and the same leadlight window with a floral motif above a pedestal vanity.',
        width: 872,
        height: 515,
      },
    ],
  },
  {
    slug: 'artarmon-bathroom-ensuite',
    suburb: 'Artarmon',
    name: 'Artarmon bathroom and ensuite renovation',
    // `name` + tail = 66 chars; drop the trailing "renovation" for the
    // <title> only — the H1 keeps the full name (tech-audit M-5).
    metaTitle: 'Artarmon bathroom and ensuite',
    service: 'Ensuite renovation',
    updated: '2026-10-29',
    completedByYear: 2026,
    priceRange: 'about $48,000',
    weeksOnSite: 4,
    blurb:
      'A bathroom and ensuite completed together with one finish schedule. Charcoal stone-look tiles, round LED mirrors, double vanities and frameless showers link the two rooms.',
    metaDescription:
      'Artarmon bathroom and ensuite renovation in charcoal stone-look tiles, with custom vanities, frameless showers and LED backlit mirrors.',
    story:
      'This bathroom and ensuite renovation ran for four weeks on a budget of about $48,000. The work used 600 x 600 full-height grey porcelain wall tiles, light grey porcelain floor tiles, custom vanities, integrated basins, frameless shower screens and LED backlit mirrors. The challenge was fitting the custom double vanity and oversized LED mirror within the project timeframe.',
    images: [
      {
        src: `${DIR}/artarmon-bathroom-ensuite/double-vanity-corner-window.webp`,
        alt: 'Grey stone-look bathroom with double vanity, two basins, matte black tapware, wall-hung toilet in a corner window nook, terracotta towel and frameless shower.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/artarmon-bathroom-ensuite/ensuite-vanity-mirror-shower.webp`,
        alt: 'Ensuite with a single vanity, a round mirror, chrome tapware, a wall-hung toilet behind a frameless glass shower screen, and a small window with a potted plant on the sill.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/artarmon-bathroom-ensuite/round-mirror-vanity-detail.webp`,
        alt: 'Round LED backlit mirror above a dark vanity with a potted plant, reflecting a doorway, set against charcoal stone-look tiles.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/artarmon-bathroom-ensuite/shower-niche-detail.webp`,
        alt: 'Chrome rail shower with a handheld head in a frameless glass shower, beside a recessed tiled niche holding two terracotta bottles.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/artarmon-bathroom-ensuite/vanity-taps-detail.webp`,
        alt: 'Close-up of a chrome basin tap on a dark vanity, with a terracotta towel, a reed diffuser and a potted plant beside a backlit mirror glowing warm light.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/artarmon-bathroom-ensuite/before.webp`,
        alt: 'Black-and-white photograph of the bathroom before renovation, showing a corner shower enclosure, a wall-hung toilet beneath a window, and a laminate vanity with a mirrored cabinet.',
        width: 867,
        height: 511,
      },
    ],
  },
  {
    slug: 'drummoyne-bathroom-ensuite',
    suburb: 'Drummoyne',
    name: 'Drummoyne bathroom and ensuite renovation',
    service: 'Bathroom renovation',
    updated: '2026-12-02',
    priceRange: 'about $48,000',
    weeksOnSite: 4,
    blurb:
      'Full-height marble-look tiles run through both rooms, with brushed brass tapware, natural oak joinery and a floating oak vanity. The main bathroom and the ensuite were renovated in one four-week program.',
    metaDescription:
      'Drummoyne bathroom and ensuite renovation with full-height marble-look tiles, brushed brass tapware, natural oak joinery and a floating oak vanity.',
    story:
      'The two rooms share one material language: full-height marble-look wall tiles, brushed brass fixtures and warm natural oak. The main bathroom pairs a floating oak vanity with a matching tall cabinet and a mirrored cabinet under a brass picture light; the ensuite carries the same oak and brass over a built-in bath behind a brass-framed screen. The work was hand-cut around corners, niches and fixtures, and the oak was matched across the joinery in both rooms.',
    images: [
      {
        src: `${DIR}/drummoyne-bathroom-ensuite/main-bathroom-oak-vanity.webp`,
        alt: 'Floating natural oak vanity with a white countertop and a mirrored cabinet above, a brass picture light over the mirror, a brass heated towel ladder to the left and a tall oak cabinet beside it, against full-height white marble-look tiles.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/drummoyne-bathroom-ensuite/ensuite-shower-bath.webp`,
        alt: 'Ensuite with a built-in white bath below a shower behind a brass-framed glass screen, a recessed niche in marble-look tiles, a brass heated towel ladder and an oak-topped vanity at the left.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/drummoyne-bathroom-ensuite/main-bathroom-marble-wall.webp`,
        alt: 'Recessed shower niche set into white marble-look wall tiles, with a brass wall mixer below it and the edge of a brass shower hose at the left.',
        width: 1180,
        height: 680,
      },
    ],
  },
  {
    slug: 'enmore-laundry',
    suburb: 'Enmore',
    name: 'Enmore laundry renovation',
    service: 'Laundry renovation',
    updated: '2026-12-02',
    priceRange: 'about $12,000',
    weeksOnSite: 2,
    blurb:
      'A narrow laundry turned into one working run: white cabinetry, a full-length stone benchtop with a stainless sink, and the washer and dryer built in under the bench. Timber-look floor tiles tie the room to the original timber door.',
    metaDescription:
      'Enmore laundry renovation with white cabinetry, a full-length stone benchtop and stainless sink, and the washer and dryer integrated under the bench.',
    story:
      'The room is long and narrow, so the layout became a single run down one wall: overhead cupboards above, a full-length benchtop and sink in the middle, and the washer and dryer integrated below. The floor was tiled in a timber-look tile chosen to match the original timber door, and the walls and cabinetry were kept white so the room reads bright from the garden doorway.',
    images: [
      {
        src: `${DIR}/enmore-laundry/laundry-bench-appliances.webp`,
        alt: 'Laundry with white overhead cupboards, a stone benchtop with a stainless sink and gooseneck tap, and a washer and dryer built in under the bench, with timber-look floor tiles and an open door to a garden.',
        width: 1180,
        height: 680,
      },
      {
        src: `${DIR}/enmore-laundry/laundry-sink-run.webp`,
        alt: 'Close view along a laundry benchtop with a stainless sink, a gooseneck tap and a soap bottle, white drawers and doors below, the washer and dryer at the end of the run, timber-look floor tiles and an original timber door.',
        width: 1180,
        height: 680,
      },
    ],
  },
  {
    slug: 'bathroom-ryde',
    suburb: 'Ryde',
    name: 'Ryde bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-12-07',
    completedByYear: 2025,
    blurb:
      'Cool grey marble-look tiles run from wall to floor around a freestanding fluted bath and a walk-in shower behind black-framed glass. A timber floating vanity keeps the floor clear, and the matte black tapware repeats at the shower and the bath.',
    metaDescription:
      'Ryde bathroom renovation with grey marble-look tiles, a freestanding fluted bath, walk-in shower and a timber floating vanity.',
    images: [
      {
        src: `${DIR}/bathroom-ryde/vanity-bath-led-mirror.webp`,
        alt: 'Bathroom in large-format grey marble-look wall and floor tiles, with a timber floating vanity, white stone top and fluted round basin, a round backlit mirror, a freestanding fluted white bath with a timber tray, a black tiled niche and a matte black floor waste.',
        width: 1400,
        height: 1050,
      },
      {
        src: `${DIR}/bathroom-ryde/bath-walk-in-shower.webp`,
        alt: 'Freestanding fluted white bath with a timber tray resting on it, beside a frameless glass walk-in shower with a matte black shower head, in a bathroom tiled in grey marble-look tiles.',
        width: 1400,
        height: 1050,
      },
      {
        src: `${DIR}/bathroom-ryde/shower-niche-detail.webp`,
        alt: 'Walk-in shower in grey marble-look tiles with a matte black rain shower head and hand shower on a rail, a long horizontal niche lined in black herringbone tiles and a black linear floor waste.',
        width: 1400,
        height: 1050,
      },
    ],
  },
  {
    slug: 'bathroom-putney',
    suburb: 'Putney',
    name: 'Putney bathroom renovation',
    service: 'Bathroom renovation',
    updated: '2026-12-07',
    completedByYear: 2026,
    blurb:
      'Full-height Calacatta-look porcelain wraps this bathroom in soft grey and gold veining. A fluted timber double vanity carries two undermount basins in a curved stone top, with brushed gold tapware and a backlit frameless mirror above.',
    metaDescription:
      'Putney bathroom renovation with Calacatta-look marble tiles, a fluted timber double vanity and brushed gold tapware.',
    images: [
      {
        src: `${DIR}/bathroom-putney/double-vanity-marble-wall.webp`,
        alt: 'Bathroom tiled floor to ceiling in Calacatta-look marble porcelain, with a fluted timber double vanity, curved white stone top, two undermount basins, brushed gold tapware and a backlit frameless mirror.',
        width: 1400,
        height: 1050,
      },
      {
        src: `${DIR}/bathroom-putney/marble-vanity-led-mirror.webp`,
        alt: 'Fluted timber vanity with a curved white stone top, two undermount basins and brushed gold tapware, set against Calacatta-look marble wall tiles, with an irregular-shaped backlit mirror above it.',
        width: 1400,
        height: 1050,
      },
    ],
  },
  {
    slug: 'ensuite-thornleigh',
    suburb: 'Thornleigh',
    name: 'Thornleigh master ensuite renovation',
    service: 'Ensuite renovation',
    updated: '2026-12-07',
    completedByYear: 2026,
    blurb:
      'A freestanding bath sits under a wide frosted window, with brushed nickel tapware and a heated towel rail against warm grey stone-look tiles. The shower runs along one wall behind fixed glass, and a stone-topped timber vanity holds a round vessel basin below a backlit mirror.',
    metaDescription:
      'Thornleigh master ensuite with a freestanding bath, warm stone-look tiles, brushed nickel tapware and a walk-in shower.',
    images: [
      {
        src: `${DIR}/ensuite-thornleigh/freestanding-bath-window.webp`,
        alt: 'White freestanding bath in an ensuite tiled in warm grey stone-look tiles, with a brushed nickel wall-mounted bath spout and a recessed shelf beside the bath.',
        width: 1400,
        height: 1050,
      },
      {
        src: `${DIR}/ensuite-thornleigh/vanity-shower-led-mirror.webp`,
        alt: 'Ensuite with a stone-topped timber vanity and a round white vessel basin, a brushed nickel basin mixer and a backlit mirror, with a walk-in shower behind fixed glass in grey stone-look tiles.',
        width: 1400,
        height: 1050,
      },
      {
        src: `${DIR}/ensuite-thornleigh/shower-mixer-detail.webp`,
        alt: 'Close view of a brushed nickel shower mixer on a warm grey stone-look tiled wall, with a metal shower hose beside it.',
        width: 1400,
        height: 1050,
      },
    ],
  },
  {
    slug: 'ensuite-ryde',
    suburb: 'Ryde',
    name: 'Ryde ensuite renovation',
    // Ryde is a published Tier-1 suburb, so the gallery fallback would title this
    // "Ryde Bathroom Project" — wrong for an ensuite, and a duplicate of the
    // bathroom-ryde title. Explicit override, which is what metaTitle is for.
    metaTitle: 'Ryde Ensuite Renovation Project',
    service: 'Ensuite renovation',
    updated: '2026-12-07',
    completedByYear: 2025,
    blurb:
      'A compact ensuite built around a black-framed corner shower with a rain head, a wall-hung toilet and a curved timber vanity with a fluted basin. Large-format grey marble-look tiles run wall to floor, and a backlit round mirror does most of the lighting.',
    metaDescription:
      'Ryde ensuite renovation with grey marble-look tiles, a black-framed corner shower, wall-hung toilet and curved timber vanity.',
    images: [
      {
        src: `${DIR}/ensuite-ryde/vanity-shower-black-frame.webp`,
        alt: 'Ensuite tiled in grey marble-look tiles, with a black-framed shower screen and black handle, a round backlit mirror, and a curved timber vanity with a white stone top and fluted white vessel basin.',
        width: 1400,
        height: 1050,
      },
      {
        src: `${DIR}/ensuite-ryde/shower-round-mirror.webp`,
        alt: 'Small ensuite in grey marble-look wall and floor tiles, with a black-framed corner shower and rain shower head, a round backlit mirror above a curved timber vanity, and a black towel rail.',
        width: 1400,
        height: 1050,
      },
      {
        src: `${DIR}/ensuite-ryde/toilet-shower-wide.webp`,
        alt: 'Ensuite with a wall-hung white toilet and black flush plate, a black-framed corner shower with a rain head and two tiled niches, and a curved timber vanity with a fluted basin beneath a backlit round mirror.',
        width: 1400,
        height: 1050,
      },
    ],
  },
]

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

/** One representative image per project, for grids and index pages. */
export function projectCover(project: Project) {
  return project.images[0]
}

const META_DESCRIPTION_MAX = 155

/**
 * SERP-safe meta description for a project page (issue #39 / audit M-3).
 *
 * Uses the hand-written `metaDescription` when present. Otherwise falls back to
 * the `blurb`, trimmed at a word boundary to <= 155 chars so the served
 * `<meta name="description">` / `og:description` do not truncate. On-page copy
 * always renders `blurb` directly and is unaffected by this function.
 */
export function projectMetaDescription(project: Project): string {
  if (project.metaDescription) return project.metaDescription

  const blurb = project.blurb.trim()
  if (blurb.length <= META_DESCRIPTION_MAX) return blurb

  const cut = blurb.slice(0, META_DESCRIPTION_MAX - 1)
  const lastSpace = cut.lastIndexOf(' ')
  const body = (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(
    /[\s.,;:—-]+$/,
    '',
  )
  return `${body}…`
}
