/* =========================================================
   Mandarin Journey — Autentikasi
   Mode cloud  : Supabase (Postgres + Auth, gratis)
   Mode lokal  : LocalStorage (fallback tanpa konfigurasi)
   ========================================================= */

const MJAuth = (function () {
  'use strict';

  const SESSION_KEY = 'mj-auth-session';
  const LOCAL_USERS_KEY = 'mj-local-users';
  const PROGRESS_PREFIX = 'mj-progress-';
  const CONFIG_OVERRIDE_KEY = 'mj-supabase-config';

  /* Supabase Auth berbasis email, jadi username dipetakan ke email internal.
     Pengguna hanya melihat dan mengetik username. */
  const USERNAME_DOMAIN = '@mj.local';

  /* Konfigurasi dari js/config.js, ditimpa oleh nilai yang disimpan
     lewat halaman Setup Supabase (#/setup) di browser ini. */
  function resolveConfig() {
    const base = window.MJ_CONFIG || {};
    let override = null;
    try {
      const raw = localStorage.getItem(CONFIG_OVERRIDE_KEY);
      if (raw) override = JSON.parse(raw);
    } catch (e) {
      override = null;
    }
    const url = (override && override.supabaseUrl) || base.supabaseUrl || '';
    const key = (override && override.supabaseAnonKey) || base.supabaseAnonKey || '';
    return {
      supabaseUrl: url,
      supabaseAnonKey: key,
      adminUsernames: base.adminUsernames || []
    };
  }

  const cfg = resolveConfig();
  const cloudReady = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);

  let session = null;
  let listeners = [];
  let syncTimer = null;
  let pendingProgress = null;

  /* ---------------- Utilitas ---------------- */
  function emit() {
    listeners.forEach(function (fn) {
      try { fn(currentUser()); } catch (e) { /* abaikan */ }
    });
  }

  function onChange(fn) {
    listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (f) { return f !== fn; });
    };
  }

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* penuh */ }
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function isEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizeEmail(email));
  }

  /* ---------------- Username ---------------- */
  function normalizeUsername(username) {
    return String(username || '').trim().toLowerCase();
  }

  function isValidUsername(username) {
    return /^[a-z0-9._-]{3,20}$/.test(normalizeUsername(username));
  }

  /* Username → email internal untuk Supabase Auth. */
  function usernameToEmail(username) {
    return normalizeUsername(username) + USERNAME_DOMAIN;
  }

  /* Email internal → username untuk ditampilkan. */
  function emailToUsername(email) {
    const mail = normalizeEmail(email);
    if (mail.endsWith(USERNAME_DOMAIN)) return mail.slice(0, -USERNAME_DOMAIN.length);
    return mail.split('@')[0];
  }

  function randomSalt() {
    const bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return Array.from(bytes).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  async function hashPassword(password, salt) {
    const text = salt + '::' + password;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    }
    // Fallback sederhana bila SubtleCrypto tidak tersedia (mis. http non-localhost)
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < text.length; i++) {
      h1 = (h1 ^ text.charCodeAt(i)) * 16777619 >>> 0;
      h2 = (h2 + text.charCodeAt(i) * (i + 7)) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }

  /* ---------------- Supabase REST ---------------- */
  function api(path) {
    return String(cfg.supabaseUrl).replace(/\/+$/, '') + path;
  }

  function headers(token) {
    const h = {
      'apikey': cfg.supabaseAnonKey,
      'Content-Type': 'application/json'
    };
    if (token) h.Authorization = 'Bearer ' + token;
    return h;
  }

  async function request(path, options) {
    const res = await fetch(api(path), options);
    const text = await res.text();
    let data = null;
    if (text) {
      try { data = JSON.parse(text); } catch (e) { data = { message: text }; }
    }
    if (!res.ok) {
      const raw = (data && (data.error_description || data.msg || data.message || data.error)) || ('Permintaan gagal (' + res.status + ')');
      const err = new Error(translateError(raw, data));
      err.status = res.status;
      err.code = data && (data.error_code || data.code);
      throw err;
    }
    return data;
  }

  /* Terjemahkan pesan error Supabase yang umum ke bahasa Indonesia. */
  function translateError(raw, data) {
    const msg = String(raw || '');
    const code = String((data && (data.error_code || data.code)) || '');
    const lower = msg.toLowerCase();

    if (code === 'invalid_credentials' || lower.indexOf('invalid login credentials') !== -1) {
      return 'Email atau password salah. Periksa kembali lalu coba lagi.';
    }
    if (code === 'user_already_exists' || lower.indexOf('already registered') !== -1) {
      return 'Email ini sudah terdaftar. Silakan masuk.';
    }
    if (code === 'email_not_confirmed' || lower.indexOf('email not confirmed') !== -1) {
      return 'Email belum diverifikasi. Cek kotak masuk lalu klik tautan konfirmasi.';
    }
    if (lower.indexOf('password should be at least') !== -1) {
      return 'Password terlalu pendek. Gunakan minimal 6 karakter.';
    }
    if (lower.indexOf('unable to validate email') !== -1 || lower.indexOf('invalid email') !== -1) {
      return 'Format email belum benar.';
    }
    if (lower.indexOf('rate limit') !== -1 || lower.indexOf('too many requests') !== -1) {
      if (code === 'over_email_send_rate_limit' || lower.indexOf('email rate limit') !== -1) {
        return 'Batas pengiriman email Supabase tercapai. Admin perlu mematikan "Confirm email" di Supabase → Authentication → Providers → Email, lalu coba lagi.';
      }
      return 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.';
    }
    if (lower.indexOf('failed to fetch') !== -1 || lower.indexOf('networkerror') !== -1) {
      return 'Tidak dapat menghubungi server. Periksa koneksi internet Anda.';
    }
    if (lower.indexOf('jwt') !== -1 || lower.indexOf('invalid api key') !== -1) {
      return 'Kunci Supabase tidak valid. Periksa kembali URL dan anon key di halaman Setup.';
    }
    return msg;
  }

  function saveSession(next) {
    session = next;
    if (next) writeJSON(SESSION_KEY, next);
    else {
      try { localStorage.removeItem(SESSION_KEY); } catch (e) { /* abaikan */ }
    }
    emit();
  }

  function currentUser() {
    if (!session || !session.user) return null;
    const meta = session.user.user_metadata || {};
    const username = meta.username || emailToUsername(session.user.email);
    return {
      id: session.user.id,
      email: session.user.email,
      username: username,
      name: meta.display_name || username,
      provider: session.provider || (cloudReady ? 'supabase' : 'local'),
      cloud: !!session.cloud
    };
  }

  function isCloud() { return cloudReady; }

  /* ---------------- Admin ---------------- */
  function adminUsernames() {
    const list = Array.isArray(cfg.adminUsernames) ? cfg.adminUsernames : [];
    return list.map(normalizeUsername).filter(Boolean);
  }

  function isAdmin() {
    const user = currentUser();
    if (!user) return false;
    return adminUsernames().indexOf(normalizeUsername(user.username)) !== -1;
  }

  /* Daftar akun terdaftar di browser ini (mode lokal). */
  function listLocalUsers() {
    const users = readJSON(LOCAL_USERS_KEY, {});
    return Object.keys(users).map(function (username) {
      const u = users[username] || {};
      return {
        username: username,
        email: usernameToEmail(username),
        name: u.name || username,
        createdAt: u.createdAt || null,
        provider: 'local'
      };
    }).sort(function (a, b) {
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  /* Daftar pendaftar dari Supabase.
     Memakai tabel `profiles` bila tersedia; jika belum dibuat,
     fallback ke data akun yang dikembalikan Auth. */
  async function listCloudUsers() {
    if (!cloudReady || !session || !session.access_token) {
      throw new Error('Masuk dengan akun admin terlebih dahulu.');
    }
    try {
      const rows = await request('/rest/v1/profiles?select=id,email,display_name,created_at,updated_at,progress&order=created_at.desc', {
        method: 'GET',
        headers: headers(session.access_token)
      });
      return { rows: (Array.isArray(rows) ? rows : []).map(function (r) {
        const p = r.progress || {};
        return {
          id: r.id,
          email: r.email || '',
          username: emailToUsername(r.email || ''),
          name: r.display_name || (r.email || '').split('@')[0],
          createdAt: r.created_at || null,
          updatedAt: r.updated_at || null,
          points: typeof p.points === 'number' ? p.points : 0,
          completed: Array.isArray(p.completed) ? p.completed.length : 0,
          learned: Array.isArray(p.learned) ? p.learned.length : 0,
          quizzes: Array.isArray(p.quizHistory) ? p.quizHistory.length : 0,
          provider: 'supabase'
        };
      }), partial: false };
    } catch (err) {
      // Tabel belum dibuat ATAU izin akses belum diberikan → pakai data akun dari sesi Auth saat ini.
      const me = currentUser();
      if (!me) throw err;
      const meta = (session.user && session.user.user_metadata) || {};
      const p = meta.progress || {};
      const msg = String((err && err.message) || '');
      const denied = /permission denied|42501/i.test(msg);
      return { rows: [{
        id: me.id,
        email: me.email,
        username: me.username,
        name: me.name,
        createdAt: (session.user && session.user.created_at) || null,
        updatedAt: (session.user && session.user.updated_at) || null,
        points: typeof p.points === 'number' ? p.points : 0,
        completed: Array.isArray(p.completed) ? p.completed.length : 0,
        learned: Array.isArray(p.learned) ? p.learned.length : 0,
        quizzes: Array.isArray(p.quizHistory) ? p.quizHistory.length : 0,
        provider: 'supabase'
      }], partial: true, reason: denied ? 'permission' : 'missing' };
    }
  }

  /* ---------------- Sinkronisasi progres ---------------- */
  function progressKey(userId) { return PROGRESS_PREFIX + userId; }

  function loadProgress(userId) {
    if (!userId) return null;
    return readJSON(progressKey(userId), null);
  }

  function saveProgress(userId, progress) {
    if (!userId) return;
    writeJSON(progressKey(userId), progress);
    if (!cloudReady || !session || !session.access_token) return;

    // Debounce agar tidak membanjiri API saat banyak perubahan beruntun
    pendingProgress = progress;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      syncTimer = null;
      const payload = pendingProgress;
      pendingProgress = null;
      if (!payload || !session || !session.access_token) return;

      // Jalur utama: simpan ke user_metadata (selalu tersedia, tanpa perlu tabel).
      request('/auth/v1/user', {
        method: 'PUT',
        headers: headers(session.access_token),
        body: JSON.stringify({ data: { progress: payload } })
      }).then(function (updated) {
        if (updated && updated.user_metadata) {
          session.user = Object.assign({}, session.user, updated);
          writeJSON(SESSION_KEY, session);
        }
      }).catch(function () { /* offline */ });

      // Jalur opsional: tabel profiles bila sudah dibuat (untuk panel admin).
      request('/rest/v1/profiles?on_conflict=id', {
        method: 'POST',
        headers: Object.assign(headers(session.access_token), {
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        }),
        body: JSON.stringify({
          id: userId,
          email: currentUser() ? currentUser().email : null,
          display_name: currentUser() ? currentUser().name : null,
          progress: payload,
          updated_at: new Date().toISOString()
        })
      }).catch(function () { /* tabel belum dibuat */ });
    }, 1500);
  }

  async function fetchCloudProgress() {
    if (!cloudReady || !session || !session.access_token) return null;

    // 1) Dari user_metadata (selalu ada).
    const meta = (session.user && session.user.user_metadata) || {};
    if (meta.progress && typeof meta.progress === 'object') return meta.progress;

    // 2) Fallback ke tabel profiles bila tersedia.
    try {
      const rows = await request('/rest/v1/profiles?select=progress&id=eq.' + encodeURIComponent(session.user.id), {
        method: 'GET',
        headers: headers(session.access_token)
      });
      if (Array.isArray(rows) && rows[0] && rows[0].progress) return rows[0].progress;
    } catch (e) { /* abaikan */ }
    return null;
  }

  /* Pastikan baris profiles ada untuk pengguna yang sedang login.
     Trigger hanya berjalan saat pendaftaran baru, jadi akun lama
     (atau yang dibuat lewat Admin API) perlu diisi ulang di sini. */
  async function ensureProfileRow() {
    if (!cloudReady || !session || !session.access_token) return;
    const me = currentUser();
    if (!me) return;
    try {
      await request('/rest/v1/profiles?on_conflict=id', {
        method: 'POST',
        headers: Object.assign(headers(session.access_token), {
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        }),
        body: JSON.stringify({
          id: me.id,
          email: me.email,
          display_name: me.name,
          updated_at: new Date().toISOString()
        })
      });
    } catch (e) { /* tabel belum ada / izin belum diberikan */ }
  }

  /* ---------------- Register ---------------- */
  async function signUp(username, password, displayName) {
    const user = normalizeUsername(username);
    const name = String(displayName || '').trim() || user;

    if (!isValidUsername(user)) {
      throw new Error('Username 3–20 karakter, hanya huruf kecil, angka, titik, garis bawah, atau strip.');
    }
    if (String(password || '').length < 6) throw new Error('Password minimal 6 karakter.');

    if (cloudReady) {
      const data = await request('/auth/v1/signup', {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify({
          email: usernameToEmail(user),
          password: password,
          data: { display_name: name, username: user }
        })
      });

      if (data && data.access_token && data.user) {
        saveSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token,
          expires_at: Date.now() + (data.expires_in || 3600) * 1000,
          user: data.user,
          cloud: true,
          provider: 'supabase'
        });
        return { user: currentUser(), needsConfirm: false };
      }

      // Supabase meminta konfirmasi (tidak berlaku untuk email internal)
      return { user: { username: user, name: name }, needsConfirm: true };
    }

    // ---- Mode lokal ----
    const users = readJSON(LOCAL_USERS_KEY, {});
    if (users[user]) throw new Error('Username ini sudah dipakai. Pilih yang lain.');

    const salt = randomSalt();
    const hash = await hashPassword(password, salt);
    users[user] = { name: name, salt: salt, hash: hash, createdAt: new Date().toISOString() };
    writeJSON(LOCAL_USERS_KEY, users);

    saveSession({
      user: {
        id: 'local-' + user,
        email: usernameToEmail(user),
        user_metadata: { display_name: name, username: user }
      },
      cloud: false,
      provider: 'local'
    });

    return { user: currentUser(), needsConfirm: false };
  }

  /* ---------------- Login ---------------- */
  async function signIn(username, password) {
    const user = normalizeUsername(username);
    if (!isValidUsername(user)) throw new Error('Username tidak valid.');
    if (!password) throw new Error('Password belum diisi.');

    if (cloudReady) {
      const data = await request('/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify({ email: usernameToEmail(user), password: password })
      });

      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Date.now() + (data.expires_in || 3600) * 1000,
        user: data.user,
        cloud: true,
        provider: 'supabase'
      });

      return currentUser();
    }

    // ---- Mode lokal ----
    const users = readJSON(LOCAL_USERS_KEY, {});
    const record = users[user];
    if (!record) throw new Error('Username tidak ditemukan. Daftar terlebih dahulu.');

    const hash = await hashPassword(password, record.salt);
    if (hash !== record.hash) throw new Error('Password salah. Coba lagi.');

    saveSession({
      user: {
        id: 'local-' + user,
        email: usernameToEmail(user),
        user_metadata: { display_name: record.name, username: user }
      },
      cloud: false,
      provider: 'local'
    });

    return currentUser();
  }

  /* ---------------- Logout ---------------- */
  async function signOut() {
    if (cloudReady && session && session.access_token) {
      try {
        await request('/auth/v1/logout', {
          method: 'POST',
          headers: headers(session.access_token)
        });
      } catch (e) { /* token mungkin sudah kedaluwarsa */ }
    }
    saveSession(null);
  }

  /* ---------------- Refresh token ---------------- */
  async function refresh() {
    if (!cloudReady || !session || !session.refresh_token) return null;
    if (session.expires_at && Date.now() < session.expires_at - 60000) return session;
    try {
      const data = await request('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify({ refresh_token: session.refresh_token })
      });
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Date.now() + (data.expires_in || 3600) * 1000,
        user: data.user,
        cloud: true,
        provider: 'supabase'
      });
      return session;
    } catch (e) {
      saveSession(null);
      return null;
    }
  }

  /* ---------------- Init ---------------- */
  function init() {
    session = readJSON(SESSION_KEY, null);
    if (session && session.cloud && cloudReady) refresh();
    return currentUser();
  }

  return {
    init: init,
    isCloud: isCloud,
    currentUser: currentUser,
    onChange: onChange,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    refresh: refresh,
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    fetchCloudProgress: fetchCloudProgress,
    ensureProfileRow: ensureProfileRow,
    isEmail: isEmail,
    isValidUsername: isValidUsername,
    normalizeUsername: normalizeUsername,
    usernameToEmail: usernameToEmail,
    emailToUsername: emailToUsername,
    isAdmin: isAdmin,
    adminUsernames: adminUsernames,
    listLocalUsers: listLocalUsers,
    listCloudUsers: listCloudUsers
  };
})();
