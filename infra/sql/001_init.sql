create extension if not exists postgis;
create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.permissions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (role_id, permission_id)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  bio text,
  primary_role text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, role_id)
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  color_hex text,
  created_at timestamptz not null default now()
);

create table if not exists public.subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  name text not null,
  slug text not null,
  created_at timestamptz not null default now(),
  unique (category_id, slug)
);

create table if not exists public.municipalities (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  region text,
  geom geography(multipolygon, 4326),
  created_at timestamptz not null default now()
);

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text,
  contact_name text,
  contact_email text,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  subtitle text,
  excerpt text,
  content jsonb not null default '{"type":"doc","content":[]}'::jsonb,
  content_text text,
  status text not null check (status in ('draft', 'review', 'scheduled', 'published', 'archived')),
  category_id uuid references public.categories(id) on delete set null,
  subcategory_id uuid references public.subcategories(id) on delete set null,
  author_id uuid references public.profiles(id) on delete set null,
  municipality_id uuid references public.municipalities(id) on delete set null,
  location_name text,
  geom geography(point, 4326),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'critical')),
  breaking_level text default 'none' check (breaking_level in ('none', 'watch', 'urgent', 'critical')),
  is_breaking boolean not null default false,
  is_featured boolean not null default false,
  cover_image_url text,
  video_url text,
  audio_url text,
  source_id uuid references public.sources(id) on delete set null,
  source_name text,
  source_url text,
  ai_summary text,
  ai_faq jsonb,
  seo_title text,
  seo_description text,
  canonical_url text,
  visibility text not null default 'public' check (visibility in ('public', 'internal', 'unlisted')),
  allow_comments boolean not null default false,
  reading_time_minutes integer not null default 1,
  published_at timestamptz,
  scheduled_for timestamptz,
  reviewed_by uuid references public.profiles(id) on delete set null,
  published_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_articles_status_published_at on public.articles(status, published_at desc);
create index if not exists idx_articles_category_published on public.articles(category_id, published_at desc);
create index if not exists idx_articles_municipality_published on public.articles(municipality_id, published_at desc);
create index if not exists idx_articles_featured on public.articles(is_featured, published_at desc);
create index if not exists idx_articles_geom on public.articles using gist (geom);
create index if not exists idx_articles_search on public.articles using gin (to_tsvector('spanish', coalesce(title, '') || ' ' || coalesce(excerpt, '') || ' ' || coalesce(content_text, '')));

