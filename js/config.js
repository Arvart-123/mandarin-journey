/* =========================================================
   Mandarin Journey — Konfigurasi
   Isi dua nilai di bawah dengan kredensial project Supabase
   (gratis) agar login/register memakai database cloud.
   Biarkan kosong untuk memakai mode lokal (LocalStorage).
   ========================================================= */

window.MJ_CONFIG = {
  // Project Supabase: zwgwafseievvopsxubko
  supabaseUrl: 'https://zwgwafseievvopsxubko.supabase.co',

  // Publishable key (aman dipakai di browser — BUKAN secret key)
  supabaseAnonKey: 'sb_publishable_oOAYxcjq5riJ4JH5BhtmWA_2b9n_WWj',

  // Email yang boleh membuka panel admin (#/admin).
  // Di mode cloud, email ini juga harus dimasukkan ke tabel `admins`
  // di Supabase (lihat supabase/schema.sql) agar bisa membaca data pendaftar.
  adminEmails: [
    'affan.radiansyah17@gmail.com'
  ]
};
