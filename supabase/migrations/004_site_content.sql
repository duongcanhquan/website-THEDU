-- Nội dung trang công khai và thư viện ảnh.
-- Khách đọc được. Chỉ admin/staff được thêm, sửa, xóa.

create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  url text not null unique,
  alt text not null default '',
  storage_key text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.site_blocks (
  id uuid primary key default gen_random_uuid(),
  page text not null check (
    page in ('home', 'dai-loan', 'gioi-thieu', 'thuc-tap', 'du-hoc', 'viec-lam', 'cam-nang', 'site')
  ),
  slot text not null check (
    slot in ('hero', 'strip', 'door', 'place', 'beat', 'banner', 'card', 'heading', 'contact')
  ),
  kicker text not null default '',
  title text not null,
  body text not null default '',
  image_url text not null default '',
  image_alt text not null default '',
  href text not null default '',
  sort_order integer not null default 0 check (sort_order >= 0 and sort_order <= 99),
  created_at timestamptz not null default now()
);

create index if not exists site_blocks_page_slot_idx on public.site_blocks (page, slot, sort_order);
create index if not exists media_created_idx on public.media (created_at desc);

alter table public.media enable row level security;
alter table public.site_blocks enable row level security;

drop policy if exists "public read media" on public.media;
create policy "public read media"
  on public.media for select
  to anon, authenticated
  using (true);

drop policy if exists "staff write media" on public.media;
create policy "staff write media"
  on public.media for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "public read site blocks" on public.site_blocks;
create policy "public read site blocks"
  on public.site_blocks for select
  to anon, authenticated
  using (true);

drop policy if exists "staff write site blocks" on public.site_blocks;
create policy "staff write site blocks"
  on public.site_blocks for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());
