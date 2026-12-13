/* =========================================================
   Mandarin Journey — Halaman Kamus & Hanzi Explorer
   Dimuat setelah script.js dan dictionary.js
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;

  /* ---------------- Penyimpanan lokal ---------------- */
  const HISTORY_KEY = 'mj-dict-history';
  const FAV_KEY = 'mj-dict-favorites';
  const HANZI_FAV_KEY = 'mj-hanzi-favorites';
  const HANZI_HISTORY_KEY = 'mj-hanzi-history';

  function readList(key) {
    try {
      const raw = localStorage.getItem(key);
      const v = raw ? JSON.parse(raw) : [];
      return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
  }

  function writeList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list.slice(0, 200))); } catch (e) { /* penuh */ }
  }

  function pushHistory(key, value) {
    const list = readList(key).filter(function (x) { return x !== value; });
    list.unshift(value);
    writeList(key, list);
  }

  function toggleInList(key, value) {
    const list = readList(key);
    const i = list.indexOf(value);
    if (i === -1) { list.unshift(value); writeList(key, list); return true; }
    list.splice(i, 1);
    writeList(key, list);
    return false;
  }

  function inList(key, value) {
    return readList(key).indexOf(value) !== -1;
  }

  /* ---------------- Util ---------------- */
  const NATURE_LABEL = {
    n: 'kata benda', v: 'kata kerja', a: 'kata sifat', d: 'kata keterangan',
    r: 'kata ganti', p: 'preposisi', c: 'konjungsi', m: 'bilangan',
    q: 'kata bantu bilangan', t: 'kata waktu', f: 'kata arah', u: 'partikel',
    nz: 'nama diri', vl: 'frasa', vn: 'kata kerja-benda', nr: 'nama orang',
    ns: 'nama tempat', nt: 'nama organisasi', i: 'idiom', l: 'ungkapan',
    z: 'morfem', e: 'interjeksi', o: 'onomatope', y: 'partikel akhir'
  };

  function natureLabel(nature) {
    if (!nature) return '';
    return String(nature).split(/[;,]/).map(function (n) {
      const k = n.trim();
      return NATURE_LABEL[k] || k;
    }).filter(Boolean).join(', ');
  }

  function audioBtn(text, cls) {
    return '<button class="audio-btn ' + (cls || '') + '" data-speak="' + esc(text) + '" ' +
      'aria-label="Putar pelafalan ' + esc(text) + '" title="Putar pelafalan">🔊</button>';
  }

  function highlight(text, query) {
    const safe = esc(text);
    const q = String(query || '').trim();
    if (!q) return safe;
    try {
      const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      return safe.replace(re, '<mark>$1</mark>');
    } catch (e) { return safe; }
  }

  /* =========================================================
     VIEW: Kamus Mandarin
     ========================================================= */
  let dictState = { q: '', page: 1, perPage: 20, results: [], total: 0, mode: '' };
  let searchTimer = null;

  function resultCard(entry, query) {
    const fav = inList(FAV_KEY, entry.simplified);
    const nature = natureLabel(entry.nature);
    return '<article class="dict-card" data-dict-entry="' + esc(entry.simplified) + '">' +
      '<div class="dict-main">' +
        '<div class="dict-hanzi">' + highlight(entry.simplified, query) + '</div>' +
        '<div class="dict-body">' +
          '<div class="dict-pinyin">' + esc(entry.pinyin) + '</div>' +
          (entry.traditional && entry.traditional !== entry.simplified
            ? '<div class="dict-trad">Tradisional: ' + esc(entry.traditional) + '</div>' : '') +
          '<div class="dict-def">' + highlight(entry.definitions, query) + '</div>' +
          (nature ? '<div class="dict-nature">' + esc(nature) + '</div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="dict-actions">' +
        audioBtn(entry.simplified) +
        '<button class="icon-btn dict-stroke" data-stroke="' + esc(entry.simplified) + '" ' +
          'data-stroke-pinyin="' + esc(entry.pinyin) + '" data-stroke-meaning="' + esc(entry.definitions) + '" ' +
          'title="Urutan gores" aria-label="Urutan gores ' + esc(entry.simplified) + '">✍️</button>' +
        '<button class="icon-btn dict-fav' + (fav ? ' on' : '') + '" data-dict-fav="' + esc(entry.simplified) + '" ' +
          'title="Favorit" aria-label="Favorit">' + (fav ? '★' : '☆') + '</button>' +
        '<button class="btn btn-ghost btn-sm" data-dict-detail="' + esc(entry.simplified) + '">Detail</button>' +
      '</div>' +
    '</article>';
  }

  function renderDictResults() {
    const host = document.getElementById('dictResults');
    if (!host) return;
    const q = dictState.q;

    if (!q) {
      const history = readList(HISTORY_KEY).slice(0, 8);
      const favs = readList(FAV_KEY).slice(0, 8);
      host.innerHTML =
        (history.length
          ? '<div class="dict-block"><h3>Riwayat pencarian</h3><div class="chip-row">' +
            history.map(function (h) {
              return '<button class="chip" data-dict-query="' + esc(h) + '">' + esc(h) + '</button>';
            }).join('') + '</div></div>'
          : '') +
        (favs.length
          ? '<div class="dict-block"><h3>Favorit</h3><div class="chip-row">' +
            favs.map(function (f) {
              return '<button class="chip" data-dict-detail="' + esc(f) + '">' + esc(f) + '</button>';
            }).join('') + '</div></div>'
          : '') +
        '<div class="dict-empty">' +
          '<div class="dict-empty-ico">📖</div>' +
          '<h3>Mulai mencari kosakata</h3>' +
          '<p>Ketik Hanzi, pinyin (dengan atau tanpa nada), atau arti bahasa Indonesia.</p>' +
          '<div class="chip-row center">' +
            ['你好', '学习', '漂亮', '朋友', '爱', '河流'].map(function (w) {
              return '<button class="chip" data-dict-query="' + w + '">' + w + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
      return;
    }

    if (!dictState.results.length) {
      host.innerHTML = '<div class="dict-empty">' +
        '<div class="dict-empty-ico">🔍</div>' +
        '<h3>Tidak ada hasil untuk "' + esc(q) + '"</h3>' +
        '<p>Coba ejaan lain, pinyin tanpa nada, atau kata kunci bahasa Indonesia yang lebih pendek.</p>' +
      '</div>';
      return;
    }

    const shown = dictState.results.slice(0, dictState.page * dictState.perPage);
    const hasMore = shown.length < dictState.results.length;

    host.innerHTML =
      '<div class="dict-meta">' +
        '<span>' + dictState.total + ' hasil untuk <b>' + esc(q) + '</b></span>' +
        '<span class="badge gray">' + esc(dictState.mode) + '</span>' +
      '</div>' +
      '<div class="dict-list">' + shown.map(function (e) { return resultCard(e, q); }).join('') + '</div>' +
      (hasMore
        ? '<div class="center mt-16"><button class="btn btn-ghost" id="dictMore">Muat lebih banyak (' +
          (dictState.results.length - shown.length) + ' lagi)</button></div>'
        : '');
  }

  function runSearch(q) {
    dictState.q = q;
    dictState.page = 1;
    if (!q) {
      dictState.results = [];
      dictState.total = 0;
      dictState.mode = '';
      renderDictResults();
      return;
    }
    const res = MJDict.search(q, { limit: 200 });
    dictState.results = res.results;
    dictState.total = res.total;
    dictState.mode = res.mode;
    pushHistory(HISTORY_KEY, q);
    renderDictResults();
  }

  App.register('dictionary', {
    title: 'Kamus Mandarin',
    subtitle: 'Cari ratusan ribu kosakata Mandarin-Indonesia',
    render: function () {
      return '<div class="page-head">' +
        '<h2>Kamus Mandarin</h2>' +
        '<p id="dictMeta">Memuat basis data kamus…</p>' +
      '</div>' +
      '<div class="dict-search">' +
        '<input id="dictInput" type="search" placeholder="Cari Hanzi, pinyin, atau arti Indonesia…" ' +
          'autocomplete="off" spellcheck="false" aria-label="Cari kosakata" disabled>' +
        '<button class="search-clear hidden" id="dictClear" aria-label="Hapus">✕</button>' +
      '</div>' +
      '<div id="dictResults"><div class="dict-empty"><div class="dict-empty-ico">⏳</div>' +
        '<h3>Memuat kamus…</h3><p>Menyiapkan 125.000+ entri. Sekali saja, lalu tersimpan di cache browser.</p></div></div>';
    },
    after: function () {
      const input = document.getElementById('dictInput');
      const clear = document.getElementById('dictClear');
      const host = document.getElementById('dictResults');
      if (!input || !host) return;

      MJDict.ensureLoaded().then(function () {
        const meta = MJDict.meta.dictionary || {};
        const metaEl = document.getElementById('dictMeta');
        if (metaEl) {
          const count = meta.entryCount || MJDict.stats().entries || 0;
          metaEl.innerHTML = count.toLocaleString('id-ID') + ' entri dari ' +
            '<a href="' + esc(meta.url || 'https://cidict.org') + '" target="_blank" rel="noopener">' +
            esc(meta.source || 'CC-CIDICT') + '</a> · lisensi ' + esc(meta.license || 'CC BY-SA 4.0');
        }
        input.disabled = false;
        renderDictResults();
      }).catch(function () {
        host.innerHTML = '<div class="dict-empty"><div class="dict-empty-ico">⚠️</div>' +
          '<h3>Gagal memuat kamus</h3><p>Periksa koneksi internet lalu muat ulang halaman.</p></div>';
      });

      input.addEventListener('input', function () {
        const v = input.value;
        if (clear) clear.classList.toggle('hidden', !v);
        if (searchTimer) clearTimeout(searchTimer);
        searchTimer = setTimeout(function () { runSearch(v.trim()); }, 220);
      });

      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          if (searchTimer) clearTimeout(searchTimer);
          runSearch(input.value.trim());
        }
      });

      if (clear) {
        clear.addEventListener('click', function () {
          input.value = '';
          clear.classList.add('hidden');
          runSearch('');
          input.focus();
        });
      }

      host.addEventListener('click', function (e) {
        const q = e.target.closest('[data-dict-query]');
        if (q) {
          const val = q.getAttribute('data-dict-query');
          input.value = val;
          if (clear) clear.classList.remove('hidden');
          runSearch(val);
          return;
        }

        const fav = e.target.closest('[data-dict-fav]');
        if (fav) {
          const word = fav.getAttribute('data-dict-fav');
          const on = toggleInList(FAV_KEY, word);
          fav.classList.toggle('on', on);
          fav.textContent = on ? '★' : '☆';
          App.toast(on ? 'Ditambahkan ke favorit kamus' : 'Dihapus dari favorit', on ? 'gold' : '');
          return;
        }

        const detail = e.target.closest('[data-dict-detail]');
        if (detail) {
          App.go('word/' + encodeURIComponent(detail.getAttribute('data-dict-detail')));
          return;
        }

        if (e.target.id === 'dictMore') {
          dictState.page += 1;
          renderDictResults();
        }
      });
    }
  });

  /* =========================================================
     VIEW: Detail Kosakata
     ========================================================= */
  App.register('word', {
    title: 'Detail Kosakata',
    subtitle: 'Hanzi, pinyin, arti, dan struktur karakter',
    render: function (param) {
      return '<div id="wordHost"><div class="dict-empty"><div class="dict-empty-ico">⏳</div>' +
        '<h3>Memuat…</h3></div></div>';
    },
    after: function (param) {
      const host = document.getElementById('wordHost');
      if (!host) return;
      MJDict.ensureLoaded().then(function () {
        host.innerHTML = renderWordDetail(param);
        bindWordFav();
      }).catch(function () {
        host.innerHTML = '<div class="dict-empty"><div class="dict-empty-ico">⚠️</div>' +
          '<h3>Gagal memuat data</h3><p>Periksa koneksi lalu muat ulang.</p></div>';
      });
    }
  });

  function bindWordFav() {
    const host = document.getElementById('app');
    if (!host || host.dataset.wordFavBound) return;
    host.dataset.wordFavBound = '1';
    host.addEventListener('click', function (e) {
      const fav = e.target.closest('[data-dict-fav]');
      if (fav) {
        const word = fav.getAttribute('data-dict-fav');
        const on = toggleInList(FAV_KEY, word);
        fav.classList.toggle('btn-gold', on);
        fav.classList.toggle('btn-ghost', !on);
        fav.textContent = on ? '★ Favorit' : '☆ Favorit';
        App.toast(on ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit', on ? 'gold' : '');
      }
    });
  }

  function renderWordDetail(param) {
      const word = decodeURIComponent(param || '');
      const entry = MJDict.getEntry(word);
      if (!entry) {
        return '<div class="dict-empty"><div class="dict-empty-ico">🔍</div>' +
          '<h3>Kosakata tidak ditemukan</h3>' +
          '<p>Kata "' + esc(word) + '" tidak ada dalam kamus.</p>' +
          '<button class="btn btn-primary" data-goto="dictionary">Kembali ke kamus</button></div>';
      }

      pushHistory(HISTORY_KEY, entry.simplified);
      const fav = inList(FAV_KEY, entry.simplified);
      const chars = MJDict.breakdown(entry.simplified);
      const nature = natureLabel(entry.nature);

      const charCards = chars.map(function (c) {
        return '<button class="char-chip" data-char-detail="' + esc(c.character) + '">' +
          '<span class="char-chip-hz">' + esc(c.character) + '</span>' +
          '<span class="char-chip-py">' + esc(c.pinyin || '—') + '</span>' +
          '<span class="char-chip-def">' + esc(c.meaningId || c.definition || '—') + '</span>' +
          (c.radical ? '<span class="char-chip-rad">' + esc(c.radical) +
            (c.radicalMeaning ? ' · ' + esc(c.radicalMeaning) : '') + '</span>' : '') +
        '</button>';
      }).join('');

      return '<div class="word-detail">' +
        '<div class="word-hero card">' +
          '<div class="word-hero-main">' +
            '<div class="word-hanzi">' + esc(entry.simplified) + '</div>' +
            '<div class="word-pinyin">' + esc(entry.pinyin) + '</div>' +
            (entry.traditional !== entry.simplified
              ? '<div class="word-trad">Tradisional: ' + esc(entry.traditional) + '</div>' : '') +
            '<div class="word-def">' + esc(entry.definitions) + '</div>' +
            (nature ? '<div class="badge gray">' + esc(nature) + '</div>' : '') +
          '</div>' +
          '<div class="word-hero-actions">' +
            audioBtn(entry.simplified, 'lg') +
            '<button class="btn btn-ghost btn-sm" data-stroke="' + esc(entry.simplified) + '" ' +
              'data-stroke-pinyin="' + esc(entry.pinyin) + '" data-stroke-meaning="' + esc(entry.definitions) + '">' +
              '✍️ Urutan gores</button>' +
            '<button class="btn ' + (fav ? 'btn-gold' : 'btn-ghost') + ' btn-sm" data-dict-fav="' +
              esc(entry.simplified) + '">' + (fav ? '★ Favorit' : '☆ Favorit') + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="card card-pad mt-16">' +
          '<h3 style="font-size:15px;margin-bottom:4px">Karakter pembentuk</h3>' +
          '<p class="small muted mb-16">Klik karakter untuk melihat radikal dan komponennya.</p>' +
          '<div class="char-chip-row">' + charCards + '</div>' +
        '</div>' +

        '<div class="card card-pad mt-16">' +
          '<h3 style="font-size:15px;margin-bottom:12px">Kosakata lain dengan karakter ini</h3>' +
          '<div class="chip-row">' +
            chars.map(function (c) {
              return MJDict.wordsWithCharacter(c.character, 8).map(function (w) {
                if (w.simplified === entry.simplified) return '';
                return '<button class="chip" data-dict-detail="' + esc(w.simplified) + '">' +
                  esc(w.simplified) + ' <span class="muted">' + esc(w.pinyin) + '</span></button>';
              }).join('');
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="row gap-8 mt-16 wrap">' +
          '<button class="btn btn-ghost btn-sm" data-goto="dictionary">← Kamus</button>' +
          '<button class="btn btn-ghost btn-sm" data-char-detail="' + esc(entry.simplified.charAt(0)) + '">' +
            'Pelajari Karakter</button>' +
        '</div>' +
      '</div>';
  }

  /* =========================================================
     VIEW: Character Breakdown
     ========================================================= */
  App.register('character', {
    title: 'Character Breakdown',
    subtitle: 'Radikal, komponen, dan struktur karakter',
    render: function (param) {
      return '<div id="charHost"><div class="dict-empty"><div class="dict-empty-ico">⏳</div>' +
        '<h3>Memuat…</h3></div></div>';
    },
    after: function (param) {
      const host = document.getElementById('charHost');
      if (!host) return;
      MJDict.ensureLoaded().then(function () {
        host.innerHTML = renderCharacterDetail(param);
        bindHanziFav();
      }).catch(function () {
        host.innerHTML = '<div class="dict-empty"><div class="dict-empty-ico">⚠️</div>' +
          '<h3>Gagal memuat data</h3><p>Periksa koneksi lalu muat ulang.</p></div>';
      });
    }
  });

  function bindHanziFav() {
    const host = document.getElementById('app');
    if (!host || host.dataset.hanziFavBound) return;
    host.dataset.hanziFavBound = '1';
    host.addEventListener('click', function (e) {
      const fav = e.target.closest('[data-hanzi-fav]');
      if (fav) {
        const ch = fav.getAttribute('data-hanzi-fav');
        const on = toggleInList(HANZI_FAV_KEY, ch);
        fav.classList.toggle('btn-gold', on);
        fav.classList.toggle('btn-ghost', !on);
        fav.textContent = on ? '★ Tersimpan' : '☆ Simpan';
        App.toast(on ? 'Karakter disimpan' : 'Karakter dihapus', on ? 'gold' : '');
      }
    });
  }

  function renderCharacterDetail(param) {
      const ch = decodeURIComponent(param || '').charAt(0);
      if (!ch) {
        return '<div class="dict-empty"><div class="dict-empty-ico">🀄</div>' +
          '<h3>Cari karakter</h3><p>Masukkan satu karakter Mandarin untuk dianalisis.</p>' +
          '<div class="dict-search"><input id="charInput" type="text" maxlength="1" placeholder="Contoh: 河"></div></div>';
      }

      const info = MJDict.getCharacter(ch);
      const rad = info ? MJDict.getRadical(info.radical) : null;
      pushHistory(HANZI_HISTORY_KEY, ch);

      if (!info) {
        return '<div class="dict-empty"><div class="dict-empty-ico">❓</div>' +
          '<h3>Data karakter tidak tersedia</h3>' +
          '<p>Karakter "' + esc(ch) + '" belum ada dalam basis data Make Me a Hanzi.</p>' +
          '<button class="btn btn-primary" data-goto="hanzi">Kembali</button></div>';
      }

      const fav = inList(HANZI_FAV_KEY, ch);
      const entry = MJDict.getEntry(ch);
      const meaningId = entry ? entry.definitions : '';
      const comps = [...(info.components || '')].map(function (c) {
        const ci = MJDict.getCharacter(c);
        const cr = ci ? MJDict.getRadical(ci.radical) : null;
        const ce = MJDict.getEntry(c);
        const role = c === info.semantic ? 'semantik'
          : c === info.phonetic ? 'fonetik' : '';
        return '<button class="comp-chip" data-char-detail="' + esc(c) + '">' +
          '<span class="comp-hz">' + esc(c) + '</span>' +
          '<span class="comp-def">' + esc(ce ? ce.definitions : (ci ? ci.definition : '—')) + '</span>' +
          (role ? '<span class="comp-role">' + role + '</span>' : '') +
          (cr ? '<span class="comp-rad">radikal ' + esc(cr.radical) + ' · ' + esc(cr.meaning) + '</span>' : '') +
        '</button>';
      }).join('');

      const etyLabel = {
        pictophonetic: 'piktografik-fonetik (形声)',
        ideographic: 'ideografik (会意)',
        pictographic: 'piktografik (象形)',
        indicative: 'indikatif (指事)'
      }[info.etymologyType] || info.etymologyType;

      const words = MJDict.wordsWithCharacter(ch, 12);

      return '<div class="char-detail">' +
        '<div class="char-hero card">' +
          '<div class="char-hero-glyph">' + esc(ch) + '</div>' +
          '<div class="char-hero-info">' +
            '<div class="char-hero-pinyin">' + esc(info.pinyin || '—') + '</div>' +
            '<div class="char-hero-def">' + esc(meaningId || info.definition || 'Definisi belum tersedia') + '</div>' +
            (meaningId && info.definition
              ? '<div class="tiny muted">Arti harfiah: ' + esc(info.definition) + '</div>' : '') +
            (rad ? '<div class="badge">Radikal ' + rad.number + ' · ' + esc(rad.radical) +
              ' · ' + esc(rad.meaning) + '</div>' : '') +
            '<div class="row gap-8 mt-16 wrap">' +
              audioBtn(ch) +
              '<button class="btn btn-ghost btn-sm" data-stroke="' + esc(ch) + '" ' +
                'data-stroke-pinyin="' + esc(info.pinyin) + '" data-stroke-meaning="' + esc(info.definition) + '">' +
                '✍️ Urutan gores</button>' +
              '<button class="btn ' + (fav ? 'btn-gold' : 'btn-ghost') + ' btn-sm" data-hanzi-fav="' + esc(ch) + '">' +
                (fav ? '★ Tersimpan' : '☆ Simpan') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card card-pad mt-16">' +
          '<h3 style="font-size:15px;margin-bottom:4px">Komponen pembentuk</h3>' +
          '<p class="small muted mb-16">Dekomposisi: <code>' + esc(info.decomposition || '—') + '</code>' +
            (etyLabel ? ' · ' + esc(etyLabel) : '') + '</p>' +
          (comps ? '<div class="comp-row">' + comps + '</div>'
                 : '<p class="small muted">Data komponen tidak tersedia untuk karakter ini.</p>') +
          (info.semantic || info.phonetic
            ? '<div class="ety-note mt-16">' +
                (info.semantic ? '<div><b>Komponen semantik:</b> ' + esc(info.semantic) +
                  (info.etymologyHint ? ' — memberi petunjuk makna "' + esc(info.etymologyHint) + '"' : '') + '</div>' : '') +
                (info.phonetic ? '<div><b>Komponen fonetik:</b> ' + esc(info.phonetic) +
                  ' — memberi petunjuk bunyi</div>' : '') +
              '</div>'
            : '') +
        '</div>' +

        (rad
          ? '<div class="card card-pad mt-16">' +
              '<h3 style="font-size:15px;margin-bottom:12px">Tentang radikal ' + esc(rad.radical) + '</h3>' +
              '<div class="rad-info-grid">' +
                '<div><span class="tiny muted">Nomor</span><b>' + rad.number + '</b></div>' +
                '<div><span class="tiny muted">Pinyin</span><b>' + esc(rad.pinyin) + '</b></div>' +
                '<div><span class="tiny muted">Arti</span><b>' + esc(rad.meaning) + '</b></div>' +
                '<div><span class="tiny muted">Goresan</span><b>' + rad.strokes + '</b></div>' +
                '<div><span class="tiny muted">Varian</span><b>' + esc(rad.variants.join(' ') || '—') + '</b></div>' +
                '<div><span class="tiny muted">Kategori</span><b>' + esc(rad.category) + '</b></div>' +
              '</div>' +
              '<button class="btn btn-ghost btn-sm mt-16" data-radical="' + esc(rad.radical) + '">' +
                'Lihat semua karakter dengan radikal ini →</button>' +
            '</div>'
          : '') +

        '<div class="card card-pad mt-16">' +
          '<h3 style="font-size:15px;margin-bottom:12px">Kosakata yang memakai ' + esc(ch) + '</h3>' +
          (words.length
            ? '<div class="chip-row">' + words.map(function (w) {
                return '<button class="chip" data-dict-detail="' + esc(w.simplified) + '">' +
                  esc(w.simplified) + ' <span class="muted">' + esc(w.pinyin) + '</span></button>';
              }).join('') + '</div>'
            : '<p class="small muted">Belum ada kosakata yang tercatat.</p>') +
        '</div>' +
      '</div>';
  }

  /* =========================================================
     VIEW: Hanzi Explorer
     ========================================================= */
  App.register('hanzi', {
    title: 'Hanzi Explorer',
    subtitle: 'Jelajahi karakter, radikal, dan komponen',
    render: function () {
      const meta = MJDict.meta.hanzi || {};
      const history = readList(HANZI_HISTORY_KEY).slice(0, 12);
      const favs = readList(HANZI_FAV_KEY).slice(0, 12);

      return '<div class="page-head">' +
        '<h2>Hanzi Explorer</h2>' +
        '<p>' + (meta.characterCount || 0).toLocaleString('id-ID') + ' karakter dari ' +
          '<a href="' + esc(meta.url || 'https://github.com/skishore/makemeahanzi') + '" target="_blank" rel="noopener">' +
          esc(meta.source || 'Make Me a Hanzi') + '</a></p>' +
      '</div>' +

      '<div class="dict-search">' +
        '<input id="charInput" type="text" maxlength="1" placeholder="Masukkan satu karakter, contoh: 河" ' +
          'aria-label="Cari karakter">' +
      '</div>' +

      '<div class="explorer-grid mt-24">' +
        '<button class="explorer-card" data-goto="radicals">' +
          '<span class="explorer-ico">部首</span>' +
          '<b>214 Radikal Kangxi</b>' +
          '<span>Pelajari radikal, arti, dan karakter yang memakainya</span>' +
        '</button>' +
        '<button class="explorer-card" data-goto="dictionary">' +
          '<span class="explorer-ico">词典</span>' +
          '<b>Kamus Mandarin</b>' +
          '<span>Cari kosakata lalu bedah karakternya</span>' +
        '</button>' +
      '</div>' +

      (history.length
        ? '<div class="card card-pad mt-24"><h3 style="font-size:15px;margin-bottom:12px">Terakhir dibuka</h3>' +
          '<div class="chip-row">' + history.map(function (c) {
            return '<button class="chip" data-char-detail="' + esc(c) + '">' + esc(c) + '</button>';
          }).join('') + '</div></div>'
        : '') +

      (favs.length
        ? '<div class="card card-pad mt-16"><h3 style="font-size:15px;margin-bottom:12px">Karakter tersimpan</h3>' +
          '<div class="chip-row">' + favs.map(function (c) {
            return '<button class="chip" data-char-detail="' + esc(c) + '">' + esc(c) + '</button>';
          }).join('') + '</div></div>'
        : '');
    },
    after: function () {
      const input = document.getElementById('charInput');
      if (!input) return;
      input.addEventListener('input', function () {
        const v = input.value.trim();
        if (v && MJDict.isHanzi(v)) App.go('character/' + encodeURIComponent(v.charAt(0)));
      });
    }
  });

  /* =========================================================
     VIEW: Radicals
     ========================================================= */
  let radFilter = { q: '', strokes: 'all', category: 'all' };

  function renderRadicalGrid() {
    const host = document.getElementById('radGrid');
    if (!host) return;

    let list = MJDict.radicals;
    if (radFilter.q) {
      const q = radFilter.q.toLowerCase();
      list = list.filter(function (r) {
        return r.radical.indexOf(q) !== -1 ||
          r.pinyin.toLowerCase().indexOf(q) !== -1 ||
          r.meaning.toLowerCase().indexOf(q) !== -1 ||
          String(r.number) === q;
      });
    }
    if (radFilter.strokes !== 'all') {
      list = list.filter(function (r) { return String(r.strokes) === radFilter.strokes; });
    }
    if (radFilter.category !== 'all') {
      list = list.filter(function (r) { return r.category === radFilter.category; });
    }

    if (!list.length) {
      host.innerHTML = '<p class="small muted center">Tidak ada radikal yang cocok.</p>';
      return;
    }

    host.innerHTML = '<div class="rad-grid">' + list.map(function (r) {
      return '<button class="rad-card" data-radical="' + esc(r.radical) + '">' +
        '<span class="rad-num">' + r.number + '</span>' +
        '<span class="rad-glyph">' + esc(r.radical) + '</span>' +
        '<span class="rad-py">' + esc(r.pinyin) + '</span>' +
        '<span class="rad-meaning">' + esc(r.meaning) + '</span>' +
        '<span class="rad-strokes">' + r.strokes + ' gores</span>' +
      '</button>';
    }).join('') + '</div>';
  }

  App.register('radicals', {
    title: 'Radikal Kangxi',
    subtitle: '214 radikal pembentuk karakter Mandarin',
    render: function () {
      return '<div class="page-head">' +
        '<h2>214 Radikal Kangxi</h2>' +
        '<p>Radikal adalah komponen dasar yang memberi petunjuk makna sebuah karakter.</p>' +
      '</div>' +
      '<div class="dict-search">' +
        '<input id="radSearch" type="search" placeholder="Cari radikal, pinyin, arti, atau nomor…" ' +
          'aria-label="Cari radikal" disabled>' +
      '</div>' +
      '<div class="filter-row mt-16">' +
        '<select id="radStrokes" class="rad-select" aria-label="Filter goresan" disabled>' +
          '<option value="all">Semua goresan</option>' +
        '</select>' +
        '<select id="radCategory" class="rad-select" aria-label="Filter kategori" disabled>' +
          '<option value="all">Semua kategori</option>' +
        '</select>' +
      '</div>' +
      '<div id="radGrid" class="mt-16"><div class="dict-empty"><div class="dict-empty-ico">⏳</div>' +
        '<h3>Memuat radikal…</h3></div></div>';
    },
    after: function () {
      MJDict.ensureLoaded().then(function () {
        const cats = {};
        MJDict.radicals.forEach(function (r) { cats[r.category] = (cats[r.category] || 0) + 1; });
        const strokeOptions = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17];

        const strokes = document.getElementById('radStrokes');
        const category = document.getElementById('radCategory');
        const search = document.getElementById('radSearch');

        if (strokes) {
          strokes.innerHTML = '<option value="all">Semua goresan</option>' +
            strokeOptions.map(function (n) {
              return '<option value="' + n + '">' + n + ' gores</option>';
            }).join('');
          strokes.disabled = false;
        }
        if (category) {
          category.innerHTML = '<option value="all">Semua kategori</option>' +
            Object.keys(cats).sort().map(function (c) {
              return '<option value="' + esc(c) + '">' + esc(c) + ' (' + cats[c] + ')</option>';
            }).join('');
          category.disabled = false;
        }
        if (search) search.disabled = false;

        renderRadicalGrid();

        if (search) {
          search.addEventListener('input', function () {
            radFilter.q = search.value.trim();
            renderRadicalGrid();
          });
        }
        if (strokes) {
          strokes.addEventListener('change', function () {
            radFilter.strokes = strokes.value;
            renderRadicalGrid();
          });
        }
        if (category) {
          category.addEventListener('change', function () {
            radFilter.category = category.value;
            renderRadicalGrid();
          });
        }
      }).catch(function () {
        const grid = document.getElementById('radGrid');
        if (grid) grid.innerHTML = '<div class="dict-empty"><div class="dict-empty-ico">⚠️</div>' +
          '<h3>Gagal memuat data</h3><p>Periksa koneksi lalu muat ulang.</p></div>';
      });
    }
  });

  /* =========================================================
     VIEW: Detail Radikal
     ========================================================= */
  App.register('radical', {
    title: 'Detail Radikal',
    subtitle: 'Karakter dan kosakata yang memakai radikal ini',
    render: function () {
      return '<div id="radHost"><div class="dict-empty"><div class="dict-empty-ico">⏳</div>' +
        '<h3>Memuat…</h3></div></div>';
    },
    after: function (param) {
      const host = document.getElementById('radHost');
      if (!host) return;
      MJDict.ensureLoaded().then(function () {
        host.innerHTML = renderRadicalDetail(param);
      }).catch(function () {
        host.innerHTML = '<div class="dict-empty"><div class="dict-empty-ico">⚠️</div>' +
          '<h3>Gagal memuat data</h3><p>Periksa koneksi lalu muat ulang.</p></div>';
      });
    }
  });

  function renderRadicalDetail(param) {
      const ch = decodeURIComponent(param || '');
      const rad = MJDict.getRadical(ch);
      if (!rad) {
        return '<div class="dict-empty"><div class="dict-empty-ico">❓</div>' +
          '<h3>Radikal tidak ditemukan</h3>' +
          '<button class="btn btn-primary" data-goto="radicals">Kembali</button></div>';
      }

      const chars = MJDict.charactersWithRadical(rad.radical).slice(0, 60);

      return '<div class="char-detail">' +
        '<div class="char-hero card">' +
          '<div class="char-hero-glyph">' + esc(rad.radical) + '</div>' +
          '<div class="char-hero-info">' +
            '<div class="char-hero-pinyin">' + esc(rad.pinyin) + '</div>' +
            '<div class="char-hero-def">' + esc(rad.meaning) + '</div>' +
            '<div class="rad-info-grid mt-16">' +
              '<div><span class="tiny muted">Nomor</span><b>' + rad.number + '</b></div>' +
              '<div><span class="tiny muted">Goresan</span><b>' + rad.strokes + '</b></div>' +
              '<div><span class="tiny muted">Varian</span><b>' + esc(rad.variants.join(' ') || '—') + '</b></div>' +
              '<div><span class="tiny muted">Kategori</span><b>' + esc(rad.category) + '</b></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="card card-pad mt-16">' +
          '<h3 style="font-size:15px;margin-bottom:12px">Karakter dengan radikal ' + esc(rad.radical) +
            ' (' + chars.length + ')</h3>' +
          (chars.length
            ? '<div class="char-grid">' + chars.map(function (c) {
                return '<button class="char-tile" data-char-detail="' + esc(c.character) + '">' +
                  '<span class="char-tile-hz">' + esc(c.character) + '</span>' +
                  '<span class="char-tile-def">' + esc((c.definition || '').slice(0, 24)) + '</span>' +
                '</button>';
              }).join('') + '</div>'
            : '<p class="small muted">Belum ada karakter yang tercatat untuk radikal ini.</p>') +
        '</div>' +

        '<button class="btn btn-ghost btn-sm mt-16" data-goto="radicals">← Semua radikal</button>' +
      '</div>';
  }

  /* ---------------- Delegasi global ---------------- */
  document.addEventListener('click', function (e) {
    const charBtn = e.target.closest('[data-char-detail]');
    if (charBtn) {
      e.preventDefault();
      App.go('character/' + encodeURIComponent(charBtn.getAttribute('data-char-detail')));
      return;
    }

    const radBtn = e.target.closest('[data-radical]');
    if (radBtn) {
      e.preventDefault();
      App.go('radical/' + encodeURIComponent(radBtn.getAttribute('data-radical')));
    }
  });
})();
