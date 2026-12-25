# Mandarin Journey

Platform belajar bahasa Mandarin interaktif berbahasa Indonesia — dari **Basic Mandarin** hingga **HSK 5**.
Dibuat murni dengan HTML5, CSS3, dan JavaScript (tanpa backend, tanpa build step).

## Cara menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```powershell
python -m http.server 8080
```

Lalu buka `http://localhost:8080`.

> **Penting untuk fitur Latihan Bicara:** gunakan **Google Chrome** atau **Microsoft Edge**, dan akses lewat `localhost` atau `https`. Pengenalan suara memerlukan koneksi internet dan izin mikrofon.

## Struktur proyek

```
index.html                        Shell aplikasi (sidebar, topbar, bottom nav)
css/style.css                     Design system: hijau tua, putih, aksen emas

js/data-levels.js                 Definisi 6 level + normalisasi level
js/data-materials.js              12 materi dasar (Basic + HSK 1)
js/data-materials-advanced.js     14 materi lanjutan (HSK 2 â€“ HSK 5)
js/data-vocabulary.js             139 kosakata dasar
js/data-vocabulary-advanced.js    80 kosakata lanjutan
js/data-conversations.js          7 percakapan dasar
js/data-conversations-advanced.js 8 percakapan lanjutan
js/data-quiz.js                   Bank soal dasar
js/data-quiz-advanced.js          Bank soal lanjutan (HSK 2 â€“ 5)
js/data-pinyin.js                 Konsonan, vokal, pasangan sulit, aturan baca
js/data-speech-targets.js         151 target latihan bicara (kata, frasa, kalimat)
js/data-vocabulary-extra.js       84 kosakata tambahan
js/data-conversations-extra.js    13 percakapan tambahan
js/data-merge.js                  Penggabung + normalisasi level
js/config.js                      Kredensial Supabase (URL + anon key)
js/auth.js                        Modul autentikasi (Supabase / LocalStorage)
js/stroke-order.js                Urutan gores via HanziWriter
js/speech.js                      Modul penilaian pelafalan (Web Speech API)
js/script.js                      State, LocalStorage, audio, router, dashboard, materi, kosakata, pinyin, nada
js/pages.js                       Quiz engine, percakapan, progres
js/pages-levels.js                Halaman Level
js/pages-speech.js                Halaman Latihan Bicara
js/pages-auth.js                  Halaman Login & Register
js/pages-admin.js                 Panel admin: daftar pengguna terdaftar
js/pages-setup.js                 Halaman setup Supabase (tempel URL + anon key)
js/dictionary.js                  Mesin kamus & hanzi (indeks, pencarian, relasi)
js/translator.js                  Mesin penerjemah ID <-> ZH (kamus lokal + MyMemory online)
js/pages-translator.js            Halaman Penerjemah (kata, frasa, kalimat, riwayat)
js/pages-dictionary.js            Halaman Kamus, Detail Kosakata, Character Breakdown, Radikal

supabase/schema.sql               Skema tabel profiles + RLS untuk Supabase

assets/vendor/hanzi-writer.min.js Library urutan gores (lokal, offline-ready)
assets/favicon.svg                Ikon aplikasi
.github/workflows/deploy.yml      Auto-deploy ke GitHub Pages
```

## Fitur

