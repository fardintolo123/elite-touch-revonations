# First-party heatmap and consent — evidence (2026-12-23)

Batch: #195 (milestone 18) · members #196, #197, #198, owner activation #199
Branch: `analytics/heatmap-2026-12-23` from ETR `origin/main` `27b9e0b`
Reference ported from 4EP `origin/main` `f43a0e2`

**Status:** code complete and verified locally. **Not merged or deployed.**
Production Supabase migrations, Auth user and Vercel env values are owner-only
steps in #199. PR #194 and its worktree were not touched.

## What exists

- First-party consent: `analytics_consent` v1 cookie, 180 days; non-modal banner
  and footer "Cookie settings" control.
- Analytics gating: GTM/GA4 and custom conversion events do not load before a
  grant; DNT, Global Privacy Control (including `Sec-GPC` at the endpoint) and
  automated browsers suppress them. Consent Mode is default-denied and stays
  denied under those signals.
- Heatmap: first-party page views, labelled click positions, device category
  and scroll milestones 25/50/75/100; no visitor/session IDs, typed values,
  clicked text, query strings, pointer paths, screenshots or raw IP addresses.
  Private routes are excluded. API storage is same-origin, consent-cookie
  required, fail-closed and service-role only.
- Storage: 90-day purge, RLS deny-all, rate-limit function/table using a
  one-day SHA-256 digest only, and the scroll-depth migration. These are
  owner-applied migrations.
- Owner report: `/admin/login` (Supabase Auth) and `/heatmap` (noindex,
  `OWNER_EMAILS` allowlist, service-role reads after the check, setup and empty
  states). `proxy.ts` refreshes the Supabase session cookie on `/admin` and
  `/heatmap` so the owner session survives token expiry. The only new dependency
  is `@supabase/ssr`; it is isolated to the owner auth/dashboard chunks.
- Privacy disclosure and legal date (`privacyUpdated`) and the GA4/GTM behavior
  change are documented in `DECISIONS.md` D-213, `PROJECT_CONTEXT.md`, `app/privacy/`
  and the batch issue.

## Checks

Run against the final production-like build (no synthetic env):

| Check | Result |
|---|---|
| `npm run typecheck` | pass |
| `npm run build --ignore-scripts` | pass |
| `npm run check:design` | pass; no baseline counts added |
| `npm run check:readability` | 125/125 pages ≥ 60 |
| `npm run check:instructions` | pass |
| `npm run check:head-terms -- http://127.0.0.1:4334` | pass; 0 collisions, 0 orphans, 0 fetch errors |
| `npm run check:visual -- http://127.0.0.1:4334` | pass; all 39 route/viewport measurements within budget or recorded baseline |
| `npm run audit:focus -- http://127.0.0.1:4334` | 15/15 source checks; 1,302 controls; 0 rendered findings |
| `npm run audit:landmarks -- http://127.0.0.1:4334` | 8/8 source checks; 0 rendered findings |
| `npm run audit:navigation -- http://127.0.0.1:4334` | 11/11 source checks; 0 rendered findings |
| `node scripts/health-checks.mjs --checks weekly --base http://127.0.0.1:4334 --dry-run` | pass; `analytics-csp` expects default-denied consent and no GTM loader in unconsented HTML |
| `/elementor-hf/header/` | still 410 (proxy 410 branch preserved) |

Measured First Load JS from `.next/diagnostics/route-bundle-stats.json` (each
listed chunk gzipped): shared baseline **148.2 kB**, `/` **167.1 kB**,
`/admin/login` **213.5 kB**, `/heatmap` **216.3 kB**. Budgets: shared ≤150 kB,
any route ≤230 kB. No Lighthouse claim.

`impeccable detect` was run on the changed source and rendered public routes. It
returned advisory observations (home marquee/nested-card patterns and
line-length checks on home and privacy); `check:design` reports no new
mechanical baseline counts.

## Browser evidence

