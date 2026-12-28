# #156 — Enquiry proof line: measured stop-condition blocker — 2026-12-28

**Status: BLOCKED at the issue's own stop condition. Source is unmodified; #156 stays open.**
Manager decision 2026-12-28: option D — do not waive the stop condition. No A/B/C deviation or
copy change without owner approval.

Base: fresh worktree `D:\tmp\etr-issue156-2026-12-27`, branch
`conversion/enquiry-proof-line-2026-12-27`, from `origin/main`
`1522dda7f90be37283002c3446c4fed1747fc072`. A fresh production build of that base: 131 pages,
exit 0. Only this evidence folder is added to the worktree; no source file, CSS, app, lib,
tracking, budget, baseline or deploy was touched.

> Sequencing note: PR #209 (`conversion/enquiry-form-recovery-2026-12-24`, #179–#181) is still
> **draft and unmerged**; `origin/main` therefore contains none of that work. This worktree is
> exactly `origin/main` with this evidence only. No #178 file was modified or merged.

## Measured before-state — current `origin/main` `1522dda`, 131-page production build

Playwright, Chromium, 390×844 (touch) and 1440×900. On each of `/`,
`/services/bathroom-renovations/` and `/contact-us/`: pick a room on step 1, scroll the Send
button into the viewport, then measure. `before/measure-before.json` has the full records;
`before/*-send.png` is the viewport with Send on screen and `before/*-card.png` the whole card.

| Viewport | Route | Card w / padding | Content column | Ratings in `#enquire` | Ratings inside form | Rating size | Gap: rating bottom → Send top | Proof line |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 390 | `/` | 350 / 32px | 286px | 1 | **0** | 286×48 (2 lines) | **907.5px** | absent |
| 390 | `/services/bathroom-renovations/` | 350 / 32px | 286px | 1 | **0** | 286×48 (2 lines) | **907.5px** | absent |
| 390 | `/contact-us/` | 350 / 32px | 286px | 1 | **0** | 286×48 (2 lines) | **907.5px** | absent |
| 1440 | `/` | 588 / 40px | 508px | 1 | **0** | 329.45×24 (1 line) | **814.25px** | absent |
| 1440 | `/services/bathroom-renovations/` | 588 / 40px | 508px | 1 | **0** | 329.45×24 (1 line) | **814.25px** | absent |
| 1440 | `/contact-us/` | 588 / 40px | 508px | 1 | **0** | 329.45×24 (1 line) | **814.25px** | absent |

All six: HTTP 200, Send in viewport (`inViewport: true`), the one rating NOT in the viewport,
0 horizontal overflow, 0 page errors. The rating sits above the form on every route (the shared
`ContactSection` at `components/ContactSection.tsx:120`); the only proof near the decision point is
nearly a screen away above it. `proof-measure.cjs` re-runs the measurement against any base URL.

## Why the required line cannot fit at 390 without 3+ lines

Issue #156 required line: `GoogleRating compact` · NSW Builder Licence (475204C) · 10-year
workmanship warranty. Issue stop condition: *“Stop and report if: the line can't fit under Send
at 390 without wrapping into three or more lines.”*

Probes were run in the real card with the loaded Jost font (`document.fonts` loaded). Text widths
include the full rating copy (`5.0 out of 5 on Google` + `20 Google reviews`) at the compact
token sizes unless stated.

| Attempt at 390 | Result |
|---|---|
| Existing `GoogleRating compact` alone at the 286px content column | 286×48 → **2 lines** (score pill row + copy row) |
| Natural 13px inline flow of rating + facts at 286px | **3 lines** (259 / 227 / 122px wide) |
| Same at 300px and 318px | still **3 lines** |
| 13px flow at 330px | 2 lines (line break falls between “NSW” and “Builder”) |
| 13px flow at 350px (full card width, outside the 32px padding) | 2 lines (break between “Builder” and “Licence”) |
| `NSW Builder Licence 475204C · 10-year workmanship warranty` alone at 13px | **352.94px wide** — wider than 350 |
| Facts at 12.5px / 12px, 286px | 3 lines / 3 lines (normal tracking) |
| 12px at 286px with `letter-spacing:-0.02em` | 2 lines — sub-token type and negative tracking |
| Compact rating downsized to 13px (one 268px line) + facts at 13px at 286px | **3 lines** (rating 1 + facts 2: 352.94 > 286) |
| Full card width 350px (negative 32px margins, i.e. breaks the 32px card padding) + normal compact rating + 13px facts | **3 lines** (rating 1 + facts 2: 352.94 > 350) |
| 334px wide + facts at the 12px eyebrow token (329.7px) + normal compact rating | 2 lines, **but** text sits ~4px from the card edge and is misaligned with the fields and Send (`prototypes/compromise-334w-12px-facts-390.png`) |

At 1440 the content column is 508px: the rating is one 329.45×24 line and a 13px facts line is
352.94px, so a 2-line proof block would fit there. The blocker is specifically 390×844.

Only `GoogleRating compact` at its own compact typography (16px/15px copy, 20px score row) gives a
single 329.45px-wide line, and only if the line is allowed outside the card padding. Every
combination that keeps the 286px content column and the 13px caption token reaches 3+ lines.
Shortening the wording would make it fit but is a copy change and is not authorised.

## What was not done

- No source change: `git diff` is empty; only this evidence folder is untracked then committed
  alone. No edit to `components/EnquiryForm.tsx`, `ContactSection.tsx`, `app/page.tsx`,
  `GoogleRating.tsx`, `app/globals.css`, `lib/*`, tracking, deployment, budgets or baselines.
- No tracking/platform change and no enquiry sent.
- No merge, deploy, PR, budget or baseline change. PR #209 untouched.

## Decision and next step

Manager decision: **D** — do not waive the stop condition; leave #156 open with source unmodified.
The owner options are recorded by the manager: allow 3–4 lines, widen the block and break the
32px padding role, approve shorter copy, or leave blocked. Resume #156 only with one of those
explicitly approved.

Evidence files: `before/measure-before.json` (six records), `before/*.png` (6 viewport + 6 card
captures), `proof-measure.cjs` (measurement script), `prototypes/` (the two near-fit probes
illustrating why no compromise was shipped).
