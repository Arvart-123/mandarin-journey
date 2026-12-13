/* =========================================================
   Mandarin Journey — Panel Admin
   Melihat daftar pengguna yang sudah mendaftar.
   Mode lokal : membaca akun di browser ini.
   Mode cloud : membaca tabel profiles di Supabase.
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;

  let cache = { rows: [], source: '', error: '', loadedAt: null };

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    return App.formatDate(iso);
  }

  function statCard(icon, value, label, tone) {
    return '<div class="stat"><div class="stat-ico ' + (tone || '') + '">' + icon + '</div>' +
      '<div class="stat-body"><b>' + esc(String(value)) + '</b><span>' + esc(label) + '</span></div></div>';
  }

  function gateHtml() {
    const user = MJAuth.currentUser();
    const cloud = MJAuth.isCloud();
    const admins = MJAuth.adminUsernames();

    if (!user) {
      return '<section class="auth-required card">' +
        '<div class="auth-required-icon" aria-hidden="true">🔐</div>' +
        '<span class="eyebrow">Area admin</span>' +
        '<h2>Masuk sebagai admin</h2>' +
        '<p>Panel ini menampilkan daftar pengguna yang sudah mendaftar. Masuk dengan akun admin untuk melanjutkan.</p>' +
        '<div class="auth-required-actions">' +
          '<button class="btn btn-primary" type="button" data-goto="login">Masuk</button>' +
          '<button class="btn btn-ghost" type="button" data-goto="register">Daftar</button>' +
        '</div>' +
      '</section>';
    }

    if (!admins.length) {
      return '<section class="auth-required card">' +
        '<div class="auth-required-icon" aria-hidden="true">⚙️</div>' +
        '<span class="eyebrow">Area admin</span>' +
        '<h2>Admin belum dikonfigurasi</h2>' +
        '<p>Tambahkan username Anda ke <code>adminUsernames</code> di <code>js/config.js</code>' +
        (cloud ? ', lalu masukkan juga ke tabel <code>admins</code> di Supabase.' : '.') + '</p>' +
        '<div class="auth-required-actions">' +
          '<button class="btn btn-ghost" type="button" data-goto="dashboard">Kembali</button>' +
        '</div>' +
      '</section>';
    }

    return '<section class="auth-required card">' +
      '<div class="auth-required-icon" aria-hidden="true">🚫</div>' +
      '<span class="eyebrow">Area admin</span>' +
      '<h2>Akses ditolak</h2>' +
      '<p>Akun <b>@' + esc(user.username || '') + '</b> tidak terdaftar sebagai admin.</p>' +
      '<div class="auth-required-actions">' +
        '<button class="btn btn-ghost" type="button" data-goto="dashboard">Kembali ke dashboard</button>' +
      '</div>' +
    '</section>';
  }

  function tableHtml(rows) {
    if (!rows.length) {
      return '<div class="card card-pad center">' +
        '<p class="muted">Belum ada pengguna terdaftar.</p>' +
      '</div>';
    }

    const body = rows.map(function (r, i) {
      return '<tr>' +
        '<td class="admin-num">' + (i + 1) + '</td>' +
        '<td><b>' + esc(r.name || '—') + '</b></td>' +
        '<td class="admin-email">@' + esc(r.username || '—') + '</td>' +
        '<td>' + esc(formatDate(r.createdAt)) + '</td>' +
        '<td class="admin-num">' + (r.points || 0) + '</td>' +
        '<td class="admin-num">' + (r.completed || 0) + '</td>' +
        '<td class="admin-num">' + (r.learned || 0) + '</td>' +
        '<td class="admin-num">' + (r.quizzes || 0) + '</td>' +
      '</tr>';
    }).join('');

    return '<div class="card admin-table-wrap">' +
      '<table class="admin-table">' +
        '<thead><tr>' +
          '<th>#</th><th>Nama</th><th>Username</th><th>Terdaftar</th>' +
          '<th>Poin</th><th>Materi</th><th>Kosakata</th><th>Quiz</th>' +
        '</tr></thead>' +
        '<tbody>' + body + '</tbody>' +
      '</table>' +
    '</div>';
  }

  function renderBody() {
    const cloud = MJAuth.isCloud();
    const rows = cache.rows;
    const total = rows.length;
    const today = App.todayKey();
    const todayCount = rows.filter(function (r) {
      return r.createdAt && String(r.createdAt).slice(0, 10) === today;
    }).length;
    const activeCount = rows.filter(function (r) { return (r.points || 0) > 0; }).length;

    let notice = '';
    if (cache.error) {
      notice = '<div class="auth-error show mb-16">' + esc(cache.error) + '</div>';
    } else if (!cloud) {
      notice = '<div class="auth-note mb-16"><b>Mode lokal.</b> Daftar di bawah hanya berisi akun yang ' +
        'dibuat di browser ini. Untuk melihat semua pendaftar dari perangkat mana pun, aktifkan Supabase ' +
        'di <code>js/config.js</code>.</div>';
    } else if (cache.partial) {
      notice = cache.reason === 'permission'
        ? '<div class="auth-error show mb-16"><b>Izin database belum diberikan.</b> Tabel <code>profiles</code> sudah ada, ' +
          'tetapi role <code>authenticated</code> belum punya izin SELECT. Jalankan file ' +
          '<code>supabase/fix-permissions.sql</code> di SQL Editor Supabase, lalu klik Muat ulang.</div>'
        : '<div class="auth-note mb-16"><b>Daftar belum lengkap.</b> Tabel <code>profiles</code> belum ' +
          'dibuat di Supabase, jadi panel hanya bisa menampilkan akun yang sedang login. Jalankan ' +
          '<code>supabase/schema.sql</code> di SQL Editor agar semua pendaftar tampil di sini.</div>';
    }

    return notice +
      '<div class="stat-grid stagger mb-24">' +
        statCard('👥', total, 'Total pengguna', '') +
        statCard('🆕', todayCount, 'Daftar hari ini', 'gold') +
        statCard('📈', activeCount, 'Pernah belajar', 'blue') +
        statCard('☁️', cloud ? 'Cloud' : 'Lokal', 'Sumber data', 'red') +
      '</div>' +
      '<div class="section-head">' +
        '<div><h2 style="font-size:16px">Pengguna terdaftar</h2>' +
        '<p>' + (cache.loadedAt ? 'Diperbarui ' + esc(App.formatDate(cache.loadedAt)) : 'Memuat data…') + '</p></div>' +
        '<button class="btn btn-ghost btn-sm" type="button" id="adminRefresh">↻ Muat ulang</button>' +
      '</div>' +
      tableHtml(rows);
  }

  async function load() {
    cache.error = '';
    cache.partial = false;
    try {
      if (MJAuth.isCloud()) {
        const result = await MJAuth.listCloudUsers();
        cache.rows = result.rows || result;
        cache.partial = !!result.partial;
        cache.reason = result.reason || '';
        cache.source = 'cloud';
      } else {
        cache.rows = MJAuth.listLocalUsers();
        cache.source = 'local';
      }
    } catch (err) {
      cache.rows = [];
      cache.error = err && err.message ? err.message : 'Gagal memuat data pengguna.';
    }
    cache.loadedAt = new Date().toISOString();
  }

  App.register('admin', {
    title: 'Panel Admin',
    subtitle: 'Daftar pengguna yang sudah mendaftar',
    render: function () {
      if (!MJAuth.isAdmin()) return gateHtml();
      return '<div id="adminBody">' + renderBody() + '</div>';
    },
    after: async function () {
      if (!MJAuth.isAdmin()) return;

      const body = document.getElementById('adminBody');
      if (!body) return;

      await load();
      body.innerHTML = renderBody();

      const refresh = document.getElementById('adminRefresh');
      if (refresh) {
        refresh.addEventListener('click', async function () {
          refresh.disabled = true;
          refresh.textContent = 'Memuat…';
          await load();
          body.innerHTML = renderBody();
        });
      }
    }
  });
})();
