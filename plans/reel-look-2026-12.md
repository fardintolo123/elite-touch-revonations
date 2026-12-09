# Reel look (Northlight / Fernhall) — issue #160

Owner, 2026-12-07: "i want my sites to look like that except the scrolling lock" and "i want my
site to look like that not to copy every component". Decision row: D-207. Research (owner's local
folder): `video-eyes/research/2026-12-01-modern-service-site-research/README.md` §G–§H.

Status: in progress (Claude, 2026-12-07). Work happens in a detached worktree and is pushed to
`main` as fast-forward commits, because another session is building in the main checkout.

## Direction (written before code, D-158)

**What makes it Elite Touch, not the reel.** The reels sell with a dark inset hero card, one
loud accent, two-voice headlines, soft white rounded cards and one toy. Elite Touch already has
the accent (magenta, `#DD0880`), the type (Jost 300/600 two voices, #148) and the soft card
(#148). What it lacks is the reels' framing: the inset card with the header inside it, the
trust strip, a product switcher and the "picture builds as you answer" moment. Those are what
this issue adds. The evidence stays ours: the Artarmon photo, the published package sheet, the
build durations and the four rooms.

| Reel element | Verdict here | Why |
|---|---|---|
| Inset dark hero card, header inside it | **Adopt** — homepage, service backdrop heroes and suburb heroes | The strongest "look" signal. The header becomes a dark glass bar with its own background, so its text never sits on the photo (D-203's stop was white text on a bright ceiling) |
| Rotating benefit word | **Adapt** — in the supporting line, not the H1 | The H1 owns "bathroom renovations … Sydney" (D-200) and must not change. CSS only |
| Trust marquee | **Adapt** — plain text with line icons along the bottom of the hero card, no pills (D-202) | Carries the facts D-175 kept in the hero. Licence and AS 3740 stay out of the hero (D-175) |
| Stats bento / proof card | **Skip** | Would repeat the marquee facts (D-174: say it once) |
| Option switcher with line drawings ("Four ways to go up") | **Adopt as the package switcher** | Real published data: three tiers, from-prices with their size basis (D-60/D-61), drawn to scale. Replaces the "three questions" panel, whose answers are already in the FAQ |
| Scroll-pinned "Seven weeks" timeline | **Reject** (owner) | The existing process line (scroll-linked drawing, never pinned) stays |
| Quiz whose picture builds as you answer | **Adopt** — the one new interaction | Feeds the existing enquiry form (room, timing, size note). #152 comes back on the 2026-12-07 instruction |
| Value / cost calculator | **Skip** (#151 stays closed) | Prices are "from" prices; a calculator would imply figures we do not publish |
| Review distribution chart | **Skip** | No per-star data is held; the 5.0 / 19 snapshot is already shown |
| Expandable project cards | **Skip** | The work strip already shows real projects |
| Numbered FAQ cards | **Adopt** — shared `FaqList` and the homepage list | Pure styling; answers stay in the server HTML |
| Dark photo CTA card | **Adopt** — `ContactSection` left column | Shared, so every page inherits it. A photograph, so the background set (D-202) still holds |
| Sticky mobile call bar | **Skip** (#150 stays closed) | The header call stays on screen |

**Accent and type.** Magenta stays the only saturated hue: fills `#DD0880`, text on light `#B10666`,
text on dark `#EC4BA0`. Jost only, setup at 300 and payoff at 600. Dark surfaces are the existing
ink (`#141416`), so the hero card and the header read as one object.

**Signature interactions (two per homepage).** The X-ray before/after lens (D-160, kept) and the
plan that builds as you answer (new). The package switcher is a tablist, not a toy.

**Motion.** Rotating word and marquee: CSS keyframes, static under `prefers-reduced-motion`.
Planner layers fade/scale in on answer, instant under reduced motion. No scroll capture anywhere.

## Checklist
- [x] Health alert #158 checked: robot looked for the old spam-trap name; fixed in 71113ab.
- [x] Duplicate check; #160 created; D-207 written.
Built on branch `reel-look-160` (cfa27e3), type check green, nothing else verified yet:
- [x] Header: floating dark glass bar on every page.
- [x] Hero card: homepage, `.et-hero-backdrop`, `.et-location-hero` inset under the header.
- [x] Homepage hero: rotating word, marquee band, room starter on the card.
- [x] Package switcher (data moved to `lib/packageStarts.ts`).
- [x] Bathroom planner feeding the enquiry form.
- [x] Numbered FAQ cards; closing dark photo card; inset footer.
- [x] #159's CSS fixes (the 100svh one was already on `main`).

## Verification batch
Milestone "Batch: Reel look verification", tracker #160. In order, one writer at a time, all on `reel-look-160`:
- [x] A. #161 Build, First Load JS, check:design (reasoned baseline), check:readability, sloplint triage. DeepSeek. — done `496a8ee`: 131 pages / 127 HTML (main 127), `/` 157.4 kB and shared 140.9 kB within budget, design and readability green.
- [x] B. #162 Planner to enquiry form hand-off, keyboard use, `tel:` anchors. DeepSeek. — done, 65/65 Playwright checks, no source change.
- [x] C. #163 check:visual, 390/1440 sweep of every page class, reduced motion, contrast, served HTML. DeepSeek. — done `135cdcd` + `d63d634`: gate green (39/39), sweep all checks, 5 D-207 baseline entries.
- [x] D. #164 Independent review, fast-forward merge to `main`, contact sheet on #160, close #159, delete the branch. Claude. — done `95b0321`, live, contact sheet posted, #159 closed, branch deleted.
- [ ] Owner "approved" on #160 (D-199). Then delete this plan and the milestone.