- **Consent, first visit:** banner visible, no cookie initially; no GTM script,
  no GTM request, no `/api/heatmap/` request; `window.dataLayer` contains the
  default-denied Consent Mode entry. Denying sets `v1.denied`, hides the banner
  and persists after reload; the footer control reopens it. The prompt names
  Google Analytics and says it sets cookies.
- **Consent, grant:** a valid capture contained one page view for `/` (path
  only; the test URL had `?utm_source=test#section`), one click with label
  `Package - Basic` and x/y fractions, and scroll events at 25, 50, 75 and 100.
- **Suppression:** stored grants under DNT, GPC or `navigator.webdriver === true`
  produced no heatmap request and no GTM script/request. With DNT/GPC the final
  Consent Mode update is `analytics_storage: denied`.
- **GTM gate (synthetic container ID, empty JS response intercepted):** no
  request before a grant; one `gtm.js` request after a grant; no request under
  DNT/GPC. The default-denied update and the grant update were both present in
  `dataLayer`. Withdrawing in the same tab reloads with `v1.denied`; a
  two-tab BroadcastChannel test saw both tabs reload and retain zero GTM
  scripts/requests.
- **API:** no consent → 204 with no storage; missing Origin → 403; wrong content
  type → 415; consented request with no server storage → 503; private path → 400;
  invalid click coordinate → 400. With a local Supabase mock, a consented batch
  called the rate-limit RPC (with the 64-character digest, not an IP), probed
  scroll schema and inserted page_view/click/scroll rows. `Sec-GPC: 1` and
  `DNT: 1` requests returned 204 without an extra RPC/insert. Requests with the
  same Vercel `x-forwarded-for` but different spoofed `cf-connecting-ip` values
  produced the same hash.
- **Form choices:** the radio/tile labels have no `data-heatmap-label`, and the
  collector ignores clicks whose nearest ancestor is a label or editable
  control. Clicking the room-choice label advanced the form and produced no
  click row (only the page view and scroll milestones).
- **Owner flow (synthetic Supabase Auth/PostgREST mock on `127.0.0.1:54329`,
  not committed, no production credentials):** unauthenticated `/heatmap`
  redirected to `/admin/login/?redirectTo=%2Fheatmap`; owner sign-in reached
  `/heatmap/` with noindex; the report showed 72 page views, 25 clicks, 4 pages,
  22 labelled-control clicks and 3 unlabelled clicks; the owner then signed out;
  a non-allowlisted account was refused with the access message. This proves
  the `@supabase/ssr` wiring, owner allowlist and the proxy path, not production
  Supabase setup; access-token expiry refresh was code-reviewed, not
  expiry-simulated.
- **Routes/privacy:** `/heatmap` and `/admin/login` are `noindex, nofollow` and
  absent from the sitemap. Privacy text mentions the heatmap, consent, the
  Google Analytics cookie disclosure and the one-way rate-limit code.

## Screenshots

Screenshots in this folder are from the final production-like build unless the
name says `synthetic`:

- `home-390-consent.png`, `home-1440-consent.png` — first-visit banner; the
  mobile call CTA remains visible above it.
- `owner-login-390.png`, `owner-login-1440.png` — owner sign-in.
- `owner-dashboard-390-synthetic.png`, `owner-dashboard-1440-synthetic.png`,
  `owner-dashboard-390-full-synthetic.png`, `owner-dashboard-1440-full-synthetic.png`
  — dashboard rendered from the local synthetic PostgREST fixture. The rows and
  counts are test data only.
- `owner-dashboard-controls-1440-synthetic.png` — the below-fold labelled-controls
  panel. The site's existing section-reveal motion hides below-fold sections
  until scrolled, so the full-page captures were taken after scrolling through
  the page.

## Independent review

The independent `independent-review` subagent read the diff and screenshots. Its
first pass found no P0, three P1s and several P2s; its follow-up pass on the
current files reported **all three P1s resolved and no new P0/P1 or blocking
regressions**.

