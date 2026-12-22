# Owner visual review batch 189 — 2026-12-22

## Status

In progress on branch `design/owner-review-2026-12-22` from `origin/main` `27b9e0b`.
Owner review triaged in `docs/source-copy/2026-12-22-owner-review-triage.md`.
Milestone 17 / tracker #189.

## Live checklist

- [ ] **#190** — replace the home Then/Now X-ray lens with a static, labelled The Rocks before/after pair; keep the section, facts and gallery link; remove unused lens/client code and update docs/decision.
- [ ] **#191** — remove visible em dashes from blog copy, form success message and missing-year fallback; keep verbatim reviews and display formatter.
- [ ] **#192** — cut the home hero to two CTAs (Book a free on-site measure + See our services); remove the room picker and separate call link from the hero; keep header call and form/planner room choice; clean unused room-starter code.
- [ ] **#193** — remove the rotating hero word and the scroll-drawn process-line animation; keep allowed fades, marquee, hover and planner motion.
- [ ] Final gate: typecheck, production build, `check:visual`, readability, scoped 9.5 review, accessibility/focus/landmarks/navigation checks, reduced-motion and 320/768/720 checks.
- [ ] Independent reviewer pass for every issue; issue checkpoints; tracker closure; batch evidence commit.

## Files and overlap

- Batch branch files: `app/page.tsx`, `app/page.module.css`, `app/globals.css`, `components/XRayLens.*`, `components/HomeEnquiryStarter.tsx`, `components/EnquiryForm.tsx`, `lib/beforeAfterPairs.ts`, `lib/blog.ts`, `lib/actions.ts`, `DESIGN.md`, `PROJECT_CONTEXT.md`, `DECISIONS.md`, triage/evidence/plan.
- Never remove or retune the home hero image, global image fitting, form state/validation, business facts, pricing, call tracking, `TrustMarquee` or the planner motion. #187/#188 stay waiting in #183; coordinate shared `app/page.tsx`/`app/globals.css` and do not duplicate their scope.
- Keep 390×844 and 1440×900 in scope; also preserve 768 and reduced-motion gates. Independent review must differ from the implementer.

## Next trigger

Complete in issue order #190 → #191 → #192 → #193, then independent review and evidence. The batch is not date-gated; do not wait for the 24 December gates on #187/#188.