| Halaman | Isi |
|---|---|
| **Dashboard** | Sapaan, progress ring, statistik, target harian, streak, materi terakhir, rekomendasi |
| **Level** | 6 level (Basic, HSK 1â€“5) dengan statistik konten dan filter global |
| **Materi** | 26 materi — **semua terbuka**, belajar sesuai kecepatan sendiri |
| **Kosakata** | 303 kata, pencarian, 9 kategori, filter level, favorit, tandai hafal, **urutan gores** |
| **Konsonan & Vokal** | 21 inisial, 29 final, 5 pasangan sulit, 7 aturan baca, 24 latihan baca |
| **Nada** | 5 nada + grafik kontur, pasangan minimal, latihan mengenali nada |
| **Latihan Bicara** | 151 target — rekam suara → penilaian akurasi per karakter, suku kata, konsonan, vokal |
| **Quiz** | 151 soal, 8 tipe, pembahasan + alasan mengapa jawaban salah |
| **Percakapan** | 28 dialog dengan Hanzi, pinyin, terjemahan, audio per baris |
| **Progres** | Progress per level & kategori, riwayat aktivitas, riwayat quiz, akurasi bicara |
| **Kamus Mandarin** | 125.717 entri CC-CIDICT — cari Hanzi, pinyin (bernada/tanpa nada), arti Indonesia; riwayat, favorit, detail kosakata, urutan gores |
| **Penerjemah** | Indonesia ⇄ Mandarin dengan deteksi bahasa otomatis: kata/frasa dan waktu/tanggal/tahun memakai padanan lokal (offline), kalimat memakai MyMemory online dengan cadangan susunan kata offline; terjemahan berjalan otomatis saat mengetik, plus pinyin, rincian kata, audio, urutan gores, salin, favorit, riwayat 8 terakhir |
| **Radikal** | 214 radikal Kangxi — filter goresan & kategori, daftar karakter terkait, pencarian karakter |
| **Character Breakdown** | Analisis struktur karakter, komponen pembentuk, radikal, dan kosakata terkait |
| **Login / Register** | Akun username + password, progres tersimpan per akun, mode cloud atau lokal |
| **Panel Admin** | Daftar pengguna terdaftar, total pendaftar, statistik progres per akun |
| **Setup Supabase** | Panduan 6 langkah + formulir tempel URL & anon key untuk mengaktifkan cloud |

## Navigasi & layout

- **Desktop/tablet lebar** — sidebar tetap di kiri. Klik tombol **☰** di topbar atau **«** di dalam sidebar untuk menyembunyikan/menampilkan menu. Pilihan disimpan di LocalStorage (`mj-sidebar-hidden`).
- **Tablet/HP (≤900px)** — sidebar berubah menjadi drawer geser. Tombol **☰** membuka drawer, klik area gelap di luar drawer atau tekan **Esc** untuk menutup. Navigasi utama memakai drawer di mobile (tanpa bottom nav).
- Layout memakai **flexbox** (`display: flex`) sehingga area konten otomatis mengisi sisa lebar tanpa overflow horizontal.

## Akun & database

Aplikasi mendukung dua mode:

| Mode | Penyimpanan | Kapan aktif |
|---|---|---|
| **Lokal** | LocalStorage browser | Default, tanpa konfigurasi |
| **Cloud** | Supabase (Postgres + Auth, gratis) | Setelah `js/config.js` diisi |

### Mengaktifkan database cloud gratis (Supabase)

**Status saat ini: SUDAH AKTIF.** Project `zwgwafseievvopsxubko` terhubung lewat publishable key di [`js/config.js`](js/config.js). Semua pengunjung situs memakai database yang sama, dan progres tersimpan di cloud sehingga bisa dibuka dari perangkat mana pun.

**Cara termudah — lewat aplikasi:**

1. Login sebagai admin, lalu buka menu **☁️ Setup Supabase** di sidebar.
2. Ikuti 6 langkah di halaman itu: buat project Supabase, jalankan `supabase/schema.sql`, salin URL + anon key.
3. Tempel kedua nilai pada formulir, klik **Simpan & muat ulang**. Badge berubah menjadi **☁️ Supabase aktif**.
4. Daftar akun admin, lalu jalankan `insert into public.admins ...` di SQL Editor.

Konfigurasi yang ditempel lewat halaman setup disimpan di LocalStorage browser itu (`mj-supabase-config`) dan menimpa nilai di `js/config.js`. Tombol **Hapus konfigurasi browser** mengembalikannya ke mode lokal.

**Cara manual — edit file:**

