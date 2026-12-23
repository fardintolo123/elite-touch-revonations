# Performance Budget & Regression Checklist

**Authoritative for:** performance budgets, the before/after regression process, and how to measure.
[CLAUDE.md](../CLAUDE.md) holds the binding *rules*; this file holds the *numbers, the process and the
runbook*. **There must not be a second performance document** — two would immediately compete.

> **Why this exists.** The sibling project these rules came from had performance repaired **nine
> separate times.** The pattern was not carelessness: each fix was recorded *only where it was made*.
> One component carried an excellent comment explaining why a tag must load lazily — and because that
> reasoning lived in one file, an identical 165 KB script sat un-deferred for months. **A rule that
> lives next to the code it fixed cannot protect the next change.** Starting this file before the
> first line of site code is the cheapest thing in this repo.

---

## 1. Budgets

**Target** is where the site should be. **Regression gate** is enforceable per-change: breach it and
the change is not done, however far the target still is.

### Core Web Vitals — mobile, throttled, on the canonical URL

| Metric | Target | Regression gate |
|---|---|---|
| **LCP** | ≤ 2.5 s | must not worsen by **> 300 ms** vs baseline |
| **FCP** | ≤ 1.8 s | must not worsen by **> 200 ms** |
| **TBT** | ≤ 200 ms | hard cap **300 ms** |
| **INP** | ≤ 200 ms | hard cap **300 ms** |
| **CLS** | ≤ 0.05 | hard cap **0.1** |
| **Speed Index** | ≤ 4.0 s | must not worsen by **> 500 ms** |
| **Lighthouse Performance** | ≥ 90 | never **more than 5 points** below baseline |

The ≥ 90 target is deliberately higher than the sibling project's ≥ 80. That site inherited its
weight; this one has not spent its budget yet, and it is far cheaper to hold a line than to claw one
back.

### Payload

| Budget | Limit |
|---|---|
| **First Load JS shared by all routes** | **≤ 150 kB** |
| **First Load JS, any single route** | **≤ 230 kB** |
| **Any single image** | **≤ 100 kB** |
| **The LCP image specifically** | **≤ 70 kB** |
| **Total page weight, mobile home page** | **≤ 1.2 MB** |
| **Third-party JS total** | **≤ 250 kB — and every entry needs a named business reason** |
| **Preloaded web fonts** | **2 files max** |

**How to read First Load JS in Next 16.** The build's route table no longer prints a size column, so
measure from the build's own report instead: `.next/diagnostics/route-bundle-stats.json` lists each
route's `firstLoadChunkPaths` and its uncompressed byte total. Gzip exactly those chunks — 1 kB =
1024 bytes — and compare against the two budgets above. Do **not** sum `build-manifest.json`'s
`rootMainFiles`: it overcounts, and once produced a false "over budget" reading of 165.5 kB against a
true 143.7 kB (2026-12-12). The route whose chunk set is smallest is the shared baseline.

**On third parties:** the sibling site ended up frozen at ~450 kB of third-party JS (a tag manager
plus a consent platform) — enough that the answer to "can we add another script?" became a permanent
no. Set the bar low now: **a chat widget, a review carousel, a heatmap tool and a booking embed will
each cost more than every image on the page combined.**

---

## 2. Rules that produce those numbers

### Rendering & hydration
1. **Server-render by default.** Reach for a client component only when the file itself needs state,
   effects, refs or DOM handlers.
2. **A client boundary is contagious.** One shared component using a hook without its own directive
   forces every consumer client-side. Before adding the directive to silence an error, find out which
   import actually demanded it.
3. **Never gate indexable content behind `React.lazy` or an `IntersectionObserver`.** The wrapper's
   fallback is what ships in the server HTML. Below-the-fold markup is cheap; the *images* are the
   expensive part, and they are lazy already.
4. **Collapse with CSS, never unmount.** Accordions and FAQs use `grid-template-rows`, not
   `{open && …}` — an unmounted FAQ answer is invisible to crawlers.

### JavaScript & dependencies
5. **No new dependency without a measured First Load JS cost**, stated in the PR or commit.
6. **Prefer a local component over a library for one effect.** Ship **zero** animation libraries — no
   framer-motion, gsap, lottie, three. A marquee or a fade does not justify 40 kB.
