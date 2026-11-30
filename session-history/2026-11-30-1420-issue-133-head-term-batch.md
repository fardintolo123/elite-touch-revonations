# Session handoff — head-term ownership & rank tracking batch (#133)

<!-- session-checkpoint:v1 -->

- Repository / issue: `fardintolo123/elite-touch-revonations` · tracker #133 · members #129, #130, #131, #132
- Observed at: 2026-11-30 14:20 +04:30 (Asia/Kabul)
- Session: DeepSeek Harness root agent (DeepSeek), checkout `D:\1\elite-touch-revonations`, branch `main`
- Mode requested / work performed: implement the batch. Owner instruction: *run "Batch: Head-term ownership & rank tracking"*. Implemented #129 and #130 end to end, verified #131, stopped #132 at its own blocker.
- Ownership: released for handoff.
- GitHub state / work status: #129 **closed (completed)** · #130 **closed (completed)** · #131 **open, date-gated to 2026-12-12** · #132 **open, blocked upstream, not started**
- Code: `main` at `cd29ea4` (three commits on top of `9d46c53`), pushed to origin
- Publication: **deployed** — Vercel served the new titles, the six suburb anchors and the new `sameAs` while verification was running
- Recovery: everything is in the pushed commits and the four issue comments. The isolated build worktree is `D:\tmp\etr-headterm-20261130` (throwaway; screenshots in `D:\tmp\etr-shots`)

## What was done

1. **#129 — the homepage owns "bathroom renovations Sydney"** (`ee8784e`)
   - `/services/` → title "Our four renovation services", H1 "Bathroom, ensuite, laundry and powder room renovations."
   - `/ai/` → title "Business facts for AI assistants", H1 "The facts about our business, for AI assistants."
   - hub → H1 "Full bathroom renovations: process, prices and areas", title "Full Bathroom Renovations"
   - `sameAs` → `https://www.google.com/search?kgmid=/g/11w1wjf1yw`; new `googleBusinessProfile.entityUrl` documents how it was verified and why the `?cid=` form was not used
   - `DECISIONS.md` **D-200** (D-199 was taken by the visual-gate session mid-task)
2. **#130 — Tier-1 suburb page inlinks** (`8d76b5c`)
   - `components/AreasServedLinks.tsx` links a featured suburb only when `publishedSuburbs()` says it has a page; `aria-label="Bathroom renovations in <Suburb>"`; plain text otherwise
   - inlinks 2/3/2/2/2/4 → 9/10/9/9/9/11
3. **#131** — reconciled only. D-197 and the two docs already held the verdicts; the three static acceptance boxes are now ticked; the 2026-12-12 re-check stays open.
4. **#132** — stopped before touching a file: 4EP #637/#605/#638/#639 are open and the port sources do not exist yet.

## Verification (all run, none assumed)

- Build green, 125 static pages, route table unchanged — in an isolated worktree with its own `npm ci`, because another session was building in the main checkout
- `check:readability` 119/119 · `check:design` PASS
- 119/119 sitemap URLs crawled: bare head phrase now on `/` only (was four pages); one blog H1 asks "What changes the cost of a bathroom renovation in Sydney?" inside a cost guide — a sentence, not a title claim
- Schema/canonical diff against a local build of `9d46c53`: canonicals identical, JSON-LD differs only in `sameAs[0]` and the two page names
- 41 internal links on the changed pages all 200; 390/1440 renders show no overflow and tap-to-call above the fold

## Review, follow-up and closure (same session, 15:35)

An independent reviewer agent (fresh context, did not build the changes) read both diffs and re-verified against the live site: **PASS on #129 and #130, no P0/P1**, five P2s. It re-crawled 119 URLs and re-measured the Tier-1 inlinks itself (10/9/9/9/9/11).

Three P2s fixed before closing (`cd29ea4`):

1. stale `metaTitle` comment on the service page;
2. **`sameAs` moved from a `kgmid` search URL to the real Maps listing URL.** The listing was resolved in a headless Chrome session: place page "Elite Touch Renovations Pty Ltd", 86 Elizabeth St, Granville NSW 2142, hex `0x4a61f75db14fb24f:0x5d9448cf39ae7271`; 0x5d9448cf39ae7271 = **6743094596943639153**, and `https://maps.google.com/?cid=6743094596943639153` re-opened to the same place. This needed a browser because Maps serves no place data server-side from this machine (consent + client rendering), which is why the first pass had recorded an entity URL instead. D-200 amended, not duplicated;
3. code comment reduced to verified facts.

Two P2s kept as judgement calls, recorded on #129: pre-existing qualified titles on `/packages/`, `/gallery/`, `/blog/` and the `/contact-us/` H1; and the hub title now carrying no "Sydney" (a direct consequence of the ban).

#129 and #130 are **closed as completed**; the tracker body ticks both. The deferred 28-day measurement is carried on the plan, so closing does not drop it.

## Sitemap follow-up (18:30, `330b9cf`)

The owner submitted `sitemap.xml` in Search Console after the deployment. Checking it also found that `/services/` and `/ai/` still advertised 2026-09-20 and 2026-11-09 there, and that `/` and `/gallery/` had not moved either — so the sitemap was telling Google nothing had changed. One dated constant (`2026-11-30`) now covers exactly the five pages whose rendered content changed (home, `/services/`, `/ai/`, `/gallery/`, bathroom hub); every other lastmod is untouched, because inflating dates spends the sitemap's credibility (#23 / M-2). Live values verified after deploy.

## Open items and exact next actions
1. `sunrise #132` once 4EP #637, #605, #638 and #639 are closed; remember the Search Console "Generative AI features" column (D-198) and the API-vs-TSV owner question.
2. `sunrise #131` on/after **2026-12-12** for the apex-URL re-pull; the owner's Parramatta service-area answer is still outstanding.
3. On/after **2026-12-24**, run the two 28-day measurements carried on `plans/head-term-ownership-2026-11.md` (head query, five suburb queries).
4. Owner owes three Search Console "Request indexing" clicks (`/services/`, `/ai/`, hub) with dates recorded on #129.
5. When the batch's two remaining issues close, delete the milestone (title starts with `Batch:`).

## Environment notes for the next session

- `npx tsc --noEmit` is unusable in this checkout: `node_modules/next/dist` contains zero `.d.ts` files, so every `next/*` import reports TS7016. The Next build's own TypeScript step passes. Reinstalling `node_modules` would fix it; that was deliberately not done while another session was building.
- **D-199 was taken by the visual-gate session mid-task**; this batch used D-200. Check the highest ID again before writing any decision row.
- Another session held uncommitted work in this checkout all session (visual gate). No commit here touched their files; when `app/services/[slug]/page.tsx` was shared, only this session's hunk was staged with `git apply --cached` and the index was committed without a pathspec.
- This machine's `pwsh` is Windows PowerShell 5.1: `>` redirection writes UTF-16, which `git apply` rejects. Write patches with `[System.IO.File]::WriteAllText(..., UTF8Encoding($false))`.
- Google Maps needs a real browser here: a plain fetch redirects to the consent page, so anything that reads place data (CIDs, addresses) must use Playwright with system Chrome.
