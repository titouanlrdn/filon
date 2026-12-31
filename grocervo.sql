create table public.grocervo (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  donnees jsonb not null,
  maj timestamptz not null default now()
);
alter table public.grocervo enable row level security;
create policy "chacun sa progression" on public.grocervo for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.grocervo to authenticated;
