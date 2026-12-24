-- Optativas M.EIC: contas e escolhas de cada pessoa.
-- Cola tudo no SQL Editor do Supabase e carrega em Run. Podes correr mais do que uma vez: não apaga dados.
-- Pode viver no mesmo projeto do guia de Erasmus. Não toca na tabela docs.

create table if not exists public.optativas (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  nome text not null check (char_length(btrim(nome)) between 1 and 40),
  nota text not null default '' check (char_length(nota) <= 140),
  estado text not null default 'explorar' check (estado in ('explorar', 'quase', 'decidido')),
  top text[] not null default '{}' check (cardinality(top) <= 30 and pg_column_size(top) < 1000),
  updated_at timestamptz not null default now()
);

-- quem gere o site (a mesma tabela do guia de Erasmus, se já existir)
create table if not exists public.admins (user_id uuid primary key);
alter table public.admins enable row level security;
revoke all on public.admins from anon;
revoke insert, update, delete, truncate on public.admins from authenticated;

create or replace function public.optativas_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;

alter table public.optativas enable row level security;

-- quem tem o link vê o grupo; cada pessoa só mexe na sua linha; o admin pode apagar
drop policy if exists optativas_ler on public.optativas;
create policy optativas_ler on public.optativas for select to anon, authenticated using (true);
drop policy if exists optativas_criar on public.optativas;
create policy optativas_criar on public.optativas for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists optativas_mudar on public.optativas;
create policy optativas_mudar on public.optativas for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop policy if exists optativas_apagar on public.optativas;
create policy optativas_apagar on public.optativas for delete to authenticated
  using (user_id = (select auth.uid()) or public.optativas_admin());

revoke all on public.optativas from anon, authenticated;
grant select on public.optativas to anon;
grant select, insert, update, delete on public.optativas to authenticated;

-- atualizações em direto
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'optativas') then
    alter publication supabase_realtime add table public.optativas;
  end if;
end $$;
