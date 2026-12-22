/* =========================================================
   Mandarin Journey — Halaman Login & Register
   Dimuat setelah script.js (memakai App.register)
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;

  /* ---------------- Sinkronisasi progres akun ---------------- */
  let hydrating = false;

  function mergeProgress(saved) {
    if (!saved || typeof saved !== 'object') return;
    const current = App.state;
    // Gabungkan: progres akun diutamakan, tetapi data lokal yang lebih kaya tetap dipertahankan
    const merged = Object.assign({}, current, saved);
    merged.profile = Object.assign({}, current.profile, saved.profile || {});
    merged.daily = Object.assign({}, current.daily, saved.daily || {});
    merged.tone = Object.assign({}, current.tone, saved.tone || {});
    merged.speech = Object.assign({}, current.speech, saved.speech || {});
    ['completed', 'learned', 'favorites'].forEach(function (k) {
      const a = Array.isArray(saved[k]) ? saved[k] : [];
      const b = Array.isArray(current[k]) ? current[k] : [];
      merged[k] = a.concat(b).filter(function (item, idx, arr) { return arr.indexOf(item) === idx; });
    });
    function mergeByDate(key, limit) {
      const a = Array.isArray(saved[key]) ? saved[key] : [];
      const b = Array.isArray(current[key]) ? current[key] : [];
      const seen = {};
      merged[key] = a.concat(b).filter(function (item) {
        const sig = JSON.stringify(item);
        if (seen[sig]) return false;
        seen[sig] = true;
        return true;
      }).sort(function (x, y) {
        return String((y && y.date) || '').localeCompare(String((x && x.date) || ''));
      }).slice(0, limit);
    }
    mergeByDate('quizHistory', 40);
    mergeByDate('activity', 80);
    // Poin tidak boleh turun karena data lokal yang kosong menimpa data cloud.
    merged.points = Math.max(Number(current.points) || 0, Number(saved.points) || 0);
    App.state = merged;
  }

  function applyUserProgress(user) {
    if (!user) return;
    mergeProgress(MJAuth.loadProgress(user.id));
    if (!App.state.profile.name || App.state.profile.name === 'Pelajar') {
      App.state.profile.name = user.name || 'Pelajar';
    }
    App.save();
  }

  /* Muat progres dari cloud (user_metadata / tabel profiles) lalu render ulang.
     Selama proses ini berjalan, penyimpanan ditahan agar data cloud tidak tertimpa. */
  async function syncFromCloud(user) {
    if (!user || !MJAuth.isCloud()) return;
    hydrating = true;
    try {
      await MJAuth.ensureProfileRow();
      const remote = await MJAuth.fetchCloudProgress();
      if (remote && typeof remote === 'object') {
        mergeProgress(remote);
        if (!App.state.profile.name || App.state.profile.name === 'Pelajar') {
          App.state.profile.name = user.name || 'Pelajar';
        }
      }
    } catch (e) { /* offline */ }
    hydrating = false;
    App.save();
    App.updateChrome();
    App.render();
  }

  function persistProgress() {
    if (hydrating) return;
    const user = MJAuth.currentUser();
    if (!user) return;
    MJAuth.saveProgress(user.id, App.state);
  }

  /* ---------------- Markup ---------------- */
  function authAside() {
    return '<aside class="auth-aside">' +
      '<div class="auth-brand">' +
        '<div class="brand-mark">学</div>' +
        '<div class="brand-text">' +
          '<span class="brand-name">Mandarin Journey</span>' +
          '<span class="brand-sub">Belajar dari nol</span>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<h2>Belajar Mandarin<br>tanpa batas waktu.</h2>' +
        '<p class="mt-8">Simpan progres, streak, dan kosakata favoritmu di satu akun — bisa dibuka dari perangkat mana pun.</p>' +
      '</div>' +
      '<div class="auth-points">' +
        '<div class="auth-point"><span class="em">📚</span><span>26 materi &amp; 303 kosakata dari Basic sampai HSK 5</span></div>' +
        '<div class="auth-point"><span class="em">🎤</span><span>Penilaian pelafalan per konsonan, vokal, dan nada</span></div>' +
        '<div class="auth-point"><span class="em">🔥</span><span>Streak harian dan target belajar yang tersimpan otomatis</span></div>' +
      '</div>' +
    '</aside>';
  }

  function statusBadge() {
    return MJAuth.isCloud()
      ? '<span class="auth-status">☁️ Database cloud aktif</span>'
      : '<span class="auth-status local">💾 Mode lokal (LocalStorage)</span>';
  }

  function cloudNote() {
    if (MJAuth.isCloud()) {
      return '<div class="auth-note">Akun disimpan di <b>Supabase</b> (Postgres gratis). ' +
        'Jika verifikasi email diaktifkan, cek kotak masuk sebelum masuk pertama kali.</div>';
    }
    return '<div class="auth-note"><b>Mode lokal aktif.</b> Akun disimpan di browser ini. ' +
      'Untuk database cloud gratis, isi <code>supabaseUrl</code> dan <code>supabaseAnonKey</code> di ' +
      '<code>js/config.js</code> — lihat panduan di README.</div>';
  }

  function loginForm() {
    return '<form class="auth-form" id="authForm" novalidate>' +
      '<div class="field"><label for="authUsername">Username</label>' +
        '<input id="authUsername" type="text" autocomplete="username" placeholder="username kamu" required></div>' +
      '<div class="field"><label for="authPassword">Password</label>' +
        '<input id="authPassword" type="password" autocomplete="current-password" placeholder="Password kamu" required></div>' +
      '<div class="auth-row">' +
        '<label class="auth-check"><input type="checkbox" id="authRemember" checked> Ingat saya</label>' +
        '<a class="auth-link" href="#/register">Belum punya akun?</a>' +
      '</div>' +
      '<div class="auth-error" id="authError" role="alert"></div>' +
      '<div class="auth-ok" id="authOk" role="status"></div>' +
      '<button class="btn btn-primary btn-lg btn-block" type="submit" id="authSubmit">Masuk</button>' +
    '</form>';
  }

  function registerForm() {
    return '<form class="auth-form" id="authForm" novalidate>' +
      '<div class="field"><label for="authName">Nama panggilan</label>' +
        '<input id="authName" type="text" autocomplete="nickname" maxlength="24" placeholder="Contoh: Andi" required></div>' +
      '<div class="field"><label for="authUsername">Username</label>' +
        '<input id="authUsername" type="text" autocomplete="username" maxlength="20" placeholder="contoh: andi_99" required>' +
        '<div class="auth-hint">3–20 karakter: huruf kecil, angka, titik, garis bawah, atau strip.</div></div>' +
      '<div class="field"><label for="authPassword">Password</label>' +
        '<input id="authPassword" type="password" autocomplete="new-password" placeholder="Minimal 6 karakter" required>' +
        '<div class="auth-hint">Gunakan minimal 6 karakter agar akun lebih aman.</div></div>' +
      '<div class="field"><label for="authPassword2">Ulangi password</label>' +
        '<input id="authPassword2" type="password" autocomplete="new-password" placeholder="Ketik ulang password" required></div>' +
      '<div class="auth-error" id="authError" role="alert"></div>' +
      '<div class="auth-ok" id="authOk" role="status"></div>' +
      '<button class="btn btn-primary btn-lg btn-block" type="submit" id="authSubmit">Buat akun</button>' +
    '</form>';
  }

  function authCard(mode) {
    const isLogin = mode === 'login';
    const user = MJAuth.currentUser();

    if (user) {
      return '<div class="auth-shell">' +
        authAside() +
        '<div class="auth-panel">' +
          '<div class="auth-card">' +
            '<div class="row gap-8 wrap mb-16">' + statusBadge() + '</div>' +
            '<h2>Kamu sudah masuk</h2>' +
            '<p>Akun <b>@' + esc(user.username || '') + '</b> sedang aktif di perangkat ini.</p>' +
            '<div class="card card-pad mb-16">' +
              '<div class="row gap-12">' +
                '<span class="acct-av" style="width:42px;height:42px;flex-basis:42px;font-size:16px">' +
                  esc((user.name || 'P').charAt(0).toUpperCase()) + '</span>' +
                '<div class="grow"><b>' + esc(user.name || 'Pelajar') + '</b>' +
                '<div class="tiny muted">@' + esc(user.username || '') + '</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="stack gap-8">' +
              '<button class="btn btn-primary btn-block" type="button" data-goto="dashboard">Lanjut belajar</button>' +
              '<button class="btn btn-ghost btn-block" type="button" data-auth-action="logout">Keluar dari akun</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }

    return '<div class="auth-shell">' +
      authAside() +
      '<div class="auth-panel">' +
        '<div class="auth-card">' +
          '<div class="row gap-8 wrap mb-16">' + statusBadge() + '</div>' +
          '<h2>' + (isLogin ? 'Masuk ke akunmu' : 'Buat akun baru') + '</h2>' +
          '<p>' + (isLogin
            ? 'Lanjutkan progres belajarmu dari titik terakhir.'
            : 'Gratis, tanpa kartu kredit. Progres otomatis tersimpan.') + '</p>' +
          '<div class="auth-tabs" role="tablist">' +
            '<button type="button" role="tab" class="' + (isLogin ? 'active' : '') + '" data-auth-tab="login">Masuk</button>' +
            '<button type="button" role="tab" class="' + (!isLogin ? 'active' : '') + '" data-auth-tab="register">Daftar</button>' +
          '</div>' +
          (isLogin ? loginForm() : registerForm()) +
          cloudNote() +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------------- Perilaku ---------------- */
  function showError(message) {
    const box = document.getElementById('authError');
    const ok = document.getElementById('authOk');
    if (ok) ok.classList.remove('show');
    if (!box) return;
    box.textContent = message;
    box.classList.add('show');
  }

  function showOk(message) {
    const box = document.getElementById('authOk');
    const err = document.getElementById('authError');
    if (err) err.classList.remove('show');
    if (!box) return;
    box.textContent = message;
    box.classList.add('show');
  }

  function setBusy(busy, label) {
    const btn = document.getElementById('authSubmit');
    if (!btn) return;
    btn.disabled = busy;
    btn.textContent = busy ? 'Memproses…' : label;
  }

  function finishAuth(user, message) {
    hydrating = true;
    applyUserProgress(user);
    hydrating = false;
    App.updateChrome();
    App.toast(message || ('Selamat datang, ' + (user.name || 'Pelajar') + '!'), 'gold');
    App.go('dashboard');
    App.render();
    syncFromCloud(user);
  }

  function bindAuth(mode) {
    const tabs = document.querySelector('.auth-tabs');
    if (tabs) {
      tabs.addEventListener('click', function (e) {
        const b = e.target.closest('[data-auth-tab]');
        if (!b) return;
        App.go(b.getAttribute('data-auth-tab'));
      });
    }

    const form = document.getElementById('authForm');
    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const username = (document.getElementById('authUsername') || {}).value || '';
      const password = (document.getElementById('authPassword') || {}).value || '';
      const label = mode === 'login' ? 'Masuk' : 'Buat akun';

      if (!MJAuth.isValidUsername(username)) {
        return showError('Username 3–20 karakter, hanya huruf kecil, angka, titik, garis bawah, atau strip.');
      }
      if (password.length < 6) return showError('Password minimal 6 karakter.');

      setBusy(true, label);
      try {
        if (mode === 'login') {
          const user = await MJAuth.signIn(username, password);
          setBusy(false, label);
          finishAuth(user, 'Berhasil masuk. Progres dimuat.');
        } else {
          const name = (document.getElementById('authName') || {}).value || '';
          const password2 = (document.getElementById('authPassword2') || {}).value || '';
          if (password !== password2) {
            setBusy(false, label);
            return showError('Konfirmasi password belum sama.');
          }
          const result = await MJAuth.signUp(username, password, name);
          setBusy(false, label);
          if (result.needsConfirm) {
            showOk('Akun dibuat. Silakan masuk.');
            return;
          }
          finishAuth(result.user, 'Akun dibuat. Selamat belajar!');
        }
      } catch (err) {
        setBusy(false, label);
        showError(err && err.message ? err.message : 'Terjadi kesalahan. Coba lagi.');
      }
    });
  }

  /* ---------------- Registrasi view ---------------- */
  App.register('login', {
    title: 'Masuk',
    subtitle: 'Akses akun Mandarin Journey',
    render: function () { return authCard('login'); },
    after: function () { bindAuth('login'); }
  });

  App.register('register', {
    title: 'Daftar',
    subtitle: 'Buat akun Mandarin Journey',
    render: function () { return authCard('register'); },
    after: function () { bindAuth('register'); }
  });

  /* ---------------- Simpan progres saat keluar halaman ---------------- */
  App.onRouteLeave(function () {
    persistProgress();
  });

  // Simpan ke akun setiap kali state berubah (debounce di dalam MJAuth)
  App.setSaveHook(function () {
    persistProgress();
  });

  window.addEventListener('beforeunload', persistProgress);

  /* ---------------- Init akun ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    const user = MJAuth.init();
    if (user) {
      hydrating = true;
      applyUserProgress(user);
      hydrating = false;
      App.updateChrome();
      App.render();
      syncFromCloud(user);
    }
    MJAuth.onChange(function (next) {
      App.updateChrome();
      if (next) {
        hydrating = true;
        applyUserProgress(next);
        hydrating = false;
      } else if (/^#\/(dashboard|progress)(\/|$)/.test(location.hash)) {
        App.render();
      }
    });
  });

  window.MJAuthPages = { persistProgress: persistProgress, applyUserProgress: applyUserProgress };
})();
