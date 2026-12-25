# First-party heatmap and consent

## Objective

Give Elite Touch Renovations the same first-party, owner-only heatmap capability as 4 Elements
Painting, while adding the consent gate ETR does not yet have. The public site must not send
measurement or load GTM/GA4 without analytics permission. Collection must honour DNT and GPC,
exclude admin/API/heatmap routes, store no visitor/session IDs, query strings, typed values,
pointer paths, screenshots or raw IP addresses, and expire after 90 days. Owners read reports at
`/heatmap` after signing in through Supabase with an `OWNER_EMAILS` allowlist.

Reference: 4EP `origin/main` `f43a0e2`: `SiteHeatmap.tsx`, `SiteHeatmapDashboard.tsx`,
`api/heatmap/route.ts`, `app/heatmap/page.tsx`, `lib/heatmap/types.ts`, `lib/consent.ts`,
`ConsentBanner`, the three `supabase/migrations` heatmap files, privacy wording, owner auth
routes and `data-heatmap-label` usage.

Branch: `analytics/heatmap-2026-12-23` from ETR `origin/main` `27b9e0b`.
Batch: #195 · milestone 18. Members: #196 (consent), #197 (collector), #198
(owner dashboard), #199 (owner activation).

## Live checklist

- [x] **Consent gate and privacy (#196).** First-party consent cookie/banner and footer control;
  GTM/GA4 and conversion events gated until analytics permission; DNT/GPC and automated-browser
  suppression; privacy text and legal date update; flag the GA4 load behavior change.
- [x] **Heatmap collector, API and storage (#197).** Types, passive collector, labelled key
  controls, same-origin JSON API, server-side consent check, rate limiting, three Supabase
  migrations (table/RLS/90-day purge, rate limit, scroll depth), public-route exclusions, and
  owner docs for the migration.
- [x] **Owner auth and dashboard (#198).** Supabase SSR auth, `OWNER_EMAILS` enforcement, owner
  login/logout, noindex `/heatmap` dashboard with report/click-density/scroll/control panels,
  CSP allowance for Supabase auth, session refresh in `proxy.ts`, package dependency, and owner
  setup script.
- [ ] **Owner activation (#199, lane:owner).** Enable pg_cron, run the three migrations, set env values,
  create the owner Supabase auth user, sign in and verify `/heatmap` after manager sign-off.
- [x] Build/typecheck/check:design/readability/instructions, focus/landmarks/navigation,
  reduced-motion and consent/DNT/GPC browser tests; collect 390×844 and 1440×900 evidence.
- [x] Independent code/security review; resolve P1/P2 findings; final visual gate and evidence
  refreshed; branch/PR reported to the central manager.
- [x] Formal D-211 9.5 design review by an independent reviewer — `docs/evidence/2026-12-23-heatmap/review.json`
  (scoped 17 routes × 390×844 / 1440×900 at revision 997bb9a; validator PASS, 2026-12-25). The review
  found and fixed the populated-/heatmap React #418 hydration error; final visual gate 39/39 rows,
  0 unlisted failures. Manager merge/deploy sign-off remains open with #199.

## Scope and constraints

- No third-party heatmap, new animation library or UI library. `@supabase/ssr` is the only new
  dependency and is required for cookie-backed Supabase Auth; it is isolated to the owner routes.
- Keep ETR's existing enquiry Supabase integration working; do not expose the service-role key
  to the browser. Keep row-level security deny-all on heatmap tables; the owner dashboard reads
  through the server-only service-role client only after the allowlist check.
- Add `data-heatmap-label` to shared/key controls rather than collecting typed values or clicked
  text. Never record clicks on inputs, textareas, selects or contenteditable elements.
- Owner-only work includes production SQL migrations, Supabase Auth setup/user, and Vercel env
  values. The code path must fail closed when those are absent.
- Do not merge or deploy without manager sign-off.

## Files

- New: `lib/consent.ts`, `lib/heatmap/types.ts`, `lib/supabase/{admin,browser,server}Client.ts`,
  `components/analytics/{ConsentBanner,ConsentSettingsLink,ConversionTracking,GoogleTagManager,SiteHeatmap,SiteHeatmapDashboard}.tsx`,
  `app/api/heatmap/route.ts`, `app/heatmap/page.tsx`, `app/admin/login/*`,
  `supabase/migrations/*heatmap*`, `scripts/create_owner_user.js`, `docs/heatmap-setup.md`.
- Existing: `app/layout.tsx`, `lib/analytics.ts`, `components/layout/SiteHeader.tsx`,
  `components/layout/SiteFooter.tsx`, `components/PageHero.tsx`, `components/ContactSection.tsx`,
  `components/EnquiryForm.tsx`, `app/page.tsx`, `app/privacy/page.tsx`, `app/sitemap.ts`,
  `lib/businessInfo.ts`, `next.config.ts`, `package.json`, `package-lock.json`.
- Do not change the owner-review branch or PR #194; this batch is independent.

## Verification

`npm run typecheck`; `npm run build --ignore-scripts`; `npm run check:design`;
`npm run check:readability`; `npm run check:instructions`; `npm run check:visual`;
`npm run audit:focus -- <url>`; `npm run audit:landmarks -- <url>`;
`npm run audit:navigation -- <url>`; Playwright consent (allow/deny/change), DNT/GPC,
storage, event shape, route exclusion, batch size, rate-limit and owner gate checks; screenshot
and review 390×844 and 1440×900. Independent reviewer must not be the implementer.
