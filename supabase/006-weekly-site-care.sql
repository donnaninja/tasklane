-- Tasklane update: Monday backup and update tasks for the weekly client sites
-- Run 005-site-reviews.sql first. Then paste this into Supabase: SQL Editor -> New query -> Run. Safe to run more than once.

-- Every Monday task lives in one project, in the workspace that holds the client sites
insert into public.projects (name, color, description, workspace_id)
select 'Weekly site care', '#2E6A4E',
       'Every Monday: check the backup, update plugins, theme and WordPress, then test the site. One task per weekly client site.',
       (select id from public.workspaces order by position, created_at limit 1)
where not exists (select 1 from public.projects where name = 'Weekly site care');

-- Creates the Monday care task for each weekly site, due on the given Monday.
-- A site that already has its task for that day is skipped, so running it twice adds nothing.
create or replace function public.create_weekly_site_care(for_day date default (now() at time zone 'Asia/Singapore')::date)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  monday date := for_day + ((8 - extract(isodow from for_day)::int) % 7);
  care_project uuid := (select id from public.projects where name = 'Weekly site care' order by created_at limit 1);
  added int;
begin
  insert into public.tasks (project_id, workspace_id, site_id, title, priority, due, description, subtasks, created_by)
  select care_project, s.workspace_id, s.id,
         'Monday care: ' || s.name, 'medium', monday,
         s.url || E'\n\nIf an update breaks the site, restore the backup and note what failed here.\nDon''t change the PHP version in this weekly round: test PHP changes on a staging copy first.',
         jsonb_build_array(
           jsonb_build_object('id', gen_random_uuid()::text, 'done', false, 'title', 'Check there is a backup from the last 24 hours (10Web: Backups tab. Other hosts: make one now)'),
           jsonb_build_object('id', gen_random_uuid()::text, 'done', false, 'title', 'Update plugins (page builders and WooCommerce one at a time)'),
           jsonb_build_object('id', gen_random_uuid()::text, 'done', false, 'title', 'Update the theme'),
           jsonb_build_object('id', gen_random_uuid()::text, 'done', false, 'title', 'Update WordPress core'),
           jsonb_build_object('id', gen_random_uuid()::text, 'done', false, 'title', 'Clear the cache, then check the home page, menus and contact form')
         ),
         null
  from public.client_sites s
  where s.schedule = 'weekly'
    and not exists (select 1 from public.tasks t where t.site_id = s.id and t.due = monday and t.title like 'Monday care:%');
  get diagnostics added = row_count;
  return added;
end $$;

revoke execute on function public.create_weekly_site_care(date) from public, anon;
grant execute on function public.create_weekly_site_care(date) to authenticated;

-- This coming Monday's tasks (today's, if it is Monday in Singapore)
select public.create_weekly_site_care() as tasks_added;

-- Add next week's tasks automatically, every Monday at 12:00 AM Singapore time (Sunday 16:00 UTC).
-- Needs the pg_cron extension; if your Supabase plan doesn't allow it, run the line above each Monday instead.
do $$
begin
  create extension if not exists pg_cron;
  perform cron.unschedule('weekly-site-care') where exists (select 1 from cron.job where jobname = 'weekly-site-care');
  perform cron.schedule('weekly-site-care', '0 16 * * 0', 'select public.create_weekly_site_care()');
exception when others then
  raise notice 'Automatic weekly tasks were not scheduled (%). Run: select public.create_weekly_site_care(); each Monday.', sqlerrm;
end $$;
