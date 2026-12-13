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
js/data-materials-advanced.js     14 materi lanjutan (HSK 2 – HSK 5)
js/data-vocabulary.js             139 kosakata dasar
js/data-vocabulary-advanced.js    80 kosakata lanjutan
js/data-conversations.js          7 percakapan dasar
js/data-conversations-advanced.js 8 percakapan lanjutan
js/data-quiz.js                   Bank soal dasar
js/data-quiz-advanced.js          Bank soal lanjutan (HSK 2 – 5)
js/data-pinyin.js                 Konsonan, vokal, pasangan sulit, aturan baca
js/data-speech-targets.js         151 target latihan bicara (kata, frasa, kalimat)
js/data-vocabulary-extra.js       84 kosakata tambahan
js/data-conversations-extra.js    13 percakapan tambahan
js/data-merge.js                  Penggabung + normalisasi level
js/stroke-order.js                Urutan gores via HanziWriter
js/speech.js                      Modul penilaian pelafalan (Web Speech API)
js/script.js                      State, LocalStorage, audio, router, dashboard, materi, kosakata, pinyin, nada
js/pages.js                       Quiz engine, percakapan, progres
js/pages-levels.js                Halaman Level
js/pages-speech.js                Halaman Latihan Bicara

assets/vendor/hanzi-writer.min.js Library urutan gores (lokal, offline-ready)
assets/favicon.svg                Ikon aplikasi
.github/workflows/deploy.yml      Auto-deploy ke GitHub Pages
```

## Fitur

| Halaman | Isi |
|---|---|
| **Dashboard** | Sapaan, progress ring, statistik, target harian, streak, materi terakhir, rekomendasi |
| **Level** | 6 level (Basic, HSK 1–5) dengan statistik konten dan filter global |
| **Materi** | 26 materi — **semua terbuka**, belajar sesuai kecepatan sendiri |
| **Kosakata** | 303 kata, pencarian, 9 kategori, filter level, favorit, tandai hafal, **urutan gores** |
| **Konsonan & Vokal** | 21 inisial, 29 final, 5 pasangan sulit, 7 aturan baca, 24 latihan baca |
| **Nada** | 5 nada + grafik kontur, pasangan minimal, latihan mengenali nada |
| **Latihan Bicara** | 151 target — rekam suara → penilaian akurasi per karakter, suku kata, konsonan, vokal |
| **Quiz** | 151 soal, 8 tipe, pembahasan + alasan mengapa jawaban salah |
| **Percakapan** | 28 dialog dengan Hanzi, pinyin, terjemahan, audio per baris |
| **Progres** | Progress per level & kategori, riwayat aktivitas, riwayat quiz, akurasi bicara |

## Urutan gores (笔顺)

Klik ikon **✍️** pada kartu kosakata atau tombol **✍️ Gores** di kamus untuk membuka modal urutan gores:

- **▶ Animasi** — memperlihatkan urutan goresan satu per satu
- **✍️ Latihan** — pengguna menggambar sendiri; setiap goresan diperiksa dan kesalahan ditandai
- Jumlah goresan ditampilkan per karakter

Data goresan diambil dari [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data) (data resmi berbasis Make Me a Hanzi). Library HanziWriter disimpan lokal di `assets/vendor/` sehingga aplikasi tetap berjalan offline; hanya data karakter yang diambil dari CDN saat pertama kali dibuka.

## Sistem level

| Level | Target kosakata | Fokus tata bahasa |
|---|---|---|
| Basic Mandarin | 150 | Pola S+P+O, 是 / 有 / 在, kata tanya dasar |
| HSK 1 | 150 | 吗, 的, 了, kata bantu bilangan, 很 + kata sifat |
| HSK 2 | 300 | 过, 比, 因为…所以, 正在, 得 |
| HSK 3 | 600 | 把, 被, 越来越, 除了…以外, 如果…就 |
| HSK 4 | 1.200 | 不但…而且, 即使…也, 无论…都, 连…都 |
| HSK 5 | 2.500 | 成语, 书面语, kalimat pasif kompleks |

Memilih level di halaman **Level** akan memfilter Materi, Kosakata, Percakapan, Quiz, dan Latihan Bicara.

## Penilaian pelafalan

Modul `speech.js` memakai `SpeechRecognition` (zh-CN) lalu membandingkan hasil dengan target:

1. **Karakter** — kecocokan Hanzi yang dikenali (Levenshtein similarity).
2. **Suku kata** — setiap karakter dipetakan ke pinyin target.
3. **Konsonan (inisial)** — dibandingkan terpisah, mis. `zh` vs `z`.
4. **Vokal (final)** — dibandingkan terpisah, mis. `an` vs `ang`.

Skor akhir 0–100 dengan grade: Sempurna (≥95), Sangat baik (≥85), Baik (≥70), Cukup (≥50), Perlu latihan.

## Sistem belajar

- Materi terbuka berurutan; menyelesaikan materi memberi **+20 poin**.
- Quiz memberi **5 poin per jawaban benar**; latihan nada **2 poin**; mencocokkan **3 poin/pasangan**; latihan bicara **skor/10 poin**.
- Streak dihitung dari hari berturut-turut ada aktivitas.
- Semua progres tersimpan di **LocalStorage** dengan kunci `mandarin-journey-v1`.

## Deploy ke GitHub Pages

Workflow `.github/workflows/deploy.yml` sudah disiapkan. Setelah repo di-push ke GitHub:

1. Buka **Settings → Pages**.
2. Pada **Source**, pilih **GitHub Actions**.
3. Push ke branch `main` — situs otomatis ter-deploy.

URL akan menjadi `https://<username>.github.io/<repo>/`.

## Audio

Pelafalan memakai **Web Speech API** (`speechSynthesis`) dengan suara `zh-CN`.
Jika perangkat tidak memiliki suara Mandarin, aplikasi menampilkan notifikasi dan tetap berfungsi normal.
