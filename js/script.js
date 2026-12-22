/* =========================================================
   Mandarin Journey — Core Application
   State (LocalStorage), audio, router, dan halaman inti
   ========================================================= */

const App = (function () {
  'use strict';

  /* ---------------- Konstanta ---------------- */
  const STORAGE_KEY = 'mandarin-journey-v1';
  const DEFAULT_GOAL = 20;
  const routeLeaveHooks = [];

  /* ---------------- Utilitas ---------------- */
  const esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  const todayKey = function () {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  const dayDiff = function (from, to) {
    const a = new Date(from + 'T00:00:00');
    const b = new Date(to + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  };

  const clamp = function (n, min, max) { return Math.max(min, Math.min(max, n)); };

  const shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  const pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  const formatDate = function (iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return d.getDate() + ' ' + bulan[d.getMonth()] + ' ' + d.getFullYear() + ', ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };

  /* ---------------- State ---------------- */
  function defaultState() {
    return {
      profile: { name: 'Pelajar', dailyGoal: DEFAULT_GOAL, level: 'all' },
      completed: [],
      learned: [],
      favorites: [],
      points: 0,
      streak: 0,
      lastActive: null,
      daily: { date: todayKey(), points: 0, materials: 0, quizzes: 0 },
      quizHistory: [],
      activity: [],
      tone: { correct: 0, total: 0 },
      speech: { attempts: 0, totalScore: 0, best: 0, history: [] },
      lastMaterial: null
    };
  }

  let state = defaultState();
  let saveHook = null;

  function load() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { raw = null; }
    if (!raw) { state = defaultState(); return; }
    try {
      const parsed = JSON.parse(raw);
      const base = defaultState();
      state = Object.assign(base, parsed);
      state.profile = Object.assign(base.profile, parsed.profile || {});
      state.daily = Object.assign(base.daily, parsed.daily || {});
      state.tone = Object.assign(base.tone, parsed.tone || {});
      state.speech = Object.assign(base.speech, parsed.speech || {});
      if (!Array.isArray(state.speech.history)) state.speech.history = [];
      ['completed', 'learned', 'favorites', 'quizHistory', 'activity'].forEach(function (k) {
        if (!Array.isArray(state[k])) state[k] = [];
      });
    } catch (e) {
      state = defaultState();
    }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* storage penuh / diblokir */ }
    if (saveHook) {
      try { saveHook(state); } catch (e) { /* abaikan */ }
    }
  }

  function resetDailyIfNeeded() {
    const t = todayKey();
    if (state.daily.date !== t) {
      state.daily = { date: t, points: 0, materials: 0, quizzes: 0 };
      save();
    }
  }

  /* ---------------- Aksi state ---------------- */
  function touchActivity() {
    const t = todayKey();
    if (state.lastActive === t) return;
    if (state.lastActive && dayDiff(state.lastActive, t) === 1) state.streak += 1;
    else state.streak = 1;
    state.lastActive = t;
    save();
  }

  function displayStreak() {
    if (!state.lastActive) return 0;
    const d = dayDiff(state.lastActive, todayKey());
    if (d === 0 || d === 1) return state.streak;
    return 0;
  }

  function pushActivity(text) {
    state.activity.unshift({ date: new Date().toISOString(), text: text });
    if (state.activity.length > 80) state.activity.length = 80;
  }

  function addPoints(n, label) {
    state.points += n;
    state.daily.points += n;
    if (label) pushActivity(label);
    save();
    updateChrome();
  }

  function markLearned(hanziList) {
    let added = 0;
    hanziList.forEach(function (h) {
      if (state.learned.indexOf(h) === -1) { state.learned.push(h); added++; }
    });
    if (added) save();
    return added;
  }

  function toggleFavorite(hanzi) {
    const i = state.favorites.indexOf(hanzi);
    if (i === -1) { state.favorites.push(hanzi); save(); return true; }
    state.favorites.splice(i, 1); save(); return false;
  }

  function isFavorite(hanzi) { return state.favorites.indexOf(hanzi) !== -1; }

  /* ---------------- Level ---------------- */
  function activeLevel() {
    return state.profile.level || 'all';
  }

  function setActiveLevel(id) {
    state.profile.level = id;
    save();
  }

  function filterByLevel(list) {
    const lv = activeLevel();
    if (lv === 'all') return list.slice();
    return list.filter(function (x) { return x.levelId === lv; });
  }

  function levelProgress(levelId) {
    const items = MATERIALS.filter(function (m) { return m.levelId === levelId; });
    if (!items.length) return 0;
    const done = items.filter(function (m) { return state.completed.indexOf(m.id) !== -1; }).length;
    return Math.round((done / items.length) * 100);
  }

  function levelChipHtml() {
    const lv = activeLevel();
    const chips = [{ id: 'all', name: 'Semua', icon: '🌐' }].concat(LEVELS.map(function (l) {
      return { id: l.id, name: l.short, icon: l.icon };
    }));
    return '<div class="filter-row" id="levelChips">' + chips.map(function (c) {
      return '<button class="chip' + (lv === c.id ? ' active' : '') + '" data-level="' + c.id + '">' +
        c.icon + ' ' + esc(c.name) + '</button>';
    }).join('') + '</div>';
  }

  function bindLevelChips() {
    const box = document.getElementById('levelChips');
    if (!box) return;
    box.addEventListener('click', function (e) {
      const b = e.target.closest('[data-level]');
      if (!b) return;
      setActiveLevel(b.getAttribute('data-level'));
      render();
    });
  }

  /* ---------------- Audio (Web Speech API) ---------------- */
  let voices = [];
  let zhVoice = null;
  let warnedNoVoice = false;

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
    zhVoice = voices.find(function (v) { return /^zh/i.test(v.lang); }) ||
              voices.find(function (v) { return /chinese|mandarin|中文|普通话/i.test(v.name); }) ||
              null;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  }

  function hasChineseVoice() { return !!zhVoice; }

  function speak(text, btn, done) {
    const finished = typeof done === 'function' ? done : null;
    if (!('speechSynthesis' in window)) {
      toast('Browser ini tidak mendukung audio pelafalan.', 'err');
      if (finished) finished(false);
      return;
    }

    loadVoices();
    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    utter.rate = 0.82;
    utter.pitch = 1;
    if (zhVoice) utter.voice = zhVoice;

    let settled = false;
    const settle = function (ok) {
      if (settled) return;
      settled = true;
      if (btn) btn.classList.remove('playing');
      if (finished) finished(ok);
    };

    if (btn) btn.classList.add('playing');
    utter.onend = function () { settle(true); };
    utter.onerror = function (ev) {
      if (!zhVoice && !warnedNoVoice) {
        warnedNoVoice = true;
        toast('Suara Mandarin belum terpasang. Buka di Chrome/Edge, atau tambahkan paket suara Mandarin di perangkatmu.', 'err');
      }
      settle(false);
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch (e) {
      settle(false);
      return;
    }

    // Sebagian browser mobile tidak memicu onend; jangan sampai antrean audio macet.
    window.setTimeout(function () {
      if (!settled) settle(false);
    }, Math.max(2600, String(text || '').length * 450 + 1800));
  }

  /* ---------------- Urutan Gores ---------------- */
  function openStrokeOrder(hanzi, pinyin, meaning) {
    const chars = StrokeOrder.chars(hanzi);
    if (!chars.length) {
      toast('Tidak ada karakter Hanzi untuk ditampilkan.', 'err');
      return;
    }
    if (!StrokeOrder.isAvailable()) {
      toast('Modul urutan gores belum termuat.', 'err');
      return;
    }

    const boxes = chars.map(function (c, i) {
      return '<div class="stroke-item">' +
        '<div class="stroke-canvas" id="strokeBox' + i + '" data-char="' + esc(c) + '"></div>' +
        '<div class="stroke-actions">' +
          '<button class="btn btn-ghost btn-sm" data-stroke-animate="' + i + '">▶ Animasi</button>' +
          '<button class="btn btn-ghost btn-sm" data-stroke-quiz="' + i + '">✍️ Latihan</button>' +
        '</div>' +
        '<div class="stroke-count" id="strokeCount' + i + '"></div>' +
      '</div>';
    }).join('');

    openModal(
      '<div class="row gap-12 mb-16 wrap">' +
        '<div><h3 style="font-size:18px">Urutan Gores</h3>' +
        '<p class="small muted" style="margin:2px 0 0">' + esc(hanzi) + ' · ' + esc(pinyin) + ' · ' + esc(meaning) + '</p></div>' +
        '<button class="icon-btn" data-close="1" style="margin-left:auto" aria-label="Tutup">✕</button>' +
      '</div>' +
      '<div class="stroke-grid">' + boxes + '</div>' +
      '<p class="tiny muted mt-16">Klik <b>Animasi</b> untuk melihat urutan goresan, atau <b>Latihan</b> untuk menggambar sendiri — sistem akan memeriksa setiap goresan.</p>' +
      '<div class="modal-actions mt-16"><button class="btn btn-primary btn-sm" data-close="1">Selesai</button></div>'
    );

    chars.forEach(function (c, i) {
      const box = document.getElementById('strokeBox' + i);
      if (!box) return;
      StrokeOrder.render(box, c, { size: 132 });
      StrokeOrder.loadCharData(c).then(function (data) {
        const el = document.getElementById('strokeCount' + i);
        if (el) el.textContent = data.strokes.length + ' goresan';
      }).catch(function () {
        const el = document.getElementById('strokeCount' + i);
        if (el) el.textContent = 'data tidak tersedia';
      });
    });

    document.querySelectorAll('[data-stroke-animate]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const i = parseInt(btn.getAttribute('data-stroke-animate'), 10);
        StrokeOrder.animate(chars[i]);
      });
    });

    document.querySelectorAll('[data-stroke-quiz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const i = parseInt(btn.getAttribute('data-stroke-quiz'), 10);
        const box = document.getElementById('strokeBox' + i);
        if (box) box.classList.add('quiz-mode');
        StrokeOrder.quiz(chars[i], {
          onComplete: function (summary) {
            if (box) box.classList.remove('quiz-mode');
            if (summary && summary.totalMistakes === 0) {
              toast('Sempurna! Semua goresan benar.', 'gold');
              addPoints(3, 'Latihan urutan gores: ' + chars[i]);
            } else {
              toast('Selesai dengan ' + (summary ? summary.totalMistakes : 0) + ' kesalahan.', '');
            }
          },
          onMistake: function () {
            if (box) box.classList.add('mistake');
            setTimeout(function () { if (box) box.classList.remove('mistake'); }, 400);
          }
        });
      });
    });
  }

  /* ---------------- Toast & Modal ---------------- */
  function toast(message, type) {
    const wrap = document.getElementById('toastWrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    const em = type === 'gold' ? '🏆' : type === 'err' ? '⚠️' : '✓';
    el.innerHTML = '<span class="em">' + em + '</span><span>' + esc(message) + '</span>';
    wrap.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 260);
    }, 2600);
  }

  function openModal(html) {
    const root = document.getElementById('modalRoot');
    root.innerHTML = '<div class="modal-backdrop" data-close="1"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>';
    const backdrop = root.firstElementChild;
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || e.target.hasAttribute('data-close')) closeModal();
    });
    document.addEventListener('keydown', escClose);
  }

  function escClose(e) { if (e.key === 'Escape') closeModal(); }

  function closeModal() {
    document.getElementById('modalRoot').innerHTML = '';
    document.removeEventListener('keydown', escClose);
  }

  /* ---------------- Komponen ---------------- */
  let ringSeq = 0;

  function ring(percent, opts) {
    opts = opts || {};
    const size = opts.size || 120;
    const stroke = opts.stroke || 10;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const p = clamp(percent, 0, 100);
    const off = c * (1 - p / 100);
    const id = 'rg' + (++ringSeq);
    const c1 = opts.gold ? '#e0b84c' : '#3aa87a';
    const c2 = opts.gold ? '#a8842a' : '#14503c';
    return '<div class="ring" style="width:' + size + 'px;height:' + size + 'px">' +
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
        '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + c1 + '"/><stop offset="100%" stop-color="' + c2 + '"/>' +
        '</linearGradient></defs>' +
        '<circle class="track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '"/>' +
        '<circle class="bar" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke +
          '" stroke="url(#' + id + ')" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) + '"/>' +
      '</svg>' +
      '<div class="ring-label"><b>' + Math.round(p) + '%</b><span>' + esc(opts.label || 'selesai') + '</span></div>' +
    '</div>';
  }

  function audioBtn(text, cls) {
    return '<button class="audio-btn ' + (cls || '') + '" data-speak="' + esc(text) + '" ' +
      'aria-label="Putar pelafalan ' + esc(text) + '" title="Putar pelafalan">🔊</button>';
  }

  function progressBar(percent, cls) {
    return '<div class="progress ' + (cls || '') + '"><i style="width:' + clamp(percent, 0, 100) + '%"></i></div>';
  }

  /* ---------------- Data turunan ---------------- */
  function allMaterialVocab() {
    const out = [];
    MATERIALS.forEach(function (m) {
      m.vocab.forEach(function (v) { out.push(v); });
    });
    return out;
  }

  function totalVocabCount() {
    return VOCABULARY.length;
  }

  function materialProgress() {
    return Math.round((state.completed.length / MATERIALS.length) * 100);
  }

  function isUnlocked(index) {
    // Semua materi terbuka agar pengguna bebas belajar sesuai kebutuhan.
    return index >= 0 && index < MATERIALS.length;
  }

  function nextMaterial() {
    for (let i = 0; i < MATERIALS.length; i++) {
      if (state.completed.indexOf(MATERIALS[i].id) === -1) return MATERIALS[i];
    }
    return null;
  }

  function lastStudied() {
    if (!state.lastMaterial) return null;
    return MATERIALS.find(function (m) { return m.id === state.lastMaterial; }) || null;
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 11) return 'Selamat pagi';
    if (h < 15) return 'Selamat siang';
    if (h < 19) return 'Selamat sore';
    return 'Selamat malam';
  }

  /* ---------------- Chrome (topbar/sidebar) ---------------- */
  function updateChrome() {
    const pts = document.getElementById('topPoints');
    const st = document.getElementById('topStreak');
    const side = document.getElementById('sideStreak');
    const av = document.getElementById('topAvatar');
    if (pts) pts.textContent = state.points;
    if (st) st.textContent = displayStreak();
    if (side) side.textContent = displayStreak() + ' hari';
    if (av) av.textContent = (state.profile.name || 'P').trim().charAt(0).toUpperCase() || 'P';
    updateAccountUI();
  }

  /* ---------------- Akun ---------------- */
  function authUser() {
    return (typeof MJAuth !== 'undefined' && MJAuth.currentUser) ? MJAuth.currentUser() : null;
  }

  function updateAccountUI() {
    const user = authUser();
    const cta = document.getElementById('btnAuthCta');
    const box = document.getElementById('sideAccount');
    const navLogin = document.getElementById('navLogin');
    const navRegister = document.getElementById('navRegister');
    const navLogout = document.getElementById('navLogout');
    const navAdmin = document.getElementById('navAdmin');
    const privateNavItems = document.querySelectorAll('[data-route="dashboard"], [data-route="progress"]');
    const topStats = document.querySelectorAll('.topbar .pill-stat');
    const sideProgressStats = document.querySelectorAll('.sidebar-foot .streak-mini');

    if (navLogin) navLogin.classList.toggle('hidden', !!user);
    if (navRegister) navRegister.classList.toggle('hidden', !!user);
    if (navLogout) navLogout.classList.toggle('hidden', !user);
    if (navAdmin) {
      const admin = typeof MJAuth !== 'undefined' && MJAuth.isAdmin ? MJAuth.isAdmin() : false;
      navAdmin.classList.toggle('hidden', !admin);
      const navSetup = document.getElementById('navSetup');
      if (navSetup) navSetup.classList.toggle('hidden', !admin);
    }
    privateNavItems.forEach(function (item) { item.classList.toggle('hidden', !user); });
    topStats.forEach(function (item) { item.classList.toggle('hidden', !user); });
    sideProgressStats.forEach(function (item) { item.classList.toggle('hidden', !user); });

    if (cta) {
      if (user) {
        cta.textContent = 'Keluar';
        cta.setAttribute('data-auth-action', 'logout');
        cta.removeAttribute('data-goto');
      } else {
        cta.textContent = 'Masuk';
        cta.setAttribute('data-goto', 'login');
        cta.removeAttribute('data-auth-action');
      }
    }

    if (!box) return;
    if (user) {
      const initial = (user.name || user.username || 'P').trim().charAt(0).toUpperCase();
      box.innerHTML = '<button class="acct" type="button" data-goto="progress">' +
        '<span class="acct-av">' + esc(initial) + '</span>' +
        '<span class="acct-body grow"><b>' + esc(user.name || 'Pelajar') + '</b>' +
        '<span>@' + esc(user.username || '') + '</span></span>' +
      '</button>';
    } else {
      box.innerHTML = '<button class="acct-cta" type="button" data-goto="login">' +
        '<span>👤</span><span>Masuk / Daftar</span></button>';
    }
  }

  async function doLogout() {
    if (typeof MJAuth === 'undefined') return;
    if (typeof MJAuthPages !== 'undefined' && MJAuthPages.persistProgress) MJAuthPages.persistProgress();
    await MJAuth.signOut();
    updateChrome();
    closeModal();
    go('dashboard');
    render();
    toast('Kamu sudah keluar dari akun');
  }

  /* ---------------- Sidebar ---------------- */
  const SIDEBAR_KEY = 'mj-sidebar-hidden';

  function isMobileNav() {
    return window.matchMedia('(max-width: 900px)').matches;
  }

  function setSidebarHidden(hidden) {
    const app = document.querySelector('.app');
    if (!app) return;
    app.classList.toggle('sidebar-hidden', hidden);
    const btn = document.getElementById('btnSidebar');
    if (btn) btn.setAttribute('aria-expanded', hidden ? 'false' : 'true');
    try { localStorage.setItem(SIDEBAR_KEY, hidden ? '1' : '0'); } catch (e) { /* abaikan */ }
  }

  function openSidebarDrawer(open) {
    const app = document.querySelector('.app');
    const scrim = document.getElementById('sidebarScrim');
    if (!app) return;
    app.classList.toggle('sidebar-open', open);
    if (scrim) scrim.hidden = !open;
    const btn = document.getElementById('btnSidebar');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function toggleSidebar() {
    if (isMobileNav()) {
      const app = document.querySelector('.app');
      openSidebarDrawer(!app.classList.contains('sidebar-open'));
    } else {
      const app = document.querySelector('.app');
      setSidebarHidden(!app.classList.contains('sidebar-hidden'));
    }
  }

  function initSidebar() {
    let hidden = false;
    try { hidden = localStorage.getItem(SIDEBAR_KEY) === '1'; } catch (e) { hidden = false; }
    if (!isMobileNav()) setSidebarHidden(hidden);
    else {
      const b = document.getElementById('btnSidebar');
      if (b) b.setAttribute('aria-expanded', 'false');
    }

    const toggle = document.getElementById('btnSidebar');
    if (toggle) toggle.addEventListener('click', toggleSidebar);

    const collapse = document.getElementById('btnSidebarCollapse');
    if (collapse) collapse.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setSidebarHidden(true);
    });

    const scrim = document.getElementById('sidebarScrim');
    if (scrim) scrim.addEventListener('click', function () { openSidebarDrawer(false); });

    // Di mobile, klik tautan navigasi (termasuk rute yang sedang aktif) menutup drawer.
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.addEventListener('click', function (e) {
      if (!isMobileNav()) return;
      if (e.target.closest('a')) openSidebarDrawer(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') openSidebarDrawer(false);
    });

    let wasMobile = isMobileNav();
    window.addEventListener('resize', function () {
      const nowMobile = isMobileNav();
      if (!nowMobile) {
        openSidebarDrawer(false);
        if (wasMobile) {
          let stored = false;
          try { stored = localStorage.getItem(SIDEBAR_KEY) === '1'; } catch (e) { stored = false; }
          setSidebarHidden(stored);
        }
      } else {
        openSidebarDrawer(false);
      }
      wasMobile = nowMobile;
    });
  }

  /* ---------------- Router ---------------- */
  const views = {};

  let currentRoute = null;

  function register(name, def) { views[name] = def; }

  function parseHash() {
    const raw = (location.hash || '').replace(/^#\/?/, '');
    if (!raw) return { name: 'dashboard', param: null };
    const parts = raw.split('/');
    return { name: parts[0] || 'dashboard', param: parts[1] || null };
  }

  function setActiveNav(name) {
    const map = { material: 'materials' };
    const target = map[name] || name;
    document.querySelectorAll('[data-route]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-route') === target);
    });
  }

  function authRequiredHtml(section) {
    const isProgress = section === 'progress';
    return '<section class="auth-required card">' +
      '<div class="auth-required-icon" aria-hidden="true">' + (isProgress ? '📈' : '🔒') + '</div>' +
      '<span class="eyebrow">Area pribadi</span>' +
      '<h2>' + (isProgress ? 'Laporan progres khusus anggota' : 'Dashboard belajar khusus anggota') + '</h2>' +
      '<p>' + (isProgress
        ? 'Riwayat belajar, nilai quiz, kosakata, dan target harian akan tampil setelah kamu masuk ke akun.'
        : 'Ringkasan materi, streak, target harian, dan rekomendasi belajarmu tersedia setelah kamu masuk ke akun.') + '</p>' +
      '<div class="auth-required-actions">' +
        '<button class="btn btn-primary" type="button" data-goto="login">Masuk</button>' +
        '<button class="btn btn-ghost" type="button" data-goto="register">Buat akun gratis</button>' +
      '</div>' +
      '<p class="auth-required-note">Materi dan latihan tetap bisa dipelajari tanpa akun.</p>' +
    '</section>';
  }

  function render(options) {
    const preserveScroll = !!(options && options.preserveScroll);
    const scrollY = window.scrollY;
    resetDailyIfNeeded();
    const r = parseHash();
    const view = views[r.name] || views.dashboard;
    const host = document.getElementById('app');
    if (!host) return;

    if (currentRoute && currentRoute !== r.name) {
      const from = currentRoute;
      routeLeaveHooks.forEach(function (fn) {
        try { fn(from, r.name); } catch (err) { /* hook tidak boleh menghentikan navigasi */ }
      });
    }
    currentRoute = r.name;

    App.onVocabChange = null;

    document.getElementById('pageTitle').textContent = view.title || 'Mandarin Journey';
    const isPrivateRoute = r.name === 'dashboard' || r.name === 'progress';
    const needsAuth = isPrivateRoute && !authUser();
    document.getElementById('pageSubtitle').textContent = needsAuth
      ? 'Masuk untuk melihat laporan pembelajaran pribadi'
      : (view.subtitle || '');
    setActiveNav(r.name);

    host.innerHTML = '<div' + (preserveScroll ? '' : ' class="fade-in"') + '>' +
      (needsAuth ? authRequiredHtml(r.name) : view.render(r.param)) +
      '</div>';
    if (preserveScroll) {
      window.scrollTo({ top: scrollY, behavior: 'auto' });
    } else {
      host.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    if (!needsAuth && typeof view.after === 'function') view.after(r.param);
    updateChrome();
  }

  function go(path) {
    if (location.hash === '#/' + path) render();
    else location.hash = '#/' + path;
  }

  /* ---------------- Event delegation global ---------------- */
  function bindGlobal() {
    document.addEventListener('click', function (e) {
      const speakEl = e.target.closest('[data-speak]');
      if (speakEl) {
        e.preventDefault();
        speak(speakEl.getAttribute('data-speak'), speakEl);
        return;
      }

      const favEl = e.target.closest('[data-fav]');
      if (favEl) {
        e.preventDefault();
        const h = favEl.getAttribute('data-fav');
        const on = toggleFavorite(h);
        favEl.classList.toggle('on', on);
        favEl.textContent = on ? '★' : '☆';
        toast(on ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit', on ? 'gold' : '');
        if (typeof App.onVocabChange === 'function') App.onVocabChange();
        return;
      }

      const strokeEl = e.target.closest('[data-stroke]');
      if (strokeEl) {
        e.preventDefault();
        openStrokeOrder(
          strokeEl.getAttribute('data-stroke'),
          strokeEl.getAttribute('data-stroke-pinyin') || '',
          strokeEl.getAttribute('data-stroke-meaning') || ''
        );
        return;
      }

      const learnEl = e.target.closest('[data-learn]');      if (learnEl) {
        e.preventDefault();
        const h = learnEl.getAttribute('data-learn');
        const i = state.learned.indexOf(h);
        if (i === -1) {
          state.learned.push(h);
          learnEl.classList.add('on');
          learnEl.textContent = '✓';
          toast('Ditandai sudah dihafal', 'gold');
        } else {
          state.learned.splice(i, 1);
          learnEl.classList.remove('on');
          learnEl.textContent = '○';
        }
        save();
        updateChrome();
        if (typeof App.onVocabChange === 'function') App.onVocabChange();
        return;
      }

      const nav = e.target.closest('[data-goto]');
      if (nav) {
        e.preventDefault();
        if (isMobileNav()) openSidebarDrawer(false);
        go(nav.getAttribute('data-goto'));
        return;
      }

      const authAction = e.target.closest('[data-auth-action]');
      if (authAction) {
        e.preventDefault();
        if (authAction.getAttribute('data-auth-action') === 'logout') doLogout();
      }
    });

    window.addEventListener('hashchange', function () {
      openSidebarDrawer(false);
      render();
    });

    const profileBtn = document.getElementById('btnProfile');
    const avatar = document.getElementById('topAvatar');
    if (profileBtn) profileBtn.addEventListener('click', openProfile);
    if (avatar) avatar.addEventListener('click', openProfile);
  }

  /* ---------------- Profil ---------------- */
  function openProfile() {
    const goals = [10, 20, 30, 50];
    openModal(
      '<h3>Profil & Pengaturan</h3>' +
      '<p>Data belajar tersimpan di browser ini (LocalStorage).</p>' +
      '<div class="field"><label for="pfName">Nama panggilan</label>' +
        '<input id="pfName" type="text" maxlength="24" value="' + esc(state.profile.name) + '" placeholder="Nama kamu"></div>' +
      '<div class="field"><label for="pfGoal">Target poin harian</label>' +
        '<select id="pfGoal">' +
          goals.map(function (g) {
            return '<option value="' + g + '"' + (state.profile.dailyGoal === g ? ' selected' : '') + '>' + g + ' poin / hari</option>';
          }).join('') +
        '</select></div>' +
      '<div class="modal-actions" style="justify-content:space-between">' +
        '<button class="btn btn-ghost btn-sm" id="pfReset">Reset progres</button>' +
        '<div class="row gap-8">' +
          '<button class="btn btn-ghost btn-sm" data-close="1">Batal</button>' +
          '<button class="btn btn-primary btn-sm" id="pfSave">Simpan</button>' +
        '</div>' +
      '</div>'
    );

    document.getElementById('pfSave').addEventListener('click', function () {
      const name = document.getElementById('pfName').value.trim() || 'Pelajar';
      const goal = parseInt(document.getElementById('pfGoal').value, 10) || DEFAULT_GOAL;
      state.profile.name = name;
      state.profile.dailyGoal = goal;
      save();
      updateChrome();
      closeModal();
      render();
      toast('Profil diperbarui');
    });

    document.getElementById('pfReset').addEventListener('click', function () {
      openModal(
        '<h3>Reset semua progres?</h3>' +
        '<p>Materi selesai, kosakata, favorit, poin, dan riwayat quiz akan dihapus. Tindakan ini tidak bisa dibatalkan.</p>' +
        '<div class="modal-actions">' +
          '<button class="btn btn-ghost btn-sm" data-close="1">Batal</button>' +
          '<button class="btn btn-primary btn-sm" id="pfResetYes" style="background:#8f2c20">Ya, reset</button>' +
        '</div>'
      );
      document.getElementById('pfResetYes').addEventListener('click', function () {
        state = defaultState();
        save();
        closeModal();
        updateChrome();
        go('dashboard');
        render();
        toast('Progres direset');
      });
    });
  }

  /* =========================================================
     VIEW: Dashboard
     ========================================================= */
  register('dashboard', {
    title: 'Dashboard',
    subtitle: 'Ringkasan perjalanan belajarmu',
    render: function () {
      const name = esc(state.profile.name);
      const done = state.completed.length;
      const total = MATERIALS.length;
      const pct = materialProgress();
      const learned = state.learned.length;
      const vocabTotal = totalVocabCount();
      const goal = state.profile.dailyGoal || DEFAULT_GOAL;
      const todayPts = state.daily.points;
      const goalPct = Math.round((todayPts / goal) * 100);
      const streak = displayStreak();
      const last = lastStudied();
      const next = nextMaterial();
      const quizCount = state.quizHistory.length;
      const avgScore = quizCount
        ? Math.round(state.quizHistory.reduce(function (a, q) { return a + (q.score / q.total) * 100; }, 0) / quizCount)
        : 0;

      const dots = [];
      const filled = Math.round(clamp(goalPct, 0, 100) / 20);
      for (let i = 0; i < 5; i++) dots.push('<span class="goal-dot' + (i < filled ? ' on' : '') + '"></span>');

      const recent = MATERIALS.slice(0, 5).map(function (m, i) {
        const isDone = state.completed.indexOf(m.id) !== -1;
        return '<button class="mini-item" data-goto="material/' + m.id + '">' +
          '<span class="mini-num ' + (isDone ? 'done' : '') + '">' + (isDone ? '✓' : m.order) + '</span>' +
          '<span class="mini-body"><b>' + esc(m.title) + '</b><span>' + esc(m.level) + ' · ' + m.minutes + ' menit</span></span>' +
          '<span class="tiny muted">' + (isDone ? 'Selesai' : 'Buka') + '</span>' +
        '</button>';
      }).join('');

      return '' +
      '<section class="hero">' +
        '<div class="hero-grid">' +
          '<div>' +
            '<span class="eyebrow" style="color:var(--gold-400)">' + greeting() + '</span>' +
            '<h2>Halo, <span class="accent">' + name + '</span> 👋</h2>' +
            '<p>' + (done === 0
              ? 'Perjalananmu dimulai hari ini. Mulai dari pengenalan bahasa Mandarin dan kuasai dasar-dasarnya.'
              : done === total
                ? 'Selamat! Kamu telah menuntaskan seluruh ' + total + ' materi. Sekarang pertajam kemampuanmu lewat quiz dan percakapan.'
                : 'Kamu sudah menyelesaikan ' + done + ' dari ' + total + ' materi. Konsistensi kecil setiap hari akan membawamu ke HSK 1.') + '</p>' +
            '<div class="hero-meta">' +
              '<span class="hero-chip">🔥 Streak <b>' + streak + ' hari</b></span>' +
              '<span class="hero-chip">⭐ <b>' + state.points + '</b> poin</span>' +
              '<span class="hero-chip">📖 <b>' + learned + '</b> kosakata</span>' +
            '</div>' +
            '<div class="hero-actions">' +
              (next
                ? '<button class="btn btn-gold" data-goto="material/' + next.id + '">▶ Lanjut: ' + esc(next.title) + '</button>'
                : '<button class="btn btn-gold" data-goto="quiz">🎯 Latihan Quiz</button>') +
              '<button class="btn btn-ghost" data-goto="materials">Lihat semua materi</button>' +
            '</div>' +
          '</div>' +
          '<div class="hero-ring">' + ring(pct, { size: 132, stroke: 11, label: 'materi selesai' }) + '</div>' +
        '</div>' +
      '</section>' +

      '<div class="stat-grid stagger">' +
        '<div class="stat"><div class="stat-ico">📚</div><div class="stat-body"><b>' + done + '/' + total + '</b><span>Materi selesai</span></div></div>' +
        '<div class="stat"><div class="stat-ico gold">📖</div><div class="stat-body"><b>' + learned + '</b><span>Kosakata dipelajari</span></div></div>' +
        '<div class="stat"><div class="stat-ico blue">🎯</div><div class="stat-body"><b>' + avgScore + '%</b><span>Rata-rata quiz</span></div></div>' +
        '<div class="stat"><div class="stat-ico red">🔥</div><div class="stat-body"><b>' + streak + '</b><span>Hari beruntun</span></div></div>' +
      '</div>' +

      '<div class="dash-grid">' +
        '<div class="stack gap-16">' +
          '<div class="card card-pad">' +
            '<div class="section-head" style="margin-bottom:12px">' +
              '<div><h2 style="font-size:16px">Lanjutkan belajar</h2><p>Materi berikutnya sesuai urutanmu</p></div>' +
            '</div>' +
            (next
              ? '<div class="resume-card">' +
                  '<div class="row gap-12" style="align-items:flex-start">' +
                    '<div class="mat-ico" style="width:52px;height:52px;flex-basis:52px;font-size:24px">' + next.icon + '</div>' +
                    '<div class="grow">' +
                      '<div class="row gap-8 wrap mb-8">' +
                        '<span class="badge">Materi ' + next.order + '</span>' +
                        '<span class="badge gold">' + esc(next.level) + '</span>' +
                        '<span class="badge gray">' + next.minutes + ' menit</span>' +
                      '</div>' +
                      '<h3 style="font-size:17px;margin-bottom:4px">' + esc(next.title) + '</h3>' +
                      '<p class="small muted">' + esc(next.subtitle) + '</p>' +
                    '</div>' +
                  '</div>' +
                  '<div class="row gap-8 mt-16 wrap">' +
                    '<button class="btn btn-primary btn-sm" data-goto="material/' + next.id + '">Mulai materi</button>' +
                    '<button class="btn btn-ghost btn-sm" data-goto="quiz">Latihan dulu</button>' +
                  '</div>' +
                '</div>'
              : '<div class="resume-card"><h3 style="font-size:16px;margin-bottom:6px">🎉 Semua materi selesai!</h3>' +
                '<p class="small muted mb-16">Kamu sudah menuntaskan seluruh ' + total + ' materi. Pertahankan dengan quiz dan percakapan.</p>' +
                '<button class="btn btn-gold btn-sm" data-goto="quiz">Uji kemampuanmu</button></div>') +
            (last
              ? '<div class="row gap-8 mt-16 small muted"><span>Terakhir dipelajari:</span>' +
                '<b style="color:var(--green-700)">' + esc(last.title) + '</b></div>'
              : '') +
          '</div>' +

          '<div class="card card-pad">' +
            '<div class="section-head" style="margin-bottom:8px">' +
              '<div><h2 style="font-size:16px">Materi awal</h2><p>Urutan belajar yang disarankan</p></div>' +
              '<button class="btn btn-ghost btn-sm" data-goto="materials">Semua</button>' +
            '</div>' +
            '<div class="mini-list">' + recent + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="stack gap-16">' +
          '<div class="card goal-card">' +
            '<div class="goal-row"><b>Target harian</b><span>' + todayPts + ' / ' + goal + ' poin</span></div>' +
            progressBar(goalPct, 'gold') +
            '<div class="goal-dots">' + dots.join('') + '</div>' +
            '<p class="tiny muted mt-16">' + (goalPct >= 100
              ? '🎉 Target hari ini tercapai. Luar biasa!'
              : 'Selesaikan materi atau quiz untuk menambah poin.') + '</p>' +
          '</div>' +

          '<div class="card card-pad">' +
            '<h3 style="font-size:14px;margin-bottom:12px">Akses cepat</h3>' +
            '<div class="stack gap-8">' +
              '<button class="mini-item" data-goto="vocabulary"><span class="mini-num">📖</span><span class="mini-body"><b>Kamus kosakata</b><span>' + VOCABULARY.length + ' kata dalam 9 kategori</span></span></button>' +
              '<button class="mini-item" data-goto="pronunciation"><span class="mini-num">🎵</span><span class="mini-body"><b>Latihan pelafalan</b><span>Empat nada + nada netral</span></span></button>' +
              '<button class="mini-item" data-goto="conversation"><span class="mini-num">💬</span><span class="mini-body"><b>Percakapan</b><span>' + CONVERSATIONS.length + ' situasi sehari-hari</span></span></button>' +
              '<button class="mini-item" data-goto="progress"><span class="mini-num">📈</span><span class="mini-body"><b>Lihat progres</b><span>Statistik & riwayat belajar</span></span></button>' +
            '</div>' +
          '</div>' +

          '<div class="tip-card">' +
            '<h4>Tips hari ini</h4>' +
            '<ul>' +
              '<li>Baca Hanzi sambil mendengar audio — jangan hanya menghafal pinyin.</li>' +
              '<li>15 menit setiap hari lebih efektif daripada 3 jam sekali seminggu.</li>' +
              '<li>Ulangi kosakata lama sebelum menambah yang baru.</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
  });

  /* =========================================================
     VIEW: Materials
     ========================================================= */
  register('materials', {
    title: 'Materi Pembelajaran',
    subtitle: 'Bertahap dari Basic Mandarin hingga HSK 5',
    render: function () {
      const done = state.completed.length;
      const pct = materialProgress();
      const list = filterByLevel(MATERIALS);

      const cards = list.map(function (m) {
        const idx = MATERIALS.indexOf(m);
        const isDone = state.completed.indexOf(m.id) !== -1;
        const unlocked = isUnlocked(idx);
        const cls = 'mat-card' + (isDone ? ' done' : '');
        const status = isDone
          ? '<span class="mat-status done">✓ Selesai</span>'
          : '<span class="mat-status open">Buka →</span>';

        return '<button class="' + cls + '" data-goto="material/' + m.id + '">' +
          '<span class="mat-order">' + String(m.order).padStart(2, '0') + '</span>' +
          '<div class="mat-top">' +
            '<div class="mat-ico">' + m.icon + '</div>' +
            '<div class="grow" style="min-width:0">' +
              '<div class="mat-title">' + esc(m.title) + '</div>' +
              '<div class="mat-sub">' + esc(m.subtitle) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="row gap-8 wrap">' +
            '<span class="badge ' + (m.levelId === 'basic' ? 'gray' : 'gold') + '">' + esc(m.level) + '</span>' +
            '<span class="badge">' + m.vocab.length + ' kata</span>' +
            '<span class="badge gray">' + m.minutes + ' mnt</span>' +
          '</div>' +
          '<div class="mat-foot">' + status + '</div>' +
        '</button>';
      }).join('');

      const next = nextMaterial();

      return '' +
      '<div class="page-head">' +
        '<h2>Materi Pembelajaran</h2>' +
        '<p>Semua ' + MATERIALS.length + ' materi terbuka — belajar sesuai kecepatanmu, dari Basic Mandarin sampai HSK 5. Tandai selesai untuk mencatat progres dan mendapat poin.</p>' +
      '</div>' +

      '<div class="mb-16">' + levelChipHtml() + '</div>' +

      '<div class="card card-pad mb-24">' +
        '<div class="row gap-16 wrap" style="justify-content:space-between">' +
          '<div class="grow" style="min-width:200px">' +
            '<div class="row gap-8 mb-8"><b style="font-size:14px">Progres keseluruhan</b>' +
              '<span class="badge gold">' + done + '/' + MATERIALS.length + ' materi</span></div>' +
            progressBar(pct) +
          '</div>' +
          '<div class="row gap-8">' +
            '<button class="btn btn-ghost btn-sm" data-goto="quiz">Latihan quiz</button>' +
            '<button class="btn btn-primary btn-sm" data-goto="' + (next ? 'material/' + next.id : 'quiz') + '">' +
              (next ? 'Lanjut belajar' : 'Semua selesai') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      (list.length
        ? '<div class="material-grid stagger">' + cards + '</div>'
        : '<div class="empty-state"><div class="em">📚</div><h3>Belum ada materi di level ini</h3><p>Pilih level lain atau lihat semua materi.</p></div>');
    },
    after: function () { bindLevelChips(); }
  });

  /* =========================================================
     VIEW: Material Detail
     ========================================================= */
  register('material', {
    title: 'Detail Materi',
    subtitle: 'Baca, dengarkan, lalu tandai selesai',
    render: function (id) {
      const idx = MATERIALS.findIndex(function (m) { return m.id === id; });
      if (idx === -1) {
        return '<div class="empty-state"><div class="em">🔍</div><h3>Materi tidak ditemukan</h3>' +
          '<p>Materi yang kamu cari tidak tersedia.</p>' +
          '<button class="btn btn-primary btn-sm mt-16" data-goto="materials">Kembali ke daftar materi</button></div>';
      }

      const m = MATERIALS[idx];
      const unlocked = isUnlocked(idx);
      const isDone = state.completed.indexOf(m.id) !== -1;

      if (!unlocked) {
        return '<div class="empty-state"><div class="em">🔒</div><h3>Materi tidak tersedia</h3>' +
          '<p>Materi ini tidak dapat dibuka.</p>' +
          '<button class="btn btn-primary btn-sm mt-16" data-goto="materials">Kembali ke daftar materi</button></div>';
      }

      const sections = m.sections.map(function (s) {
        return '<div class="card lesson-section"><h3>' + esc(s.h) + '</h3><p>' + s.p + '</p></div>';
      }).join('');

      const vocab = m.vocab.map(function (v) {
        const fav = isFavorite(v.hanzi);
        const learned = state.learned.indexOf(v.hanzi) !== -1;
        return '<div class="vocab-card">' +
          '<div class="vocab-hanzi">' + esc(v.hanzi) + '</div>' +
          '<div class="vocab-main">' +
            '<div class="vocab-py">' + esc(v.pinyin) + '</div>' +
            '<div class="vocab-id">' + esc(v.id) + '</div>' +
            '<div class="vocab-ex">' +
              '<div class="h">' + esc(v.example.hanzi) + '</div>' +
              '<div class="p">' + esc(v.example.pinyin) + '</div>' +
              '<div>' + esc(v.example.id) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="vocab-actions">' +
            audioBtn(v.hanzi) +
            '<button class="fav-btn" data-stroke="' + esc(v.hanzi) + '" data-stroke-pinyin="' + esc(v.pinyin) + '" data-stroke-meaning="' + esc(v.id) + '" title="Urutan gores">✍️</button>' +
            '<button class="fav-btn' + (fav ? ' on' : '') + '" data-fav="' + esc(v.hanzi) + '" title="Favorit">' + (fav ? '★' : '☆') + '</button>' +
            '<button class="fav-btn' + (learned ? ' on' : '') + '" data-learn="' + esc(v.hanzi) + '" title="Tandai sudah dihafal">' + (learned ? '✓' : '○') + '</button>' +
          '</div>' +
        '</div>';
      }).join('');

      const tips = m.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');

      const prev = idx > 0 ? MATERIALS[idx - 1] : null;
      const next = idx < MATERIALS.length - 1 ? MATERIALS[idx + 1] : null;

      return '' +
      '<div class="row gap-8 mb-16 wrap">' +
        '<button class="btn btn-ghost btn-sm" data-goto="materials">← Semua materi</button>' +
        '<span class="badge">Materi ' + m.order + ' dari ' + MATERIALS.length + '</span>' +
        (isDone ? '<span class="badge gold">✓ Sudah selesai</span>' : '') +
      '</div>' +

      '<div class="detail-hero" data-glyph="' + esc(m.vocab[0] ? m.vocab[0].hanzi.charAt(0) : '学') + '">' +
        '<span class="eyebrow">' + esc(m.level) + ' · ' + m.minutes + ' menit</span>' +
        '<h2>' + m.icon + ' ' + esc(m.title) + '</h2>' +
        '<p>' + esc(m.summary) + '</p>' +
        '<div class="detail-meta">' +
          '<span class="badge">' + m.vocab.length + ' kosakata</span>' +
          '<span class="badge">' + m.sections.length + ' bagian</span>' +
          '<span class="badge">' + esc(m.subtitle) + '</span>' +
        '</div>' +
      '</div>' +

      '<div class="detail-layout">' +
        '<div>' +
          sections +
          '<div class="card card-pad mt-16">' +
            '<div class="section-head" style="margin-bottom:12px">' +
              '<div><h2 style="font-size:16px">Kosakata materi ini</h2>' +
              '<p>Klik 🔊 untuk mendengar, ☆ untuk favorit, ○ untuk menandai sudah dihafal</p></div>' +
            '</div>' +
            '<div class="vocab-list">' + vocab + '</div>' +
          '</div>' +

          '<div class="card card-pad mt-16">' +
            '<div class="row gap-12 wrap" style="justify-content:space-between">' +
              '<div style="min-width:200px">' +
                '<h3 style="font-size:15px;margin-bottom:4px">' + (isDone ? 'Materi ini sudah selesai' : 'Sudah paham materi ini?') + '</h3>' +
                '<p class="small muted">' + (isDone
                  ? 'Kamu bisa mengulang kapan saja. Kosakata tetap tersimpan.'
                  : 'Tandai selesai untuk membuka materi berikutnya dan mendapatkan poin.') + '</p>' +
              '</div>' +
              '<div class="row gap-8 wrap">' +
                (isDone
                  ? '<button class="btn btn-ghost btn-sm" id="btnUncomplete">Batalkan selesai</button>'
                  : '<button class="btn btn-primary" id="btnComplete">✓ Tandai selesai (+20 poin)</button>') +
                (next ? '<button class="btn btn-ghost btn-sm" data-goto="material/' + next.id + '">Materi berikutnya →</button>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="row gap-8 mt-16 wrap">' +
            (prev ? '<button class="btn btn-ghost btn-sm" data-goto="material/' + prev.id + '">← ' + esc(prev.title) + '</button>' : '') +
            (next ? '<button class="btn btn-ghost btn-sm" style="margin-left:auto" data-goto="material/' + next.id + '">' + esc(next.title) + ' →</button>' : '') +
          '</div>' +
        '</div>' +

        '<aside class="stack gap-16">' +
          '<div class="tip-card"><h4>Tips belajar</h4><ul>' + tips + '</ul></div>' +
          '<div class="card card-pad">' +
            '<h3 style="font-size:14px;margin-bottom:10px">Latihan terkait</h3>' +
            '<div class="stack gap-8">' +
              '<button class="mini-item" data-goto="quiz"><span class="mini-num">✏️</span><span class="mini-body"><b>Quiz campuran</b><span>Uji pemahaman materi</span></span></button>' +
              '<button class="mini-item" data-goto="pronunciation"><span class="mini-num">🎵</span><span class="mini-body"><b>Latihan nada</b><span>Perbaiki pelafalan</span></span></button>' +
              '<button class="mini-item" data-goto="vocabulary"><span class="mini-num">📖</span><span class="mini-body"><b>Kamus kosakata</b><span>Cari kata lain</span></span></button>' +
            '</div>' +
          '</div>' +
        '</aside>' +
      '</div>';
    },
    after: function (id) {
      const m = MATERIALS.find(function (x) { return x.id === id; });
      if (!m) return;

      state.lastMaterial = m.id;
      save();

      const btnComplete = document.getElementById('btnComplete');
      if (btnComplete) {
        btnComplete.addEventListener('click', function () {
          if (state.completed.indexOf(m.id) === -1) {
            state.completed.push(m.id);
            state.daily.materials += 1;
            const added = markLearned(m.vocab.map(function (v) { return v.hanzi; }));
            touchActivity();
            addPoints(20, 'Menyelesaikan materi: ' + m.title);
            save();
            toast('Materi selesai! +20 poin' + (added ? ' · ' + added + ' kosakata baru' : ''), 'gold');
            render();
          }
        });
      }

      const btnUncomplete = document.getElementById('btnUncomplete');
      if (btnUncomplete) {
        btnUncomplete.addEventListener('click', function () {
          const i = state.completed.indexOf(m.id);
          if (i !== -1) {
            state.completed.splice(i, 1);
            save();
            toast('Status materi dibatalkan');
            render();
          }
        });
      }
    }
  });

  /* =========================================================
     VIEW: Vocabulary
     ========================================================= */
  let vocabFilter = { cat: 'all', q: '', favOnly: false };

  register('vocabulary', {
    title: 'Kamus Kosakata',
    subtitle: 'Cari, dengarkan, dan simpan kata favorit',
    render: function () {
      const pool = filterByLevel(VOCABULARY);
      const counts = {};
      pool.forEach(function (v) { counts[v.cat] = (counts[v.cat] || 0) + 1; });

      const chips = '<button class="chip' + (vocabFilter.cat === 'all' ? ' active' : '') + '" data-cat="all">' +
          'Semua <span class="count">' + pool.length + '</span></button>' +
        VOCAB_CATEGORIES.map(function (c) {
          return '<button class="chip' + (vocabFilter.cat === c.id ? ' active' : '') + '" data-cat="' + c.id + '">' +
            c.icon + ' ' + esc(c.name) + ' <span class="count">' + (counts[c.id] || 0) + '</span></button>';
        }).join('');

      return '' +
      '<div class="page-head">' +
        '<h2>Kamus Kosakata</h2>' +
        '<p>' + VOCABULARY.length + ' kosakata Mandarin dalam 9 kategori, dari Basic Mandarin sampai HSK 5. Setiap kata dilengkapi Hanzi, pinyin bernada, arti, contoh kalimat, dan audio.</p>' +
        '<div class="row gap-8 wrap mt-16">' +
          '<button class="btn btn-primary btn-sm" data-goto="dictionary">🔎 Cari di kamus lengkap (125.000+ kata)</button>' +
          '<button class="btn btn-ghost btn-sm" data-goto="radicals">部首 Jelajahi radikal</button>' +
        '</div>' +
      '</div>' +

      '<div class="mb-16">' + levelChipHtml() + '</div>' +

      '<div class="stack gap-12 mb-24">' +
        '<div class="search-bar">' +
          '<span class="ico">🔍</span>' +
          '<input id="vocabSearch" type="search" placeholder="Cari Hanzi, pinyin, atau arti Indonesia…" value="' + esc(vocabFilter.q) + '" autocomplete="off">' +
          '<button class="search-clear' + (vocabFilter.q ? '' : ' hidden') + '" id="vocabClear" aria-label="Hapus pencarian">✕</button>' +
        '</div>' +
        '<div class="row gap-8 wrap" style="justify-content:space-between">' +
          '<div class="filter-row" id="vocabChips">' + chips + '</div>' +
          '<button class="chip' + (vocabFilter.favOnly ? ' active' : '') + '" id="vocabFav">★ Favorit <span class="count">' + state.favorites.length + '</span></button>' +
        '</div>' +
      '</div>' +

      '<div id="vocabResults"></div>';
    },
    after: function () {
      bindLevelChips();
      const input = document.getElementById('vocabSearch');
      const clear = document.getElementById('vocabClear');
      const chips = document.getElementById('vocabChips');
      const favBtn = document.getElementById('vocabFav');

      function paint() {
        const host = document.getElementById('vocabResults');
        if (!host) return;
        const q = vocabFilter.q.trim().toLowerCase();
        const pool = filterByLevel(VOCABULARY);

        let list = pool.filter(function (v) {
          if (vocabFilter.cat !== 'all' && v.cat !== vocabFilter.cat) return false;
          if (vocabFilter.favOnly && !isFavorite(v.hanzi)) return false;
          if (!q) return true;
          return v.hanzi.indexOf(q) !== -1 ||
            v.pinyin.toLowerCase().indexOf(q) !== -1 ||
            v.id.toLowerCase().indexOf(q) !== -1 ||
            v.example.hanzi.indexOf(q) !== -1;
        });

        if (!list.length) {
          host.innerHTML = '<div class="empty-state"><div class="em">🔍</div><h3>Tidak ada hasil</h3>' +
            '<p>Coba kata kunci lain, atau hapus filter kategori, level, dan favorit.</p></div>';
          return;
        }

        host.innerHTML = '<div class="row gap-8 mb-16 wrap" style="justify-content:space-between">' +
            '<span class="small muted">Menampilkan <b style="color:var(--ink-900)">' + list.length + '</b> kosakata</span>' +
            '<span class="small muted">' + state.learned.length + ' sudah dihafal · ' + state.favorites.length + ' favorit</span>' +
          '</div>' +
          '<div class="vocab-grid stagger">' + list.map(function (v) {
            const fav = isFavorite(v.hanzi);
            const learned = state.learned.indexOf(v.hanzi) !== -1;
            return '<div class="vocab-tile">' +
              '<div class="vt-head">' +
                '<div class="grow" style="min-width:0">' +
                  '<div class="vt-hanzi">' + esc(v.hanzi) + '</div>' +
                  '<div class="vt-py">' + esc(v.pinyin) + '</div>' +
                  '<div class="vt-id">' + esc(v.id) + '</div>' +
                '</div>' +
                '<div class="vt-actions">' +
                  '<button class="fav-btn" data-stroke="' + esc(v.hanzi) + '" data-stroke-pinyin="' + esc(v.pinyin) + '" data-stroke-meaning="' + esc(v.id) + '" title="Urutan gores">✍️</button>' +
                  '<button class="fav-btn' + (fav ? ' on' : '') + '" data-fav="' + esc(v.hanzi) + '" title="Favorit">' + (fav ? '★' : '☆') + '</button>' +
                  '<button class="fav-btn' + (learned ? ' on' : '') + '" data-learn="' + esc(v.hanzi) + '" title="Sudah dihafal">' + (learned ? '✓' : '○') + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="vt-ex">' +
                '<div class="h">' + esc(v.example.hanzi) + '</div>' +
                '<div class="p">' + esc(v.example.pinyin) + '</div>' +
                '<div>' + esc(v.example.id) + '</div>' +
              '</div>' +
              '<div class="row gap-8 wrap">' + audioBtn(v.hanzi, 'sm') +
                '<button class="chip" style="height:28px;font-size:11.5px;padding:0 10px" data-stroke="' + esc(v.hanzi) + '" data-stroke-pinyin="' + esc(v.pinyin) + '" data-stroke-meaning="' + esc(v.id) + '">✍️ Gores</button>' +
                '<span class="badge gray">' + esc(levelInfo(v.levelId).short) + '</span>' +
                '<span class="tiny muted">' + esc((VOCAB_CATEGORIES.find(function (c) { return c.id === v.cat; }) || {}).name || '') + '</span>' +
              '</div>' +
            '</div>';
          }).join('') + '</div>';
      }

      paint();

      input.addEventListener('input', function () {
        vocabFilter.q = input.value;
        clear.classList.toggle('hidden', !input.value);
        paint();
      });

      clear.addEventListener('click', function () {
        input.value = '';
        vocabFilter.q = '';
        clear.classList.add('hidden');
        input.focus();
        paint();
      });

      chips.addEventListener('click', function (e) {
        const b = e.target.closest('[data-cat]');
        if (!b) return;
        vocabFilter.cat = b.getAttribute('data-cat');
        chips.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('active'); });
        b.classList.add('active');
        paint();
      });

      favBtn.addEventListener('click', function () {
        vocabFilter.favOnly = !vocabFilter.favOnly;
        favBtn.classList.toggle('active', vocabFilter.favOnly);
        paint();
      });

      App.onVocabChange = paint;
    }
  });

  /* =========================================================
     VIEW: Pinyin (Konsonan & Vokal)
     ========================================================= */
  let pinyinTab = 'initials';
  let pinyinInitialPractice = {
    initial: '',
    status: 'idle',
    target: null,
    result: null,
    interim: '',
    error: '',
    session: null
  };

  function stopInitialPractice() {
    const active = pinyinInitialPractice;
    pinyinInitialPractice = {
      initial: '',
      status: 'idle',
      target: null,
      result: null,
      interim: '',
      error: '',
      session: null
    };
    if (active.session) active.session.stop();
  }

  routeLeaveHooks.push(function (from) {
    if (from === 'pinyin') stopInitialPractice();
  });

  function renderInitialPractice(it) {
    const attempt = pinyinInitialPractice;
    if (attempt.initial !== it.p) return '';

    if (attempt.status === 'listening') {
      return '<div class="feedback pending initial-practice-feedback" aria-live="polite">' +
        '<b>🎤 Mendengarkan…</b>Ucapkan contoh ' + esc(it.pinyin) + ' (' + esc(it.id) +
        '). Maksimal 2 detik; perekaman berhenti setelah jeda singkat.' +
        (attempt.interim ? '<div class="heard-box mt-8">' + esc(attempt.interim) + '</div>' : '') +
      '</div>';
    }

    if (attempt.status === 'error') {
      return '<div class="feedback no initial-practice-feedback" aria-live="polite">' +
        '<b>Mikrofon tidak dapat digunakan</b>' + esc(attempt.error) +
      '</div>';
    }

    if (attempt.status === 'no-result') {
      return '<div class="feedback no initial-practice-feedback" aria-live="polite">' +
        '<b>Belum ada ucapan yang dikenali</b>Ucapkan ' + esc(it.pinyin) + ' dengan jelas, lalu coba lagi.' +
      '</div>';
    }

    if (attempt.status !== 'result' || !attempt.result) return '';

    const result = attempt.result;
    const syllable = result.syllables[0];
    const heardPinyin = syllable ? syllable.heardPinyin : '';
    const heardInitial = heardPinyin ? Speech.splitSyllable(heardPinyin).initial : '';
    const heard = result.transcript
      ? 'Sistem mengenali ' + esc(result.transcript) + (heardPinyin ? ' (' + esc(heardPinyin) + ')' : '') + '.'
      : 'Sistem belum mengenali suku katanya.';

    if (syllable && syllable.initialOk === true) {
      return '<div class="feedback ok initial-practice-feedback" aria-live="polite">' +
        '<b>✓ Kecocokan konsonan: 100%</b>Konsonan ' + esc(it.p) + ' sesuai target. ' + heard +
      '</div>';
    }

    if (syllable && syllable.initialOk === false) {
      return '<div class="feedback no initial-practice-feedback" aria-live="polite">' +
        '<b>Kecocokan konsonan: 0% — belum tepat</b>Target konsonan ' + esc(it.p) + '. ' +
        heard + (heardInitial ? ' Konsonan yang terdengar: ' + esc(heardInitial) + '.' : '') +
      '</div>';
    }

    return '<div class="feedback no initial-practice-feedback" aria-live="polite">' +
      '<b>Kecocokan konsonan belum dapat dihitung</b>' + heard + ' Coba ucapkan lebih jelas.' +
    '</div>';
  }

  register('pinyin', {
    title: 'Konsonan & Vokal',
    subtitle: 'Cara membaca inisial dan final pinyin',
    render: function () {
      const tabs = [
        { id: 'initials', name: 'Konsonan (声母)', icon: '🔤' },
        { id: 'finals', name: 'Vokal (韵母)', icon: '🅰️' },
        { id: 'contrasts', name: 'Pasangan Sulit', icon: '⚖️' },
        { id: 'rules', name: 'Aturan Baca', icon: '📐' },
        { id: 'drill', name: 'Latihan Baca', icon: '🎯' }
      ];

      const tabBar = '<div class="filter-row mb-24">' + tabs.map(function (t) {
        return '<button class="chip' + (pinyinTab === t.id ? ' active' : '') + '" data-ptab="' + t.id + '">' +
          t.icon + ' ' + esc(t.name) + '</button>';
      }).join('') + '</div>';

      let body = '';

      if (pinyinTab === 'initials' || pinyinTab === 'finals') {
        const hasInitialPractice = pinyinTab === 'initials';
        const canRecognize = Speech.isSupported();
        const practiceIntro = hasInitialPractice
          ? '<div class="card card-pad mb-16">' +
              '<h3 style="font-size:15px;margin-bottom:6px">🎤 Uji pengucapan konsonan</h3>' +
              '<p class="small muted">Konsonan Mandarin tidak diucapkan sendirian. Tekan tombol pada kartu, lalu ucapkan contoh pinyin lengkap. Sistem akan menilai konsonan awalnya.</p>' +
              (canRecognize
                ? '<p class="tiny muted mt-8">Gunakan Chrome atau Edge, izinkan mikrofon, dan ucapkan dengan jelas. Penilaian otomatis dapat dipengaruhi kualitas mikrofon.</p>'
                : '<p class="tiny" style="color:var(--red-700)">Pengenalan suara tidak tersedia. Coba Chrome atau Edge melalui HTTPS atau localhost.</p>') +
            '</div>'
          : '';
        const groups = pinyinTab === 'initials' ? PINYIN_INITIALS : PINYIN_FINALS;
        body = practiceIntro + groups.map(function (g) {
          return '<div class="card card-pad mb-16">' +
            '<div class="row gap-8 mb-16 wrap">' +
              '<h3 style="font-size:15px">' + esc(g.group) + '</h3>' +
              '<span class="badge gray">' + g.items.length + ' bunyi</span>' +
            '</div>' +
            '<div class="pinyin-grid">' +
              g.items.map(function (it) {
                const isListening = hasInitialPractice &&
                  pinyinInitialPractice.initial === it.p && pinyinInitialPractice.status === 'listening';
                return '<div class="pinyin-card">' +
                  '<div class="row gap-8" style="align-items:flex-start">' +
                    '<div class="pinyin-sym">' + esc(it.p) + '</div>' +
                    '<div class="grow" style="min-width:0">' +
                      '<div class="pinyin-approx">' + esc(it.approx) + '</div>' +
                      '<div class="row gap-8 mt-8 wrap">' +
                        '<span class="hanzi" style="font-size:19px">' + esc(it.hanzi) + '</span>' +
                        '<span class="pinyin" style="font-size:13px">' + esc(it.pinyin) + '</span>' +
                        '<span class="tiny muted">' + esc(it.id) + '</span>' +
                        (hasInitialPractice
                          ? '<button class="btn btn-ghost btn-sm" data-initial-practice="' + esc(it.p) +
                            '" data-practice-hanzi="' + esc(it.hanzi) + '" data-practice-pinyin="' + esc(it.pinyin) + '"' +
                            (isListening ? ' aria-pressed="true"' : ' aria-pressed="false"') +
                            ' aria-label="' + (isListening ? 'Hentikan latihan konsonan ' : 'Uji pengucapan konsonan ') +
                              esc(it.p) + '"' +
                            (canRecognize ? '' : ' disabled') + '>' +
                            (isListening ? '⏹ Hentikan' : '🎤 Uji konsonan') + '</button>'
                          : '') +
                      '</div>' +
                    '</div>' +
                    audioBtn(it.hanzi, 'sm') +
                  '</div>' +
                  '<div class="pinyin-tip">' + esc(it.tip) + '</div>' +
                  (hasInitialPractice ? renderInitialPractice(it) : '') +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('');
      }

      if (pinyinTab === 'contrasts') {
        body = PINYIN_CONTRASTS.map(function (c) {
          return '<div class="card card-pad mb-16">' +
            '<h3 style="font-size:15px;margin-bottom:4px">' + esc(c.title) + '</h3>' +
            '<p class="small muted mb-16">' + esc(c.desc) + '</p>' +
            '<div class="stack gap-8">' +
              c.pairs.map(function (p) {
                return '<div class="contrast-row">' +
                  '<div class="contrast-side">' +
                    '<span class="pinyin" style="font-size:16px">' + esc(p.a.p) + '</span>' +
                    '<span class="hanzi" style="font-size:20px">' + esc(p.a.hanzi) + '</span>' +
                    '<span class="tiny muted">' + esc(p.a.id) + '</span>' +
                    audioBtn(p.a.hanzi, 'sm') +
                  '</div>' +
                  '<div class="contrast-vs">vs</div>' +
                  '<div class="contrast-side">' +
                    '<span class="pinyin" style="font-size:16px">' + esc(p.b.p) + '</span>' +
                    '<span class="hanzi" style="font-size:20px">' + esc(p.b.hanzi) + '</span>' +
                    '<span class="tiny muted">' + esc(p.b.id) + '</span>' +
                    audioBtn(p.b.hanzi, 'sm') +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('');
      }

      if (pinyinTab === 'rules') {
        body = '<div class="card card-pad">' +
          '<h3 style="font-size:15px;margin-bottom:14px">Aturan penulisan & pelafalan</h3>' +
          '<div class="stack gap-12">' +
            PINYIN_RULES.map(function (r, i) {
              return '<div class="rule-row">' +
                '<span class="rule-num">' + (i + 1) + '</span>' +
                '<div><b style="font-size:13.5px;display:block;margin-bottom:2px">' + esc(r.title) + '</b>' +
                '<span class="small muted">' + esc(r.body) + '</span></div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
      }

      if (pinyinTab === 'drill') {
        body = '<div class="card card-pad mb-16">' +
            '<div class="row gap-12 wrap" style="justify-content:space-between">' +
              '<div><h3 style="font-size:15px;margin-bottom:4px">Latihan membaca suku kata</h3>' +
              '<p class="small muted">Klik 🔊 untuk mendengar, lalu baca sendiri. ' + PINYIN_DRILLS.length + ' suku kata.</p></div>' +
              '<button class="btn btn-primary btn-sm" data-goto="speech">🎤 Uji pelafalan</button>' +
            '</div>' +
          '</div>' +
          '<div class="drill-grid">' +
            PINYIN_DRILLS.map(function (d) {
              return '<div class="drill-card">' +
                '<div class="drill-syl">' + esc(d.pinyin) + '</div>' +
                '<div class="hanzi" style="font-size:24px">' + esc(d.hanzi) + '</div>' +
                '<div class="tiny muted">' + esc(d.id) + '</div>' +
                '<div class="row gap-8 mt-8">' + audioBtn(d.hanzi, 'sm') +
                  '<span class="badge gray">Nada ' + d.tone + '</span></div>' +
              '</div>';
            }).join('') +
          '</div>';
      }

      return '' +
      '<div class="page-head">' +
        '<h2>Konsonan & Vokal Pinyin</h2>' +
        '<p>Pinyin terdiri dari <b>inisial</b> (konsonan awal) dan <b>final</b> (vokal/akhiran). Pahami keduanya untuk membaca bunyi Mandarin dengan tepat.</p>' +
      '</div>' +
      tabBar +
      body;
    },
    after: function () {
      document.querySelectorAll('[data-ptab]').forEach(function (el) {
        el.addEventListener('click', function () {
          const nextTab = el.getAttribute('data-ptab');
          if (nextTab !== 'initials') stopInitialPractice();
          pinyinTab = nextTab;
          render();
        });
      });

      document.querySelectorAll('[data-initial-practice]').forEach(function (el) {
        el.addEventListener('click', function () {
          if (pinyinInitialPractice.initial === el.getAttribute('data-initial-practice') &&
              pinyinInitialPractice.status === 'listening') {
            stopInitialPractice();
            render({ preserveScroll: true });
            return;
          }

          stopInitialPractice();
          const attempt = {
            initial: el.getAttribute('data-initial-practice'),
            status: 'listening',
            target: {
              hanzi: el.getAttribute('data-practice-hanzi'),
              pinyin: el.getAttribute('data-practice-pinyin')
            },
            result: null,
            interim: '',
            error: '',
            session: null
          };
          pinyinInitialPractice = attempt;

          const session = Speech.listenOnce(attempt.target, {
            onState: function (state, text) {
              if (pinyinInitialPractice !== attempt) return;
              if (state === 'listening' || state === 'interim') {
                attempt.status = 'listening';
                attempt.interim = text || '';
                render({ preserveScroll: true });
              } else if (state === 'idle' && attempt.status === 'listening') {
                attempt.status = 'no-result';
                attempt.session = null;
                render({ preserveScroll: true });
              }
            },
            onResult: function (result) {
              if (pinyinInitialPractice !== attempt) return;
              attempt.result = result;
              attempt.status = 'result';
              attempt.session = null;
              render({ preserveScroll: true });
            },
            onError: function (code) {
              if (pinyinInitialPractice !== attempt) return;
              attempt.error = Speech.errorMessage(code);
              attempt.status = 'error';
              attempt.session = null;
              render({ preserveScroll: true });
            }
          });

          if (session) {
            attempt.session = session;
          } else if (attempt.status === 'listening') {
            attempt.error = 'Tidak bisa memulai mikrofon. Coba lagi.';
            attempt.status = 'error';
          }
          render({ preserveScroll: true });
        });
      });
    }
  });
  /* =========================================================
     VIEW: Pronunciation
     ========================================================= */
  let toneQuiz = null;

  register('pronunciation', {
    title: 'Latihan Pelafalan',
    subtitle: 'Kuasai empat nada dan nada netral',
    render: function () {
      const curves = {
        1: 'M4,9 L96,9',
        2: 'M4,27 Q52,27 96,7',
        3: 'M4,11 Q50,33 96,13',
        4: 'M4,7 L96,29',
        5: 'M4,18 L96,20'
      };

      const toneCards = TONE_INFO.map(function (t) {
        return '<div class="tone-card">' +
          '<div class="tone-mark">' + t.mark + '</div>' +
          '<div class="tone-curve"><svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true">' +
            '<path d="' + curves[t.tone] + '"/></svg></div>' +
          '<h4>' + esc(t.name) + '</h4>' +
          '<p>' + esc(t.desc) + '</p>' +
          '<div class="ex">' + esc(t.example) + '</div>' +
          '<div class="row gap-8 mt-8">' + audioBtn(t.example.split(' ')[1] || t.example, 'sm') +
            '<span class="tiny muted">' + esc(t.tip) + '</span></div>' +
        '</div>';
      }).join('');

      const pairs = TONE_TRAINING.map(function (group) {
        return '<div class="card card-pad">' +
          '<div class="row gap-8 mb-16 wrap">' +
            '<h3 style="font-size:15px">Suku kata <span class="pinyin">' + esc(group.syllable) + '</span></h3>' +
            '<span class="badge gray">4 nada</span>' +
          '</div>' +
          '<div class="stack gap-8">' +
            group.items.map(function (it) {
              return '<div class="tone-pair-row">' +
                '<span class="hanzi" style="font-size:22px;min-width:34px">' + esc(it.hanzi) + '</span>' +
                '<span class="pinyin" style="min-width:56px">' + esc(it.pinyin) + '</span>' +
                '<span class="small tone-pair-text">' + esc(it.id) + '</span>' +
                '<span class="badge ' + (it.tone === 1 ? 'gray' : it.tone === 2 ? 'blue' : it.tone === 3 ? '' : 'gold') + '">Nada ' + it.tone + '</span>' +
                audioBtn(it.hanzi, 'sm') +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
      }).join('');

      return '' +
      '<div class="page-head">' +
        '<h2>Latihan Pelafalan</h2>' +
        '<p>Nada adalah jiwa bahasa Mandarin. Satu suku kata yang sama bisa berarti empat hal berbeda. Dengarkan contohnya, lalu uji telingamu.</p>' +
      '</div>' +

      '<div class="card card-pad mb-24" id="audioStatus"></div>' +

      '<div class="section-head"><div><h2 style="font-size:17px">Empat nada + nada netral</h2>' +
        '<p>Kontur nada digambarkan pada grafik di setiap kartu</p></div></div>' +
      '<div class="tone-grid stagger mb-24">' + toneCards + '</div>' +

      '<div class="tone-quiz mb-24" id="toneQuizBox"></div>' +

      '<div class="section-head"><div><h2 style="font-size:17px">Perbedaan pengucapan</h2>' +
        '<p>Kelompok suku kata yang paling sering membingungkan pemula</p></div></div>' +
      '<div class="grid-2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:14px">' + pairs + '</div>' +

      '<div class="card card-pad mt-24">' +
        '<h3 style="font-size:15px;margin-bottom:10px">Cara berlatih yang efektif</h3>' +
        '<div class="stack gap-8 small" style="color:var(--ink-700)">' +
          '<div>1. <b>Dengar dulu</b> — putar audio 2–3 kali sebelum mencoba menirukan.</div>' +
          '<div>2. <b>Rekam suaramu</b> — bandingkan dengan audio asli, fokus pada kontur nada.</div>' +
          '<div>3. <b>Ucapkan berlebihan</b> — awalnya buat nada lebih ekstrem agar otot terbiasa.</div>' +
          '<div>4. <b>Latih pasangan minimal</b> — mā/má/mǎ/mà, lalu tāng/táng/tǎng/tàng.</div>' +
          '<div>5. <b>Ulangi setiap hari</b> — 5 menit latihan nada lebih baik daripada 1 jam sekali sepekan.</div>' +
        '</div>' +
      '</div>';
    },
    after: function () {
      const box = document.getElementById('audioStatus');
      if (box) {
        const ok = hasChineseVoice();
        box.innerHTML = '<div class="row gap-12 wrap">' +
          '<div class="stat-ico ' + (ok ? '' : 'red') + '" style="width:38px;height:38px;flex-basis:38px;font-size:17px">' + (ok ? '🔊' : '🔇') + '</div>' +
          '<div class="grow" style="min-width:200px">' +
            '<b style="font-size:13.5px;display:block">' + (ok ? 'Audio Mandarin siap' : 'Audio Mandarin belum tersedia') + '</b>' +
            '<span class="small muted">' + (ok
              ? 'Suara Mandarin terdeteksi di browser ini. Klik 🔊 pada kata mana pun untuk mendengar pelafalannya.'
              : 'Browser ini belum memiliki paket suara Mandarin. Buka di Chrome/Edge, atau pasang paket suara Mandarin di Windows (Settings → Time & Language → Speech).') + '</span>' +
          '</div>' +
          (ok ? '' : '<button class="btn btn-ghost btn-sm" id="btnRetryVoice">Cek ulang</button>') +
        '</div>';
        const retry = document.getElementById('btnRetryVoice');
        if (retry) retry.addEventListener('click', function () {
          loadVoices();
          App.render();
          toast(hasChineseVoice() ? 'Suara Mandarin ditemukan!' : 'Masih belum ada suara Mandarin.', hasChineseVoice() ? 'gold' : 'err');
        });
      }
      startToneQuiz();
    }
  });

  function startToneQuiz() {
    const box = document.getElementById('toneQuizBox');
    if (!box) return;

    const group = pick(TONE_TRAINING);
    const target = pick(group.items);
    toneQuiz = { group: group, target: target, answered: false };

    box.innerHTML = '<h3>🎧 Latihan mengenali nada</h3>' +
      '<p>Dengarkan audio, lalu tentukan nada yang kamu dengar.</p>' +
      '<div class="row gap-12 mt-16 wrap">' +
        '<button class="audio-btn lg" data-speak="' + esc(target.hanzi) + '" aria-label="Putar audio">🔊</button>' +
        '<div><div class="tiny" style="color:#a9c9ba;letter-spacing:.1em;text-transform:uppercase;font-weight:700">Suku kata</div>' +
        '<div class="pinyin" style="font-size:22px;color:#fff">' + esc(group.syllable) + '</div></div>' +
      '</div>' +
      '<div class="tone-options" id="toneOptions">' +
        [1, 2, 3, 4].map(function (n) {
          return '<button class="tone-opt" data-tone="' + n + '">' +
            '<span class="n">Nada ' + n + '</span>' +
            '<span class="v">' + ['', '¯', '↗', '∨', '↘'][n] + '</span></button>';
        }).join('') +
      '</div>' +
      '<div id="toneFeedback"></div>';

    const opts = document.getElementById('toneOptions');
    opts.addEventListener('click', function (e) {
      const b = e.target.closest('[data-tone]');
      if (!b || toneQuiz.answered) return;
      toneQuiz.answered = true;

      const chosen = parseInt(b.getAttribute('data-tone'), 10);
      const correct = chosen === target.tone;

      state.tone.total += 1;
      if (correct) state.tone.correct += 1;
      save();

      opts.querySelectorAll('.tone-opt').forEach(function (o) {
        const n = parseInt(o.getAttribute('data-tone'), 10);
        o.disabled = true;
        if (n === target.tone) o.classList.add('correct');
        else if (n === chosen) o.classList.add('wrong');
      });

      const fb = document.getElementById('toneFeedback');
      fb.innerHTML = '<div class="tone-feedback">' +
        (correct ? '✅ <b>Tepat!</b> ' : '❌ <b>Belum tepat.</b> ') +
        esc(target.hanzi) + ' (' + esc(target.pinyin) + ') = ' + esc(target.id) +
        ' — nada ' + target.tone + '. ' +
        '<button class="btn btn-gold btn-sm" id="toneNext" style="margin-left:8px">Soal berikutnya →</button>' +
      '</div>';

      if (correct) {
        touchActivity();
        addPoints(2, 'Latihan nada benar');
      }

      document.getElementById('toneNext').addEventListener('click', startToneQuiz);
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    load();
    resetDailyIfNeeded();
    bindGlobal();
    initSidebar();
    updateChrome();
    if (!location.hash) location.hash = '#/dashboard';
    render();
  }

  /* ---------------- Public API ---------------- */
  return {
    get state() { return state; },
    set state(v) { state = v; },
    save: save,
    load: load,
    init: init,
    setSaveHook: function (fn) { saveHook = fn; },
    render: render,
    go: go,
    register: register,
    onRouteLeave: function (fn) {
      if (typeof fn === 'function') routeLeaveHooks.push(fn);
    },
    views: views,
    esc: esc,
    todayKey: todayKey,
    dayDiff: dayDiff,
    clamp: clamp,
    shuffle: shuffle,
    pick: pick,
    formatDate: formatDate,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    speak: speak,
    hasChineseVoice: hasChineseVoice,
    openStrokeOrder: openStrokeOrder,
    ring: ring,
    audioBtn: audioBtn,
    progressBar: progressBar,
    addPoints: addPoints,
    touchActivity: touchActivity,
    displayStreak: displayStreak,
    pushActivity: pushActivity,
    markLearned: markLearned,
    toggleFavorite: toggleFavorite,
    isFavorite: isFavorite,
    updateChrome: updateChrome,
    updateAccountUI: updateAccountUI,
    doLogout: doLogout,
    toggleSidebar: toggleSidebar,
    setSidebarHidden: setSidebarHidden,
    openSidebarDrawer: openSidebarDrawer,
    materialProgress: materialProgress,
    isUnlocked: isUnlocked,
    nextMaterial: nextMaterial,
    lastStudied: lastStudied,
    totalVocabCount: totalVocabCount,
    allMaterialVocab: allMaterialVocab,
    greeting: greeting,
    activeLevel: activeLevel,
    setActiveLevel: setActiveLevel,
    filterByLevel: filterByLevel,
    levelProgress: levelProgress,
    levelChipHtml: levelChipHtml,
    bindLevelChips: bindLevelChips
  };
})();

document.addEventListener('DOMContentLoaded', function () { App.init(); });
