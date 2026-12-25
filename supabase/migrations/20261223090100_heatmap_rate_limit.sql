/*
  Per-connection write limit for the public heatmap collector.

  /api/heatmap stores only typed, normalised events, but an unauthenticated loop could still
  insert unlimited rows through the service-role client and burn database quota. The limit follows
  the 4EP limiter shape, with a counter row keyed by a SHA-256 digest of the real client address
  (never the raw address). The digest is never stored in event rows. A cron run every hour removes
  rows with a window_start older than 23 hours, so a row survives at most 24 hours.

  The heatmap is analytics-only, so /api/heatmap fails closed when this function is missing or
  errors. Apply with the Supabase SQL editor or `supabase db push`.
*/

create table if not exists public.heatmap_rate_limits (
  ip_hash text primary key,
  window_start timestamptz not null default now(),
  request_count int not null default 1
);

alter table public.heatmap_rate_limits enable row level security;
revoke all on public.heatmap_rate_limits from public, anon, authenticated;
grant all on public.heatmap_rate_limits to service_role;

create or replace function public.heatmap_check_rate_limit(
  p_ip_hash text,
  p_limit int,
  p_window_seconds int
)
returns boolean
language plpgsql
set search_path = public
as $$
declare
  v_count int;
begin
  insert into public.heatmap_rate_limits as existing (ip_hash, window_start, request_count)
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update
    set
      window_start = case
        when existing.window_start < now() - make_interval(secs => p_window_seconds)
          then now()
        else existing.window_start
      end,
      request_count = case
        when existing.window_start < now() - make_interval(secs => p_window_seconds)
          then 1
        else existing.request_count + 1
      end
  returning existing.request_count into v_count;

  return v_count <= p_limit;
end;
$$;

revoke all on function public.heatmap_check_rate_limit(text, int, int) from public, anon, authenticated;
grant execute on function public.heatmap_check_rate_limit(text, int, int) to service_role;

comment on function public.heatmap_check_rate_limit(text, int, int) is
  'Hash-only per-client heatmap write limit, called from app/api/heatmap/route.ts.';

do $$
begin
  begin
    perform cron.unschedule('heatmap_rate_limit_retention');
  exception
    when others then
      null;
  end;

  perform cron.schedule(
    'heatmap_rate_limit_retention',
    '20 * * * *',
    'delete from public.heatmap_rate_limits where window_start < now() - interval ''23 hours'';'
  );
end;
$$;
