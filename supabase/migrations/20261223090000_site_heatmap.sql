/*
  First-party, consent-gated heatmap events for /heatmap.

  Stores page views and normalised click locations only. It does not store visitor or session
  identifiers, raw IP addresses, query strings, typed values, page text, screenshots or pointer
  paths. Rows are deleted after 90 days by a Supabase Cron job.

  The public collector writes through /api/heatmap using the server-only service role. RLS is
  enabled with no anon/authenticated policies, so visitors cannot query reports or write directly.
*/

create extension if not exists pgcrypto;
create extension if not exists pg_cron;

create table if not exists public.site_heatmap_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null check (event_type in ('page_view', 'click')),
  path text not null check (
    char_length(path) between 1 and 200
    and path like '/%'
    and path not like '//%'
    and path not like '%?%'
    and path not like '%#%'
    and position(chr(92) in path) = 0
    and path !~* '^/(admin|api|mcp|heatmap|portal)(/|$)'
  ),
  device text not null check (device in ('mobile', 'tablet', 'desktop')),
  click_x double precision,
  click_y double precision,
  label text check (label is null or char_length(label) <= 80),
  created_at timestamptz not null default now(),
  constraint site_heatmap_event_coordinates check (
    (event_type = 'page_view' and click_x is null and click_y is null and label is null)
    or
    (event_type = 'click'
      and click_x is not null
      and click_y is not null
      and click_x between 0 and 1
      and click_y between 0 and 1)
  )
);

alter table public.site_heatmap_events enable row level security;
revoke all on public.site_heatmap_events from public, anon, authenticated;
grant all on public.site_heatmap_events to service_role;

create index if not exists site_heatmap_events_created_at_idx
  on public.site_heatmap_events (created_at desc);
create index if not exists site_heatmap_events_path_created_at_idx
  on public.site_heatmap_events (path, created_at desc);
create index if not exists site_heatmap_events_device_created_at_idx
  on public.site_heatmap_events (device, created_at desc);

select cron.schedule(
  'purge-site-heatmap-events',
  '15 3 * * *',
  $$delete from public.site_heatmap_events where created_at < now() - interval '90 days'$$
);