1. Daftar gratis di [supabase.com](https://supabase.com) lalu buat project baru.
2. Buka **SQL Editor → New query**, tempel isi [`supabase/schema.sql`](supabase/schema.sql), lalu **Run**. Skrip ini membuat tabel `profiles`, mengaktifkan Row Level Security, dan trigger profil otomatis.
3. Buka **Project Settings → API**, salin **Project URL** dan **anon public key**.
4. Isi keduanya di [`js/config.js`](js/config.js):

```js
window.MJ_CONFIG = {
  supabaseUrl: 'https://xxxxxxxxxxxx.supabase.co',
  supabaseAnonKey: 'eyJhbGciOi...'
};
```

5. Muat ulang aplikasi. Badge di halaman login akan berubah menjadi **☁️ Database cloud aktif**.

Catatan keamanan: kunci `anon` memang dirancang untuk dipakai di browser. Keamanan data dijaga oleh **Row Level Security** — setiap pengguna hanya bisa membaca/menulis barisnya sendiri. Jangan pernah memakai kunci `service_role` di frontend.

Alternatif gratis lain: **Firebase Authentication** (Spark plan) atau **GitHub OAuth** lewat Supabase. Supabase dipilih karena menyediakan Postgres + Auth dalam satu layanan gratis.

### Alur akun
- Register → pengguna membuat **username** + password (tanpa email). Username dipetakan ke email internal `username@mj.local` agar Supabase Auth tetap bekerja.
- Login → cukup username + password.
- Setiap perubahan state (materi selesai, poin, favorit, quiz) otomatis disimpan ke cloud (debounce 1,5 detik).
- Logout lewat tombol **Keluar** di topbar atau sidebar.
- Laporan **Dashboard** dan **Progres** hanya ditampilkan setelah pengguna masuk. Tamu yang membuka URL tersebut langsung melihat ajakan masuk/daftar; menu laporan dan angka streak/poin disembunyikan.
- Materi dan latihan tetap tersedia untuk tamu; progres pribadi baru ditampilkan setelah autentikasi.

**Aturan username:** 3–20 karakter, hanya huruf kecil, angka, titik (`.`), garis bawah (`_`), atau strip (`-`).

### Melihat pengguna yang sudah mendaftar

Buka **`#/admin`** (menu **🛡️ Panel Admin** muncul di sidebar setelah login sebagai admin).

| Mode | Yang ditampilkan |
|---|---|
| **Lokal** (tanpa Supabase) | Akun yang dibuat di browser ini saja |
| **Cloud** (Supabase aktif) | Semua pendaftar dari perangkat mana pun |

Cara mengaktifkan admin:

1. Isi `adminUsernames` di [`js/config.js`](js/config.js) dengan username akun Anda (saat ini sudah diisi `affan`):

```js
adminUsernames: ['affan']
```

2. Jika memakai Supabase, jalankan sekali di **SQL Editor**:

```sql
insert into public.admins (username) values ('affan')
on conflict (username) do nothing;
```

3. Daftar/masuk dengan email tersebut, lalu buka **Panel Admin**.

Panel menampilkan total pengguna, jumlah pendaftar hari ini, dan tabel berisi nama, email, tanggal daftar, poin, materi selesai, kosakata dipelajari, serta jumlah sesi quiz.

Alternatif tanpa panel: buka **Supabase → Authentication → Users** untuk daftar akun, atau **Table Editor → profiles** untuk data lengkap beserta progres.

> Panel admin hanya membaca data. Penulisan tetap dibatasi Row Level Security, dan kunci `service_role` tidak pernah dipakai di browser.

### Catatan keamanan penting

- **Jangan pernah** menaruh `sb_secret_...` atau `service_role` di file frontend. Kunci itu memberi akses penuh ke database.
- Kunci yang dipakai aplikasi adalah **publishable key** (`sb_publishable_...`), yang memang dirancang untuk browser.
- Jika sebuah secret key pernah terekspos (mis. terkirim di chat), segera **rotate/revoke** di Supabase → Project Settings → API Keys.
- Verifikasi email Supabase aktif secara default. Untuk pengujian, konfirmasi manual lewat **Authentication → Users → Confirm email**, atau matikan sementara di **Authentication → Providers → Email → Confirm email**.

### Menguji alur cloud tanpa project Supabase

Tersedia server tiruan untuk memverifikasi signup, login, sinkronisasi progres, dan panel admin:

```powershell
node tools/mock-supabase.js
```

Lalu buka **Setup Supabase** dan isi URL `http://localhost:54321` dengan anon key `mock-anon-key-for-local-testing-only`. Server ini hanya untuk pengujian lokal — data hilang saat proses dihentikan.

## Kamus & Hanzi Explorer

Dua fitur ini saling terhubung dua arah: dari kosakata ke struktur karakter, dan dari radikal ke kosakata.

### Sumber data

| Data | Sumber | Lisensi | Jumlah |
|---|---|---|---|
| Kamus Mandarin–Indonesia | [CC-CIDICT](https://cidict.org) v29 | CC BY-SA 4.0 | 125.717 entri |
| Karakter & komponen | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) | Arphic Public License | 9.574 karakter |
| Radikal Kangxi | Unicode Kangxi Radicals (U+2F00–U+2FD5) | Unicode | 214 radikal |

Data diunduh sekali lalu disimpan lokal di `js/data/`, sehingga pencarian tidak bergantung pada layanan eksternal.

### Membangun ulang data

```powershell
node tools/build-dictionary.js   # CC-CIDICT -> js/data/dictionary.js
node tools/build-hanzi.js        # Make Me a Hanzi -> js/data/hanzi.js
node tools/build-radicals.js     # 214 radikal -> js/data/radicals.js
```

`build-dictionary.js` memerlukan `tools/data/cc-cidict.db` (unduh dari `https://app.cidict.org/cc-cidict-v29.db`).

### Kemampuan pencarian

- Hanzi simplified dan traditional
- Pinyin bernada (`xué xí`) maupun tanpa nada (`xuexi`)
- Arti bahasa Indonesia (`belajar`)
- Pencarian sebagian (`朋` → 朋友, 朋友…)
- Pencarian beberapa karakter (`河流`)

### Integrasi dua arah

1. Cari `河流` di Kamus → buka detail → tampil dua karakter (河, 流) dengan radikal masing-masing.
2. Klik karakter → Character Breakdown menampilkan komponen, radikal, dan etimologi.
3. Dari radikal `氵` → daftar karakter yang memakainya → kosakata terkait.
4. Di halaman **Radikal**, kolom "Bedah karakter" bisa dipakai untuk langsung menganalisis satu karakter.

## Sumber konten & metodologi level
Dokumentasi lengkap asal-usul konten (materi, kosakata, percakapan, kuis, pinyin, urutan gores) dan dasar penentuan level Basic–HSK 5 tersedia di [`LAPORAN-SUMBER-KONTEN.txt`](LAPORAN-SUMBER-KONTEN.txt).

Ringkasnya:

- Acuan level: **daftar kosakata resmi HSK 2.0 (Hanban)** dengan jumlah kumulatif 150 / 300 / 600 / 1.200 / 2.500 kata.
- Acuan pinyin: **汉语拼音方案 (1958)** — 21 inisial, 29 final, aturan penempatan nada.
- Verifikasi hanzi/pinyin/arti: **CC-CEDICT**, **MDBG**, **Pleco**.
- Data goresan: **Make Me a Hanzi** via **hanzi-writer-data** (Arphic Public License).
- Teks materi, contoh kalimat, dialog, dan soal kuis ditulis sendiri — bukan kutipan buku berbayar.

Jumlah konten dapat diverifikasi ulang kapan saja:

```powershell
node tools/verify-content.js
```

## Urutan gores (笔顺)

Klik ikon **âœï¸** pada kartu kosakata atau tombol **âœï¸ Gores** di kamus untuk membuka modal urutan gores:

- **â–¶ Animasi** — memperlihatkan urutan goresan satu per satu
- **âœï¸ Latihan** — pengguna menggambar sendiri; setiap goresan diperiksa dan kesalahan ditandai
- Jumlah goresan ditampilkan per karakter

Data goresan diambil dari [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) (data resmi berbasis Make Me a Hanzi). Library HanziWriter disimpan lokal di `assets/vendor/` sehingga aplikasi tetap berjalan offline; hanya data karakter yang diambil dari CDN saat pertama kali dibuka.

## Sistem level

| Level | Target kosakata | Fokus tata bahasa |
|---|---|---|
| Basic Mandarin | 150 | Pola S+P+O, æ˜¯ / æœ‰ / åœ¨, kata tanya dasar |
| HSK 1 | 150 | å—, çš„, äº†, kata bantu bilangan, å¾ˆ + kata sifat |
| HSK 2 | 300 | è¿‡, æ¯”, å› ä¸ºâ€¦æ‰€ä»¥, æ­£åœ¨, å¾— |
| HSK 3 | 600 | æŠŠ, è¢«, è¶Šæ¥è¶Š, é™¤äº†â€¦ä»¥å¤–, å¦‚æžœâ€¦å°± |
| HSK 4 | 1.200 | ä¸ä½†â€¦è€Œä¸”, å³ä½¿â€¦ä¹Ÿ, æ— è®ºâ€¦éƒ½, è¿žâ€¦éƒ½ |
| HSK 5 | 2.500 | æˆè¯­, ä¹¦é¢è¯­, kalimat pasif kompleks |

Memilih level di halaman **Level** akan memfilter Materi, Kosakata, Percakapan, Quiz, dan Latihan Bicara.

## Penilaian pelafalan

Modul `speech.js` memakai `SpeechRecognition` (zh-CN) lalu membandingkan hasil dengan target:

1. **Karakter** — kecocokan Hanzi yang dikenali (Levenshtein similarity).
2. **Suku kata** — setiap karakter dipetakan ke pinyin target.
3. **Konsonan (inisial)** — dibandingkan terpisah, mis. `zh` vs `z`.
4. **Vokal (final)** — dibandingkan terpisah, mis. `an` vs `ang`.

Skor akhir 0â€“100 dengan grade: Sempurna (â‰¥95), Sangat baik (â‰¥85), Baik (â‰¥70), Cukup (â‰¥50), Perlu latihan.

## Sistem belajar

- Materi terbuka berurutan; menyelesaikan materi memberi **+20 poin**.
- Quiz memberi **5 poin per jawaban benar**; latihan nada **2 poin**; mencocokkan **3 poin/pasangan**; latihan bicara **skor/10 poin**.
- Streak dihitung dari hari berturut-turut ada aktivitas.
- Semua progres tersimpan di **LocalStorage** dengan kunci `mandarin-journey-v1`.

## Deploy ke GitHub Pages

Workflow `.github/workflows/deploy.yml` sudah disiapkan untuk mengaktifkan GitHub Pages dan menerbitkan situs dari branch `main`:

1. Pastikan workflow memiliki izin `pages: write` dan `id-token: write` (sudah dikonfigurasi).
2. Push perubahan ke branch `main`; workflow akan mengaktifkan Pages jika belum aktif, lalu menerbitkan situs.
3. Jika repository membatasi aktivasi otomatis, buka **Settings → Pages** dan pilih **GitHub Actions** sebagai **Source**, lalu jalankan ulang workflow.

URL akan menjadi `https://<username>.github.io/<repo>/`.

## Audio

Pelafalan memakai **Web Speech API** (`speechSynthesis`) dengan suara `zh-CN`.
Jika perangkat tidak memiliki suara Mandarin, aplikasi menampilkan notifikasi dan tetap berfungsi normal.
