/*
  Scroll-depth milestones for the first-party heatmap.

  Each opted-in page view can record at most four extra events: the 25%, 50%, 75% and 100%
  milestones of how far down the page the viewport reached. No continuous scroll positions,
  pointer paths, identifiers or page content are stored. The consent gate, DNT/GPC suppression,
  automated-browser exclusion and 90-day purge all apply unchanged.

  The collector and API tolerate this migration not being applied yet: scroll events are dropped
  while the column is absent, and page views and clicks keep recording.
*/

alter table public.site_heatmap_events
  add column if not exists scroll_depth smallint;

do $$
declare
  constraint_row record;
begin
  for constraint_row in
    select con.conname
    from pg_constraint con
    where con.conrelid = 'public.site_heatmap_events'::regclass
      and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%event_type%'
  loop
    execute format(
      'alter table public.site_heatmap_events drop constraint %I',
      constraint_row.conname
    );
  end loop;
end $$;

alter table public.site_heatmap_events
  add constraint site_heatmap_events_event_type_check
    check (event_type in ('page_view', 'click', 'scroll')),
  add constraint site_heatmap_event_coordinates
    check (
      (
        event_type = 'page_view'
        and click_x is null
        and click_y is null
        and label is null
        and scroll_depth is null
      )
      or (
        event_type = 'click'
        and click_x is not null
        and click_y is not null
        and click_x between 0 and 1
        and click_y between 0 and 1
        and scroll_depth is null
      )
      or (
        event_type = 'scroll'
        and click_x is null
        and click_y is null
        and label is null
        and scroll_depth in (25, 50, 75, 100)
      )
    );
