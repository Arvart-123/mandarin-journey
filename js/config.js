/* =========================================================
   Mandarin Journey — Konfigurasi
   Isi dua nilai di bawah dengan kredensial project Supabase
   (gratis) agar login/register memakai database cloud.
   Biarkan kosong untuk memakai mode lokal (LocalStorage).
   ========================================================= */

window.MJ_CONFIG = {
  // Contoh: 'https://abcdefghijklmnop.supabase.co'
  supabaseUrl: '',

  // Kunci "anon public" dari Supabase → Project Settings → API
  supabaseAnonKey: '',

  // Email yang boleh membuka panel admin (#/admin).
  // Di mode cloud, email ini juga harus dimasukkan ke tabel `admins`
  // di Supabase (lihat supabase/schema.sql) agar bisa membaca data pendaftar.
  adminEmails: [
    'affan.radiansyah17@gmail.com'
  ]
};
