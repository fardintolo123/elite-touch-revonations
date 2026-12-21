# Design standard · 9.5/10 on mobile and desktop

Owner direction, 20 December 2026. Every page should feel modern, smooth and specific to this business. **Each of eight criteria must reach 9.5/10 on each viewport**. The lowest grade sets the result. Do not round up, average scores, carry scores across devices or ship on a self-rating. The design tokens, factual rules, performance limits, conversion tracking and measurement holds still apply.

For Elite Touch Renovations, let a real renovation, careful cropping and calm editorial spacing explain the workmanship. Preserve Jost and the approved accent. Make room selection, evidence and the enquiry path easy to follow.

## What counts as evidence

Use the existing [taste guide](TASTE.md) as a critique aid. Compare against relevant examples in the project references and point to what is better or worse for this visitor. Give an observation for every grade. A score of 10 means exemplary work with compelling evidence, 9.5 means the task is clear and polished with only optional refinements, 9 means a visible or reproducible shortfall, 8 means repeated friction, and 7 or below indicates a serious or blocking defect. Leave an untested criterion unverified. An automated pass, an old baseline exception or the absence of a reported bug cannot establish a grade.

| Criterion and key | Check on the actual page |
|---|---|
| First impression · `impression` | Can someone identify the purpose, local relevance and next action from the first screen? Check the subject, sharpness, crop, heading, trust and any competing overlays. |
| Typography · `type` | Check readable contrast on actual backgrounds, hierarchy, line length, leading, real line breaks, orphans and fallback fonts. Try long names, larger text and zoom. Preserve the brand scale. |
| Spacing and composition · `composition` | Look from header to footer. Check gutters, space within and between groups, section rhythm, repeated cards, long text runs, photo context and alignment. |
| Modern visual identity · `identity` | Show how the page uses authentic local evidence, purposeful type, proportion and colour. Remove repetitive decoration or generic layouts only where they weaken meaning. |
| Smooth interactions · `interaction` | Observe a normal scroll, keyboard traversal, menu, focus return, anchors, FAQ, gallery and forms where present. Check feedback, jank, reduced motion, pointer and touch. Do not require animation. |
| Responsive usability · `responsive` | Check real mobile and desktop compositions, narrow-width wrapping, tap areas, sticky bars, navigation, keyboard visibility, controls under zoom, and absence of clipping or sideways overflow. |
| Conversion and task completion · `conversion` | Follow the visitor’s task, including recovery on utility pages. Verify the call path, credible reassurance, working actions, truthful pending/error/success states, retained answers and event counts. Use safe stubs for submissions. |
| Performance and stability · `performance` | Measure loading, layout shifts and responsiveness against the repository budgets on a production build. Check actual image resources, font swaps, delayed content and interaction latency. Distinguish local lab evidence from field performance. |

## Review and sign-off

1. Record the current commit, build, target visitor and one primary task. For an all-site audit reconcile the production inventory below with the sitemap, route sources and any published runtime pages. Include noindex pages, empty states, 404 and thank-you routes where present. Identify redirects separately. Document any protected, unavailable or dynamic routes without claiming they passed.
2. Review **390×844** with touch and **1440×900** with a mouse and keyboard. Capture the first screen, scroll through the entire page to load images and reveal content, then inspect the body, footer and interactive states. Retain the existing tablet and accessibility tests. Test at normal motion as well as reduced motion. Confirm image quality from decoded source pixels. Do not count framework or background assets as missing page photos.
3. Run `npm run check:visual` against a fresh local production build. Keep its native budgets intact. Check all affected URLs for a change, including every consumer of a shared component. A quarterly review covers the full inventory. A sample list alone cannot establish full coverage.
4. A reviewer who did not implement the change inspects the renders and task outcomes, scores the eight criteria and records supporting evidence. Link before/after views, measurements, failed steps and the exact revision. Keep private material out of public issues. An unresolved blocker, missing evidence, grade below 9.5 or failed mandatory test prevents design sign-off. If the task is to audit only, file the shortfalls and report the incomplete criteria. A review does not authorise unrelated redesign.
5. Search open and closed issues, last comments, decisions and prior intake before filing. Put new evidence on matching work. Group new failures by shared cause and file ownership with exact routes and widths. Follow [guardrails](../.agents/workflows/guardrails.md) for batches, timing and lanes. Compare the corrected render with the same failing case. Recheck interactions, accessibility and performance before closure. No extra owner approval reply is needed for a verified design change.

### Machine check of the review

Use Node from the project root. Keep review files in the designated evidence location. Use a local scratch directory on D: for temporary work and remove it at handoff.

