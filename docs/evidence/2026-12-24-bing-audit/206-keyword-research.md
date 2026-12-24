# #206 Bing Keyword Research — ETR — 2026-12-24

**Status: BLOCKED on Bing Keyword Research volumes. No Bing keyword metric is present here.**
The keyword-to-page map below is prepared from existing site structure and committed Google Search
Console evidence, and is labelled `NON-BING`.

## Exact Bing data needed

- **Property:** verified ETR property for `https://www.elitetouchrenovations.au/`.
- **View:** Bing Webmaster Tools → **Keyword Research**.
- **Settings:** Country **Australia**, language **English**.
- **Seed terms** (run each, export/screenshot suggestions + volumes + trend):
  `bathroom renovations`, `bathroom renovations sydney`, `bathroom renovation cost sydney`,
  `ensuite renovation`, `laundry renovation`, `powder room renovation`, `bathroom renovation
  packages sydney`, `bathroom waterproofing`, `bathroom renovation warranty`,
  `small bathroom renovation`, `strata bathroom renovation`, plus the suburb/hub terms:
  `bathroom renovations ryde`, `bathroom renovations randwick`, `bathroom renovations north shore`,
  `bathroom renovations inner west`, `bathroom renovations hills district`,
  `bathroom renovations north-western sydney`, `bathroom renovations eastern suburbs`.
