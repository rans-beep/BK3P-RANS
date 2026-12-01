-- BK3P JIRRR — Supabase setup
-- Jalankan seluruh file ini di Supabase > SQL Editor sebagai project owner.
-- Penting: jangan pernah masukkan service_role key ke config.js / GitHub.

create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(name) between 1 and 40),
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  caption text not null default '' check (char_length(caption) <= 220),
  description text not null default '' check (char_length(description) <= 3000),
  category_id uuid references public.categories(id) on delete set null,
  video_path text not null,
  thumbnail_path text,
  video_url text,
  thumbnail_url text,
  views bigint not null default 0 check (views >= 0),
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  video_id uuid not null references public.videos(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create index if not exists videos_created_at_idx on public.videos(created_at desc);
create index if not exists videos_views_idx on public.videos(views desc);
create index if not exists videos_category_idx on public.videos(category_id);
create index if not exists comments_video_created_idx on public.comments(video_id, created_at);

-- SECURITY DEFINER helper prevents RLS recursion when checking admin membership.
create or replace function public.is_bk3p_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_bk3p_admin() from public;
grant execute on function public.is_bk3p_admin() to anon, authenticated;

alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.videos enable row level security;
alter table public.comments enable row level security;

-- No public/admin client-side writes to the admins allowlist.
drop policy if exists "admins can read own row" on public.admins;
create policy "admins can read own row" on public.admins
for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "public read categories" on public.categories;
create policy "public read categories" on public.categories
for select to anon, authenticated using (true);
drop policy if exists "admin manage categories" on public.categories;
create policy "admin manage categories" on public.categories
for all to authenticated using (public.is_bk3p_admin()) with check (public.is_bk3p_admin());

drop policy if exists "public read published videos" on public.videos;
create policy "public read published videos" on public.videos
for select to anon, authenticated using (published = true or public.is_bk3p_admin());
drop policy if exists "admin manage videos" on public.videos;
create policy "admin manage videos" on public.videos
for all to authenticated using (public.is_bk3p_admin()) with check (public.is_bk3p_admin());

drop policy if exists "public read comments for published videos" on public.comments;
create policy "public read comments for published videos" on public.comments
for select to anon, authenticated using (
  exists (select 1 from public.videos v where v.id = comments.video_id and v.published = true)
  or public.is_bk3p_admin()
);
drop policy if exists "admin manage comments" on public.comments;
create policy "admin manage comments" on public.comments
for all to authenticated using (public.is_bk3p_admin()) with check (public.is_bk3p_admin());

-- Public view counter RPC: callers can only increment a currently published video.
create or replace function public.increment_video_view(video_id uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.videos
  set views = views + 1
  where id = video_id and published = true;
$$;
revoke all on function public.increment_video_view(uuid) from public;
grant execute on function public.increment_video_view(uuid) to anon, authenticated;

-- Storage buckets: public read; only allowlisted admins can upload/update/delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('videos', 'videos', true, 524288000, array['video/mp4','video/webm','video/quicktime','video/ogg']),
  ('thumbnails', 'thumbnails', true, 10485760, array['image/jpeg','image/png','image/webp','image/gif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public can read bk3p media" on storage.objects;
create policy "public can read bk3p media" on storage.objects
for select to anon, authenticated using (bucket_id in ('videos','thumbnails'));

drop policy if exists "admins upload bk3p media" on storage.objects;
create policy "admins upload bk3p media" on storage.objects
for insert to authenticated with check (
  bucket_id in ('videos','thumbnails') and public.is_bk3p_admin()
);
drop policy if exists "admins update bk3p media" on storage.objects;
create policy "admins update bk3p media" on storage.objects
for update to authenticated using (
  bucket_id in ('videos','thumbnails') and public.is_bk3p_admin()
) with check (
  bucket_id in ('videos','thumbnails') and public.is_bk3p_admin()
);
drop policy if exists "admins delete bk3p media" on storage.objects;
create policy "admins delete bk3p media" on storage.objects
for delete to authenticated using (
  bucket_id in ('videos','thumbnails') and public.is_bk3p_admin()
);

-- Setelah membuat akun lewat Authentication > Users, jadikan admin dengan:
-- insert into public.admins (user_id)
-- values ('PASTE-AUTH-USER-UUID-HERE');
-- Hanya project owner/service role yang sebaiknya mengubah allowlist admin.
