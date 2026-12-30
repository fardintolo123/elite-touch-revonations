# Independent review — first-party heatmap batch (#196–#198)

**Reviewed revision:** `997bb9a960da05d5c5aa019b3a9f271f8d0ad98f` (the hydration fix below on top of the implementation commit `dc27c1402d9f8fb57947995c55728d53f4229fe3`).
**PR:** #200, draft, `analytics/heatmap-2026-12-23` → `main` (`27b9e0b`); the branch does not include main's later docs-only commit `1522dda`.
**Reviewer:** central-manager reviewer — independent DeepSeek review worker. I did not implement batch #195. I read the diff, re-ran the gates and wrote this record plus the one minimal source fix described below; I did not merge, deploy or change a baseline.
**Date:** 2026-12-25. **Build:** fresh local production build of the final revision, `http://127.0.0.1:4341` (no Supabase env / no GTM id); a second local mock-env build on `:4342` exercised the owner flow and GTM (synthetic fixture only, not committed).

**Verdict:** the batch passes independent review on its code scope. **#196, #197 and #198 can close**; **#199 stays open** for owner activation, and manager sign-off for merge/deploy is still required and was not given here.

## Blocking finding found and fixed — `997bb9a`

With populated report data, `/heatmap/` raised React error #418 on hydration at both review viewports (390×844 and 1440×900). Root cause: the click-density map rendered `<title>{count} clicks</title>` inside each SVG `<rect>`. React 19's server renderer hoists a nested SVG `<title>` to the document head, so the server HTML had `<title></title>` while the client component expected text (`hydration-server.html` vs `hydration-client.html`; the first `pageerror` was captured at both viewports after a synthetic owner sign-in).

Fix at `997bb9a` (`components/analytics/SiteHeatmapDashboard.tsx`): replace the nested `<title>` child with an `aria-label` on the cell (with correct singular/plural). No other behaviour or layout changed. After the fix the same synthetic 390 and 1440 owner flows log **zero console errors**, and the 34-row review validator passes at `997bb9a`.

## Scope and evidence

Scoped D-211 review: **17 routes × two viewports = 34 rows**, all eight criteria 9.5, `blockers: []` —
the 13 `design/visual-routes.json` page classes, `/ai/` (a changed page file not in the gate list), `/privacy/` (changed copy), `/admin/login/` and `/heatmap/` (new owner surfaces).
The remaining generated slugs share the same rendered components and only receive invisible `data-heatmap-label` attributes plus the shared consent banner; they are covered by the shared-component review, the 39-row visual gate and the rendered focus/landmark/navigation sweeps, not scored individually.

- **Review record:** `docs/evidence/2026-12-23-heatmap/review.json` (scoped, 34 rows).
  Validator: `node scripts/check-design-review.mjs review.json --routes <17 routes>` →
  `PASS: scoped review of 17 routes at both sizes at 997bb9a960da05d5c5aa019b3a9f271f8d0ad98f, all eight dimensions ≥9.5`.
- **Rendered gate (final build):** `D:/tmp/etr-heatmap-review-2026-12-25/gate-final/report.json` — 13 routes × 390×844, 768×1024, 1440×900 = 39 rows, exit 0; 49 over-budget values all matched existing `design/visual-baseline.json` entries, **0 unlisted failures**. Fresh-context captures include the first-visit consent banner.
- **Independent browser checks:** `D:/tmp/etr-heatmap-review-2026-12-25/review-checks-results.json`, `owner-flow-results.json`, `extra-measure.json`; logs in `logs/`; reviewer screenshots in `shots/` (consent fresh/reopened, privacy, owner login/dashboard synthetic, before/after).
- **Before/after:** `shots/before-home-{390,1440}.png` and `before-privacy-{390,1440}.png` are the base `27b9e0b` build on local `:4344`; matching after images are `review-home-*-consent.png`, `review-home-*-denied.png`, `review-privacy-*-consent.png` and `review-privacy-*-*.png`. Base measurements: home 17.54→17.58 screens at 390 (banner), privacy 6.48→7.33 at 390 and 5.83→6.28 at 1440 (added copy); no horizontal overflow either side.
- **Not production:** the populated report was rendered from a local synthetic Supabase Auth/PostgREST mock (152 fixture rows: 72 page views, 25 clicks, 4 pages, 22 labelled/3 unlabelled clicks). No production migration, env, auth user or deploy was performed.

## Gate results at the final revision (2026-12-25)

| Check | Result |
|---|---|
| `npm run typecheck` | pass |
| `npm run build --ignore-scripts` | pass, 131 static pages, same route inventory + `/admin/login` + `/heatmap` + `/api/heatmap` |
| `npm run check:design` (local Windows) | pass, no baseline change |
| `npm run check:readability` | 125/125 pages ≥ 60 |
| `npm run check:instructions` | pass (CLAUDE 62570/65536 B, AGENTS 6526/32768 B) |
| `npm run check:head-terms -- http://127.0.0.1:4341` | pass; 0 collisions/orphans/fetch errors |
| `npm run audit:focus -- http://127.0.0.1:4341` | 15/15 source checks; 1302 controls; 0 rendered findings |
| `npm run audit:landmarks` | 8/8; 0 rendered findings |
| `npm run audit:navigation` | 11/11; 0 rendered findings |
| weekly health-check dry run (`--checks weekly --dry-run`) | all selected checks pass; unconsented HTML has default-denied consent and no GTM loader |
| `check-design-review.mjs` | PASS, scoped 17 routes at both sizes, all eight criteria ≥ 9.5 |
| First Load JS (route-bundle-stats, gzip, 1 kB = 1024 B) | shared 148.2 kB; `/` 167.1; `/admin/login` 213.5; `/heatmap` 216.4 (all ≤ budgets 150 / 230) |

