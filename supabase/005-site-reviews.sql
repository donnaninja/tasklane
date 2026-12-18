-- Tasklane update: client site reviews dashboard
-- Paste into Supabase: SQL Editor -> New query -> Run. Safe to run more than once.

-- One row per client website, with its review checklist and renewal dates
create table if not exists public.client_sites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid references public.workspaces (id) on delete cascade,
  code text not null,
  name text not null default '',
  url text not null default '',
  seo_client boolean not null default false,
  -- Review checks: { "security": "good" | "work" | "problem" | "" (not checked yet), ... }
  checks jsonb not null default '{}'::jsonb,
  plugin_count int,
  reviewed_on date,
  reviewer uuid references public.profiles (id) on delete set null,
  notes text not null default '',
  domain_renewal date,
  hosting_renewal date,
  ssl_renewal date,
  seo_issues int not null default 0,
  upsell boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.client_sites enable row level security;
drop policy if exists "team manages client sites" on public.client_sites;
create policy "team manages client sites" on public.client_sites for all to authenticated using (true) with check (true);

-- Tasks can be linked to a client site and to the check that needs work
alter table public.tasks add column if not exists site_id uuid references public.client_sites (id) on delete set null;
alter table public.tasks add column if not exists site_check text;
create index if not exists tasks_site_id_idx on public.tasks (site_id);

-- Current clients, added to the first workspace (IO Web) when the list is empty
insert into public.client_sites (workspace_id, code, seo_client)
select (select id from public.workspaces order by position, created_at limit 1), v.code, v.seo
from (values ('MOS', true), ('SEA', true), ('MAY', true), ('MFIMX', true), ('EBO', false)) as v (code, seo)
where not exists (select 1 from public.client_sites);

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'client_sites') then
    alter publication supabase_realtime add table public.client_sites;
  end if;
end $$;
