-- =========================================================
-- Mandarin Journey — Perbaikan izin akses (GRANT)
-- Jalankan ini jika panel admin masih kosong / muncul error
-- "permission denied for table profiles" (kode 42501).
--
-- Supabase Dashboard → SQL Editor → New query → tempel → Run
-- =========================================================

-- 1) Izin dasar pada schema
grant usage on schema public to anon, authenticated, service_role;

-- 2) Tabel profiles
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.profiles to service_role;

-- 3) Tabel admins
grant select on public.admins to authenticated;
grant select, insert, update, delete on public.admins to service_role;

-- 4) Pastikan admin123 terdaftar sebagai admin
insert into public.admins (username) values ('admin123')
on conflict (username) do nothing;

-- 5) Isi baris profiles untuk akun yang sudah ada
--    (trigger hanya berjalan untuk pendaftaran baru)
insert into public.profiles (id, email, display_name)
select
  u.id,
  u.email,
  coalesce(u.raw_user_meta_data ->> 'display_name', split_part(u.email, '@', 1))
from auth.users u
on conflict (id) do nothing;

-- 6) Muat ulang cache skema PostgREST agar perubahan langsung terbaca
notify pgrst, 'reload schema';

-- =========================================================
-- Verifikasi: jalankan query ini untuk memastikan berhasil
-- =========================================================
-- select username from public.admins;
-- select id, email, display_name from public.profiles;
