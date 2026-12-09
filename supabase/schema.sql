create extension if not exists pgcrypto;

create table if not exists public.trees (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null default 'My Christmas Tree',
  created_at timestamptz not null default now()
);

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  tree_id uuid not null references public.trees(id) on delete cascade,
  message text not null check (char_length(message) between 1 and 180),
  sender text not null default 'A friend' check (char_length(sender) <= 40),
  color text not null default '#d95d50',
  ornament_type text not null default 'bauble',
  x numeric not null default 50 check (x between 8 and 92),
  y numeric not null default 20 check (y between 8 and 88),
  created_at timestamptz not null default now()
);

alter table public.trees enable row level security;
alter table public.wishes enable row level security;

drop policy if exists "Trees are publicly readable" on public.trees;
create policy "Trees are publicly readable"
on public.trees for select
to anon, authenticated
using (true);

drop policy if exists "Wishes are publicly readable" on public.wishes;
create policy "Wishes are publicly readable"
on public.wishes for select
to anon, authenticated
using (true);

drop policy if exists "Visitors can leave wishes" on public.wishes;
create policy "Visitors can leave wishes"
on public.wishes for insert
to anon, authenticated
with check (
  exists (select 1 from public.trees where trees.id = wishes.tree_id)
);

insert into public.trees (slug, name)
values ('cannie08', 'Cannie''s Christmas Tree')
on conflict (slug) do update set name = excluded.name;

alter publication supabase_realtime add table public.wishes;
