/* =========================================================
   Mandarin Journey — Halaman Penerjemah Indonesia ⇄ Mandarin
   Deteksi bahasa otomatis + terjemahan otomatis saat mengetik.
   Dimuat setelah script.js, dictionary.js, dan translator.js
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;
  const MAX_LEN = 500;
  const HISTORY_KEY = 'mj-translator-history';
  const FAV_KEY = 'mj-dict-favorites';
  const HISTORY_LIMIT = 8;
  const AUTO_DELAY = 600;

  /* ---------------- State halaman ---------------- */
  let inputText = '';
  let phase = 'idle';           // idle | loading | error | done
  let result = null;            // { dir, source, mainText, ... }
  let errorMessage = '';
  let requestSeq = 0;
  let controller = null;
  let dictReady = false;
  let dictPromise = null;
  let pendingAuto = false;
  let lastOutput = '';
  let autoTimer = null;
  let composing = false;

  function detectDir(text) {
    if (typeof MJTranslate !== 'undefined' && typeof MJTranslate.detectDirection === 'function') {
      return MJTranslate.detectDirection(text);
    }
    const s = String(text || '');
    const hanzi = (s.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) || []).length;
    if (!hanzi) return 'id-zh';
    const latin = (s.match(/[A-Za-z]/g) || []).length;
    return hanzi >= latin ? 'zh-id' : 'id-zh';
  }

  /* ---------------- Riwayat & favorit ---------------- */
  function readHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const v = raw ? JSON.parse(raw) : [];
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function writeHistory(list) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, HISTORY_LIMIT))); } catch (e) { /* penuh */ }
  }
  function pushHistory(dirVal, input, output) {
    if (!input || !output) return;
    const list = readHistory().filter(function (h) {
      return !(h && h.input === input);
    });
    list.unshift({ dir: dirVal, input: input, output: output, ts: Date.now() });
    writeHistory(list);
  }

  function readFavs() {
    try {
      const v = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }
  function writeFavs(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list.slice(0, 200))); } catch (e) { /* penuh */ }
  }
  function isFav(word) { return readFavs().indexOf(word) !== -1; }
  function toggleFav(word) {
    const list = readFavs();
    const i = list.indexOf(word);
    if (i === -1) { list.unshift(word); writeFavs(list); return true; }
    list.splice(i, 1);
    writeFavs(list);
    return false;
  }

  /* ---------------- Kamus lokal ---------------- */
  function ensureDictReady() {
    if (dictReady) return Promise.resolve(true);
    if (!dictPromise) {
      dictPromise = MJTranslate.ensureLoaded().then(function () {
        dictReady = true;
        updateDictStatus();
        return true;
      }).catch(function (err) {
        dictPromise = null;
        updateDictStatus();
        throw err;
      });
    }
    return dictPromise;
  }

  function updateDictStatus() {
    const el = document.getElementById('trDictStatus');
    if (!el) return;
    if (dictReady) {
      const count = (window.MJ_DICTIONARY && window.MJ_DICTIONARY.length) || 0;
      el.textContent = 'Kamus lokal siap · ' + count.toLocaleString('id-ID') + ' entri';
    } else if (!dictPromise) {
      el.textContent = 'Kamus lokal belum dimuat';
    }
  }

  /* ---------------- Label arah ---------------- */
  function dirMeta(d) {
    return d === 'zh-id'
      ? { from: '中文 · Mandarin Sederhana', to: 'Bahasa Indonesia' }
      : { from: 'Bahasa Indonesia', to: '中文 · Mandarin Sederhana' };
  }

  /* ---------------- Markup ---------------- */
  function isDictionaryWord(text) {
    return /^[\u3400-\u4dbf\u4e00-\u9fff]{1,10}$/.test(String(text || ''));
  }

  function noteHtml(text) {
    return text ? '<p class="tr-note">' + esc(text) + '</p>' : '';
  }

  function sourceBadge(src) {
    if (src === 'online') return '<span class="badge blue">🌐 Online · MyMemory</span>';
    if (src === 'offline') return '<span class="badge gray">📚 Offline · kamus lokal</span>';
    if (src === 'phrase') return '<span class="badge gold">✨ Frasa pilihan</span>';
    return '<span class="badge">📖 Kamus lokal</span>';
  }

  function candidateCard(c) {
    const fav = isFav(c.simplified);
    const defs = String(c.definitions || '').split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    const shown = defs.slice(0, 2).join(' | ');
    return '<article class="tr-candidate">' +
      '<div class="tr-candidate-main">' +
        '<div class="tr-candidate-hz hanzi">' + esc(c.simplified) + '</div>' +
        '<div class="grow" style="min-width:0">' +
          '<div class="tr-candidate-py">' + esc(c.pinyin) + '</div>' +
          '<div class="tr-candidate-def">' + esc(shown) + '</div>' +
          '<div class="tiny muted">Cocok dengan arti: ' + esc(c.matchedGloss || '-') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tr-candidate-actions">' +
        '<button class="audio-btn sm" type="button" data-speak="' + esc(c.simplified) + '" aria-label="Putar pelafalan ' + esc(c.simplified) + '">🔊</button>' +
        '<button class="icon-btn tr-icon" type="button" data-stroke="' + esc(c.simplified) + '" data-stroke-pinyin="' + esc(c.pinyin) + '" data-stroke-meaning="' + esc(shown) + '" title="Urutan gores" aria-label="Urutan gores ' + esc(c.simplified) + '">✍️</button>' +
        '<button class="icon-btn tr-icon tr-fav' + (fav ? ' on' : '') + '" type="button" data-tr-fav="' + esc(c.simplified) + '" title="Simpan ke favorit kamus" aria-label="Simpan ke favorit kamus">' + (fav ? '★' : '☆') + '</button>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-goto="word/' + esc(encodeURIComponent(c.simplified)) + '">Detail</button>' +
      '</div>' +
    '</article>';
  }

  function tokenCard(t) {
    if (t.kind === 'punct') return '';
    if (t.nonHanzi) return '';
    if (t.isHanzi) {
      const gloss = t.gloss || '—';
      const pinyin = t.pinyin || '—';
      const hz = t.raw;
      return '<div class="tr-token">' +
        '<div class="tr-token-head">' +
          '<span class="hanzi tr-token-hz">' + esc(hz) + '</span>' +
          '<span class="tr-token-py">' + esc(pinyin) + '</span>' +
        '</div>' +
        '<div class="tr-token-gloss">' + esc(gloss) + '</div>' +
        '<div class="tr-token-actions">' +
          '<button class="audio-btn sm" type="button" data-speak="' + esc(hz) + '" aria-label="Putar pelafalan ' + esc(hz) + '">🔊</button>' +
          '<button class="icon-btn tr-icon" type="button" data-stroke="' + esc(hz) + '" data-stroke-pinyin="' + esc(pinyin) + '" data-stroke-meaning="' + esc(gloss) + '" title="Urutan gores" aria-label="Urutan gores ' + esc(hz) + '">✍️</button>' +
          (isDictionaryWord(hz)
            ? '<button class="btn btn-ghost btn-sm" type="button" data-goto="word/' + esc(encodeURIComponent(hz)) + '">Detail</button>'
            : '') +
        '</div>' +
      '</div>';
    }
    // Token hasil susunan offline Indonesia → Mandarin
    if (!t.zh) {
      return '<div class="tr-token tr-token-missed">' +
        '<div class="tr-token-head"><span class="tr-token-id">' + esc(t.id) + '</span></div>' +
        '<div class="tr-token-gloss">Belum ada padanan di kamus lokal</div>' +
      '</div>';
    }
    return '<div class="tr-token">' +
      '<div class="tr-token-head">' +
        '<span class="tr-token-id">' + esc(t.id) + '</span>' +
        '<span class="hanzi tr-token-hz sm">' + esc(t.zh) + '</span>' +
      '</div>' +
      (t.pinyin ? '<div class="tr-token-py">' + esc(t.pinyin) + '</div>' : '') +
      '<div class="tr-token-actions">' +
        '<button class="audio-btn sm" type="button" data-speak="' + esc(t.zh) + '" aria-label="Putar pelafalan ' + esc(t.zh) + '">🔊</button>' +
        '<button class="icon-btn tr-icon" type="button" data-stroke="' + esc(t.zh) + '" data-stroke-pinyin="' + esc(t.pinyin || '') + '" data-stroke-meaning="' + esc(t.id) + '" title="Urutan gores" aria-label="Urutan gores ' + esc(t.zh) + '">✍️</button>' +
      '</div>' +
    '</div>';
  }

  function resultMarkup() {
    if (phase === 'idle') {
      return '<div class="translator-placeholder"><span>译</span>' +
        '<p>Hasil terjemahan akan muncul di sini.<br>Ketik teks Indonesia atau Mandarin — bahasa dideteksi otomatis.</p></div>';
    }
    if (phase === 'loading') {
      return '<div class="translator-placeholder" role="status"><span class="tr-spinner" aria-hidden="true"></span>' +
        '<p>Menerjemahkan…</p></div>';
    }
    if (phase === 'error' || !result) {
      return '<div class="translator-error" role="alert"><b>Terjemahan gagal</b>' +
        '<span>' + esc(errorMessage || 'Terjadi kesalahan. Coba lagi.') + '</span></div>';
    }

    const r = result;
    const toZh = r.dir === 'id-zh';
    const meta = dirMeta(r.dir);
    let html = '<div class="translator-output">' +
      '<div class="translator-result-head">' +
        sourceBadge(r.source) +
        '<span class="tiny muted">' + esc(meta.from) + ' → ' + esc(meta.to) + '</span>' +
      '</div>';

    if (toZh) {
      html += '<div class="translator-hanzi" lang="zh-CN">' + esc(r.mainText) + '</div>';
      if (r.mainPinyin) html += '<div class="translator-pinyin">' + esc(r.mainPinyin) + '</div>';
    } else {
      html += '<div class="translator-main-id">' + esc(r.mainText || '—') + '</div>';
      if (r.mainPinyin) html += '<div class="translator-pinyin">' + esc(r.mainPinyin) + '</div>';
    }

    const mainIsWord = toZh && isDictionaryWord(r.mainText) && r.kind !== 'phrase';
    const speakText = toZh ? r.mainText : (r.sourceText || '');
    const canSpeak = /[\u3400-\u4dbf\u4e00-\u9fff]/.test(speakText);
    html += '<div class="translator-output-actions">' +
      '<button class="btn btn-ghost btn-sm" type="button" data-tr-copy="1">📋 Salin</button>' +
      (canSpeak
        ? '<button class="btn btn-ghost btn-sm" type="button" data-speak="' + esc(speakText) + '">🔊 Dengarkan</button>'
        : '') +
      (mainIsWord
        ? '<button class="btn btn-ghost btn-sm' + (isFav(r.mainText) ? ' tr-fav-on' : '') + '" type="button" data-tr-fav="' + esc(r.mainText) + '">' +
            (isFav(r.mainText) ? '★ Tersimpan' : '☆ Simpan') + '</button>' +
          '<button class="btn btn-ghost btn-sm" type="button" data-goto="word/' + esc(encodeURIComponent(r.mainText)) + '">📖 Buka di kamus</button>'
        : '') +
    '</div>';

    if (r.note) html += noteHtml(r.note);

    if (r.candidates && r.candidates.length) {
      html += '<div class="tr-section">' +
        '<div class="tr-section-title">Kamus lokal · ' + r.candidates.length + ' kemungkinan</div>' +
        '<div class="tr-candidate-list">' + r.candidates.map(candidateCard).join('') + '</div>' +
      '</div>';
    }

    if (r.tokens && r.tokens.length) {
      const cards = r.tokens.map(tokenCard).join('');
      if (cards) {
        html += '<div class="tr-section">' +
          '<div class="tr-section-title">Rincian kata</div>' +
          '<div class="tr-token-grid">' + cards + '</div>' +
        '</div>';
      }
    }

    html += '</div>';
    return html;
  }

  function renderHistoryHtml() {
    const history = readHistory();
    if (!history.length) {
      return '<p class="small muted">Belum ada riwayat. Terjemahan yang berhasil akan tersimpan otomatis di browser ini.</p>';
    }
    return '<div class="chip-row">' + history.map(function (h, i) {
      const d = h.dir === 'zh-id' ? '中→ID' : 'ID→中';
      return '<button class="chip tr-history-chip" type="button" data-tr-history="' + i + '" ' +
        'title="' + esc(h.output) + '">' +
        '<span class="tr-history-dir">' + d + '</span>' +
        '<span class="tr-history-text">' + esc(h.input) + '</span>' +
      '</button>';
    }).join('') + '</div>';
  }

  function updateHistoryUI() {
    const host = document.getElementById('trHistoryBody');
    if (host) host.innerHTML = renderHistoryHtml();
  }

  function updateAutoLabel() {
    const el = document.getElementById('trAutoLabel');
    if (!el) return;
    const text = inputText.trim();
    if (!text) {
      el.textContent = 'Indonesia ⇄ 中文';
      return;
    }
    el.textContent = detectDir(text) === 'zh-id'
      ? 'Terdeteksi: Mandarin → Indonesia'
      : 'Terdeteksi: Indonesia → Mandarin';
  }

  function updateInputUI() {
    const input = document.getElementById('trInput');
    const counter = document.getElementById('trCount');
    const clear = document.getElementById('trClear');
    if (input && input.value !== inputText) input.value = inputText;
    if (counter) counter.textContent = inputText.length + '/' + MAX_LEN;
    if (clear) clear.classList.toggle('hidden', !inputText);
    updateAutoLabel();
  }

  function updateResultUI() {
    const host = document.getElementById('trResult');
    if (host) host.innerHTML = resultMarkup();
    updateInputUI();
  }

  function cancelPending() {
    if (autoTimer) { window.clearTimeout(autoTimer); autoTimer = null; }
    if (controller) { controller.abort(); controller = null; }
    requestSeq += 1;
  }

  /* ---------------- Alur terjemahan ---------------- */
  function finish(seq, usedDir, payload) {
    if (seq !== requestSeq) return;
    payload.dir = usedDir;
    result = payload;
    phase = 'done';
    errorMessage = '';
    lastOutput = payload.mainText || '';
    pushHistory(usedDir, inputText.trim(), lastOutput);
    updateResultUI();
    updateHistoryUI();
  }

  function fail(seq, message) {
    if (seq !== requestSeq) return;
    result = null;
    phase = 'error';
    errorMessage = message;
    updateResultUI();
  }

  function translateNow(raw) {
    const text = String(raw != null ? raw : inputText).trim().slice(0, MAX_LEN);
    if (!text) {
      cancelPending();
      inputText = '';
      result = null;
      phase = 'idle';
      errorMessage = '';
      updateResultUI();
      return;
    }
    inputText = text;
    if (autoTimer) { window.clearTimeout(autoTimer); autoTimer = null; }
    cancelPending();
    controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const signal = controller ? controller.signal : undefined;
    const seq = requestSeq;
    const usedDir = detectDir(text);
    phase = 'loading';
    errorMessage = '';
    result = null;
    updateResultUI();
    ensureDictReady().catch(function () { /* ditangani per alur */ });

    if (usedDir === 'id-zh') runIdToZh(text, seq, signal, usedDir);
    else runZhToId(text, seq, signal, usedDir);
  }

  function scheduleTranslate() {
    if (autoTimer) { window.clearTimeout(autoTimer); autoTimer = null; }
    const text = inputText.trim();
    if (!text) {
      cancelPending();
      result = null;
      phase = 'idle';
      errorMessage = '';
      updateResultUI();
      return;
    }
    // Tampilkan status menerjemahkan segera; permintaan dikirim setelah jeda ketik.
    cancelPending();
    result = null;
    errorMessage = '';
    phase = 'loading';
    updateResultUI();
    autoTimer = window.setTimeout(function () {
      autoTimer = null;
      translateNow(inputText);
    }, AUTO_DELAY);
  }

  function isPlausibleIdToZh(text) {
    const out = String(text || '').trim();
    if (!out) return false;
    if (!/[\u3400-\u4dbf\u4e00-\u9fff]/.test(out)) return false;
    if (/翻译\s*从|印尼.*到.*中国|印度尼西亚.*到.*中国|翻译.{0,12}(印尼|中国)/.test(out)) return false;
    if (/^不我(?:想|要|会|能)/.test(out)) return false;
    return true;
  }

  function preferredIdToZh(text) {
    const q = MJTranslate.normalizeIndonesian(text);
    const preferred = {
      'saya mau makan': ['我想吃饭', 'wǒ xiǎng chī fàn'],
      'aku mau makan': ['我想吃饭', 'wǒ xiǎng chī fàn'],
      'saya ingin makan': ['我想吃饭', 'wǒ xiǎng chī fàn'],
      'aku ingin makan': ['我想吃饭', 'wǒ xiǎng chī fàn'],
      'saya mau minum': ['我想喝', 'wǒ xiǎng hē'],
      'aku mau minum': ['我想喝', 'wǒ xiǎng hē'],
      'saya ingin minum': ['我想喝', 'wǒ xiǎng hē'],
      'aku ingin minum': ['我想喝', 'wǒ xiǎng hē'],
      'saya mau makan nasi': ['我想吃米饭', 'wǒ xiǎng chī mǐ fàn'],
      'saya ingin makan nasi': ['我想吃米饭', 'wǒ xiǎng chī mǐ fàn']
    };
    return preferred[q] || null;
  }

  async function runIdToZh(text, seq, signal, usedDir) {
    const dateTime = MJTranslate.translateIdDateTime(text);
    if (dateTime) {
      finish(seq, usedDir, {
        kind: 'phrase', source: 'phrase', mainText: dateTime.zh, mainPinyin: dateTime.pinyin,
        tokens: [], note: 'Waktu dan tanggal diterjemahkan dengan format Mandarin.'
      });
      return;
    }

    const preferred = preferredIdToZh(text);
    if (preferred) {
      finish(seq, usedDir, {
        kind: 'phrase', source: 'phrase', mainText: preferred[0], mainPinyin: preferred[1],
        tokens: [], note: 'Frasa pilihan yang umum dipakai sehari-hari.'
      });
      return;
    }

    const phrase = MJTranslate.phraseById(text);
    if (phrase) {
      finish(seq, usedDir, {
        kind: 'phrase', source: 'phrase', mainText: phrase.zh, mainPinyin: phrase.py,
        tokens: [], note: 'Frasa pilihan yang umum dipakai sehari-hari.'
      });
      return;
    }

    let dictOk = true;
    try { await ensureDictReady(); } catch (e) { dictOk = false; }
    if (seq !== requestSeq) return;

    const normWords = MJTranslate.normalizeIndonesian(text).split(' ').filter(Boolean);
    if (normWords.length <= 2 && dictOk) {
      const candidates = MJTranslate.lookupIndonesian(text, 8);
      if (candidates.length) {
        finish(seq, usedDir, {
          kind: 'word', source: 'kamus',
          mainText: candidates[0].simplified, mainPinyin: candidates[0].pinyin,
          candidates: candidates, tokens: [],
          note: 'Pilih kandidat yang paling sesuai. Tombol ✍️ membuka urutan gores, ☆ menyimpan ke favorit kamus.'
        });
        return;
      }
    }

    let online = null;
    let onlineError = null;
    if (typeof fetch === 'function' && navigator.onLine !== false) {
      try {
        online = await MJTranslate.onlineTranslate(text, 'id', 'zh-CN', signal);
        if (!isPlausibleIdToZh(online)) {
          online = null;
          onlineError = new Error('hasil terjemahan online tidak wajar');
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        onlineError = err;
      }
    } else {
      onlineError = new Error('kamu sedang offline');
    }
    if (seq !== requestSeq) return;

    if (online) {
      online = MJTranslate.replaceDateTimesInTranslation(text, online);
      let tokens = [];
      let pinyin = '';
      if (dictOk) {
        tokens = MJTranslate.segmentChinese(online);
        pinyin = tokens.filter(function (t) { return t.isHanzi && t.pinyin; })
          .map(function (t) { return t.pinyin; }).join(' ');
      }
      finish(seq, usedDir, {
        kind: 'sentence', source: 'online', mainText: online, mainPinyin: pinyin,
        tokens: tokens,
        note: 'Kalimat diterjemahkan oleh layanan online MyMemory. Rincian kata di bawah berasal dari kamus lokal.'
      });
      return;
    }

    if (!dictOk) {
      fail(seq, 'Kamus lokal gagal dimuat dan layanan online tidak tersedia' +
        (onlineError ? ' (' + onlineError.message + ')' : '') + '. Periksa koneksi internet lalu coba lagi.');
      return;
    }

    const composed = MJTranslate.composeIdToZh(text);
    if (!composed.zh) {
      fail(seq, 'Belum ada padanan di kamus lokal' +
        (onlineError ? ' dan layanan online gagal: ' + onlineError.message : '') +
        '. Coba kata lain atau kalimat yang lebih sederhana.');
      return;
    }

    const missedNote = composed.missed.length
      ? ' Kata yang belum dikenali kamus: ' + composed.missed.join(', ') + '.'
      : '';
    finish(seq, usedDir, {
      kind: 'sentence', source: 'offline', mainText: composed.zh, mainPinyin: composed.pinyin,
      tokens: composed.tokens,
      note: 'Terjemahan online gagal (' + (onlineError ? onlineError.message : 'tidak tersedia') +
        '). Menampilkan susunan kata offline dari kamus lokal — periksa kembali urutan dan maknanya.' + missedNote
    });
  }

  async function runZhToId(text, seq, signal, usedDir) {
    let dictOk = true;
    try { await ensureDictReady(); } catch (e) { dictOk = false; }
    if (seq !== requestSeq) return;
    if (!dictOk) {
      fail(seq, 'Kamus lokal gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.');
      return;
    }

    const phrase = MJTranslate.phraseByZh(text);
    const local = MJTranslate.translateZhOffline(text);
    if (phrase) {
      finish(seq, usedDir, {
        kind: 'phrase', source: 'phrase', mainText: phrase.id, sourceText: text,
        tokens: local.tokens,
        note: 'Frasa pilihan yang umum dipakai sehari-hari. Klik 🔊 untuk mendengar pelafalan Mandarin.'
      });
      return;
    }

    const hanziCount = (text.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) || []).length;
    const wordTokens = local.tokens.filter(function (t) { return t.isHanzi; });
    const pinyin = wordTokens.map(function (t) { return t.pinyin; }).filter(Boolean).join(' ');

    if (hanziCount > 0 && wordTokens.length <= 1) {
      if (!local.text) {
        fail(seq, 'Karakter ini belum ada di kamus lokal. Coba karakter lain.');
        return;
      }
      finish(seq, usedDir, {
        kind: 'word', source: 'kamus', mainText: local.text, mainPinyin: pinyin, sourceText: text,
        tokens: local.tokens,
        note: 'Arti dari kamus lokal (CC-CIDICT). Tombol ✍️ membuka urutan gores.'
      });
      return;
    }

    let online = null;
    let onlineError = null;
    if (typeof fetch === 'function' && navigator.onLine !== false) {
      try {
        online = await MJTranslate.onlineTranslate(text, 'zh-CN', 'id', signal);
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        onlineError = err;
      }
    } else {
      onlineError = new Error('kamu sedang offline');
    }
    if (seq !== requestSeq) return;

    if (online) {
      finish(seq, usedDir, {
        kind: 'sentence', source: 'online', mainText: online, mainPinyin: pinyin, sourceText: text,
        tokens: local.tokens,
        note: 'Kalimat diterjemahkan oleh layanan online MyMemory. Rincian kata di bawah berasal dari kamus lokal.'
      });
      return;
    }

    if (!local.text) {
      fail(seq, 'Belum ada padanan di kamus lokal' +
        (onlineError ? ' dan layanan online gagal: ' + onlineError.message : '') + '.');
      return;
    }

    finish(seq, usedDir, {
      kind: 'sentence', source: 'offline', mainText: local.text, mainPinyin: pinyin, sourceText: text,
      tokens: local.tokens,
      note: 'Terjemahan online gagal (' + (onlineError ? onlineError.message : 'tidak tersedia') +
        '). Menampilkan arti kata per kata dari kamus lokal — periksa kembali susunan kalimatnya.'
    });
  }

  /* ---------------- Salin ---------------- */
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        const ok = document.execCommand('copy');
        ta.remove();
        if (ok) resolve(); else reject(new Error('copy gagal'));
      } catch (e) { reject(e); }
    });
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  /* ---------------- Halaman ---------------- */
  App.register('translate', {
    title: 'Penerjemah',
    subtitle: 'Deteksi bahasa otomatis dan terjemahan langsung saat mengetik',
    render: function () {
      const examples = ['Apa kabar?', 'Saya ingin makan nasi', 'Terima kasih', '你好', '我想吃饭', '今天天气很好'];
      const exampleChips = examples.map(function (ex) {
        return '<button class="chip" type="button" data-tr-example="' + esc(ex) + '">' + esc(ex) + '</button>';
      }).join('');

      return '' +
      '<div class="page-head">' +
        '<h2>Penerjemah Indonesia ⇄ Mandarin</h2>' +
        '<p>Ketik atau tempel teks Indonesia maupun Mandarin — bahasa sumber dideteksi otomatis dan terjemahan muncul tanpa perlu menekan tombol. Kata dan frasa memakai kamus lokal 125.000+ entri; kalimat memakai layanan online dengan cadangan susunan kata offline.</p>' +
      '</div>' +

      '<section class="translator-card card card-pad">' +
        '<div class="translator-dir">' +
          '<div class="translator-auto">' +
            '<span class="tr-auto-dot" aria-hidden="true">✨</span>' +
            '<span class="tr-auto-title">Deteksi otomatis</span>' +
            '<span class="tr-auto-label" id="trAutoLabel">Indonesia ⇄ 中文</span>' +
          '</div>' +
          '<span class="tiny muted">Terjemahan berjalan otomatis saat mengetik</span>' +
        '</div>' +

        '<div class="translator-columns">' +
          '<div class="translator-input-wrap">' +
            '<label class="translator-label" for="trInput">Teks sumber</label>' +
            '<textarea id="trInput" class="translator-input" maxlength="' + MAX_LEN + '" ' +
              'placeholder="Ketik teks Indonesia atau Mandarin (Hanzi) di sini…" aria-describedby="trCount"></textarea>' +
            '<div class="translator-input-footer">' +
              '<span id="trCount">0/' + MAX_LEN + '</span>' +
              '<button class="btn btn-ghost btn-sm hidden" type="button" id="trClear">Hapus</button>' +
            '</div>' +
            '<div class="translator-examples">' +
              '<span class="tiny muted">Coba contoh:</span>' +
              '<div class="chip-row">' + exampleChips + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="translator-result-wrap">' +
            '<div class="translator-label">Hasil terjemahan</div>' +
            '<div id="trResult" class="translator-result" aria-live="polite">' + resultMarkup() + '</div>' +
          '</div>' +
        '</div>' +

        '<p class="translator-privacy">Kata tunggal dan frasa diproses offline dari kamus lokal. Kalimat dikirim ke layanan online MyMemory (butuh internet); bila gagal, terjemahan disusun offline dari kamus. Hindari memasukkan data pribadi ke layanan online.</p>' +
        '<p class="translator-privacy" id="trDictStatus">Memuat kamus lokal…</p>' +
      '</section>' +

      '<section class="card card-pad mt-16">' +
        '<div class="section-head" style="margin-bottom:12px">' +
          '<div><h3 style="font-size:15px">Riwayat terjemahan</h3>' +
          '<p class="tiny muted">' + HISTORY_LIMIT + ' terjemahan terakhir tersimpan di browser ini</p></div>' +
          '<button class="btn btn-ghost btn-sm" type="button" id="trHistoryClear">Bersihkan</button>' +
        '</div>' +
        '<div id="trHistoryBody">' + renderHistoryHtml() + '</div>' +
      '</section>';
    },

    after: function () {
      const input = document.getElementById('trInput');
      const resultHost = document.getElementById('trResult');
      const historyCard = document.getElementById('trHistoryBody');
      if (!input || !resultHost) return;

      input.value = inputText;
      updateInputUI();
      updateResultUI();
      updateDictStatus();
      ensureDictReady().catch(function () { /* status ditangani */ });

      /* Komposisi IME (mengetik Hanzi dengan pinyin): tunda sampai selesai memilih karakter. */
      input.addEventListener('compositionstart', function () { composing = true; });
      input.addEventListener('compositionend', function () {
        composing = false;
        inputText = input.value;
        scheduleTranslate();
      });

      /* Input teks → terjemahkan otomatis setelah jeda ketik */
      input.addEventListener('input', function () {
        inputText = input.value;
        if (composing) {
          updateInputUI();
          return;
        }
        scheduleTranslate();
      });

      input.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          translateNow(input.value);
        }
      });

      /* Hapus input */
      const clearBtn = document.getElementById('trClear');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          cancelPending();
          inputText = '';
          result = null;
          phase = 'idle';
          errorMessage = '';
          input.value = '';
          input.focus();
          updateResultUI();
        });
      }

      /* Contoh cepat */
      document.querySelectorAll('[data-tr-example]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const text = btn.getAttribute('data-tr-example') || '';
          input.value = text;
          inputText = text;
          translateNow(text);
        });
      });

      /* Salin & favorit di dalam hasil */
      resultHost.addEventListener('click', function (e) {
        const copyBtn = e.target.closest('[data-tr-copy]');
        if (copyBtn) {
          if (!lastOutput) return;
          copyToClipboard(lastOutput).then(function () {
            App.toast('Terjemahan disalin');
          }).catch(function () {
            App.toast('Tidak dapat menyalin. Pilih teks secara manual.', 'err');
          });
          return;
        }
        const favBtn = e.target.closest('[data-tr-fav]');
        if (favBtn) {
          const word = favBtn.getAttribute('data-tr-fav');
          const on = toggleFav(word);
          favBtn.classList.toggle('on', on);
          if (favBtn.classList.contains('btn')) {
            favBtn.classList.toggle('tr-fav-on', on);
            favBtn.textContent = on ? '★ Tersimpan' : '☆ Simpan';
          } else {
            favBtn.textContent = on ? '★' : '☆';
          }
          App.toast(on ? 'Ditambahkan ke favorit kamus' : 'Dihapus dari favorit kamus', on ? 'gold' : '');
        }
      });

      /* Riwayat */
      if (historyCard) {
        historyCard.addEventListener('click', function (e) {
          const chip = e.target.closest('[data-tr-history]');
          if (!chip) return;
          const idx = parseInt(chip.getAttribute('data-tr-history'), 10);
          const entry = readHistory()[idx];
          if (!entry) return;
          inputText = entry.input || '';
          result = null;
          phase = 'idle';
          errorMessage = '';
          pendingAuto = true;
          App.render();
        });
      }
      const historyClear = document.getElementById('trHistoryClear');
      if (historyClear) {
        historyClear.addEventListener('click', function () {
          if (!readHistory().length) { App.toast('Riwayat sudah kosong'); return; }
          writeHistory([]);
          updateHistoryUI();
          App.toast('Riwayat terjemahan dibersihkan');
        });
      }

      if (pendingAuto && inputText.trim()) {
        pendingAuto = false;
        translateNow(inputText);
      }
    }
  });
})();
