# Batch: 9.5/10 design review — mobile and desktop (#183)

## Status — 2026-12-21 19:55 +04:30

Implementation is committed at `51253b4` and verified with the independent
90-route, 180-row review (`docs/evidence/2026-12-21-batch-183/review.json`,
validator PASS). The #184, #185 and #186 work items are closed or being closed
on their own acceptance scope. **The batch is deliberately paused**, not
complete: #187 and #188 are `Not before: 2026-12-24`, and #183 stays open for
the known `/ai/` hero-crop residual owned by #187.

## Outcome

Run the actionable members of milestone #16 in checklist order and leave the
date-gated members unstarted. Each completed member needs rendered evidence at
390×844 and 1440×900, the native visual gate, a scoped 9.5/10 review record
with an independent reviewer, and its issue checkpoint.

## Live checklist

- [x] **#184** — fix mobile overflow and restore the title/navigation to the
      first screen on the lighting and heritage guide covers. Verified; the
      independent review says it can close.
- [x] **#185** — compact the shared mobile footer to ≤1.4 screens while keeping
      every destination and desktop alignment. Verified; independent review
      says it can close on its acceptance criteria.
- [x] **#186** — improve the mobile guide index and long guide reading paths.
      All 83 guide articles were retested; 17 additional long guides beyond the
      audit's 61-path table also needed a visual break and were fixed. 76
      guides now carry 1–2 curated project figures, 7 short guides none; the
      mobile index is compact. Verified; independent review says it can close
      on its scope, with `/ai/` crop still owned by #187.
- [ ] **#187** — waiting: `Not before: 2026-12-24`. Do not start today.
- [ ] **#188** — waiting: `Not before: 2026-12-24`. Do not start today.
- [x] Reconcile the tracker checklist, add a batch checkpoint, and keep this
      plan until the date-gated members finish.

## Scope and files

- #184: `components/PageHero.tsx`, `app/blog/[slug]/page.tsx`,
  `app/blog/blog.module.css`, `app/globals.css`, focused tests.
- #185: `components/layout/SiteFooter.tsx`, `app/globals.css`, focused tests.
- #186: `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`,
  `app/blog/blog.module.css`, `components/PageHero.tsx`, `app/ai/page.tsx`,
  `app/privacy/page.tsx`, `app/terms/page.tsx`, focused tests plus only shared
  components needed for the guide visuals.
- Do not modify `components/ContactSection.tsx`, pricing/claims, tracking, form
  behaviour, budget/hold files, or records owned by other issues.

## Verification

- Reproduce each failure on a fresh production build before editing.
- Quick check after each edit: `npm run typecheck`; browser assertions at
  390×844 and 1440×900.
- Final gate: `npm run build --ignore-scripts`, Node server on a dedicated
  unused port, `npm run check:visual -- <base-url>` (preserve tablet), and
  `node scripts/check-design-review.mjs review.json --routes <affected>`.
- Independent reviewer inspects the before/after evidence and reruns the
  failing case and a control. No self-certification.
- Record the source revision, browser evidence and any unverified item.
- Evidence: `docs/evidence/2026-12-21-batch-183/` (review, reports, comparison
  pack). Full local capture set: `D:\tmp\etr-batch183\`.

## Next trigger

Run `sunrise #183` on or after 2026-12-24, then #187 followed by #188. Re-run
the full inventory gate and independent review after those land. #176/#177
remain open live health alerts (Vercel 402 / DEPLOYMENT_DISABLED) and are not
part of this batch record.

## Stop conditions

Stop the batch if a failure does not reproduce, a fix needs files outside the
issue's ownership, an overlapping change lands, the deployment/live-data hold
blocks verification, or an owner decision is required. Never start #187 or #188
before 2026-12-24.
