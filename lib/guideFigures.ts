/**
 * Real-project illustrations for long guides and the mobile guide index.
 *
 * Every entry points at an approved photograph already used on a gallery
 * project page. The guide page places one figure near the reading midpoint,
 * or two on the longest guides; the index shows a topic photo only on mobile.
 * The mapping is curated against the guide subject, not generated at runtime.
 * A handful of related guides share a photograph when that evidence is the
 * honest fit; never add a stock image, a held-back original or a photo that is
 * not in `lib/projects.ts`.
 */

export type GuideFigureSpec = {
  projectSlug: string
  photo: string
}

export const guideFigures: Record<string, GuideFigureSpec | GuideFigureSpec[]> = {
  'accessible-bathroom-renovation-sydney': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/vanity-toilet-doorway.webp',
  },
  'aging-in-place-bathroom-design': {
    projectSlug: 'castle-hill-bathroom',
    photo: 'castle-hill-bathroom/shower-toilet-heated-rail.webp',
  },
  'apartment-bathroom-renovation-vs-house': {
    projectSlug: 'artarmon-bathroom-ensuite',
    photo: 'artarmon-bathroom-ensuite/ensuite-vanity-mirror-shower.webp',
  },
  'bathroom-accessories-hardware-guide': {
    projectSlug: 'artarmon-bathroom',
    photo: 'artarmon-bathroom/basin-gold-tapware.webp',
  },
  'bathroom-ceiling-renovation-guide': {
    projectSlug: 'gladesville-bathroom',
    photo: 'gladesville-bathroom/full-room-toilet-tub-vanity.webp',
  },
  'bathroom-colour-schemes-australia': {
    projectSlug: 'balmain-bathroom',
    photo: 'balmain-bathroom/vanity-bath-window.webp',
  },
  'bathroom-demolition-what-to-expect': [
    {
      projectSlug: 'gladesville-bathroom',
      photo: 'gladesville-bathroom/before.webp',
    },
    {
      projectSlug: 'gladesville-bathroom',
      photo: 'gladesville-bathroom/full-room-toilet-tub-vanity.webp',
    },
  ],
  'bathroom-grout-guide-types-maintenance': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/shower-niche-bottles.webp',
  },
  'bathroom-laundry-combo-renovation-worth-it': {
    projectSlug: 'enmore-laundry',
    photo: 'enmore-laundry/laundry-bench-appliances.webp',
  },
  'bathroom-layout-changes-renovation': {
    projectSlug: 'hunters-hill-bathroom',
    photo: 'hunters-hill-bathroom/vanity-shutters-shower-wide.webp',
  },
  'bathroom-lighting-ideas': {
    projectSlug: 'drummoyne-bathroom-ensuite',
    photo: 'drummoyne-bathroom-ensuite/main-bathroom-oak-vanity.webp',
  },
  'bathroom-mirror-guide-renovation': {
    projectSlug: 'artarmon-bathroom-ensuite',
    photo: 'artarmon-bathroom-ensuite/round-mirror-vanity-detail.webp',
  },
  'bathroom-mould-prevention-renovation': {
    projectSlug: 'balmain-bathroom',
    photo: 'balmain-bathroom/before.webp',
  },
  'bathroom-paint-guide-renovation': {
    projectSlug: 'gladesville-bathroom',
    photo: 'gladesville-bathroom/tub-vanity-window-plant.webp',
  },
  'bathroom-renovation-budget-planning': [
    {
      projectSlug: 'artarmon-bathroom',
      photo: 'artarmon-bathroom/full-room-shower-toilet.webp',
    },
    {
      projectSlug: 'hornsby-bathroom',
      photo: 'hornsby-bathroom/basin-black-tapware.webp',
    },
  ],
  'bathroom-renovation-checklist-sydney': [
    {
      projectSlug: 'artarmon-bathroom-ensuite',
      photo: 'artarmon-bathroom-ensuite/double-vanity-corner-window.webp',
    },
    {
      projectSlug: 'randwick-bathroom',
      photo: 'randwick-bathroom/basin-black-tap-detail.webp',
    },
  ],
  'bathroom-renovation-cost-sydney': {
    projectSlug: 'hornsby-bathroom',
    photo: 'hornsby-bathroom/vanity-marble-storage-tower.webp',
  },
  'bathroom-renovation-design-process': {
    projectSlug: 'hunters-hill-bathroom',
    photo: 'hunters-hill-bathroom/double-vanity-marble.webp',
  },
  'bathroom-renovation-electrical-work': {
    projectSlug: 'castle-hill-bathroom',
    photo: 'castle-hill-bathroom/double-vanity-led-mirror.webp',
  },
  'bathroom-renovation-hidden-costs-sydney': {
    projectSlug: 'hunters-hill-bathroom',
    photo: 'hunters-hill-bathroom/tapware-detail.webp',
  },
  'bathroom-renovation-insurance-australia': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/before.webp',
  },
  'bathroom-renovation-living-at-home': {
    projectSlug: 'gladesville-bathroom',
    photo: 'gladesville-bathroom/tub-vanity-mirror.webp',
  },
  'bathroom-renovation-neighbours-noise': {
    projectSlug: 'artarmon-bathroom',
    photo: 'artarmon-bathroom/shower-rail-handheld.webp',
  },
  'bathroom-renovation-permits-sydney': {
    projectSlug: 'the-rocks-bathroom',
    photo: 'the-rocks-bathroom/shower-window-tub-wide.webp',
  },
  'bathroom-renovation-project-management-timeline': [
    {
      projectSlug: 'artarmon-bathroom-ensuite',
      photo: 'artarmon-bathroom-ensuite/shower-niche-detail.webp',
    },
    {
      projectSlug: 'randwick-bathroom',
      photo: 'randwick-bathroom/shower-black-rail-niche.webp',
    },
  ],
  'bathroom-renovation-scope-changes': {
    projectSlug: 'artarmon-bathroom',
    photo: 'artarmon-bathroom/freestanding-bath-window.webp',
  },
  'bathroom-splashback-ideas-renovation': {
    projectSlug: 'artarmon-bathroom',
    photo: 'artarmon-bathroom/timber-shelves-niche.webp',
  },
  'bathroom-storage-planning-renovation': {
    projectSlug: 'balmain-bathroom',
    photo: 'balmain-bathroom/vanity-storage-cabinet.webp',
  },
  'bathroom-tapware-finishes-guide': {
    projectSlug: 'castle-hill-bathroom',
    photo: 'castle-hill-bathroom/basin-nickel-tapware.webp',
  },
  'bathroom-vanity-guide-renovation': {
    projectSlug: 'bathroom-putney',
    photo: 'bathroom-putney/marble-vanity-led-mirror.webp',
  },
  'bathroom-ventilation-sydney-renovation': {
    projectSlug: 'hornsby-ensuite',
    photo: 'hornsby-ensuite/vanity-window-greenery.webp',
  },
  'bathroom-waterproofing-explained': {
    projectSlug: 'artarmon-bathroom-ensuite',
    photo: 'artarmon-bathroom-ensuite/before.webp',
  },
  'common-bathroom-problems-what-a-renovation-fixes': [
    {
      projectSlug: 'hunters-hill-bathroom',
      photo: 'hunters-hill-bathroom/before.webp',
    },
    {
      projectSlug: 'hunters-hill-bathroom',
      photo: 'hunters-hill-bathroom/freestanding-bath-shutters.webp',
    },
  ],
  'diy-or-professional-bathroom-renovation': {
    projectSlug: 'castle-hill-bathroom',
    photo: 'castle-hill-bathroom/basin-detail.webp',
  },
  'double-vanity-vs-single-bathroom': {
    projectSlug: 'hornsby-bathroom',
    photo: 'hornsby-bathroom/twin-basins-led-mirror.webp',
  },
  'eco-friendly-bathroom-renovation': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/freestanding-tub-towel-rail.webp',
  },
  'ensuite-renovation-ideas-layout': {
    projectSlug: 'ensuite-thornleigh',
    photo: 'ensuite-thornleigh/vanity-shower-led-mirror.webp',
  },
  'ensuite-vs-bathroom-vs-powder-room-renovation': {
    projectSlug: 'ensuite-ryde',
    photo: 'ensuite-ryde/vanity-shower-black-frame.webp',
  },
  'family-bathroom-renovation-ideas': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/shower-vanity-tub-wide.webp',
  },
  'first-time-bathroom-renovation-sydney': {
    projectSlug: 'randwick-bathroom',
    photo: 'randwick-bathroom/shower-vanity-round-mirror.webp',
  },
  'fixed-scope-quote-vs-provisional-sums-bathroom': {
    projectSlug: 'artarmon-bathroom-ensuite',
    photo: 'artarmon-bathroom-ensuite/vanity-taps-detail.webp',
  },
  'free-bathroom-renovation-quote-what-to-expect': {
    projectSlug: 'artarmon-bathroom',
    photo: 'artarmon-bathroom/vanity-round-mirror.webp',
  },
  'heated-towel-rail-bathroom-guide': {
    projectSlug: 'hornsby-ensuite',
    photo: 'hornsby-ensuite/towel-rails-shower.webp',
  },
  'heritage-bathroom-renovation-sydney': [
    {
      projectSlug: 'the-rocks-bathroom',
      photo: 'the-rocks-bathroom/shower-handheld-detail.webp',
    },
    {
      projectSlug: 'the-rocks-bathroom',
      photo: 'the-rocks-bathroom/tub-vanity-black-door.webp',
    },
  ],
  'how-long-does-a-bathroom-renovation-last': [
    {
      projectSlug: 'randwick-bathroom',
      photo: 'randwick-bathroom/freestanding-bath-vanity.webp',
    },
    {
      projectSlug: 'little-bay-bathroom',
      photo: 'little-bay-bathroom/shower-vanity-mirror-wide.webp',
    },
  ],
  'how-to-choose-bathroom-renovator-sydney': {
    projectSlug: 'bathroom-ryde',
    photo: 'bathroom-ryde/vanity-bath-led-mirror.webp',
  },
  'large-format-tiles-bathroom-renovation': {
    projectSlug: 'bathroom-putney',
    photo: 'bathroom-putney/double-vanity-marble-wall.webp',
  },
  'matt-vs-gloss-bathroom-tiles': {
    projectSlug: 'the-rocks-bathroom',
    photo: 'the-rocks-bathroom/tub-vanity-black-door.webp',
  },
  'porcelain-vs-ceramic-tiles-bathroom': {
    projectSlug: 'gladesville-bathroom',
    photo: 'gladesville-bathroom/shower-niche-detail.webp',
  },
  'powder-room-renovation-guide': {
    projectSlug: 'ensuite-ryde',
    photo: 'ensuite-ryde/toilet-shower-wide.webp',
  },
  'repair-or-replace-bathroom-renovation': {
    projectSlug: 'the-rocks-bathroom',
    photo: 'the-rocks-bathroom/before.webp',
  },
  'shower-screen-types-bathroom-renovation': {
    projectSlug: 'drummoyne-bathroom-ensuite',
    photo: 'drummoyne-bathroom-ensuite/ensuite-shower-bath.webp',
  },
  'shower-seat-bench-bathroom-design': {
    projectSlug: 'castle-hill-bathroom',
    photo: 'castle-hill-bathroom/shower-rain-head.webp',
  },
  'small-bathroom-renovation-without-feeling-cramped': {
    projectSlug: 'ensuite-ryde',
    photo: 'ensuite-ryde/shower-round-mirror.webp',
  },
  'toilet-upgrade-guide-bathroom-renovation': {
    projectSlug: 'castle-hill-bathroom',
    photo: 'castle-hill-bathroom/toilet-heated-towel-rail.webp',
  },
  'underfloor-heating-bathroom-renovation': {
    projectSlug: 'ensuite-thornleigh',
    photo: 'ensuite-thornleigh/freestanding-bath-window.webp',
  },
  'walk-in-shower-vs-bathtub-renovation': {
    projectSlug: 'hornsby-bathroom',
    photo: 'hornsby-bathroom/shower-bath-lit-niche.webp',
  },
  'wall-hung-vs-floor-mounted-fixtures': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/vanity-blue-basin-shower.webp',
  },
  'what-happens-after-bathroom-renovation': {
    projectSlug: 'ensuite-thornleigh',
    photo: 'ensuite-thornleigh/shower-mixer-detail.webp',
  },
  'bathroom-flooring-options-renovation': {
    projectSlug: 'balmain-bathroom',
    photo: 'balmain-bathroom/vanity-bath-window.webp',
  },
  'bathroom-niche-design-ideas': {
    projectSlug: 'bathroom-ryde',
    photo: 'bathroom-ryde/shower-niche-detail.webp',
  },
  'bathroom-renovation-add-value-home': {
    projectSlug: 'hunters-hill-bathroom',
    photo: 'hunters-hill-bathroom/vanity-shutters-shower-wide.webp',
  },
  'bathroom-renovation-contract-guide': {
    projectSlug: 'artarmon-bathroom-ensuite',
    photo: 'artarmon-bathroom-ensuite/vanity-taps-detail.webp',
  },
  'bathroom-renovation-investment-property': {
    projectSlug: 'bathroom-ryde',
    photo: 'bathroom-ryde/vanity-bath-led-mirror.webp',
  },
  'bathroom-renovation-plumbing-replacement': {
    projectSlug: 'hornsby-bathroom',
    photo: 'hornsby-bathroom/shower-bath-lit-niche.webp',
  },
  'bathroom-renovation-resale-value-what-agents-look-for': [
    {
      projectSlug: 'balmain-bathroom',
      photo: 'balmain-bathroom/freestanding-bath-towel-rail.webp',
    },
    {
      projectSlug: 'hunters-hill-bathroom',
      photo: 'hunters-hill-bathroom/freestanding-bath-shutters.webp',
    },
  ],
  'bathroom-renovation-timeline-sydney': {
    projectSlug: 'artarmon-bathroom-ensuite',
    photo: 'artarmon-bathroom-ensuite/shower-niche-detail.webp',
  },
  'bathroom-renovation-waste-disposal': {
    projectSlug: 'balmain-bathroom',
    photo: 'balmain-bathroom/before.webp',
  },
  'bathroom-waterproofing-certificate-sydney': {
    projectSlug: 'gladesville-bathroom',
    photo: 'gladesville-bathroom/shower-niche-detail.webp',
  },
  'frameless-vs-semi-frameless-shower-screen': {
    projectSlug: 'gladesville-bathroom',
    photo: 'gladesville-bathroom/full-room-toilet-tub-vanity.webp',
  },
  'freestanding-bath-renovation-guide': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/freestanding-tub-towel-rail.webp',
  },
  'how-to-compare-bathroom-renovation-quotes': {
    projectSlug: 'artarmon-bathroom',
    photo: 'artarmon-bathroom/vanity-round-mirror.webp',
  },
  'questions-to-ask-a-bathroom-renovator': {
    projectSlug: 'hunters-hill-bathroom',
    photo: 'hunters-hill-bathroom/shower-head-detail.webp',
  },
  'strata-bathroom-renovation-sydney': {
    projectSlug: 'artarmon-bathroom-ensuite',
    photo: 'artarmon-bathroom-ensuite/ensuite-vanity-mirror-shower.webp',
  },
  'wall-hung-vs-back-to-wall-toilet': [
    {
      projectSlug: 'ensuite-ryde',
      photo: 'ensuite-ryde/toilet-shower-wide.webp',
    },
    {
      projectSlug: 'little-bay-bathroom',
      photo: 'little-bay-bathroom/vanity-toilet-doorway.webp',
    },
  ],
  'wet-room-bathroom-renovation': {
    projectSlug: 'bathroom-ryde',
    photo: 'bathroom-ryde/bath-walk-in-shower.webp',
  },
}

/** Only the longest mobile topic lists carry a real-project photo. */
export const topicFigures: Record<string, GuideFigureSpec> = {
  'Planning and cost': {
    projectSlug: 'hunters-hill-bathroom',
    photo: 'hunters-hill-bathroom/freestanding-bath-shutters.webp',
  },
  'Planning and process': {
    projectSlug: 'bathroom-ryde',
    photo: 'bathroom-ryde/bath-walk-in-shower.webp',
  },
  'Compare your options': {
    projectSlug: 'drummoyne-bathroom-ensuite',
    photo: 'drummoyne-bathroom-ensuite/main-bathroom-marble-wall.webp',
  },
  'Design and finishes': {
    projectSlug: 'little-bay-bathroom',
    photo: 'little-bay-bathroom/blue-basin-tap-detail.webp',
  },
}

export function getGuideFigures(slug: string): GuideFigureSpec[] {
  const entry = guideFigures[slug]
  if (!entry) return []
  return Array.isArray(entry) ? entry : [entry]
}