Resolved in this branch:

1. Rate-limit key ignores client-settable `cf-connecting-ip`/`x-real-ip`; the API
   uses Vercel's forwarded client address and skips hashing before consent.
2. GTM withdrawal reloads the page with the denied cookie; consent changes are
   shared across same-origin tabs, and focus/visibility checks catch other
   changes. GTM and the heatmap both subscribe.
3. Form-choice labels were removed and label clicks are ignored; no form answer
   is stored as a click label.
4. `proxy.ts` refreshes Supabase sessions on `/admin` and `/heatmap`.
5. Rate-limit retention is hourly with a 23-hour cutoff (at most 24 hours), and
   the privacy copy no longer claims the SHA-256 digest cannot be reversed.
6. The weekly health check now expects default-denied consent and no GTM loader
   in unconsented HTML; runbook/workflow text updated.
7. The consent prompt and privacy page name Google Analytics and its cookies,
   and the privacy page discloses the withdrawal reload.
8. The owner login form uses `method="post"` with an explicit action.

Non-blocking follow-ups noted by the reviewer: the optional owner-creation
script still takes a one-time password as a local argument; a `server-only`
package import was not added because it is not a direct dependency; and a
withdrawal reload discards unsent in-page form state by design.

## Remaining owner steps (#199)

1. Manager review/sign-off (no merge or deploy before this).
2. Enable `pg_cron` and apply the three `supabase/migrations/2026...` files.
3. Set env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `SUPABASE_SERVICE_ROLE_KEY`, `OWNER_EMAILS`, existing `NEXT_PUBLIC_GTM_ID`.
4. Create/confirm the owner Supabase Auth users and sign in at `/admin/login`.
5. Verify consented collection, suppression, owner-only access and the two cron
   jobs in production. Full steps: `docs/heatmap-setup.md`.

## Known boundary to be aware of

The rate-limit table stores a SHA-256 digest of the client address, never the
address itself, for at most one day; this is separate from event rows and is
disclosed in the privacy policy. The collector event rows have no IP field.
The digest is not a secret-salted identifier. The rate-limit key relies on
Vercel overwriting `x-forwarded-for`; re-evaluate the header choice if the site
stops running on Vercel.

## Independent review and final gates — 2026-12-25

An independent central-manager reviewer (did not implement the batch) read the diff, re-ran the gates on the final build at `997bb9a` and recorded the result in `independent-review.md` and `review.json` (scoped D-211 review: 17 routes × 390×844 and 1440×900 = 34 rows, all eight criteria 9.5; `check-design-review.mjs` PASS).

- **Reviewer finding fixed at `997bb9a`:** a populated `/heatmap/` raised React error #418 on hydration at 390 and 1440. React 19 hoists a nested SVG `<title>` child to `<head>` on the server, leaving the click-density cell title empty in the server HTML. Replaced the `<title>` child with a per-cell `aria-label` (singular/plural handled). This is the only source change after `dc27c14`; the console is clean at both viewports after the fix.
- **Final gates:** typecheck, build (131 static pages), readability 125/125, instructions, head terms, visual gate 39/39 rows with 49 recorded baseline flags and 0 unlisted failures, focus 15/15 (1,302 controls), landmarks 8/8, navigation 11/11, weekly health-check dry run, and the independent consent/DNT/GPC/GTM/owner-flow/API probes all pass. Full evidence paths are in `independent-review.md`.
- **Pre-existing CI note:** GitHub's `check-design` is red on the unchanged `app/globals.css` because Linux checks out LF (30 hex hits vs the committed 24 baseline). The same LF count reproduces on base `27b9e0b` and on main runs; the Windows checkout passes. No baseline was raised and this is not a branch regression.
- **Not done:** no merge, deploy, production migration, env or Auth user; #199 stays open for owner activation and manager sign-off.