create table if not exists public.article_versions (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  title text not null,
  excerpt text,
  content jsonb not null,
  content_text text,
  edited_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.article_media (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  kind text not null check (kind in ('image', 'video', 'audio', 'document')),
  url text not null,
  alt_text text,
  width integer,
  height integer,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.article_tags (
  article_id uuid not null references public.articles(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (article_id, tag_id)
);

create table if not exists public.article_locations (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  municipality_id uuid references public.municipalities(id) on delete set null,
  label text not null,
  geom geography(point, 4326),
  urgency text not null default 'normal' check (urgency in ('low', 'normal', 'high', 'critical')),
  created_at timestamptz not null default now()
);

create table if not exists public.article_related (
  article_id uuid not null references public.articles(id) on delete cascade,
  related_article_id uuid not null references public.articles(id) on delete cascade,
  score numeric(5,2),
  relation_type text not null default 'editorial',
  created_at timestamptz not null default now(),
  primary key (article_id, related_article_id)
);

create table if not exists public.alerts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  severity text not null check (severity in ('info', 'warning', 'danger', 'critical')),
  channel text not null,
  municipality_id uuid references public.municipalities(id) on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz,
  is_active boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  municipality_id uuid references public.municipalities(id) on delete set null,
  venue_name text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  geom geography(point, 4326),
  created_at timestamptz not null default now()
);

create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slot text not null,
  category_id uuid references public.categories(id) on delete set null,
  municipality_id uuid references public.municipalities(id) on delete set null,
  image_url text not null,
  target_url text not null,
  is_active boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  channel text not null,
  topic text not null,
  title text not null,
  body text not null,
  payload jsonb,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  actor_id uuid references public.profiles(id) on delete set null,
  article_id uuid references public.articles(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_generations (
  id uuid primary key default gen_random_uuid(),
  article_id uuid references public.articles(id) on delete cascade,
  generation_type text not null,
  input_payload jsonb not null,
  output_payload jsonb not null,
  model text not null,
  accepted boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.editorial_workflows (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  from_status text,
  to_status text not null,
  notes text,
  changed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id uuid not null,
  action text not null,
  actor_id uuid references public.profiles(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  body text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'spam')),
  created_at timestamptz not null default now()
);

create or replace view public.article_cards as
select
  a.id,
  a.slug,
  a.title,
  a.excerpt,
  a.status,
  a.priority,
  a.is_breaking,
  a.is_featured,
  a.cover_image_url,
  a.published_at,
  a.updated_at,
  c.name as category_name,
  m.name as municipality_name
from public.articles a
left join public.categories c on c.id = a.category_id
left join public.municipalities m on m.id = a.municipality_id;

create or replace view public.article_detail as
select
  a.*,
  c.name as category_name,
  m.name as municipality_name,
  p.full_name as author_name
from public.articles a
left join public.categories c on c.id = a.category_id
left join public.municipalities m on m.id = a.municipality_id
left join public.profiles p on p.id = a.author_id;

create or replace function public.has_role(requested_role text)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    where ur.user_id = auth.uid()
      and r.name = requested_role
  );
$$;

create or replace function public.is_editor()
returns boolean
language sql
stable
as $$
  select public.has_role('superadmin')
    or public.has_role('editor_jefe')
    or public.has_role('periodista')
    or public.has_role('redactor')
    or public.has_role('moderador');
$$;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.articles enable row level security;
alter table public.editorial_workflows enable row level security;
alter table public.alerts enable row level security;
alter table public.banners enable row level security;
alter table public.analytics_events enable row level security;
alter table public.ai_generations enable row level security;
alter table public.comments enable row level security;

drop policy if exists "profiles_self_read" on public.profiles;
create policy "profiles_self_read" on public.profiles
for select
using (auth.uid() = id or public.is_editor());

drop policy if exists "profiles_self_update" on public.profiles;
create policy "profiles_self_update" on public.profiles
for update
using (auth.uid() = id or public.has_role('superadmin'))
with check (auth.uid() = id or public.has_role('superadmin'));

drop policy if exists "user_roles_editor_read" on public.user_roles;
create policy "user_roles_editor_read" on public.user_roles
for select
using (public.is_editor());

drop policy if exists "articles_public_read" on public.articles;
create policy "articles_public_read" on public.articles
for select
using (status = 'published' and visibility = 'public' or public.is_editor());

drop policy if exists "articles_editor_write" on public.articles;
create policy "articles_editor_write" on public.articles
for all
using (public.is_editor())
with check (public.is_editor());

drop policy if exists "workflows_editor_access" on public.editorial_workflows;
create policy "workflows_editor_access" on public.editorial_workflows
for all
using (public.is_editor())
with check (public.is_editor());

drop policy if exists "alerts_public_read" on public.alerts;
create policy "alerts_public_read" on public.alerts
for select
using (is_active or public.is_editor());

drop policy if exists "alerts_editor_write" on public.alerts;
create policy "alerts_editor_write" on public.alerts
for all
using (public.has_role('superadmin') or public.has_role('editor_jefe'))
with check (public.has_role('superadmin') or public.has_role('editor_jefe'));

drop policy if exists "banners_editor_read" on public.banners;
create policy "banners_editor_read" on public.banners
for select
using (public.has_role('superadmin') or public.has_role('comercial') or public.has_role('editor_jefe'));

drop policy if exists "banners_commercial_write" on public.banners;
create policy "banners_commercial_write" on public.banners
for all
using (public.has_role('superadmin') or public.has_role('comercial'))
with check (public.has_role('superadmin') or public.has_role('comercial'));

drop policy if exists "analytics_staff_read" on public.analytics_events;
create policy "analytics_staff_read" on public.analytics_events
for select
using (public.has_role('superadmin') or public.has_role('analista') or public.has_role('editor_jefe'));

drop policy if exists "analytics_insert_public" on public.analytics_events;
create policy "analytics_insert_public" on public.analytics_events
for insert
with check (true);

drop policy if exists "ai_editor_access" on public.ai_generations;
create policy "ai_editor_access" on public.ai_generations
for all
using (public.is_editor())
with check (public.is_editor());

drop policy if exists "comments_public_insert" on public.comments;
create policy "comments_public_insert" on public.comments
for insert
with check (true);

drop policy if exists "comments_editor_read" on public.comments;
create policy "comments_editor_read" on public.comments
for select
using (public.is_editor());

create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute procedure public.set_updated_at();

create trigger articles_set_updated_at
before update on public.articles
for each row
execute procedure public.set_updated_at();
