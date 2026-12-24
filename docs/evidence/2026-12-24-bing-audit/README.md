# Bing Webmaster Tools audit — Elite Touch Renovations — 2026-12-24

**Batch:** milestone 19 · tracker #202 · members #203, #204, #205, #206, #207, #208.

**Status: Bing data unavailable when this preparation ran.** The owner's Bing Webmaster Tools
tab was closed when the batch was created; this session has no Bing connector and no Bing
credentials. **No Bing metric appears anywhere in this folder.** Every figure is attributed to
the source that actually produced it — live site fetch, repository file, or a named Google
source — and is labelled `NON-BING` where it is not Bing data.

## What is needed to complete the six reports

For every view: the property is assumed to be the verified ETR property for
`https://www.elitetouchrenovations.au/` (confirm exact property type/URL and the owner account
when reconnecting); record the export time, date range and any filters on the capture itself.

| Issue | Bing Webmaster Tools view | Date range | Filters / exports | Notes |
|---|---|---|---|---|
| #203 Search Performance | Reports & Data → **Search Performance** → Queries tab + Pages tab | Last 28 days (aim 2026-11-26 → 2026-12-23, or latest 28 available days) | Country Australia if offered; all devices; export both tabs (query/page, impressions, clicks, CTR, average position) | Separate branded / service / location queries after export |
| #204 Site Explorer & URL Inspection | **Site Explorer** (indexed URL total/list) + **URL Inspection** for the 14 key URLs in `204-site-explorer.md` + **Sitemaps** page | Capture date 2026-12-24 (state crawl date Bing shows) | Index status, last crawl, canonical as Bing sees it; submitted vs indexed counts for `https://www.elitetouchrenovations.au/sitemap.xml` | Record indexed / not indexed / unknown per URL |
| #205 Recommendations & Site Scan | Reports & Data → **Site Scan** (existing scan or run one) + **Recommendations** | Capture date; note scan run date | Full finding list: severity, URL, Bing wording; export or screenshots | Compare against the local checks table in `205-recommendations-site-scan.md` |
| #206 Keyword Research | **Keyword Research** tool | Snapshot date shown by the tool | Country **Australia**, language English; seed clusters listed in `206-keyword-research.md`; export/screenshots | Bing volume is the missing demand signal |
| #207 Backlinks | Reports & Data → **Backlinks** | Snapshot date; new/lost range if the view offers one (e.g. last 30 days) | Referring domains, top linked pages, anchors, new/lost, quality/spam signals; export | Competitor comparison depends on what Bing permits for unverified domains |
| #208 AI Performance | **AI Performance** report (if the tool exposes it for this property) | Capture date | Prompts/queries, country/device, cited pages, impressions/clicks | If the report is unavailable for this property, record that exact limitation |

## Shared local facts (verified live 2026-12-24, NON-BING)

- Home page `https://www.elitetouchrenovations.au/` returned **HTTP 200**; apex
  `https://elitetouchrenovations.au/` returns **308** to the `www` URL.
- `robots.txt`: `User-Agent: *`, `Allow: /`, `Disallow: /staging/`,
  `Sitemap: https://www.elitetouchrenovations.au/sitemap.xml`.
- `sitemap.xml` lists **125 URLs**: 84 `/blog/`, 18 `/gallery/`, 16 `/services/`, and 7 single
  pages (`/`, `/about-us/`, `/ai/`, `/contact-us/`, `/packages/`, `/privacy/`, `/terms/`).
- 14 key URLs checked: all **200**, canonical self-referencing, `meta robots = index, follow`,
  one `<h1>`, meta description present (83–152 chars), and all 14 are in the sitemap.
- JSON-LD parses on all 14 key URLs; site-wide `HomeAndConstructionBusiness` + `Organization`
  with `AggregateRating` **5 / 20**, phone `+61411752334`, Granville NSW, 6 `sameAs` entries.
- Home FAQPage: 11 questions, all answers plain strings.
- Missing URL returns **HTTP 404** with `robots: noindex`.
- No-slash `/services/bathroom-renovations` returns **308** to the trailing-slash URL.
- IndexNow key file `public/cc9872d076b5d91a53ed1e093272b6be.txt` is live (200) and matches its
  filename; `scripts/indexnow-ping.mjs` runs from the `postbuild` hook.
- `https://www.elitetouchrenovations.au/llms.txt` returns 200.
- `BingSiteAuth.xml` returns 404 and no `msvalidate.01` meta appears in `app/` or `lib/` —
  Bing property verification is not represented in this repository. This is an observation for
  the owner, not a defect.
- Live-site evidence gathered with PowerShell `Invoke-WebRequest` / `curl.exe` against production
  on 2026-12-24 (Asia/Kabul). No Bing figures are implied.

## Related existing owners (linked, not duplicated)

#203/#206/#205: #132 monthly money-keyword report · #133 head-term ownership & rank tracking ·
#135 title test · #129 / #130 indexing findings (both closed) · #142 links · #145 maps ·
#128 AI baseline (closed) · #153 ChatGPT listing (owner).
#204: #129, #130, #28 IndexNow (closed), #119 recurring search checks.
#207: #142, #145, #67.
#208: #128, #153, #142.

## Outcome per issue

All six remain **open** because the Bing-data acceptance criteria are not met. Each report records
what was prepared from local data and the exact Bing figure/view still missing.
