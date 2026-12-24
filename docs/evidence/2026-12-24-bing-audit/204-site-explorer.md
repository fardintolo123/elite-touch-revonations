# #204 Bing Site Explorer and URL Inspection — ETR — 2026-12-24

**Status: BLOCKED on Bing Site Explorer / URL Inspection data. No Bing index figures are recorded.**
Local crawl-status evidence is below and labelled `NON-BING`.

## Exact Bing data needed

- **Property:** verified ETR property for `https://www.elitetouchrenovations.au/` (confirm account).
- **Views:**
  - **Site Explorer** — total indexed URLs and the indexed URL list; record what Bing reports.
  - **URL Inspection** — run on each of the 14 key URLs below; capture indexed / not indexed,
    last crawl date, canonical as Bing sees it, and any crawl errors.
  - **Sitemaps** — status for `https://www.elitetouchrenovations.au/sitemap.xml`: submitted,
    discovered/indexed counts, last read date.
  - Also capture indexed / crawled / excluded / error counts if the property exposes them.
- **Date:** capture on reattachment (state scan date and the crawl dates Bing displays).

## Local crawl-status evidence — NON-BING, verified live 2026-12-24

Method: HTTP GET against production with PowerShell/curl; canonical and robots read from the
served HTML; sitemap membership compared with `https://www.elitetouchrenovations.au/sitemap.xml`.

| URL | HTTP | Canonical = self | Robots meta | In sitemap | JSON-LD types | Bing indexed status |
|---|---|---|---|---|---|---|
| `/` | 200 | yes | index, follow | yes | HomeAndConstructionBusiness+Organization, WebSite, WebPage, FAQPage | **not captured — Bing blocked** |
| `/services/` | 200 | yes | index, follow | yes | …WebPage | **not captured** |
| `/services/bathroom-renovations/` | 200 | yes | index, follow | yes | …FAQPage, Service | **not captured** |
| `/services/ensuite-bathroom-renovations/` | 200 | yes | index, follow | yes | …FAQPage, Service | **not captured** |
| `/services/laundry-renovations/` | 200 | yes | index, follow | yes | …FAQPage, Service | **not captured** |
| `/services/powder-room-renovations/` | 200 | yes | index, follow | yes | …FAQPage, Service | **not captured** |
| `/services/bathroom-renovations/north-shore/` | 200 | yes | index, follow | yes | …FAQPage, Service | **not captured** |
| `/services/bathroom-renovations/ryde/` | 200 | yes | index, follow | yes | …FAQPage, Service, CreativeWork | **not captured** |
| `/packages/` | 200 | yes | index, follow | yes | …FAQPage | **not captured** |
| `/contact-us/` | 200 | yes | index, follow | yes | …ContactPage | **not captured** |
| `/about-us/` | 200 | yes | index, follow | yes | …AboutPage | **not captured** |
| `/gallery/` | 200 | yes | index, follow | yes | …CollectionPage | **not captured** |
| `/ai/` | 200 | yes | index, follow | yes | …AboutPage | **not captured** |
| `/blog/bathroom-renovation-contract-guide/` | 200 | yes | index, follow | yes | …FAQPage, BlogPosting | **not captured** |

All 14 URLs: one `<h1>`, meta description present (83–152 characters).

### Site-level crawler/robots facts (NON-BING, 2026-12-24)

- `robots.txt`: `User-Agent: *` / `Allow: /` / `Disallow: /staging/` / sitemap declared. Nothing
  blocks Bingbot.
- `sitemap.xml`: **125 URLs** — 84 `/blog/`, 18 `/gallery/`, 16 `/services/`, 7 single pages.
  All 14 key URLs are in it.
- Apex `https://elitetouchrenovations.au/` returns **308** → `https://www.elitetouchrenovations.au/`
  (so the non-www host does not present a duplicate page).
- Missing URL returns **HTTP 404** with `robots: noindex` (not a soft 404).
- `/services/bathroom-renovations` (no slash) returns **308** to the trailing-slash URL.
- IndexNow: key file `public/cc9872d076b5d91a53ed1e093272b6be.txt` is live (HTTP 200) and its
  content matches the filename; `scripts/indexnow-ping.mjs` is wired to `postbuild`. Linked
  existing issue: **#28** (closed) — do not re-open for IndexNow itself.
- `BingSiteAuth.xml` returns 404; no `msvalidate.01` meta found in `app/` or `lib/`. The Bing
  property is presumably verified by a method not stored in this repository. Observation only.

### Existing owners to link

- **#129** (CLOSED) — duplicate pages for one search.
- **#130** (CLOSED) — near-orphaned suburb pages.
- **#28** (CLOSED) — IndexNow key + deploy ping.
- **#119** (OPEN) — recurring search checks.

## Missing/excluded hypotheses

Cannot be stated per URL until Bing returns indexed/not-indexed status. The local table is ready to
join with the Bing URL Inspection column. If Bing reports an important URL missing while the local
checks above pass (200, canonical, index,follow, sitemap), the next hypotheses to test are Bing
crawl selection/frequency rather than a robots or canonical block.

## Acceptance criteria status

- [ ] Table of important URLs with indexed / not-indexed / unknown status and evidence date —
  **prepared with local status; Bing status unknown (blocked)**.
- [ ] Cause hypotheses per missing/excluded URL — pending Bing status.
- [x] Links to existing issues; no new distinct follow-up validated yet.
- [x] No estimate presented as a Bing metric; no existing issue duplicated.