7. **On generated / copy-paste UI (21st.dev, Magic UI, Aceternity, shadcn):** paste the source in,
   strip what you do not use, and check it drags in no new dependency and no new client boundary.
   Pick **one** component system and extend it; never run two.
8. **CSS for animation** — transforms and opacity only, so it composites off the main thread. No
   JS-driven scroll animation, no animating layout properties.

### Third-party scripts
9. **Analytics and tags load lazily**, after the critical window.
10. **One measurement path.** Do not load an analytics library both directly and through a tag
    manager — that is how the sibling site wasted ~161 kB for months without noticing.
11. **No new third-party script without owner sign-off**, against the budget above.
12. **Do not add `preconnect` on a hunch.** The sibling project added one and reverted it five commits
    later as measured-useless, then rejected two more on measurement. Lighthouse's own savings
    estimates for the same resource swung 320 ms → 110 ms between two runs half an hour apart.
    **Measure.**

### Images — the single biggest lever on a renovation site
13. **This site will be photo-heavy.** Bathroom renovation sells on before/after and detail shots, so
    images are where the weight will be, and the LCP will almost certainly be a photo.
14. **Serve AVIF/WebP with a real srcset.** Never a formatless srcset, and never one advertising a
    width that does not exist on disk.
15. **`sizes` must state the *measured* rendered width**, not a convenient `50vw`. Over-claiming
    pushed two images onto a larger rung and cost 26 kB on the sibling site. Measure the real element
    in a browser — and **exclude any blur placeholder**, which is often scaled up ~10 % and gives a
    wrong reading. Include the container's max-width cap: an uncapped `vw` value keeps growing after
    the layout stops and makes Next request an image wider than the element can ever render.
16. **Exactly one high-priority preload per page** — the LCP image. A high-priority preload on a 40 px
    logo competed with a hero photo and measurably hurt LCP. In this Next 16 codebase,
    `loading="eager"` alone can still emit a preload; non-LCP images must omit both `priority` and an
    explicit eager loading prop.
17. **Check the ladder has a rung near the real width.** A 480 → 768 gap forces a 559 px box onto
    768w. At a mobile DPR of 1.75, a 56 px box needs 98 px — two pixels past a 96w rung.
18. **Bake EXIF rotation into pixels** when processing phone photos; conversion strips EXIF and an
    unrotated photo renders sideways.
19. **Generate a dedicated 1200×630 crop for `og:image`.** Renovation photos are often portrait, and
    social platforms crop portrait images badly.
20. **Treat 14px body copy as a verification item, not an automatic defect.** `DESIGN.md` is
    authoritative for type and allows `body-sm` at 14px, but any page with lots of `.et-body-sm` or
    `.et-caption` copy still needs a real 390px browser check for legibility and line length.

### Fonts
21. **Two preloaded woff2 files is the ceiling**, with `font-display: swap`. A third font is a
    regression.
22. **Do not enable `experimental.inlineCss` on this site.** Measured 2026-12-16: it cleared the
    render-blocking CSS insight (PSI Performance 99, accessibility 100) but Next duplicates the
    inlined CSS in the RSC payload, so the home document grew from 29.8 KB to 51.1 KB compressed
    (209 KB to 426 KB uncompressed) and its LCP samples were 1.6–1.7 s against the 1.2 s baseline.
    It was reverted (`04c3b10`). The two external stylesheets are about 19 KB and an estimated
    140–150 ms of render blocking; that is the accepted trade-off (D-209). Do not retry this without
    a way to stop the duplication.

---

## 3. The regression process

A change is **performance-sensitive** if it adds a dependency, a script, a section, an image, an
animation, a client boundary, or a page.

**Before:** record the baseline in §4 — build output First Load JS + the last Lighthouse mobile run.
If no recent baseline exists, **take one before editing.** A number without a before is not a result.

**After:**
1. Build green — and **compare the route table's First Load JS.** Cheapest regression signal there is.
2. Typecheck clean.
3. Lighthouse **mobile**, on the canonical URL, against a **production build**.
4. Compare against the §1 gates.
5. Any breach is investigated **before** the task is done — or explicitly accepted in writing, with
   the reason, in the task's plan.

