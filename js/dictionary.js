/* =========================================================
   Mandarin Journey — Mesin Kamus & Hanzi
   Memuat data CC-CIDICT, Make Me a Hanzi, dan radikal Kangxi.
   Menyediakan pencarian, detail karakter, dan relasi dua arah.
   ========================================================= */

const MJDict = (function () {
  'use strict';

  /* Data dibaca saat buildIndexes() dipanggil, bukan saat modul dimuat,
     karena file data dimuat secara lazy. */
  let DICT = [];
  let HANZI = [];
  let RADICALS = [];
  /* ---------------- Pemuatan data (lazy) ---------------- */
  let loadPromise = null;
  let ready = false;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Gagal memuat ' + src)); };
      document.head.appendChild(s);
    });
  }

  /* Muat data kamus hanya saat halaman kamus/hanzi dibuka. */
  function ensureLoaded() {
    if (ready) return Promise.resolve(true);
    if (loadPromise) return loadPromise;

    loadPromise = loadScript('js/data/radicals.js')
      .then(function () { return loadScript('js/data/hanzi.js'); })
      .then(function () { return loadScript('js/data/dictionary.js'); })
      .then(function () {
        buildIndexes();
        ready = true;
        return true;
      })
      .catch(function (err) {
        loadPromise = null;
        throw err;
      });

    return loadPromise;
  }

  function isReady() { return ready; }

  /* ---------------- Indeks ---------------- */
  const bySimplified = new Map();
  const byTraditional = new Map();
  const byToneless = new Map();
  const byCompact = new Map();
  const byChar = new Map();
  const byRadical = new Map();
  const radicalByChar = new Map();
  const radicalList = [];

  function push(map, key, value) {
    if (!key) return;
    const cur = map.get(key);
    if (cur) cur.push(value);
    else map.set(key, [value]);
  }

  /* ---------------- Normalisasi ---------------- */
  function stripTone(text) {
    return String(text || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ü/g, 'u')
      .replace(/ǖ|ǘ|ǚ|ǜ/g, 'u')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* Pinyin tanpa nada dan tanpa spasi, untuk pencocokan "xuexi" = "xué xí". */
  function compactPinyin(text) {
    return stripTone(text).replace(/\s+/g, '');
  }

  function normalizeQuery(q) {
    return String(q || '').trim().toLowerCase();
  }

  function isHanzi(text) {
    return /[\u3400-\u4dbf\u4e00-\u9fff]/.test(String(text || ''));
  }

  /* ---------------- Bangun indeks ---------------- */
  function buildIndexes() {
    DICT = window.MJ_DICTIONARY || [];
    HANZI = window.MJ_HANZI || [];
    RADICALS = window.MJ_RADICALS || [];

    bySimplified.clear();
    byTraditional.clear();
    byToneless.clear();
    byCompact.clear();
    byChar.clear();
    byRadical.clear();
    radicalByChar.clear();
    radicalList.length = 0;

    DICT.forEach(function (row, i) {
      const entry = {
        index: i,
        simplified: row[0],
        traditional: row[1],
        pinyin: row[2],
        toneless: row[3] || stripTone(row[2]),
        nature: row[4] || '',
        frequency: row[5] || 0,
        definitions: row[6] || ''
      };
      push(bySimplified, entry.simplified, entry);
      if (entry.traditional && entry.traditional !== entry.simplified) {
        push(byTraditional, entry.traditional, entry);
      }
      push(byToneless, entry.toneless, entry);
      push(byCompact, compactPinyin(entry.pinyin), entry);
    });

    HANZI.forEach(function (row) {
      const ch = {
        character: row[0],
        radical: row[1] || '',
        definition: row[2] || '',
        pinyin: row[3] || '',
        decomposition: row[4] || '',
        components: row[5] || '',
        semantic: row[6] || '',
        phonetic: row[7] || '',
        etymologyType: row[8] || '',
        etymologyHint: row[9] || ''
      };
      byChar.set(ch.character, ch);
      if (ch.radical) push(byRadical, ch.radical, ch);
    });

    RADICALS.forEach(function (row) {
      const r = {
        number: row[0],
        radical: row[1],
        pinyin: row[2],
        meaning: row[3],
        strokes: row[4],
        variants: row[5] ? row[5].split(' ') : [],
        category: row[6] || ''
      };
      radicalByChar.set(r.radical, r);
      r.variants.forEach(function (v) { if (v) radicalByChar.set(v, r); });
      radicalList.push(r);
    });
  }

  /* ---------------- Pencarian ---------------- */
  function search(query, options) {
    const opts = options || {};
    const limit = opts.limit || 40;
    const q = normalizeQuery(query);
    if (!q) return { results: [], total: 0, mode: 'empty' };

    const seen = new Set();
    const results = [];
    let mode = 'exact';

    function add(list, matchType) {
      if (!list) return;
      list.forEach(function (e) {
        if (seen.has(e.index)) return;
        seen.add(e.index);
        results.push(Object.assign({}, e, { matchType: matchType }));
      });
    }

    // 1) Hanzi persis
    if (isHanzi(q)) {
      add(bySimplified.get(q), 'exact');
      add(byTraditional.get(q), 'traditional');
    }

    // 2) Pinyin tanpa nada persis (dengan atau tanpa spasi)
    const toneless = stripTone(q);
    const compact = compactPinyin(q);
    if (toneless) add(byToneless.get(toneless), 'pinyin');
    if (compact) add(byCompact.get(compact), 'pinyin');

    // 3) Awalan Hanzi
    if (isHanzi(q) && results.length < limit) {
      mode = 'prefix';
      for (const [key, list] of bySimplified) {
        if (key !== q && key.startsWith(q)) add(list, 'prefix');
        if (results.length >= limit * 3) break;
      }
    }

    // 4) Awalan pinyin
    if (compact && results.length < limit) {
      mode = 'prefix';
      for (const [key, list] of byCompact) {
        if (key !== compact && key.startsWith(compact)) add(list, 'pinyin-prefix');
        if (results.length >= limit * 3) break;
      }
    }

    // 5) Cari di definisi Indonesia
    if (results.length < limit) {
      const escapedNeedle = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const meaningPattern = new RegExp(
        '(?:^|[|;])\\s*(?:\\([^)]*\\)\\s*)*' + escapedNeedle + '\\s*(?=$|[|;])',
        'i'
      );
      for (let i = 0; i < DICT.length && results.length < limit * 3; i++) {
        const row = DICT[i];
        if (seen.has(i)) continue;
        const definitionSenses = String(row[6] || '').split(/[|;]/);
        const matchedDefinitions = definitionSenses.filter(function (definition) {
          return meaningPattern.test(definition.trim());
        });
        // Match whole glosses, not incidental mentions inside longer definitions.
        if (matchedDefinitions.length) {
          seen.add(i);
          results.push({
            index: i,
            simplified: row[0],
            traditional: row[1],
            pinyin: row[2],
            toneless: row[3] || stripTone(row[2]),
            nature: row[4] || '',
            frequency: row[5] || 0,
            definitions: row[6] || '',
            matchedDefinitions: matchedDefinitions,
            definitionRank: matchedDefinitions.some(function (definition) {
              return definition.trim().toLowerCase() === q;
            }) ? 0 : 1,
            matchType: 'definition'
          });
        }
      }
      if (results.length) mode = 'definition';
    }

    // Urutkan: kecocokan persis dulu, lalu frekuensi
    const rank = { exact: 0, traditional: 1, pinyin: 2, prefix: 3, 'pinyin-prefix': 4, definition: 5 };
    results.sort(function (a, b) {
      const ra = rank[a.matchType] !== undefined ? rank[a.matchType] : 9;
      const rb = rank[b.matchType] !== undefined ? rank[b.matchType] : 9;
      if (ra !== rb) return ra - rb;
      if (a.matchType === 'definition' && b.matchType === 'definition' &&
          a.definitionRank !== b.definitionRank) {
        return a.definitionRank - b.definitionRank;
      }
      return (b.frequency || 0) - (a.frequency || 0);
    });

    return { results: results.slice(0, limit), total: results.length, mode: mode };
  }

  /* ---------------- Detail ---------------- */
  function getEntry(simplified) {
    const list = bySimplified.get(simplified);
    return list && list.length ? list[0] : null;
  }

  /* Semua entri untuk satu kata (simplified + traditional), tanpa duplikat. */
  function getEntries(word) {
    const key = normalizeQuery(word);
    const out = [];
    const seen = new Set();
    [bySimplified.get(key), byTraditional.get(key)].forEach(function (list) {
      if (!list) return;
      list.forEach(function (e) {
        if (seen.has(e.index)) return;
        seen.add(e.index);
        out.push(e);
      });
    });
    return out;
  }

  function getCharacter(ch) {
    return byChar.get(ch) || null;
  }

  function getRadical(ch) {
    return radicalByChar.get(ch) || null;
  }

  function getRadicalByNumber(n) {
    for (const r of radicalByChar.values()) {
      if (r.number === n) return r;
    }
    return null;
  }

  /* Karakter yang mengandung radikal tertentu. */
  function charactersWithRadical(radicalChar) {
    const r = radicalByChar.get(radicalChar);
    if (!r) return [];
    const out = [];
    const seen = new Set();
    [r.radical].concat(r.variants).forEach(function (form) {
      const list = byRadical.get(form) || [];
      list.forEach(function (c) {
        if (seen.has(c.character)) return;
        seen.add(c.character);
        out.push(c);
      });
    });
    return out;
  }

  /* Kosakata yang memakai karakter tertentu. */
  function wordsWithCharacter(ch, limit) {
    const max = limit || 20;
    const out = [];
    for (let i = 0; i < DICT.length && out.length < max; i++) {
      const row = DICT[i];
      if (row[0] && row[0].indexOf(ch) !== -1) {
        out.push({
          index: i,
          simplified: row[0],
          traditional: row[1],
          pinyin: row[2],
          nature: row[4] || '',
          frequency: row[5] || 0,
          definitions: row[6] || ''
        });
      }
    }
    return out.sort(function (a, b) { return (b.frequency || 0) - (a.frequency || 0); });
  }

  /* Pecah kata menjadi karakter beserta info strukturnya. */
  function breakdown(word) {
    return [...String(word || '')].map(function (ch) {
      const info = getCharacter(ch);
      const rad = info ? getRadical(info.radical) : null;
      const entry = getEntry(ch);
      return {
        character: ch,
        pinyin: info ? info.pinyin : (entry ? entry.pinyin : ''),
        definition: info ? info.definition : '',
        meaningId: entry ? entry.definitions : '',
        radical: info ? info.radical : '',
        radicalMeaning: rad ? rad.meaning : '',
        radicalNumber: rad ? rad.number : null,
        decomposition: info ? info.decomposition : '',
        components: info ? info.components : '',
        semantic: info ? info.semantic : '',
        phonetic: info ? info.phonetic : '',
        etymologyType: info ? info.etymologyType : '',
        etymologyHint: info ? info.etymologyHint : ''
      };
    });
  }

  /* ---------------- Statistik ---------------- */
  function stats() {
    return {
      entries: DICT.length,
      characters: HANZI.length,
      radicals: RADICALS.length,
      dictionaryMeta: window.MJ_DICTIONARY_META || null,
      hanziMeta: window.MJ_HANZI_META || null
    };
  }

  function meta() {
    return {
      dictionary: window.MJ_DICTIONARY_META || null,
      hanzi: window.MJ_HANZI_META || null
    };
  }

  buildIndexes();

  return {
    ensureLoaded: ensureLoaded,
    isReady: isReady,
    search: search,
    getEntry: getEntry,
    getEntries: getEntries,
    getCharacter: getCharacter,
    getRadical: getRadical,
    getRadicalByNumber: getRadicalByNumber,
    charactersWithRadical: charactersWithRadical,
    wordsWithCharacter: wordsWithCharacter,
    breakdown: breakdown,
    stripTone: stripTone,
    compactPinyin: compactPinyin,
    isHanzi: isHanzi,
    stats: stats,
    radicals: radicalList,
    get meta() { return meta(); }
  };
})();
