/**
 * The three "from" prices and the room each one is quoted against — one source
 * for the packages page and the price strip on service and location pages
 * (DECISIONS.md D-60/D-61, D-178).
 *
 * Source: docs/source-copy/packages-2026-08-19.md. Every figure is a starting
 * price tied to its stated bathroom size; never show one without the other, and
 * never present it as fixed — the price is firm only after the free on-site
 * measure (CLAUDE.md Business Rules).
 */
export const packageStarts = [
  { name: 'Basic', price: 'From $18,000', size: 'approx. 1.5 m × 1.8 m × 2.4 m' },
  { name: 'Standard', price: 'From $25,000', size: 'approx. 1.8 m × 2.4 m × 2.4 m' },
  { name: 'Premium', price: 'From $30,000', size: 'approx. 2.4 m × 2.4 m × 2.4 m' },
] as const

/**
 * The full tier sheet (inclusions per tier), moved here from app/packages/page.tsx (#160) so the
 * packages page and the homepage package switcher read one copy. Source and rules as above: the
 * current sheet is docs/source-copy/packages-2026-08-19.md (D-61); never reintroduce the old sheet's
 * inclusions.
 */
export const packageTiers = [
  {
    name: packageStarts[0].name,
    price: packageStarts[0].price,
    size: packageStarts[0].size,
    electrical: '1 power point and 1 light switch replaced',
    tiling:
      '300×600 ceramic wall tiles in the shower enclosure to 2.1 m, and 1.2 m outside the shower area',
    fittings: [
      '300×600 or 600×600 ceramic floor and wall tiles',
      '600 mm pencil edge shaving cabinet',
      '600 mm vanity',
      'Basin mixer and shower mixer',
      'Shower head with hand rail',
      'Custom-made semi-frameless shower screen',
      'Back-to-wall toilet',
      'Accessories - towel ring, toilet paper holder, towel rail, floor wastes',
    ],
  },
  {
    name: packageStarts[1].name,
    price: packageStarts[1].price,
    size: packageStarts[1].size,
    electrical: '2 power points and 1 light switch replaced',
    tiling:
      '300×600 or 600×600 wall and floor tiles, tiled complete floor to ceiling',
    fittings: [
      '300×600 or 600×600 ceramic floor and wall tiles',
      '900 mm pencil edge shaving cabinet',
      '900 mm vanity',
      'Basin mixer and shower mixer',
      'Rain shower head with hand rail',
      'Custom-made fully frameless shower screen',
      'Back-to-wall toilet',
      'Accessories - towel ring, toilet paper holder, towel rail, floor wastes',
    ],
  },
  {
    name: packageStarts[2].name,
    price: packageStarts[2].price,
    size: packageStarts[2].size,
    electrical:
      '3 power points and 1 light switch replaced, 2 LED downlights, exhaust fan, heated flooring',
    tiling:
      '300×600 or 600×600 wall and floor tiles, tiled complete floor to ceiling',
    fittings: [
      '300×600 or 600×600 ceramic floor and wall tiles',
      '900 mm pencil edge shaving cabinet',
      '900 mm vanity',
      'Basin mixer and shower mixer',
      'Rain shower head with hand rail',
      'Custom-made fully frameless shower screen',
      'Freestanding bath',
      'Heated towel rail and heated flooring',
      'Back-to-wall toilet',
      '2 LED downlights and an exhaust fan',
    ],
  },
] as const
