# Issue #167 verification — 2026-12-16

Accessibility audits ported from 4EP and adapted to ETR, then run on a fresh local production
build at 390 and 1440 across the ten published routes below. All three pass.

## Commands

```sh
npm run build --ignore-scripts
npx next start -p 3411
npm run audit:focus -- http://127.0.0.1:3411
npm run audit:landmarks -- http://127.0.0.1:3411
npm run audit:navigation -- http://127.0.0.1:3411
npm run typecheck
```

Route list in each audit: `/`, `/services/`, `/services/bathroom-renovations/`,
`/services/bathroom-renovations/inner-west/`, `/blog/`, `/blog/bathroom-renovation-cost-sydney/`,
`/gallery/`, `/packages/`, `/contact-us/`, `/about-us/` — each at 390 and 1440.

## Results on the final build

| Audit | Source checks | Rendered sweep | Result |
|---|---|---|---|
| `audit:focus` | 15/15 | 20 route/viewport pages; **1,180** visible controls focus-tested; 0 findings | pass |
| `audit:landmarks` | 8/8 | 20 route/viewport pages; 0 findings | pass |
| `audit:navigation` | 11/11 | 20 route/viewport pages; every unique header link target returned 200; 0 findings | pass |

`npm run build --ignore-scripts`: exit 0, 131/131 static pages.
`npm run typecheck`: exit 0.
No CSS was changed; the fixes are ARIA/behaviour only (no owner contact-sheet gate needed).

Logs: `focus-audit.txt`, `landmark-audit.txt`, `navigation-audit.txt` in this folder.

## Findings fixed

1. **Desktop hover menu had no Escape close / focus return.** Before: pressing Escape with the
   Services panel open left `aria-expanded="true"` and focus on a panel link. `HoverNavMenu.tsx` now
   tracks an `escaped` state, closes on Escape, and focuses its trigger link; hover/focus open still
   works after leaving the menu.
2. **Mobile menu had no Escape close / focus return and stayed open after navigation.** Before:
   Escape left `<details open>` true; clicking a mobile nav link left the menu open over the new
   page. New `MobileNavMenu.tsx` (a tiny client leaf around the same server-rendered
   `<details>/<summary>/<nav>` markup) closes on Escape, returns focus to the summary, and closes on
   a link click before navigation.
3. **No route-change live region.** `ScrollToTop.tsx` now renders a visually hidden
   `role="status" aria-live="polite" aria-atomic="true"` region and announces `document.title` after
   a client-side pathname change (first load and hash-only changes are ignored; a previous-path ref
   guards same-route updates).

No findings were found in `components/EnquiryForm.*` (labels, `aria-describedby` and `aria-invalid`
wiring pass; nothing needed on #156) and no other shared-chrome fix was needed.

## Seeded violations (prove the audits fail)

- **Missing skip link** — temporarily removed the skip link from `app/layout.tsx` and ran
  `node scripts/focus_accessibility_audit.mjs` (source checks):
  `[FAIL] Skip link exists in the root layout and points at #main` → `14/15 source checks passed`,
  exit 1. Log: `seed-missing-skip-link-focus.txt`. Reverted.
- **Unnamed icon-only header control** — temporarily added a `<button>` with only an
  `aria-hidden` SVG to the header, rebuilt and ran
  `node scripts/navigation_smoke_audit.mjs http://127.0.0.1:3411`:
  `FAIL 1440 /: unnamed header control(s): BUTTON.` across all routes → 20 rendered findings,
  exit 1. Log: `seed-unnamed-control-navigation.txt`. Reverted and final build re-run green.

## Not changed

`components/EnquiryForm.*`, `lib/actions.ts`, `lib/blog.ts`, copy, headings, URLs, metadata,
schema and tracking. `components/layout/*`, `app/layout.tsx` (source unchanged after the seed
revert), `package.json` (three audit scripts only) and the three new audit scripts are the scope.
