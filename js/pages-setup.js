/* =========================================================
   Mandarin Journey — Halaman Setup Supabase
   Memungkinkan admin menempel URL + anon key tanpa edit kode.
   Nilai disimpan di LocalStorage browser ini, lalu dipakai
   MJAuth saat halaman dimuat ulang.
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;
  const OVERRIDE_KEY = 'mj-supabase-config';

  function readOverride() {
    try {
      const raw = localStorage.getItem(OVERRIDE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveOverride(url, key) {
    try {
      localStorage.setItem(OVERRIDE_KEY, JSON.stringify({ supabaseUrl: url, supabaseAnonKey: key }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearOverride() {
    try { localStorage.removeItem(OVERRIDE_KEY); } catch (e) { /* abaikan */ }
  }

  function isValidUrl(url) {
    return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(String(url || '').trim());
  }

  function isValidKey(key) {
    const k = String(key || '').trim();
    return k.length > 40 && k.split('.').length === 3;
  }

  function statusHtml() {
    const cloud = MJAuth.isCloud();
    const override = readOverride();
    return '<div class="row gap-8 wrap mb-16">' +
      (cloud
        ? '<span class="auth-status">☁️ Supabase aktif</span>'
        : '<span class="auth-status local">💾 Mode lokal</span>') +
      (override ? '<span class="badge gray">Konfigurasi dari browser ini</span>' : '') +
    '</div>';
  }

  function stepsHtml() {
    return '<ol class="setup-steps">' +
      '<li><b>Buat akun Supabase</b> di <a href="https://supabase.com" target="_blank" rel="noopener">supabase.com</a> (gratis, tanpa kartu kredit).</li>' +
      '<li><b>New project</b> → isi nama project, password database, pilih region <i>Southeast Asia (Singapore)</i> agar cepat diakses dari Indonesia.</li>' +
      '<li>Buka <b>SQL Editor → New query</b>, tempel seluruh isi file <code>supabase/schema.sql</code> dari repo, lalu klik <b>Run</b>.</li>' +
      '<li>Buka <b>Project Settings → API</b>. Salin <b>Project URL</b> dan kunci <b>anon public</b>.</li>' +
      '<li>Tempel kedua nilai itu pada formulir di bawah, lalu klik <b>Simpan &amp; muat ulang</b>.</li>' +
      '<li>Daftar akun admin dengan email <code>affan.radiansyah17@gmail.com</code>, lalu jalankan di SQL Editor:<br>' +
        '<code>insert into public.admins (email) values (\'affan.radiansyah17@gmail.com\') on conflict (email) do nothing;</code></li>' +
    '</ol>';
  }

  function formHtml() {
    const override = readOverride() || {};
    const cfg = window.MJ_CONFIG || {};
    const url = override.supabaseUrl || cfg.supabaseUrl || '';
    const key = override.supabaseAnonKey || cfg.supabaseAnonKey || '';

    return '<form class="auth-form" id="setupForm" novalidate>' +
      '<div class="field"><label for="setupUrl">Project URL</label>' +
        '<input id="setupUrl" type="url" placeholder="https://abcdefghijklmnop.supabase.co" value="' + esc(url) + '" autocomplete="off" spellcheck="false"></div>' +
      '<div class="field"><label for="setupKey">Anon public key</label>' +
        '<input id="setupKey" type="text" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." value="' + esc(key) + '" autocomplete="off" spellcheck="false">' +
        '<div class="auth-hint">Kunci ini memang aman dipakai di browser. Jangan pernah memakai kunci <b>service_role</b>.</div></div>' +
      '<div class="auth-error" id="setupError" role="alert"></div>' +
      '<div class="auth-ok" id="setupOk" role="status"></div>' +
      '<div class="row gap-8 wrap">' +
        '<button class="btn btn-primary" type="submit" id="setupSave">Simpan &amp; muat ulang</button>' +
        '<button class="btn btn-ghost" type="button" id="setupClear">Hapus konfigurasi browser</button>' +
      '</div>' +
      '<div id="setupSnippet"></div>' +
    '</form>';
  }

  function snippetHtml(url, key) {
    const code = 'window.MJ_CONFIG = {\n' +
      "  supabaseUrl: '" + url + "',\n" +
      "  supabaseAnonKey: '" + key + "',\n" +
      "  adminEmails: ['affan.radiansyah17@gmail.com']\n" +
      '};';
    return '<div class="setup-snippet">' +
      '<div class="row gap-8 wrap mb-8" style="justify-content:space-between">' +
        '<b style="font-size:13px">Tempel ini ke js/config.js agar berlaku untuk semua pengguna</b>' +
        '<button class="btn btn-ghost btn-sm" type="button" id="setupCopy">Salin</button>' +
      '</div>' +
      '<pre id="setupCode">' + esc(code) + '</pre>' +
      '<p class="tiny muted">Setelah ditempel, commit &amp; push ke GitHub. Semua pengunjung situs akan memakai database ini.</p>' +
    '</div>';
  }

  function showError(msg) {
    const box = document.getElementById('setupError');
    const ok = document.getElementById('setupOk');
    if (ok) ok.classList.remove('show');
    if (!box) return;
    box.textContent = msg;
    box.classList.add('show');
  }

  function showOk(msg) {
    const box = document.getElementById('setupOk');
    const err = document.getElementById('setupError');
    if (err) err.classList.remove('show');
    if (!box) return;
    box.textContent = msg;
    box.classList.add('show');
  }

  function bind() {
    const form = document.getElementById('setupForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const url = (document.getElementById('setupUrl') || {}).value || '';
      const key = (document.getElementById('setupKey') || {}).value || '';

      if (!isValidUrl(url)) {
        return showError('URL harus berbentuk https://nama-project.supabase.co');
      }
      if (!isValidKey(key)) {
        return showError('Anon key tidak valid. Salin ulang dari Project Settings → API.');
      }
      if (!saveOverride(url.trim().replace(/\/+$/, ''), key.trim())) {
        return showError('Gagal menyimpan. Penyimpanan browser mungkin penuh atau diblokir.');
      }

      const cleanUrl = url.trim().replace(/\/+$/, '');
      const cleanKey = key.trim();
      const host = document.getElementById('setupSnippet');
      if (host) host.innerHTML = snippetHtml(cleanUrl, cleanKey);

      const copy = document.getElementById('setupCopy');
      if (copy) {
        copy.addEventListener('click', function () {
          const text = document.getElementById('setupCode').textContent;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
              copy.textContent = 'Tersalin ✓';
            }).catch(function () { copy.textContent = 'Salin manual'; });
          } else {
            copy.textContent = 'Salin manual';
          }
        });
      }

      showOk('Konfigurasi tersimpan di browser ini. Salin blok di bawah ke js/config.js agar berlaku untuk semua pengguna.');
    });

    const clear = document.getElementById('setupClear');
    if (clear) {
      clear.addEventListener('click', function () {
        clearOverride();
        showOk('Konfigurasi browser dihapus. Memuat ulang…');
        setTimeout(function () { location.reload(); }, 900);
      });
    }
  }

  App.register('setup', {
    title: 'Setup Supabase',
    subtitle: 'Aktifkan database cloud agar akun bisa diakses dari mana saja',
    render: function () {
      const user = MJAuth.currentUser();
      const admin = MJAuth.isAdmin();

      if (!user || !admin) {
        return '<section class="auth-required card">' +
          '<div class="auth-required-icon" aria-hidden="true">🔐</div>' +
          '<span class="eyebrow">Area admin</span>' +
          '<h2>Masuk sebagai admin</h2>' +
          '<p>Halaman setup hanya bisa dibuka oleh akun admin.</p>' +
          '<div class="auth-required-actions">' +
            '<button class="btn btn-primary" type="button" data-goto="login">Masuk</button>' +
          '</div>' +
        '</section>';
      }

      return '<div class="setup-wrap">' +
        '<div class="card card-pad mb-16">' +
          statusHtml() +
          '<h2 style="font-size:19px;margin-bottom:6px">Aktifkan database cloud</h2>' +
          '<p class="small muted mb-16">Selama Supabase belum aktif, akun hanya tersimpan di browser ini. ' +
            'Setelah aktif, akun dan progres tersimpan di cloud dan bisa dibuka dari HP maupun komputer lain.</p>' +
          stepsHtml() +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3 style="font-size:16px;margin-bottom:12px">Tempel kredensial</h3>' +
          formHtml() +
        '</div>' +
      '</div>';
    },
    after: bind
  });
})();
