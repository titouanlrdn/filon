create table public.grocervo (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  donnees jsonb not null,
  maj timestamptz not null default now()
);
alter table public.grocervo enable row level security;
create policy "chacun sa progression" on public.grocervo for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.grocervo to authenticated;

-- temps passé par tous les joueurs ensemble : un seul total, jamais le détail par personne
create or replace function public.grocervo_temps_total() returns bigint
language sql stable security definer set search_path = '' as $$
  select coalesce(sum(least(greatest((d.value->>'t')::numeric, 0), 1e11)), 0)::bigint
  from public.grocervo g
  cross join lateral jsonb_each(case when jsonb_typeof(g.donnees->'orapa'->'S') = 'object' then g.donnees->'orapa'->'S' else '{}'::jsonb end) d
  where jsonb_typeof(d.value->'t') = 'number' $$;
revoke all on function public.grocervo_temps_total() from public, anon;
grant execute on function public.grocervo_temps_total() to authenticated;
