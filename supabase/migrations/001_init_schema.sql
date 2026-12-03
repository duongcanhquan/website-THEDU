-- Schema tối thiểu để supabase/seed.sql chạy được.
-- RLS: công khai chỉ đọc bản ghi đang mở; chỉ admin/staff được ghi và xem hồ sơ.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  role text not null default 'user' check (role in ('admin', 'staff', 'user')),
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null check (category in ('du-hoc', 'dao-tao-nghe', 'ngoai-ngu')),
  country text not null,
  tuition_fee text not null,
  scholarship_info text not null default '',
  duration text not null,
  thumbnail_url text,
  summary text not null,
  content text not null,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  country text not null,
  industry text not null,
  salary_range text not null,
  requirements text not null,
  benefits text not null,
  thumbnail_url text,
  deadline date,
  slots integer not null default 0 check (slots >= 0),
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  target_type text not null check (target_type in ('program', 'job', 'general')),
  target_id uuid,
  education_level text not null default '',
  note text not null default '',
  status text not null default 'new' check (status in ('new', 'consulting', 'accepted', 'rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  thumbnail_url text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('admin', 'staff')
  );
$$;

create index if not exists programs_status_category_idx on public.programs (status, category);
create index if not exists programs_status_featured_idx on public.programs (status, is_featured);
create index if not exists programs_status_country_idx on public.programs (status, country);
create index if not exists jobs_status_country_idx on public.jobs (status, country);
create index if not exists jobs_status_industry_idx on public.jobs (status, industry);
create index if not exists jobs_status_deadline_idx on public.jobs (status, deadline);
create index if not exists applications_status_created_idx on public.applications (status, created_at desc);
create index if not exists applications_target_idx on public.applications (target_type, target_id);
create index if not exists posts_status_published_idx on public.posts (status, published_at desc);

alter table public.profiles enable row level security;
alter table public.programs enable row level security;
alter table public.jobs enable row level security;
alter table public.posts enable row level security;
alter table public.applications enable row level security;

drop policy if exists "public read published programs" on public.programs;
create policy "public read published programs"
  on public.programs for select
  to anon, authenticated
  using (status = 'published' or public.is_staff());

drop policy if exists "staff write programs" on public.programs;
create policy "staff write programs"
  on public.programs for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "public read open jobs" on public.jobs;
create policy "public read open jobs"
  on public.jobs for select
  to anon, authenticated
  using (status = 'open' or public.is_staff());

drop policy if exists "staff write jobs" on public.jobs;
create policy "staff write jobs"
  on public.jobs for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "public read published posts" on public.posts;
create policy "public read published posts"
  on public.posts for select
  to anon, authenticated
  using (status = 'published' or public.is_staff());

drop policy if exists "staff write posts" on public.posts;
create policy "staff write posts"
  on public.posts for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "public insert applications" on public.applications;
create policy "public insert applications"
  on public.applications for insert
  to anon, authenticated
  with check (true);

drop policy if exists "staff read applications" on public.applications;
create policy "staff read applications"
  on public.applications for select
  to authenticated
  using (public.is_staff());

drop policy if exists "staff update applications" on public.applications;
create policy "staff update applications"
  on public.applications for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "staff delete applications" on public.applications;
create policy "staff delete applications"
  on public.applications for delete
  to authenticated
  using (public.is_staff());

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_staff());

drop policy if exists "update own profile" on public.profiles;
create policy "update own profile"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (
    id = auth.uid()
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    coalesce(new.email, ''),
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
