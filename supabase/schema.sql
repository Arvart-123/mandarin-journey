-- =========================================================
-- Mandarin Journey — Skema database Supabase
-- Jalankan di Supabase Dashboard → SQL Editor → New query
-- =========================================================

-- Tabel profil + progres belajar.
-- Baris dibuat otomatis setiap kali pengguna baru mendaftar.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  progress jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

-- Izin akses tabel. Tanpa ini, PostgREST menolak dengan error 42501
-- "permission denied for table profiles" meskipun RLS sudah benar.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.profiles to service_role;

-- Setiap pengguna hanya boleh membaca dan mengubah barisnya sendiri.
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Buat baris profil otomatis setelah signup.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Perbarui kolom updated_at otomatis.
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- =========================================================
-- Panel admin: daftar pengguna terdaftar
-- =========================================================

-- Tabel daftar admin. Hanya bisa diisi lewat SQL Editor (bukan dari browser).
create table if not exists public.admins (
  username text primary key,
  created_at timestamptz default now()
);

alter table public.admins enable row level security;

-- Izin akses tabel admins.
grant select on public.admins to authenticated;
grant select, insert, update, delete on public.admins to service_role;

-- Pengguna yang login boleh mengecek apakah username-nya ada di daftar admin.
-- Username diambil dari user_metadata (diisi saat pendaftaran).
drop policy if exists "admins_select_self" on public.admins;
create policy "admins_select_self"
  on public.admins for select
  using (
    lower(username) = lower(coalesce(auth.jwt() -> 'user_metadata' ->> 'username', ''))
  );

-- Admin boleh membaca SEMUA baris profiles (untuk panel admin).
drop policy if exists "profiles_select_admin" on public.profiles;
create policy "profiles_select_admin"
  on public.profiles for select
  using (
    exists (
      select 1 from public.admins a
      where lower(a.username) = lower(coalesce(auth.jwt() -> 'user_metadata' ->> 'username', ''))
    )
  );

-- =========================================================
-- Daftarkan username admin
-- Username ini juga harus ada di `adminUsernames` pada js/config.js
-- =========================================================

insert into public.admins (username) values ('admin123')
on conflict (username) do nothing;
