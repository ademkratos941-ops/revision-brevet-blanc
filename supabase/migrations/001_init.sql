-- =====================================================================
-- Révision Brevet Blanc — schéma Supabase
-- À exécuter dans Supabase > SQL Editor (ou via `supabase db push`).
-- =====================================================================

-- Profils publics des élèves (pseudo, classe, XP pour le classement)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Élève',
  classe text not null default '3e',
  college text,
  avatar text not null default '🎓',
  xp integer not null default 0,
  created_at timestamptz not null default now()
);

-- Progression complète de l'élève (tentatives, exercices réussis, badges…)
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Sécurité : Row Level Security
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.progress enable row level security;

-- Le classement est visible par les élèves connectés (pseudo, avatar, XP uniquement côté app)
drop policy if exists "profiles_select_authenticated" on public.profiles;
create policy "profiles_select_authenticated" on public.profiles
  for select to authenticated using (true);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (auth.uid() = id);

-- Chaque élève ne voit et ne modifie que sa propre progression
drop policy if exists "progress_own" on public.progress;
create policy "progress_own" on public.progress
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------
-- Création automatique du profil à l'inscription
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, classe, avatar)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data ->> 'classe', '3e'),
    coalesce(new.raw_user_meta_data ->> 'avatar', '🎓')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Vue du classement (top 100)
create or replace view public.leaderboard
with (security_invoker = true) as
  select id, display_name, avatar, classe, xp
  from public.profiles
  order by xp desc
  limit 100;