- **Also useful:** Bing **Search Performance** query names (once #203's pull exists) to separate
  measured Bing demand from Keyword Research estimates.
- **Date:** snapshot date shown by the tool at capture (record it).

## Keyword-to-page map (non-Bing demand signals, clearly sourced)

Demand source key: **GSC-B** = Google Search Console figures from
`plans/gsc-exports/2026-12-11/position-band-2026-11-12--2026-12-09.md` or page-filter pulls recorded
in the same file (28-day windows ending 2026-12-09/11/13); **GSC-H** =
`plans/gsc-exports/2026-12-03/head-term-baseline.md`; **GSC-Q** = query impressions recorded in
`plans/ai-answers/2026-11-baseline.md` (GSC source notes); **GSC-T** = the ten-guide table in
issue #135 (GSC 28 days 2026-10-31 → 2026-11-27). All are **Google**, none is Bing.

| Cluster | Intent | Demand signal (non-Bing) | Current owner page | Gap / priority |
|---|---|---|---|---|
| bathroom renovation Sydney | commercial (hire) | GSC-H: head cluster 1.03K impr, 0 clicks, avg pos 45.2; exact query 233 impr @ 55.3 (28d) | `/` (owns phrase, D-200) + `/services/bathroom-renovations/` | page-5 ranking — authority problem; owner #133/#142; verify Bing separately |
| bathroom renovation cost / packages | commercial research | GSC-Q lists "bathroom renovation cost sydney" as a tracked query; "bathroom renovation packages sydney" 29 impr | `/blog/bathroom-renovation-cost-sydney/`, `/packages/` | cost guide should be checked against Bing demand; owner #132/#135 |
| ensuite renovation | commercial | GSC-B: `/blog/ensuite-renovation-ideas-layout/` 1,403 impr @ 21.2, 0.1% CTR | `/services/ensuite-bathroom-renovations/`, `/blog/ensuite-renovation-ideas-layout/` | just outside band; watch after #115 measurement |
| laundry / bathroom + laundry | commercial / decision | no committed GSC figure found | `/services/laundry-renovations/`, `/blog/bathroom-laundry-combo-renovation-worth-it/` | unmeasured in committed files — needs Bing volume |
| powder room | commercial | no committed GSC figure found | `/services/powder-room-renovations/`, `/blog/ensuite-vs-bathroom-vs-powder-room-renovation/` | unmeasured — needs Bing volume |
| waterproofing | trust / research | GSC-B: `/blog/bathroom-waterproofing-explained/` 916 impr @ 45.1; GSC-Q "bathroom waterproofing" 250 | `/blog/bathroom-waterproofing-explained/`, `/blog/bathroom-waterproofing-certificate-sydney/` | page 5 — authority/content; #132/#133 |
| warranty / contract | trust | GSC-T: warranty guide 168 impr @ 7.0, 0.0% CTR; contract guide 176 @ 6.1, 1.7%; GSC-Q "bathroom remodel warranty" 35 @ 4.4 | `/blog/bathroom-renovation-warranty-guide/`, `/blog/bathroom-renovation-contract-guide/` | page-1 CTR problem → #135 title test |
| small bathroom | design / commercial | GSC-Q "small bathroom renovations sydney" 26 | `/blog/small-bathroom-renovation-without-feeling-cramped/` | low observed demand signal; check Bing volume |
| strata / apartment | commercial constraint | GSC-Q "strata renovations sydney" 35 | `/blog/strata-bathroom-renovation-sydney/` | check Bing volume |
| design / niche / colour / wet room | inspiration | GSC-B: niche guide 1,070 impr @ 13.6; wet-room 903 @ 10.1; colour schemes 883 @ 11.4 | `/blog/bathroom-niche-design-ideas/`, `/blog/wet-room-bathroom-renovation/`, `/blog/bathroom-colour-schemes-australia/` | edited 2026-12-13/15 (#115) — measure 2027-01-08 |
| plumbing/electrical/layout/ventilation/ceiling | renovation planning | GSC-T: electrical 463 impr @ 6.1; ventilation 339 @ 5.1; layout 335 @ 5.7; ceiling 184 @ 6.0 | respective `/blog/...` guides | page-1 low CTR → #135 title test |
| maintenance (mould, grout) | research | no committed GSC query figure found | `/blog/bathroom-mould-prevention-renovation/`, `/blog/bathroom-grout-guide-types-maintenance/` | unmeasured — needs Bing volume |
| location: Ryde / Randwick / North Shore / Inner West / Hills / North-Western / Eastern | local commercial | GSC-B: Randwick 300 impr @ 18.1, 5.7% CTR; Inner West 1,265 @ 38.6; Hills 1,053 @ 32.3; Eastern 990 @ 33.7; GSC-Q: Hornsby 776, Inner West 36, North Shore 30 | `/services/bathroom-renovations/<suburb>/` pages and hubs | hubs page 4+ → #142; Ryde/Randwick #115; photos #67 |

### Cannibalisation / gap notes (non-Bing, judgment)

- Head term "bathroom renovations sydney" is owned by the homepage (D-200); `/services/` deliberately
  defers (issue #129 closed; verdict 2026-12-12 in `plans/gsc-exports/2026-12-11/`). Do not re-open.
- Guides rank and money pages do not (GSC-H pattern, 2026-12-03) — coverage/authority gap, not a
  missing-page gap; owner #133/#142.
- Word "makeover" appears in the Randwick query pull (GSC, #115 page pull 2026-12-15: "bathroom
  makeovers randwick" 25 impressions, 0 clicks) while pages use "renovation". Treat as a synonym test
  opportunity only if Bing Keyword Research confirms demand.
- No missing service cluster was identified from site structure: all four services have service
  pages and supporting guides.

## Ranked next steps

1. **Pull Bing Keyword Research** for the seeds above (blocked on access) — it is the only missing
   demand source; do not fill it with estimates.
2. When #203's Bing Search Performance lands, compare Bing queries against the map and re-rank.
3. Keep the **#115** measurement date (2027-01-08) and the **#135** title test as the active
   optimisation owners; do not start parallel title rewrites.
4. Local/authority gap (p12-14 rows) stays with **#142**.
5. Revisit "makeover" synonym only after Bing data shows demand.

## Acceptance criteria status

- [ ] Keyword-to-page map with intent, approximate demand signal, owner page, gap/priority —
  **map prepared; demand signal is Google/non-Bing, Bing Keyword Research volumes missing**.
- [x] Short ranked list of opportunities with proposed next step — above (Bing pull first).
- [x] Clear separation of Bing-sourced evidence from judgments — no Bing-sourced evidence yet; all
  figures attributed to GSC sources or marked unmeasured.
- [x] No estimate presented as a Bing metric; no existing issue duplicated.
