# Documentation map

What each root document and each `docs/` guide is for. Referenced from
[`CLAUDE.md`](../CLAUDE.md) → Documentation Map, which keeps only the files a session must open before
it starts: the instruction file has a hard 65,536-byte cap and the tail is truncated silently past it.

## Documentation Map

**Root — always relevant:**
- [PROJECT_CONTEXT.md](../PROJECT_CONTEXT.md) — business facts, architecture, and how the codebase
  actually behaves. The place for "why does it do that".
- [DECISIONS.md](../DECISIONS.md) — what was decided, why, and **what was rejected.** Check before
  proposing a change.
- [DESIGN.md](../DESIGN.md) — ⭐ **authoritative for brand, colour, type, spacing, components, motion.**
  Already written. Do not contradict it, and do not start a second design system.
- [Customer Reviews.md](../Customer%20Reviews.md) — the 19 real testimonials. **The only permitted source
  of review copy.**
- [service-areas.json](../service-areas.json) — ⭐ **machine-readable service areas:** every suburb with
  slug, postcode, tier and Tier-1 URL. **Generate location routes from this file; never retype the
  list.** Entries flagged `isNotASuburb` exist for postcode completeness and get no service-area copy.
- `ETR images/` · `ETR images and reviews/` — **33 original image files (19 + 14), tracked in the
  repository but not approved for production use.** They include raw/mostly raw room images and
  marketing graphics. Every image — these 33 and any added later — follows one standing pipeline
  before it ships: **Detect → Inventory → Verify → Flag issues → Approve → Add to repo → Commit →
  Use public asset URL → Add accurate alt text** (decision record D-36 in [DECISIONS.md](../DECISIONS.md)).
  This is automatic — don't wait to be told to run it again.
- [docs/IMAGE_INVENTORY.md](IMAGE_INVENTORY.md) — ⭐ **Detect/Inventory/Verify are done for all 34
  files in the original batch** (the 33 plus the root logo). **Approve is not** for that batch — read
  the flags before shortlisting anything from it (an unverified testimonial not in `Customer Reviews.md`,
  an undocumented family member, unconfirmed provenance on several template graphics). The later
  2026-08-25 project-photo batch is documented separately; do not conflate the two inventories.
- [Web Design Research.md](../Web%20Design%20Research.md) — background UX/CRO reference. Useful reading,
  **not** a rulebook; where it disagrees with `DESIGN.md`, `DESIGN.md` wins.
- `plans/` — **active execution checklists only.** A completed, cancelled or superseded plan is not
  permanent documentation; transfer durable decisions to `DECISIONS.md`, mechanics to
  `PROJECT_CONTEXT.md`, write the session handoff, then delete the stale plan.
- `session-history/` — detailed historical handoffs. Use them to find repeated failure patterns and
  prior reasoning, **not** as current status. Verify every claimed route, flag, count, open item and
  implementation detail against current code and the higher sources below before acting.

**`docs/` — specialised guides:**
- [docs/SEO_CONTENT_GUIDE.md](SEO_CONTENT_GUIDE.md) — how to plan and write pages and posts:
  keyword rules, search intent, local SEO, internal linking, schema, trust signals.
- [docs/PERFORMANCE_BUDGET.md](PERFORMANCE_BUDGET.md) — ⭐ budgets, the before/after regression
  process, and the measurement runbook. Read before **any** change that adds weight.
- [docs/SEO_AEO_GEO_CHECKLIST.md](SEO_AEO_GEO_CHECKLIST.md) — per-page QA gate before shipping.
- [docs/CONTENT_QUALITY_CHECKLIST.md](CONTENT_QUALITY_CHECKLIST.md) — copy quality, readability,
  keyword placement, conversion requirements.
- [docs/DISTINCTIVE_DESIGN_CHECKLIST.md](DISTINCTIVE_DESIGN_CHECKLIST.md) — ⭐ **the "must not look
  AI-generated" standard** (owner, 2026-10-28, D-158): the AI-default patterns as they show up here,
  the per-section test, the rendered-screenshot workflow, and the evidence needed before a design
  change is done. Read for **any** page, section or UI work, new or existing.
- [docs/BATHROOM_SITE_STRUCTURE.md](BATHROOM_SITE_STRUCTURE.md) — which suburbs get a dedicated
  page (Tier 1) vs. a regional hub (Tier 2), the agreed URL/route structure and internal-linking rule,
  the competitive landscape, and GKP-confirmed keyword volumes. Read before creating any suburb or
  location page.
- [docs/heatmap-setup.md](heatmap-setup.md) — owner activation for the first-party heatmap:
  Supabase migrations, Auth user, `OWNER_EMAILS`, environment names, consent/GTM behavior and the
  access/retention checks. Read before changing the `/api/heatmap/` route, collector, auth client or
  dashboard.

---
