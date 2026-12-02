-- Rachas de la Torre Batalla: una fila por usuario con todas sus rachas (JSON).
-- Pégalo en Supabase › SQL Editor › New query y pulsa Run.

create table if not exists public.streak_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Seguridad: cada usuario solo puede leer y escribir su propia fila.
alter table public.streak_data enable row level security;

drop policy if exists "leer mis rachas" on public.streak_data;
create policy "leer mis rachas" on public.streak_data
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "crear mis rachas" on public.streak_data;
create policy "crear mis rachas" on public.streak_data
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "actualizar mis rachas" on public.streak_data;
create policy "actualizar mis rachas" on public.streak_data
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update on public.streak_data to authenticated;
