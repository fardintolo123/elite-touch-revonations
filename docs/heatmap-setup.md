# First-party heatmap setup

The heatmap is ETR's own first-party analytics. It has no third-party heatmap script.
The owner activates it with Supabase migrations, Supabase Auth and environment values;
the public code can be reviewed and built without those credentials.

## What it records

After analytics permission is granted, the collector records:

- page views, path and device category (`mobile`, `tablet`, `desktop`);
- approximate click positions as fractions of the page width and height;
- explicit labels on selected controls (`data-heatmap-label`: buttons, links and disclosure toggles);
- scroll-depth milestones at 25%, 50%, 75% and 100% of the page.

It does not record visitor or session IDs, names, emails, phone numbers, form values,
typed text, clicked text, search terms, query strings, pointer paths, screenshots or raw
IP addresses. The public API also ignores a request unless the first-party
`analytics_consent=v1.granted` cookie is present.

The heatmap tables hold rows for 90 days. The rate-limit table stores only a one-way
SHA-256 digest of the client's connection address, never the address itself, and removes
it within one day. The collector and dashboard are excluded from `/admin`, `/api`,
`/mcp`, `/heatmap` and `/portal` paths.

GTM/GA4 are also gated. Before this change the GTM container loaded on every page; now it
does not load until analytics permission is granted, and DNT, Global Privacy Control and
automated-browser signals suppress it even with a stored grant. Events are gated too. If
permission is withdrawn in any open tab, the page reloads with the denied choice so the GTM
container is not fetched again.
`OWNER_EMAILS` is server-only.

## Owner setup

Use the existing ETR Supabase project (the same project used by the enquiry copy), or a
project with the environment changed consistently.

1. **Manager sign-off.** Do not merge or deploy the code batch until the manager has
   signed off after the independent review.
2. **Enable pg_cron.** In Supabase, open Database → Extensions and enable `pg_cron`. The
   first migration also creates the extension if the project allows it.
3. **Apply the migrations in order.** From the repository root, with the owner's Supabase
   project selected, run:
   - `supabase/migrations/20261223090000_site_heatmap.sql` — event table,
     deny-all RLS, service-role grants, indexes and the 90-day purge job.
   - `supabase/migrations/20261223090100_heatmap_rate_limit.sql` — one-day
     rate-limit table/function and retention job.
   - `supabase/migrations/20261223090200_heatmap_scroll_depth.sql` — scroll-depth
     column and the page_view/click/scroll constraints.

   Use the Supabase SQL editor or `supabase db push`. Confirm each succeeds before the next.
4. **Set environment values.** Add these in Vercel for Production (and Preview if the
   preview should work), and locally for owner setup:
   - `NEXT_PUBLIC_SUPABASE_URL`: `https://isrrvsezqwhhjmfzmujw.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: the project's publishable/anon key
   - `SUPABASE_SERVICE_ROLE_KEY`: the existing server-only service-role key
   - `OWNER_EMAILS`: comma-separated allowlisted owner email(s)
   - `NEXT_PUBLIC_GTM_ID`: the existing GTM container ID (not a new container)

   Keep `SUPABASE_URL` if it is already set; use the same project. Never put the service-role
   key in a `NEXT_PUBLIC_` variable or in chat.
   `proxy.ts` refreshes the Supabase session cookie for `/admin` and `/heatmap`; it needs no
   extra environment value beyond the two public Supabase values.
5. **Create the owner auth user.** From a local terminal with the service-role key in your
   environment and the password typed only there:

   ```sh
   npm run admin:create-owner -- owner@example.com "a-strong-unique-password"
   ```

   Or use Supabase Authentication → Users to add and confirm the owner. Do not enable open
   self-signup as a shortcut. The email must match `OWNER_EMAILS` case-insensitively.
6. **Redeploy and sign in.** Visit `/admin/login`, sign in, and open `/heatmap`. A
   non-allowlisted account is refused, and a signed-out visitor is redirected to the login.
7. **Verify collection.** Accept the analytics consent banner in a normal browser, visit a
   public page, click labelled controls and scroll to the milestones. Confirm rows appear in
   `site_heatmap_events` and in the dashboard. In another browser with no consent, DNT/GPC
   or automation enabled, confirm there are no new rows. Do not use real customer data or
   typed form values for a test.
8. **Verify retention and access.** In the SQL editor, confirm the two cron jobs exist and
   that RLS is enabled with no anon/authenticated policies. Check `/api/heatmap/` returns a
   failed-closed response when the storage config is missing rather than returning success.
9. **Privacy and GA4.** The privacy page is updated with the data flow and the consent
   choice. Confirm the GTM container is absent until analytics permission is granted; that
   is a deliberate GA4 behavior change from the previous unconditional GTM load.

## URLs and code

- `/heatmap` — server-only owner report; redirects to `/admin/login` if not an owner.
- `/admin/login` — owner sign-in; `noindex`.
- `/api/heatmap/` — same-origin POST endpoint for the consented collector (ETR keeps trailing slashes).
- Owner env and Vercel setup: this page and `.env.local.example`.
- Consent banner: `components/analytics/ConsentBanner.tsx`; footer control:
  `components/analytics/ConsentSettingsLink.tsx`.
- Collector: `components/analytics/SiteHeatmap.tsx`; API: `app/api/heatmap/route.ts`.
- Owner auth: `lib/supabase/serverClient.ts`, `browserClient.ts`, `app/admin/login/`.
- Report component: `components/analytics/SiteHeatmapDashboard.tsx`.

No direct SQL is run by the agent on production. The code and migrations are complete
before activation; the owner performs these production steps.
