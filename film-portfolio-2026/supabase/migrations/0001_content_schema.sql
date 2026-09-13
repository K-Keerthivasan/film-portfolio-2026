-- Film / Content / VFX / Game portfolio content schema.
-- Run once in Supabase Dashboard -> SQL Editor, then `npm run seed:projects`.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- projects: everything shown on /projects and the featured row on the home page
-- ---------------------------------------------------------------------------
create table if not exists public.projects (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  subtitle     text,
  -- one of: Social Media Automation | Social Media Management |
  --         Content & Editing | VFX & Post | Game & Real-Time
  category     text not null,
  disciplines  text[]  not null default '{}',
  summary      text,
  description  text,
  role         text,
  client       text,
  year         text,
  -- one of: Live | Ongoing | In Development | Archived
  status       text    not null default 'Live',
  href         text,
  cover_url    text,
  -- [{kind:'video'|'image', url, thumb, caption}] — one item renders as a
  -- single showcase, several become a carousel in the lightbox.
  media        jsonb   not null default '[]'::jsonb,
  accent       text    not null default '#d84a4a',
  stack        text[]  not null default '{}',
  highlights   text[]  not null default '{}',
  metrics      jsonb   not null default '[]'::jsonb,
  featured     boolean not null default false,
  sort_order   integer not null default 100,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists projects_category_idx on public.projects (category);
create index if not exists projects_sort_idx     on public.projects (sort_order, created_at desc);

-- ---------------------------------------------------------------------------
-- managed_pages: social accounts / brand pages under active management
-- ---------------------------------------------------------------------------
create table if not exists public.managed_pages (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  name         text not null,
  platform     text not null,
  handle       text,
  url          text,
  focus        text,
  description  text,
  services     text[]  not null default '{}',
  metrics      jsonb   not null default '[]'::jsonb,
  accent       text    not null default '#d84a4a',
  since        text,
  sort_order   integer not null default 100,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- keep updated_at honest
-- ---------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_touch_updated_at on public.projects;
create trigger projects_touch_updated_at
  before update on public.projects
  for each row execute function public.touch_updated_at();

drop trigger if exists managed_pages_touch_updated_at on public.managed_pages;
create trigger managed_pages_touch_updated_at
  before update on public.managed_pages
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- RLS: the world may read published rows; only the service role may write.
-- ---------------------------------------------------------------------------
alter table public.projects      enable row level security;
alter table public.managed_pages enable row level security;

drop policy if exists "public read published projects" on public.projects;
create policy "public read published projects"
  on public.projects for select
  to anon, authenticated
  using (published);

drop policy if exists "public read published managed pages" on public.managed_pages;
create policy "public read published managed pages"
  on public.managed_pages for select
  to anon, authenticated
  using (published);