---

## 4. Baselines

Record every run here, newest first.

| Date | Where | Perf | FCP | LCP | TBT | CLS | SI | Shared JS | Note |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-23 | Batch #195 first-party heatmap, consent gate and owner auth — local production build; bundle stats, GTM env unset | n/a | n/a | n/a | n/a | n/a | n/a | Shared **148.2 kB gzip**; `/` 167.1; `/admin/login` 213.5; `/heatmap` 216.3 | Measured from `.next/diagnostics/route-bundle-stats.json` with each listed chunk gzipped; shared baseline ≤150 kB and largest route ≤230 kB. `@supabase/ssr` is only in owner auth/dashboard chunks; no third-party heatmap, UI or animation library. The shared baseline includes the new consent/heatmap client components mounted in the root layout. No Lighthouse claim; no render-path image/font change. |
| 2026-12-17 | Live mobile PSI recheck of the canonical homepage (2 samples), after the design deploy `d754672`; GTM included | **97 / 99** | 1.1 s | **1.5 / 2.4 s** | 120 / 130 ms | 0 | **2.1 / 1.8 s** | No client-bundle change from this task (shared JS untouched) | Follow-up to D-209 after the owner said to go ahead with the recommendation. Accessibility **100**, Best Practices 100, SEO 100; `color-contrast` and `label-content-name-mismatch` pass. Remaining findings are unchanged and accepted: render-blocking CSS (~150 ms), unused JS 174 KiB, legacy JS 14 KiB, 3 long tasks. LCP and SI still vary run to run: LCP 1.5–2.4 s (the 2.4 s sample is still inside the 2.5 s target) and SI 1.8–2.1 s. The LCP image is edge-cached (`Age` ~26 days) at the same 10.8 KB transfer, and this task changed no render-path resource, so the spread reads as measurement/network variance rather than a regression from the accessibility fixes. If LCP repeatedly approaches 2.5 s, investigate image/server timing separately from D-209. |
| 2026-12-16 | Live mobile PSI on the canonical homepage — 1 baseline sample + 3 after-deploy samples; local production-build Lighthouse 13.4.1 accessibility sweep of 17 representative routes (GTM blocked locally) | **96 → 96–99 (after-revert median 97)** | 1.05 → 1.1 s | **1.20 → 1.2–1.7 s (median 1.2 s)** | 240 → 110–220 ms | 0 → 0 | 1.34 → 1.4–2.1 s | No client-bundle change (shared JS untouched) | Owner PSI cleanup (D-209). Accessibility **97 → 100**; footer headings 3.77→9.86:1, header wordmark 3.59→5.38:1, both label-in-name failures fixed; 17 representative routes pass local Lighthouse accessibility with zero failures. Tried `experimental.inlineCss`: cleared render-blocking (99/100/100/100) but the home document grew from 29.8 KB to 51.1 KB compressed (209 KB to 426 KB uncompressed; CSS duplicated in the RSC payload) and two LCP samples read 1.6–1.7 s; reverted (`04c3b10`). The render-blocking CSS insight (~140–150 ms estimate) is now accepted by rule 22/D-209. GTM/framework findings unchanged and accepted: unused JS 174 KiB (GTM/gtag + ~27 KiB framework), legacy JS 14 KiB, 3 long tasks, GTM ~334 KB; see D-93/D-112/D-191. After-revert SI samples (1.4/2.0/2.1 s) vary above the single 1.34 s baseline; no render-path resource changed, so this reads as run variance — watch the next run. |
| 2026-11-19 | Issue #101 enquiry-form rate limiting (D-189) — new `lib/rateLimit.ts` + `lib/actions.ts` changes, local production build | n/a | n/a | n/a | n/a | n/a | n/a | **0 B added to any client bundle** | `headers()`, the Supabase rate-limit check and the in-memory `Map` all run inside the `'use server'` action, never shipped to the browser — same reasoning as D-85 for Resend/Supabase. `npm run build` stays green: 125 routes generated (31→62→93→125), `/contact-us` still prerendered as static (`○`), confirming the action's `headers()` call does not opt the page into dynamic rendering. `npx tsc --noEmit` clean. No Lighthouse re-run: no render-path resource changed. |
| 2026-11-08 | Issue #76 The Rocks project detail, matched isolated local production builds, Lighthouse 13.4.1 mobile (412×823, DPR 1.75, simulated throttling), 3 runs each | **75 → 96** (median) | **1.084 → 1.075 s** | **2.677 → 2.612 s** (−65 ms) | **877 → 38 ms** | **0 → 0** | **1.269 → 1.155 s** | No new client boundary or script; shared/client code unchanged | Matched source: final snapshot with only the three #76-owned page files restored from `5a27158` for the before build; both builds generated 122 routes. Median total transfer fell **682 → 347 KB** (−335 KB). The final LCP median remains 112 ms above the 2.5 s target but improves against baseline and passes the +300 ms regression gate; TBT is below the 300 ms cap on the final median. Runs were noisy (before Perf 72/76/75; after 83/97/96), so medians are reported. Local emulation, not live field data. |
| 2026-10-29 | **Live** homepage after deploying 9a0bda4 (#74), real PageSpeed Insights API (configured key), mobile, 2 samples; GTM/gtag included | **90 / 92** (morning, before deploy: 91) | 0.92 s | **2.10 s** (morning: 1.35 s) | 380 / 333 ms (morning: 358 ms) | 0 | 1.37 / 1.24 s | Page weight 667 KB (morning 594 KB) | LCP target (≤ 2.5 s) met; the **+750 ms vs the morning single run breaks the +300 ms regression gate**. Cause: the LCP element changed by design (D-159 puts the real photo first on phones). The morning LCP was text, the hero photo is only 9 KB (750w rung), and paired local builds measured +160 ms. Accepted as the cost of photo-first, not tuned away. TBT over the 300 ms cap is pre-existing and GTM-driven (same before deploy); see the GA4/CSP follow-up. Desktop: 93, LCP 0.47 s. No CrUX field data yet. |
| 2026-10-29 | Issue #74 homepage, Direction A + X-ray lens (D-159/D-160). Two isolated local production builds served side by side (old :47322, new :47321), Lighthouse 13.4.1 mobile, simulated throttling, **5 alternating pairs, Google tags blocked in both** | **87 → 85** (median; old 83/87/81/90/93, new 85/87/92/76/75) | 1.11 → 1.11 s | 3.43 → 3.59 s (+160 ms, inside the 300 ms gate) | 259 → 249 ms (two new runs hit 552/561) | 0 → 0 | 2.04 → 2.08 s | Page weight 285 → 366 KB (lens + services photos, below the fold). Homepage client chunk **7,566 → 10,277 B gzip** (lens ≈ +2.4 KB once #70's +343 B is taken off); total homepage script 191,792 (live) → 193,638 B gzip -9; +1 stylesheet, 2,244 B gzip | **All §1 regression gates pass; no measurable speed gain.** An earlier 3-run comparison read 84 → 93, but it was confounded: GTM/gtag (≈ 325 KB) loaded in some runs and not others. Measure with Google tags blocked and alternate the two builds. The LCP element changed from the header logo text to the real hero photo (the home hero no longer fades in). The ~40 KB before photo loads within a screen of the lens, which at 1440 is on load. Lens = one client island, no dependency, transform-only motion. Live PSI not rerun: unpublished. |
| 2026-10-29 | Issue #70 optional enquiry start timing, matched detached `b651f0d` and `977ed74` production builds; Lighthouse 13.0.3 mobile, 2 runs each | baseline **98 / 98**; final **97 / 99** | baseline **1.101 / 1.094s**; final **1.235 / 1.233s** | baseline **2.327 / 2.279s**; final **2.502 / 2.033s** | baseline **78 / 46ms**; final **36 / 59ms** | baseline **0.0005 / 0.0005**; final **0.0005 / 0.0005** | baseline **1.139 / 1.106s**; final **1.250 / 1.233s** | Enquiry-form chunk **7,615 → 7,958 B gzip (+343 B)** | Added four native radio choices and a fixed shared allowlist inside the existing enquiry-form client boundary, plus component-scoped CSS. No dependency, tag, font, image, route, request or new client boundary. Median performance stayed 98; median LCP improved from 2.303s to 2.268s (one final sample rounded 2ms above 2.5s, the repeat was 2.033s), TBT stayed below target, CLS held, and accessibility was 100 throughout. The 114-page build, TypeScript, readability 108/108, visible Playwright behavior, local mocked delivery/storage tests and independent visual review passed. |
| 2026-10-28 | Issue #69 enquiry success next steps, local production build | n/a | n/a | n/a | n/a | n/a | n/a | Enquiry-form chunk **7,482 → 7,615 B gzip (+133 B)** | Replaced the new-lead review prompt with three short next steps and a canonical `tel:` action inside the existing client boundary. No dependency, event, tag, image, font, route, or new client boundary. TypeScript and the 114-page production build passed; readability passed 108/108. Visible Playwright at 1280px and 390px confirmed no overflow, a 47–49px call target, and exact-once lead/call events; JavaScript-disabled submission retained the success state. No Lighthouse run: the small text/markup change appears only after a successful submit and adds no render-path resource. |
| 2026-10-28 | Issue #68 field-level form validation analytics, local production builds | n/a | n/a | n/a | n/a | n/a | n/a | Enquiry-form chunk **7,457 → 7,482 B gzip (+25 B)** | Deterministic `error_code` construction was added inside the existing enquiry-form client boundary; no dependency, event, tag, image, font, route, UI, or additional client boundary was added. TypeScript and the 114-page production build passed. No Lighthouse run: the only runtime change is sorting at most three validation-field keys after a failed submit, outside the render and loading paths. |
| 2026-10-22 | Homepage contact proof reuse (D-156); evidence set dated 21 October | n/a | n/a | n/a | n/a | n/a | n/a | Served homepage script gzip sum **191,234 -> 191,234 B (0 B delta)** | Existing server-rendered GoogleRating reused above home contact fields; no script/dependency/font/image/client boundary added. Build/typecheck/readability and complete desktop/mobile keyboard/retention/tracking tests passed. Generated shared contact sections: home proof=1, other proof=0. No new Lighthouse or live speed claim. D-155 noisy performance/publication gate remains open. Evidence: `D:/1/4ElementsPainting/tmp/elite-proof-2026-10-21/`; report `docs/reel-proof-placement-2026-10-22.md`. |
| 2026-10-20 | Homepage room-to-enquiry starter (D-155), local production builds, Lighthouse 13.0.3 / bundled Chromium 151, mobile simulated throttling, third-party requests blocked in both versions | baseline **91 / 74**; final **81 / 81** | baseline .946 / .943s; final .946 / .947s | baseline **1.204 / 3.378s**; final **3.374 / 3.378s** | baseline **371 / 712ms**; final **432 / 424ms** | 0 both | baseline 1.376 / 1.788s; final 1.417 / 1.458s | Initial homepage script gzip sum **190,615 → 191,234 B (+619 B)**; this is the served script inventory, not Next's unreported shared-JS column | **Gate remains open: both versions exceed the 300ms TBT cap, and baseline LCP/score variance prevents a dependable regression conclusion.** No live-domain or field performance claim. Accessibility 100 in all four runs; one existing unweighted label/name mismatch remains. The first candidate's separate client entry duplicated the form chunk (198,584 B); it was replaced by an export through the existing form boundary before final build/browser tests. That discarded version's lab reports are archived with a pre-deduplication prefix, not mixed into final results. No dependency/tag/media/font added. Build/TypeScript, desktop+390px keyboard/retention/tracking and no-JS fallback passed. Raw baseline/final Lighthouse JSON and bundle inventories: `D:/1/elite-touch-evidence/2026-10-20-reel-starter/`. Future trigger: repeat a controlled production comparison before publication; do not label this a speed win or a cleared no-regression gate. |
| 2026-10-01 | Homepage conversion polish (D-152), local production build + visible Playwright at 390/768/1440 px | n/a | n/a | n/a | n/a | n/a | n/a | **no dependency, script, client-boundary, font or media-asset change** | The new objection block is server-rendered text/CSS, and both disclosures use native `<details>`. Local production resource timing at initial load showed 12–13 requests and roughly 231–237 KB transferred; only the existing hero and small brand mark appeared as image requests. An initial experiment placed `WorkStrip` immediately below the hero, which brought its lazy project images into the browser's load threshold; it was moved after the process section, where those images remain off the initial request path. No fresh Lighthouse score is recorded because no Lighthouse executable is installed and no new render-path resource was added; the latest comparable live Lighthouse baseline remains the 2026-09-14 row. |
| 2026-09-28 | `EnquiryForm.tsx` photo upload (D-150) — client-side canvas compression + file input added to the leaf on every route (D-80) | n/a | n/a | n/a | n/a | n/a | n/a | **+760 B gzip on the affected chunk** (before 5,803 B / after 6,563 B, measured via `git stash` → build → measure → `git stash pop` → build, same chunk identified by a stable string match in both builds) | No new dependency, image, font or third-party script — pure client-side JS (Canvas/`createImageBitmap`, native, no library) added to the one chunk containing `EnquiryForm`. Negligible against the ≤150 kB shared-JS line and the already-accepted 179 KB D-80 baseline; does not change the accepted-trade-off conclusion there. No Lighthouse re-run — nothing LCP/CLS/image-weight relevant changed, and the routing table only requires "compare the route table's First Load JS," which this before/after chunk measurement does more precisely than Next 16 Turbopack's build output currently reports (no First Load JS column is printed). |
| 2026-09-20 | Published location heroes (issue #63 / D-146) — fresh production build, served HTML and Playwright desktop + 390px checks | n/a | n/a | n/a | n/a | n/a | n/a | **no JS/dependency/client-boundary change; no new image asset** | The seven published location routes already rendered their first local project photo as a high-priority lower-page image. LocationHero moves that same image into the full-bleed hero and the lower proof image is now lazy, so each route still has exactly one high-priority image and the request count/asset stays the same. next/image remains responsible for responsive WebP srcsets. No Lighthouse number was added because the render-path image request is a priority-placement handoff rather than an added resource; representative browser checks confirmed the image loaded and no horizontal overflow. |
| 2026-09-14 | **Live production domain**, real Google PageSpeed Insights API run (owner-supplied API key, one-off local `.env.local` use — never committed), issues #26/#27 | **home mobile 96 · home desktop 100 · gallery-detail mobile 99** | home mobile 0.9s · desktop 0.3s · gallery 0.9s | home mobile **2.1s** · desktop 0.4s · gallery mobile **2.1s** | home mobile **190ms** · desktop 50ms · gallery mobile 70ms | 0 (desktop 0.015) | home mobile 1.0s · desktop 0.5s · gallery mobile 1.0s | home mobile total page weight **610 KiB** (script 475 KB, of which **third-party 315 KB**: `gtm.js` 125 KB + `gtag/js` 190 KB) | **First real Lighthouse run against the live domain — the 2026-08-23 and 2026-09-07 rows' "still owed" re-measure is now done.** Every §1 CWV target is met with margin: LCP ≤2.5s ✅, CLS ≤0.05 ✅ (0 on mobile), TBT ≤200ms ✅ (190ms, right under the target line, well under the 300ms hard cap), Speed Index ≤4.0s ✅. Total page weight (610 KiB) is well under the ≤1.2 MB mobile-home budget. **One budget line is confirmed over cap, as the 2026-09-01 row predicted it would be once GTM activated:** third-party JS is 315 KB vs the §1 ≤250 KB line — GTM (`gtm.js`, 125 KB) + the GA4 tag it loads (`gtag/js`, 190 KB). This is the accepted D-112 architecture (one measurement path, GTM-only, `afterInteractive`) doing its job; the CWV outcome it exists to protect (TBT, INP-proxy) is still within target, so this is recorded as a **known, accepted trade-off**, not a new open item — slimming it further is only worth doing if a future run shows TBT actually regressing past 200ms. **CrUX field data: none on any URL** (`loadingExperience` absent from every response) — Google's Chrome UX Report requires enough real Chrome users in a rolling 28-day window before it publishes anything for an origin; a brand-new low-traffic domain like this one simply doesn't have that yet. This is a traffic-volume fact, not a credentials or measurement failure — re-check in a few months once real visits accumulate, don't re-attempt sooner expecting a different result. Full JSON responses saved to session scratchpad, not the repo (no reason to commit raw API dumps). |
| 2026-09-07 | `img sizes` correction on the homepage hero, `/gallery/` cards, and `/gallery/{slug}/` photo grid (issue #27 comment) — no fresh Lighthouse run | n/a | n/a | n/a | n/a | n/a | n/a | **no JS change; image-request weight only, and only downward** | Real rendered widths measured live with Playwright against the local dev server at 390/768/1280/1920px (dev server only — no production re-baseline, so no Perf/FCP/LCP/TBT/CLS/SI numbers recorded here; see §5, "a dev server cannot verify production behaviour"). All three `sizes` attributes were wrong in the same direction — uncapped `vw` past the point the CSS grid/container actually stops growing — so the browser was requesting a wider `srcset` rung than the layout ever renders, worst case for the gallery-detail LCP image (`100vw` claimed at every breakpoint; real render caps at 1200px, the `--et-container-max` content width). Fixed to capped `px` values matching the measured caps: homepage hero `483px` (≥1024px) / `100vw`; gallery index cards `344px` (≥1024px) / `664px` (≥768px) / `100vw`; gallery-detail wide (LCP) image `1200px` (≥1024px) / `100vw`; gallery-detail grid image `588px` (≥768px) / `100vw`. This can only reduce or hold flat the downloaded LCP-image byte size on desktop viewports — it cannot regress any §1 metric. A full Lighthouse re-run against the live domain is still owed (see the 2026-08-23 and 2026-09-07 live-domain rows below) and will reflect this fix once run. Also checked while in the browser: `.et-body-sm` (14px / 21.7px line-height, ratio 1.55) and `.et-caption` (13px / 18.2px, ratio 1.4, used only for a short "Completed by 2026" label) at 390px — both read comfortably, no change made. |
| 2026-09-07 | Attempted live-domain PSI/CrUX run for issue #27 finding L-8 | — | — | — | — | — | — | — | **Still blocked** — no Google API credentials configured in this session, and the public `pagespeed.web.dev` report page is a JS app that returns only a "loading" shell to a non-interactive fetch. No field or lab numbers obtained. Needs a session with Google API credentials, or a person running PageSpeed Insights manually in a browser against the homepage + 2–3 inner pages and recording the result here. |
| 2026-09-04 | Sitewide `og:image`/`twitter:image` (issue #20 / H-3) — no fresh Lighthouse run | n/a | n/a | n/a | n/a | n/a | n/a | **0 KB added to any page's render path** | `og:image`/`twitter:image` are `<meta>` tags a browser never fetches during a normal page load — only social/messaging crawlers request the referenced file, out-of-band, when generating a link preview. The one new asset (`public/og/default.jpg`, 64 KB JPEG, rule 19's "dedicated 1200×630 crop") is not linked from any page's HTML `<img>`/CSS and is not part of First Load JS, LCP, or any Lighthouse metric. No script, font or client-boundary change. A re-measure was skipped as structurally inapplicable rather than run for form — every §1 metric this table tracks is about what a real visitor's browser downloads, and this change adds nothing to that. |
| 2026-09-01 | `/services/powder-room-renovations/`, isolated local production build of last-green commit `50ca5b7`, mobile, simulated throttling, **GTM env var SET** | 94 | 1.0s | 2.4s | ~190–260ms (clean runs); 145–486ms over 9 runs | 0 | 2.1s | ~465 KB script transfer, of which **~317 KB is the GTM container** | Retroactive check of the GitHub issue #12 powder-room content change (D-107). **With `NEXT_PUBLIC_GTM_ID` set (D-112), third-party JS is ~317 KB — over the §1 ≤250 KB budget**, and TBT approaches the 300 ms hard cap under machine load. GTM is not yet live on Vercel (D-112's env-var step is outstanding) — this row is the *post-activation* picture. Median of 9 runs on a heavily loaded shared machine; 3 runs were VM-noise outliers (perf 69/85/89) discarded per §5. |
| 2026-09-01 | Same page & build as the row above, but **GTM env var UNSET** (= current production reality — Vercel has no `NEXT_PUBLIC_GTM_ID`) | 96–97 (median 96.5) | 0.9–1.0s | 2.2s (clean); 2.5s median | 89–92ms | 0 | 0.9–1.5s | **148 KB script transfer** (10 files); total page 275 KB; 1 preloaded font (26 KB) | The issue #12 change is text + `FAQPage` JSON-LD only — **zero JS/image/font/dependency added**, so First Load JS, LCP-image weight and third-party JS are structurally unchanged by it. Every §1 gate and payload budget passes with margin; the new "about" paragraph, all 4 FAQ questions and the `FAQPage` block confirmed present in served HTML. No regression from D-107. Median of 8 runs; 3 VM-noise outliers (LCP ~3.8s) present in the spread. Comparable to the 2026-08-23 baseline conditions (also GTM-free). |
| 2026-08-23 | Local production build (`next start`), mobile, simulated throttling | 93–94 | 1.0s | 2.9s | 90–100ms | 0 | 3.5s | 179 KB gzip (D-80, over the 150 KB shared line, under the 230 KB per-route cap — accepted) | First recorded baseline, taken while triaging GitHub issue #5. **Not the live domain** — the Vercel deployment is behind Deployment Protection (`DECISIONS.md` O-11) and could not be measured anonymously. A single first run scored 84 with a 420ms TBT spike from shared-VM noise; discarded per §5's "never trust a single run" — the numbers above are the median of three runs. Re-measure against the real domain once DNS cuts over. |

---

## 5. Measurement runbook — traps that cost real time elsewhere

- **A dev server cannot verify production behaviour.** On the sibling project the CSP omitted
  `'unsafe-eval'`, so React never hydrated in dev and the analytics queue was never created — every
  JS behaviour test was invalid. **Always measure a production build.**
- **Never run two builds against the same output directory.** They corrupt each other and fail with
  misleading errors — missing manifests, missing generated types, socket hang-ups. At least six build
  failures across three sessions were collisions, not code faults. It is **not** antivirus; that
  hypothesis was tested and wrong.
- **Use an unused task-specific port and record the PID you start.** Do not assume `3210` is safe and
  do not kill an unknown port owner; other sessions and sibling projects may be using it. A stale
  `next start` process can serve the wrong build and create false passes or false defects.
- **For Playwright against `next dev`, wait for `load`, not `networkidle`.** Next's HMR WebSocket keeps
  the network active, so `networkidle` can time out even when the page is ready. Final performance
  verification still uses a production build.
- **Do not trust a background task's exit code.** A wrapped command reports the wrapper's status, so
  a failed build can report success. **Read the output file.**
- **Measure the canonical URL.** A bare-domain redirect adds a hop and distorts the result.
- **Use the configured `PAGESPEED_API_KEY` for live PSI.** The anonymous endpoint's shared quota is
  unreliable. No CrUX result on a low-traffic URL means Google lacks enough 28-day field samples; it
  is not proof of a performance failure and should not trigger repeated retries.
- **A curl timing is not a Core Web Vital.** Check `X-Vercel-Cache` and `Age` before interpreting it;
  a cache hit measures the network/cache path, not origin rendering.
- **Dismiss any consent banner before a scripted interaction** — an overlay silently swallows clicks.
- **Lighthouse emulation:** mobile is 412×823 at **DPR 1.75**; desktop 1350×940 at DPR 1. Picking the
  right srcset rung depends on getting the DPR right.
- **Never trust a single run**, and check it actually completed — an aborted run reports `NO_LCP` plus
  a wall of "Error!"/"Unscored" audits that look like real failures. An entire investigation on the
  sibling project began with exactly that false alarm.
- **Desktop flatters a site by roughly 25 points.** Google ranks on mobile. Report mobile.

---

## 6. Gate

- [ ] Baseline recorded before the change
- [ ] Build green; First Load JS within §1 and not materially above baseline
- [ ] Typecheck clean
- [ ] Lighthouse mobile re-run on a production build; §1 gates met
- [ ] §4 baseline table updated
- [ ] Any accepted regression written down with its reason