```sh
node scripts/check-design-review.mjs --self-test
node scripts/check-design-review.mjs --inventory
node scripts/check-design-review.mjs review.json
```

For runtime URLs missing from the generated inventory, add `--extra /path-a,/path-b` to inventory and validation. For a limited change use `--routes /,/path-a` with every affected route. Label that result scoped. Resolve canonical aliases and do not count a redirected login as a review of protected content.

The JSON object contains `revision` (Git SHA), `implementer`, `reviewer`, `visualGate` (object with boolean `passed` and an `evidence` reference), and a `pages` array. Each row needs `route`, numeric `width` and `height`, a `blockers` array, and two objects named `scores` and `evidence`. Both objects use all eight keys above. Enter a number for each score and a nonempty supporting observation or evidence link for each criterion. Use null for missing grades. Log any blockers. Missing or duplicate rows, unchecked scores and active blockers fail validation. Confirm reviewer independence, revision and evidence authenticity manually. The script validates the record and never rates a design itself.

## Lessons from the 22 sources

Use this list when the relevant surface changes. The examples are prompts for inspection. Preserve the business model, approved content, source photos and measured results.

1. **Correcting form errors** (`1440498064725043`) — Keep labels visible. Validate on blur and recheck errored fields until valid. Link errors to fields, reserve room for feedback, test autofill, and keep identifiers as text with appropriate input modes.
2. **Iterating on a landing page** (`1899476261479509`) — Iterate from real rendered failures, one hypothesis at a time. Require independent evidence instead of a model scoring its own redesign.
3. **Generic visual patterns** (`1681285053675618`) — Check for generic combinations of decorative labels, stripes, fonts and repeated cards. Keep brand decisions that clarify a real choice.
4. **Social posting and fast indexing** (`1556295802570849`) — Reject bulk reposts, indexing tricks and ranking promises. Use relevant, original project evidence on approved channels only.
5. **Questions, internal links and outreach** (`1606417427005269`) — Answer real questions on the right page and link from relevant existing content using descriptive anchors. Earn relevant references without quotas or automatic outreach.
6. **Grouping choices** (`2360569791149858`) — Keep each choice, its implications and the next step together. Test legibility, prominence and wrapping on phones.
7. **Price plans and reassurance** (`1867629037600170`) — Use verified pricing context and reassurance at the decision point. Never invent tiers, scarcity, savings or guarantees.
8. **Editorial page layouts** (`1440890017378206`) — Let authentic imagery guide the editorial composition. Keep the reading order and image subject intact on small screens.
9. **Readable text and spacing** (`1134333712854585`) — Test contrast, line length, alignment, breathing room and reading order. Split dense material only if it helps scanning.
10. **Spacing in forms** (`4755223764802151`) — Keep labels closer to their controls than to the previous group. Verify space for hints and wrapped errors without cramped buttons.
11. **Specific design briefs** (`1351365973692623`) — Specify the business, real reference, typography, spacing, colour roles and primary action before designing.
12. **Loading states and stable placement** (`1919519336158051`) — Reserve the final layout during loading. Keep a useful status and recovery action. Require a positive acknowledgement before confirming a lead.
13. **Type scale and line height** (`1351319180357576`) — Use the existing type scale and deliberate leading. Check body readability and that nearby sizes communicate a real hierarchy.
14. **Twenty loading animations** (`1182931457483395`) — Prefer a meaningful status to decorative loaders. Bound waits, stop stale work and preserve reduced-motion feedback.
15. **Layered poster composition** (`3314858485371890`) — Borrow scale and composition from poster design without obscuring text or altering evidence photos.
16. **One focal point** (`2495866170944124`) — Give the most important action or subject space. Remove competing badges and duplicate headlines when they distract.
17. **Alignment guides** (`1526958262611164`) — Check shared edges across headings, icons, rows and buttons using the rendered layout.
18. **Avoiding stranded words** (`1501967691872787`) — Inspect line endings at real widths. Balance headings and use better prose wrapping where it helps without clipping or forced breaks.
19. **Proximity and grouping** (`1496859572635349`) — Use proximity to distinguish related controls, helper text and separate sections. Test narrow widths and zoom.
20. **Interaction and failure checks** (`1469453655311099`) — Test double activation, touch targets, first paint, reserved media space, Enter, anchor offsets, correction timing, failed requests, readable alerts and share previews.
21. **Keeping shade families consistent** (`1186233977231486`) — Use the approved palette consistently. Verify contrast and distinguish states with more than hue alone.
22. **Finding unanswered long queries** (`1580786497428251`) — Use the existing Search Console review to find unanswered questions. Test the literal filter on positive and negative cases. Verify query-to-page ownership, demand and intent before editing. No traffic guarantees.
