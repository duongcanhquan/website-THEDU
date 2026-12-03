alter table public.jobs
  add column if not exists content text not null default '';
