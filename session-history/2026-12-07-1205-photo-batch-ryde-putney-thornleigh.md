<!-- session-checkpoint:v1 -->
# Session checkpoint — 2026-12 photo batch: Ryde, Putney, Thornleigh

- **Repository / issue:** `fardintolo123/elite-touch-revonations` — owner-supplied batch, tracked on #67 (Ryde part done).
- **Observed at:** 2026-12-07 12:05 Asia/Kabul.
- **Session:** DeepSeek Harness, root agent `lead`. Owner instruction: `D:\downloads\etr new images` — "new images to add".
- **Mode requested / work performed:** implement + verify, image pipeline per D-36 / PROJECT_CONTEXT K5.
- **Ownership:** released for handoff. Files touched: `lib/projects.ts`, `lib/suburbContent.ts`, `scripts/check-readability.mjs`, `docs/IMAGE_INVENTORY.md`, `public/images/projects/{bathroom-ryde,bathroom-putney,ensuite-thornleigh}/`.
- **Code:** `main` at `2e5ee56` (rebased onto `d8a7641` before pushing; no force, no history rewrite).
- **Publication:** pushed to `main`; Vercel deploys from it. **Owner approval of the contact sheet still pending (D-199).**
- **Verification:** `npx tsc --noEmit` clean; `npm run build --ignore-scripts` green at 130 static pages (127 → 130, the three new project pages); `npm run check:readability` 124/124 after adding the three routes to its hand-maintained list (it first reported them as "Unlisted built pages" — the documented false-pass trap); `npm run check:visual` exit 0 against a local production server; served HTML confirmed for all three project pages and for the Ryde suburb page (new heading present, the stale "no photographed Ryde job" claim gone, link to the project present).
- **Completed / takeaways:**
  - Three projects shipped from a 72-file, 1.39 GB batch: 8 photos, 59–123 KB each after conversion.
  - **Portrait sources vs 4:3 gallery tiles.** A naive conversion failed `check:visual` with cropRatio 2.0 against a 0.55–1.8 budget. Fixed by cropping to 4:3 deliberately. sharp's `attention` anchor kept the ceiling and cut the vanity, so room shots anchor `south` and detail shots `centre`. Alt text was then rewritten to describe the cropped frame, not the original.
  - **Stale image cache.** Next caches optimised variants by URL, so re-writing a file under the same name kept serving the old crop and the gate kept failing. Clearing `.next/cache/images` was the fix; recorded in `docs/IMAGE_INVENTORY.md` so the next photo session does not chase it.
  - **Two source photos rejected on sight:** a photographer reflected in a mirror, and a person standing in frame. Neither was published.
  - **Videos excluded:** 11 files, 1.28 GB of the 1.39 GB total. No video pipeline and no room in the performance budget.
  - **No Project Info documents**, so no budget, duration or scope is claimed anywhere on the three pages.
- **Remaining / blocker:** owner approval (D-199) of the rendered contact sheet; the 11 videos need an owner decision; `Ryde Bathroom renovation 2` and `Ensuite Ryde` stay held (reflection in the usable shots; only three photos, one verified).
- **Next action:** post the contact sheet to the owner and get an "approved" reply; then decide on video, and whether to finish the two held Ryde sets.
- **Approval:** push of a green, verified commit is automatic under the project rules. The **visual approval step is not** — it is the owner's reply.
- **GitHub sync:** #67 comment https://github.com/fardintolo123/elite-touch-revonations/issues/67#issuecomment-7475120925

## Batch economy

61 photos were supplied; 8 shipped. That ratio is the pipeline working, not lost effort: 11 files are video, and of the photos only a subset were individually verified. Anything published must be one a person has opened — D-36 step 9 — so the remaining 53 photos are inventory, not backlog debt. A second pass can take them, starting with `Ensuite Ryde`.
