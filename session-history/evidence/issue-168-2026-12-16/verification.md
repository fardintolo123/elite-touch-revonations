# Issue #168 verification — 2026-12-16

Enquiry photos are now validated by content (JPEG / PNG / WebP bytes) on the server before
storage or email. Verified on a local production build (`next start`) against a mock
Resend/Supabase endpoint. No live email was sent and no production row was written.

## How the services were mocked

- The production server ran on port 3410 with shell environment overrides: a dummy Resend
  key, `RESEND_BASE_URL=http://127.0.0.1:9199`, `ETR_ENQUIRY_FROM=enquiries-test@example.com`,
  `ETR_ENQUIRY_TO=office-test@example.com`, `SUPABASE_URL=http://127.0.0.1:9199`, and a dummy
  service-role key. Next does not override variables already present in `process.env`, so
  `.env.local`'s real keys were never used.
- A local Node server on `127.0.0.1:9199` logged every request body and answered
  `/emails` with `{"id":"mock-email-id"}`, rate-limit `HEAD` with an empty range
  (`content-range: */0`), inserts with `201`, and Storage uploads with `200`.
- A temporary `app/api/photo-validation-test/route.ts` built a `FormData` and called
  `submitEnquiry` for three modes. It was deleted before the final build; the shipped tree
  has no such route.

## Results (full `submitEnquiry` path)

| Mode | Action result | Storage uploads | Office email attachments | Spoof markers in any request | Other steps |
|---|---|---|---|---|---|
| `invalid-only` (HTML as `image/png` + SVG as `image/svg+xml`) | `success` | none | none | absent | rate limit + `enquiries` insert normal; customer confirmation sent |
| `mixed` (HTML as `image/png` + real JPEG) | `success` | 1 × `.jpg`, `contentType=image/jpeg`, 287 bytes | `photo-1.jpg` (287 bytes) | absent | spoofed HTML dropped; rate limit + insert normal |
| `real` (real JPEG + PNG) | `success` | 2, `image/jpeg` (287 bytes) + `image/png` (203 bytes), UUID paths | `photo-1.jpg` (287 bytes) + `photo-2.png` (203 bytes) | absent | customer confirmation had no attachments; rate limit + insert normal |

The captured attachment bytes match the uploaded bytes (JPEG magic `255,216,255`; PNG magic
`137,80,78`). No `alert(1)` / `<svg` content reached Resend or Storage.

## Validation script

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/check-enquiry-photos.mjs`
→ **13 passed, 0 failed**:

- spoofed HTML as `image/png` rejected; script bytes as `image/jpeg` rejected
- forged JPEG signature over script bytes rejected by the sharp decode
- SVG rejected (not in the allowlist); truncated JPEG rejected
- real JPEG, PNG and WebP pass with their exact bytes and fixed MIME/extension
- declared type/name/extension never override detected bytes (PNG named `.jpg` typed
  `image/jpeg` still stored as `image/png`)
- invalid photo does not consume a slot; two valid photos kept; a third valid photo capped
- a photo over 2 MB rejected
- an invalid-only submission leaves zero photos (enquiry continues)

## Dotfile / route checks on the local production server

`GET /.env` → 404 · `/.env.local` → 404 · `/.git/config` → 404 · `/.git/HEAD` → 404 ·
`/admin/` → 404. No server-secret names (`SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`,
`SUPABASE_URL`) appear in `.next/static/chunks`.

## Type check and build

- `npm run typecheck` → exit 0.
- Final `npm run build --ignore-scripts` → compiled successfully, **131/131** static pages,
  exit 0; the temporary harness route is absent from the final build.
- `lib/enquiryPhoto.ts` raises the effective decode cap to **50 megapixels** (sharp
  `limitInputPixels`) to bound decompression bombs; the 2-file and 2 MB limits are unchanged.

## 14-point attack table (Braxton Bruzzy, 2026-12-15 triage)

| # | Attack | Verdict for the enquiry form | File evidence |
|---|---|---|---|
| 1 | Admin route | None exists; `/admin/` is 404 on the local production server | `app/` route list; local curl result |
| 2 | IDOR | No client-supplied record ID is read/updated/deleted; only a new `enquiries` row and a random-UUID private Storage path are written | `lib/actions.ts:231-251`, `:331`; no public URL/file path from the client |
| 3 | Key in browser | `RESEND_API_KEY`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are read only in the `'use server'` module; no secret names in client chunks; only `NEXT_PUBLIC_GTM_ID` is public | `lib/actions.ts:105-106`, `:190-195`; `.next/static/chunks` search |
| 4 | Price edit | No price/amount field is accepted; email rows come from fixed form fields; extra FormData keys are ignored | `lib/actions.ts:207-216`; `components/EnquiryForm.tsx` field names |
| 5 | Negative quantity | No quantity field or calculation; the only count is photos, capped server-side at 2 | `lib/actions.ts:120`, `:231-234`; `lib/enquiryPhoto.ts:124-153` |
| 6 | Fake payment | No payment/checkout integration, fields or dependency | `package.json`; no payment code in the form/action |
| 7 | Coupon abuse | No coupon/discount field or logic | `components/EnquiryForm.tsx`, `lib/actions.ts` |
| 8 | Admin at signup | No signup, account or admin registration surface | `app/` route list; no auth dependency in `package.json` |
| 9 | Login-code guessing | No login, OTP or code-verification flow | `app/`, `lib/`, `components/` (no auth code) |
| 10 | Prompt injection | No LLM/AI call or key in the form path; the message is trimmed, stored as text and HTML-escaped for email; no AI SDK dependency | `lib/actions.ts:150-155`, `:127-135`, `:273`, `:310`; `package.json` |
| 11 | XSS in a name | All email HTML cells use `escapeHtml` in both office and customer emails; subjects are plain text via Resend; React UI escapes; photo filenames are server-generated from the verified extension, never the client's filename | `lib/actions.ts:127-135`, `:273`, `:307-310`; `lib/enquiryPhoto.ts` |
| 12 | Non-photo upload | **Fixed here:** magic-signature allowlist + sharp metadata and full decode before storage/email; declared type/name/extension ignored; stored MIME and extension fixed from detected format; invalid photo dropped, enquiry still succeeds | `lib/enquiryPhoto.ts:72-153`; `lib/actions.ts:231-251`; results above |
| 13 | Env / git exposure | `/.env`, `/.env.local`, `/.git/config`, `/.git/HEAD` return 404; no `.env`/`.git` in served assets | local production server curl results |
| 14 | Raw DB query | No raw SQL or RPC; Supabase JS uses fixed table builders and filtered/insert calls only | `lib/actions.ts:331`; `lib/rateLimit.ts:68-78` |

## Not changed (out of scope)

- `components/EnquiryForm.tsx` (owned by #156), the rate limiter (#101), CSP (#102 / D-192),
  email copy, form fields, Supabase schema/bucket policy, and package dependencies.
