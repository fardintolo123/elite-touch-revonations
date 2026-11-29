# AI-answer baseline — Elite Touch Renovations, 2026-11-29 (#128)

**What this is.** One run of 12 Sydney bathroom-renovation buyer questions through the AI assistants, to
record who they name and which sources they use. Results, one row per answer:
[2026-11-baseline.tsv](2026-11-baseline.tsv). The same method ran for 4 Elements Painting
(fardintolo123/4ElementsPainting#635). Run by Claude in the Claude app's built-in browser. The file name
says 2026-11 because the run happened on 2026-11-29; #128 had planned `2026-12-baseline`.

This repository is public: the files hold only what the answers said and the public pages they cited.

## Method and limits

- **Signed out on every surface.** Signed-in answers were discarded because account memory changed them.
- **Vantage `loc=NL`** (`cdn-cgi/trace`). Google rows used `gl=au&hl=en` but are **non-AU vantage**.
- **Answers recorded: 37** (ChatGPT 12 plus one second run of E8, Gemini 12, Google AI Mode 12) of the 96
  planned. **Perplexity 0/12:** a Cloudflare "verify you are human" check that only a person may tick.
  **Second runs:** only E8. The app's browser pane was hidden and the assistants stall in a hidden pane.
- ChatGPT shows sources as named badges; the site names behind them were read from their pop-overs.
  Signed-out Gemini shows almost no sources.

| # | Question (group) | Source |
|---|---|---|
| E1–E4 | best bathroom renovators Sydney · Hornsby · Inner West · North Shore (hire) | GSC "bathroom renovations sydney" 125 impr, "bathroom renovations hornsby" 776, "… inner west" 36, "… north shore" 30 |
| E5–E8 | full · small or ensuite · strata · packages (cost) | GSC "bathroom renovation cost sydney", "small bathroom renovations sydney" 26, "strata renovations sydney" 35, "bathroom renovation packages sydney" 29 |
| E9–E12 | licence · warranty · waterproofing standard · how to choose (trust) | GSC "bathroom remodel warranty" 35 (position 4.4), "bathroom waterproofing" 250 |

## Results

| Surface | Named | Cited as a source | Notes |
|---|---|---|---|
| ChatGPT | 1 / 12 (E8, as a package provider) | 1 (E8 run 2, the cost guide) | the run-2 citation was for "$25,000–$30,000 for larger or more premium bathrooms" |
| Gemini | 0 / 12 | 0 / 12 | |
| Google AI Mode | 0 / 12 | 0 / 12 | cites competitors' guides for every cost and trust answer |
| Perplexity | not run | not run | |

- **Hire questions (E1–E4) come from Google Business Profiles and reviews.** Google AI Mode built all four
  answers from Business Profiles only. The Elite Touch profile is unclaimed and shows wrong hours
  (commit `9ce78d3`), so it cannot compete there yet. Names that recur: Passion Built, Novalé Bathrooms,
  Avante Bathroom Renovations, Adore Bathrooms and Kitchens, Renova Build, Nu-Trend.
- **Cost and trust: competitors' guides win on Google.** Oxford Bathrooms (full, small and package cost),
  Fine Touch Group (strata cost, on Google and ChatGPT), Ultra Renovations Group (warranty: "6 years for
  major defects and 2 years for minor defects"), Concrete Protection (AS 3740), Monument Bathrooms (how to
  choose). Each answers with the number in its first sentence.
- **The warranty guide ranks (position 4.4) but does not state the periods.** Its first line says a
  warranty "should cover the statutory period" without saying 6 and 2 years. The cost guide's quick answer
  lists package starting prices only, not a Sydney budget range, although the site already publishes
  "$18,000 and $50,000" in a cost FAQ.
- **ChatGPT** uses What's The Damage? for 4 of 4 cost answers, then hipages, competitor guides and NSW
  Government pages. The site is open to OpenAI's and Bing's crawlers (200 for each user agent).

## Cited domains (count of answers) against the directory campaign

| Domain | Answers | Campaign status (`plans/free-directory-opportunities.csv`) |
|---|---|---|
| Google Business Profiles | 4 hire answers on Google | unclaimed (owner action already recorded) |
| whatsthedamage.com.au | 4 | not in the campaign; a price-guide site |
| oxfordbathrooms (competitor) | 3 | not a listing site |
| nsw.gov.au / Service NSW | 5 | not a listing site |
| hipages.com.au | 2 | existing profile, skipped for the owner's ABN review (it shows a different ABN) |
| Once each: Fine Touch Group ×2, Nu-Trend, S & T Tiling, Mr Splash, Ultra Renovations Group, Concrete Protection, Monument Bathrooms, Houzz, standards and NCC pages | 1–2 | Houzz: pending owner account |

## Wrong facts

**None.** ChatGPT's "$25,000–$30,000 for larger or more premium bathrooms", cited to the cost guide, is a
loose reading of the published Standard (from $25,000) and Premium (from $30,000) starting prices, which
are in the live server HTML. Not wrong; no correction needed.

## Decisions

- **(a) Listing actions, in campaign order (owner).**
  1. Claim the Google Business Profile and fix its hours and categories (already recorded). Every Google
     hire answer was built from Business Profiles.
  2. Resolve the hipages profile's ABN (it is cited in cost answers and already exists).
  3. Houzz: Gemini cited it for the Inner West; it is already next in the campaign.
- **(b) Corrections:** none needed.
- **(c) Recurring: yes, quarterly.** Runbook row and quarterly template line added. The 2026-12 sweep can
  skip it (under 60 days since this run); the first rerun is the 2027-03 sweep.
- **Agent work:** one issue: put the numbers first in the warranty and cost guides, using only facts the
  site or the law already states. Strata cost needs owner figures and is left as a question for the owner.