Consent/GTM/owner checks that passed on the final build:

- Fresh visitor: banner visible, no analytics cookie, empty analytics storage; **zero** GTM/GA4/heatmap requests before a choice; dataLayer only has the default-denied consent entry. Banner box at 390 (22, 637, 352×191) and 1440 (1064, 637, 352×239) does not intersect the header call.
- Deny → `analytics_consent=v1.denied` with `Path=/; Max-Age=15552000; SameSite=Lax` (Secure only on https); persists after reload; footer "Cookie settings" reopens with "You previously chose no."; grant → `v1.granted` and Consent Mode analytics_storage granted.
- Consented batch (captured locally, not written to a DB): `page_view` for `/` (query/hash stripped), scroll 25/50/75/100, one labelled click `Cookie settings` with fractional x/y; keys are only `event,path,device,x,y,label,depth`; no visitor/session id. Withdrawal → no further payload; pending queue dropped. (Sign-out calls in the synthetic Auth mock produced an aborted logout request in the 390 run; it is a mock/navigation artefact, not a console error.)
- Stored grant under DNT (`navigator.doNotTrack=1`), GPC (`navigator.globalPrivacyControl=true`) or webdriver: zero GTM/heatmap requests, consent update stays denied. Direct API: no/denied/wrong-version cookie → 204 no body; `Sec-GPC:1` or `DNT:1` → 204; cross-origin/absent Origin → 403; wrong content type → 415; private path, query path, extra field, bad coordinate → 400; empty/25-event batch → 400; >16 KB body → 413; consented valid request with no server storage → **503 fail closed**; GET → 405. No private-path heatmap request was made with a stored grant.
- GTM (synthetic `GTM-REVIEW123` in the mock build): zero request before grant; exactly one `gtm.js` after grant; DNT with stored grant → zero; withdrawal reloads with `v1.denied`, no GTM script and zero new request; second open tab also reloads on the same withdrawal. Owner flow: unauth `/heatmap/` → `/admin/login/?redirectTo=%2Fheatmap`; `/admin/login/` is noindex/nofollow and absent from the sitemap; owner sign-in → `Heatmap` report at 390 and 1440 (72 views, 25 clicks, 4 pages, 22 labelled / 3 unlabelled; device filter changes totals; page selector switches page; Sign out returns to login); non-allowlisted account refused with the plain-language message; `/heatmap/` is noindex and the client HTML contains no service-role value.

## Non-blocking observations

- **CI `check-design` is red for a pre-existing line-ending reason, not this branch.** The GitHub runner checks out LF; the unchanged `app/globals.css` then scores 30 `hard-coded-hex` against the committed 24 baseline. The same LF count reproduces on base `27b9e0b` (and main runs #245/#252 failed for the same reason); the local Windows CRLF checkout passes. The branch changes neither `app/globals.css` nor the baseline, and no baseline was raised. This should be fixed separately, not silently absorbed here.
- The hydration fix replaces the SVG `<title>` hover tooltip with a per-cell `aria-label`; counts remain visible in the page summary and the guard exists, while a future custom tooltip can be added without reintroducing a `<title>` child.
- The banner is appended at the end of the layout's DOM (keyboard reachable, native buttons, 3px focus ring, non-modal). As with many cookie notices, tabbing from the top passes the page before reaching it; it is not a blocker on the stated acceptance.
- Withdrawal reloads the page and discards unsent in-page form state, as documented in the implementation evidence; acceptance does not require retaining it.
- Existing recorded visual-baseline exceptions remain (49 flagged values, same baseline); no new unlisted flag and no baseline change.

## Issue verdicts

- **#196 consent gate/privacy — pass, can close.** Consent cookie/banner/footer reopen, DNT/GPC/automation suppression, GTM/GA4 and custom-event gate, Privacy copy/date, readability/design gates all verified on the final build. GA4/GTM behaviour change is recorded in D-213 and the PR.
- **#197 collector/API/storage — pass, can close.** Collector payload limits, private-path exclusion, API rejection matrix and fail-closed 503, three migrations inspected (deny-all RLS, service-role-only, 90-day purge, hash-only rate-limit function with one-day retention, scroll constraints), labelled controls without editable-field labels, 390/1440 checks clean.
- **#198 owner auth/dashboard — pass, can close after the 997bb9a hydration fix.** Redirect/noindex/allowlist/service-role isolation/synthetic owner flow/filters all verified; the only blocking finding (React #418 on a populated report) is fixed and re-tested. Production activation stays with #199 (owner).
