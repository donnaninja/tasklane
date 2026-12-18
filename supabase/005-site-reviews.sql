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
  -- Review checks: { "security": "good" | "work" | "problem" | "na" (not needed) | "" (not checked yet), ... }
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

-- Client websites from Atarim, added to the first workspace (IO Web). A site whose code is already there is left as it is.
-- Codes other than MOS, SEA, MAY, MFIMX and EBO are suggestions; change them on the Site reviews page.
insert into public.client_sites (workspace_id, code, name, url, seo_client, checks, notes)
select (select id from public.workspaces order by position, created_at limit 1), v.code, v.name, v.url, v.seo, v.checks::jsonb, v.notes
from (values
  ('MOS', 'Moskito Island', 'https://moskito.com', true, '{}', ''),
  ('SEA', 'Seabright Healthcare', 'https://seabrighthealthcare.com', true, '{}', ''),
  ('MAY', 'Mayan Sunrise', 'https://mayansunrise.com', true, '{}', 'New SEO client: expect a lot of SEO fixes. Spread them out over the next few months.'),
  ('MFIMX', 'MFI Mexico', 'https://mfi-mx.com', true, '{}', ''),
  ('EBO', 'East Bay Office', 'https://eastbayoffice.com', false, '{}', ''),
  ('ABC', 'AB Construction', 'https://abconstructioneastbay.com', false, '{}', ''),
  ('BLC', 'Bentley Lane Creations', 'https://bentleylanecreations.com', false, '{}', ''),
  ('EXA', 'Experience Architecture', 'https://experiencearchitecture.blog', false, '{}', ''),
  ('IDV', 'I Dream in Vintage', 'https://idreaminvintage.com', false, '{}', ''),
  ('KAY', 'Kayak Kids', 'https://kayakkids.fun', false, '{}', ''),
  ('KEEN', 'Keen Caribbean', 'https://keencaribbean.com', false, '{}', ''),
  ('LAM', 'Lambert Living', 'https://lambertliving.com', false, '{}', ''),
  ('NMBC', 'New Mexico Ballet Company', 'https://newmexicoballetcompany.com', false, '{}', ''),
  ('ROAST', 'Roast Coffee Company', 'https://roastcoffeecompany.com', false, '{}', ''),
  ('SASH', 'Sashay With Me', 'https://sashaywithme.com', false, '{}', ''),
  ('SOUL', 'The Soul and Space Organizer', 'https://thesoulandspaceorganizer.com', false, '{}', ''),
  ('VIBE', 'Vibe Solar', 'https://vibesolar.com', false, '{}', ''),
  ('IOWEB', 'IO Web Design and Strategy (our site)', 'https://iowebdesignandstrategy.com', false, '{}', ''),
  ('NINJA', 'Website Ninja (our site)', 'https://website.ninja', false, '{}', '')
) as v (code, name, url, seo, checks, notes)
where not exists (select 1 from public.client_sites c where upper(c.code) = v.code);

-- Fill in names and URLs for the first five clients if an earlier version added them blank
update public.client_sites c set name = v.name, url = v.url
from (values ('MOS', 'Moskito Island', 'https://moskito.com'), ('SEA', 'Seabright Healthcare', 'https://seabrighthealthcare.com'), ('MAY', 'Mayan Sunrise', 'https://mayansunrise.com'),
  ('MFIMX', 'MFI Mexico', 'https://mfi-mx.com'), ('EBO', 'East Bay Office', 'https://eastbayoffice.com')) as v (code, name, url)
where c.code = v.code and c.url = '';

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'client_sites') then
    alter publication supabase_realtime add table public.client_sites;
  end if;
end $$;
