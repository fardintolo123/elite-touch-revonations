# Issue #155 verification — 2026-12-05

Spam trap rename and "flag, don't drop". Run against a **local** production-style build with a mock
Resend/Supabase endpoint. No live email was sent and no production database row was written.

## How the services were mocked

- `next dev` (port 3301) and `next start` (port 3300) were both started with the shell environment
  setting `RESEND_API_KEY=re_test_155`, `RESEND_BASE_URL=http://127.0.0.1:9099`,
  `ETR_ENQUIRY_FROM=enquiries-test@example.com`, `ETR_ENQUIRY_TO=office-test@example.com`,
  `SUPABASE_URL=http://127.0.0.1:9099`, `SUPABASE_SERVICE_ROLE_KEY=test-service-role-key`.
  Next does not override variables already present in `process.env`, so `.env.local`'s real keys were
  never used (`@next/env` → `processEnv`: a key already defined is skipped).
- A local Node server on `127.0.0.1:9099` logged every request body and answered `/emails` with
  `{"id":"mock-email-id"}`, PostgREST `HEAD`/`GET` with an empty range, and inserts with `201`.
- The action was invoked through a **temporary** `app/api/trap-test/route.ts` that builds a `FormData`
  and calls `submitEnquiry` (deleted before the final build; the shipped tree has no such route).

## Results

Trap **empty** (real-customer path):

| Step | Observed |
|---|---|
| Rate limit | `HEAD` then `POST /rest/v1/enquiry_rate_limits` for the caller IP — normal path |
| Office email | subject `New enquiry - Test Person, Granville` |
| Customer email | **sent** to `test.person@example.com`, subject `We have received your enquiry - Elite Touch Renovations` |
| Stored row | `message` starts with the customer's own words, no flag |

Trap **filled** (`et_hp_ref=filled-by-autofill`):

| Step | Observed |
|---|---|
| Rate limit | runs, as above — the flag no longer bypasses it |
| Log line | `[enquiry] trap filled` appears **once** in the server output |
| Office email | subject `Possible spam: New enquiry - Test Person, Granville` |
| Customer email | **not sent** — no second `/emails` request at all |
| Stored row | `message` starts `[spam trap filled]` |

Both runs returned `{"status":"success"}` to the customer, so the visible experience is unchanged.

## Served-HTML check (acceptance criterion 1)

`curl http://127.0.0.1:3300/contact-us/` → 200, and the trap renders as:

```html
<input id="et_hp_ref" type="text" tabindex="-1" autoComplete="nope" name="et_hp_ref"/>
<label for="et_hp_ref">Leave this empty</label>
```

Values checked: `et_hp_ref` (id), `et_hp_ref` (name), `nope` (autocomplete), `Leave this empty`
(label). None contains `company`, `organisation`, `business`, `website`, `url`, `address`, `name`,
`email`, `phone` or `tel`.

## Type check and build

- `npx tsc --noEmit` → exit 0.
- `npm run build --ignore-scripts` → `✓ Compiled successfully`, `✓ Generating static pages (127/127)`, exit 0. No route was added or lost; the temporary harness route is absent from the final build.

## What was NOT run

- **The Playwright `dataLayer` check** (criterion 4). No browser session was available this session
  (`Browser extension is offline`), so `generate_lead` / `form_submit_error` were verified only by
  diff: the change touches the trap markup and the trap branch, and no `trackEvent`, `generate_lead`
  or `form_submit` line appears in the diff.
- Any live send. Deliberately: the real `RESEND_API_KEY` in `.env.local` was never used.
