# #205 Bing Recommendations and Site Scan — ETR — 2026-12-24

**Status: BLOCKED on Bing Site Scan and Recommendations captures.** Local technical/structured-data
validation is recorded below; it is `NON-BING` and does not replace the Bing scan.

## Exact Bing data needed

- **Property:** verified ETR property for `https://www.elitetouchrenovations.au/`.
- **Views:**
  - **Reports & Data → Site Scan** — capture the scan date and the full finding list (severity,
    URL, Bing wording), export or screenshots.
  - **Recommendations** — capture every item with severity/URL/wording and the date.
- **Date:** capture on reattachment; note the scan run date and whether it is a fresh scan.
- Store captures in this evidence folder (`docs/evidence/2026-12-24-bing-audit/`) — public repo, so
  no private query data.

## Local validation run 2026-12-24 (NON-BING)

Method: live HTTP fetches against production; served HTML parsed for canonical, meta robots,
H1, meta description, JSON-LD; sitemap/robots read directly.

| Check | Result | Evidence |
|---|---|---|
| 14 key URLs respond 200 | PASS | all 14 URLs listed in `204-site-explorer.md` |
| Canonical self-referencing | PASS | all 14 |
| Robots meta `index, follow` | PASS | all 14 |
| One H1 per key page | PASS | all 14 |
| Meta description present | PASS | 83–152 chars on all 14 |
| All 14 key URLs in sitemap | PASS | compared with live sitemap.xml (125 URLs) |
| Sitemap declared in robots.txt | PASS | `robots.txt` read live |
| 404 page returns HTTP 404 + `noindex` | PASS | `/this-page-does-not-exist-xyz/` → 404, meta robots noindex |
| Trailing slash normalisation | PASS | no-slash services URL → 308 to slash URL |
| Apex host redirect | PASS | `https://elitetouchrenovations.au/` → 308 `www` |
| JSON-LD parses on all 14 | PASS | no invalid JSON seen across parsed blocks |
| Home entity schema | PASS | `HomeAndConstructionBusiness`+`Organization`, name "Elite Touch Renovations", phone `+61411752334`, address Granville NSW, 6 `sameAs` |
| Aggregate rating consistency | PASS | schema `AggregateRating` **5 / 20**; live pages render the Google rating 5.0; the site has displayed "5.0 from 20 reviews" since 2026-12-07 (D-52) |
| FAQPage schema | PASS | home FAQPage has 11 questions; answers are plain strings |
| No invented review/schema claims found | PASS (within this check) | rating figures match the verified snapshot; no review text invented |
| IndexNow key file live + matches name | PASS | `public/cc9872d076b5d91a53ed1e093272b6be.txt` HTTP 200 |
| `llms.txt` reachable | PASS (200) | live fetch |
| `BingSiteAuth.xml` | 404 | not in `public/`; Bing verification method not in repo — observation |

### Triage table (local validation only; Bing Scan not captured)

| Finding | URL | Severity | Evidence | Validated? | Existing issue / follow-up |
|---|---|---|---|---|---|
| No local defect found in crawlability, canonical, robots, sitemap, metadata checks | site-wide | — | table above, 2026-12-24 | locally checked; Bing scan pending | none |
| `BingSiteAuth.xml` absent / no `msvalidate.01` meta | site-wide | informational | live fetch 404; source grep | observation only | owner/Bing property verification — not a defect |
| Bing Site Scan findings | all | unknown | not captured | **not validated** | blocked on Bing access |
| Bing Recommendations | all | unknown | not captured | **not validated** | blocked on Bing access |

## Existing owners (linked, not duplicated)

- Indexing/duplicates: **#129** (closed), **#130** (closed), **#119** (open recurring checks)
- Head terms / keyword reporting: **#132**, **#133**
- Title test: **#135**
- Links: **#142**
- Maps/owner listings: **#145**
- AI baseline: **#128** (closed), **#153** (open, owner)

## New follow-ups

**None created.** No distinct, validated technical defect surfaced from the local checks, and Bing
Scan/Recommendations findings do not exist yet. Creating an issue now would be speculative.

## Acceptance criteria status

- [ ] Triage table with finding, URL, severity, evidence, validated/not-validated, existing issue
  or follow-up — **prepared for local checks; Bing rows not captured**.
- [ ] Bing Scan and Recommendations captures saved with the date — **not met (Bing blocked)**.
- [x] No duplicate issue for an already-owned problem; no unsupported structured-data claim.
- [x] No estimate presented as a Bing metric; no existing issue duplicated.
