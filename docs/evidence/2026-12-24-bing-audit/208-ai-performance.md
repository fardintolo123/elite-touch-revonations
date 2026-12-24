# #208 Bing AI Performance — ETR — 2026-12-24

**Status: BLOCKED — no Bing AI Performance data available this session.** No Bing or AI-visibility
metric is claimed below. The existing AI-answer baseline is Google/ChatGPT/Gemini work (2026-11-29)
and is labelled as such.

## Exact Bing data needed

- **Property:** verified ETR property for `https://www.elitetouchrenovations.au/` in Bing Webmaster
  Tools. Confirm whether the owner account has access to the **AI Performance** report.
- **View:** Bing Webmaster Tools → **AI Performance** (if exposed for the property). Capture:
  - prompts/queries, date, country/device, cited pages and any impressions/clicks or other metrics
    the tool shows;
  - which competitors/pages appear.
- **If the report is not available for this property:** record that exact limitation (screen/status)
  and the date, then test the questions below manually when a browser session is available.
- **Date:** capture date on reattachment.

## Questions to test (from the existing baseline, #128 — not Bing data)

Source: `plans/ai-answers/2026-11-baseline.md` and its TSV. The 12 buyer questions are grouped E1–E12:

- **E1–E4 (hire):** best bathroom renovators Sydney · Hornsby · Inner West · North Shore
- **E5–E8 (cost):** full · small or ensuite · strata · packages
- **E9–E12 (trust):** licence · warranty · waterproofing standard · how to choose

Run these in Bing's AI surfaces (Copilot / Bing AI answers) when browser access is available, with
the signed-out state, country/device recorded, and capture cited pages.

## Existing evidence (NON-BING; Google/ChatGPT/Gemini baseline 2026-11-29)

- **ChatGPT:** named ETR in 1 of 12 questions (E8, as a package provider); cited the site once
  (E8 run 2, cost guide).
- **Gemini:** 0 / 12 named; no sources shown.
- **Google AI Mode:** 0 / 12 named; 0 citations — builds hire answers from Google Business Profiles.
- **Perplexity:** not run (Cloudflare human check).
- Method note: signed out; vantage `loc=NL` (not AU) — a documented limitation of the Nov 2026 run.

These figures are recorded only to scope the Bing test; they are **not** Bing AI metrics and must
not be compared directly to a Bing AI report.

## Content/entity follow-ups (short list — to validate against Bing AI data)

- **#128** (CLOSED) — AI-answer baseline / AI citation work.
- **#153** (OPEN, owner) — claim the ChatGPT business listing in Business Hub.
- **#142** (OPEN) — link inventory / authority (earned mentions feed AI answers).
- **#145** (OPEN, owner) — map listings (Google/Bing/Apple) — entity consistency.
- **Local facts (verified 2026-12-24, NON-BING):** `llms.txt` returns HTTP 200; homepage emits
  `HomeAndConstructionBusiness` + `Organization` JSON-LD with phone, Granville address and 6
  `sameAs` entries; Home FAQPage has 11 questions with plain-text answers; rating 5.0/20 matches schema.

No new issue created: without Bing AI Performance data there is no distinct validated finding.
The list above is the content/entity follow-up set already owned by existing issues.

## Acceptance criteria status

- [ ] Dated baseline with the tool data **or** the precise access limitation — **limitation recorded
  here; Bing/AI Performance capture still needed**.
- [ ] Top cited pages/competitors and short content/entity follow-ups — follow-ups above are from
  existing AI baseline; Bing-specific top cited pages unavailable.
- [x] No unverifiable AI-visibility claim.
- [x] No estimate presented as a Bing metric; no existing issue duplicated.
