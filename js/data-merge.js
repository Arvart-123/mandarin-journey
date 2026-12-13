/* =========================================================
   Mandarin Journey — Penggabung Data
   Menormalkan level dan menggabungkan data dasar + lanjutan.
   Dimuat setelah semua file data, sebelum script.js.
   ========================================================= */

(function () {
  'use strict';

  /* --- Normalisasi level materi lama --- */
  MATERIALS.forEach(function (m) {
    m.levelId = normalizeLevel(m.level);
    m.level = levelInfo(m.levelId).short;
  });

  /* --- Gabungkan materi lanjutan --- */
  if (typeof MATERIALS_ADVANCED !== 'undefined') {
    MATERIALS_ADVANCED.forEach(function (m) {
      m.levelId = normalizeLevel(m.level);
      m.level = levelInfo(m.levelId).short;
      MATERIALS.push(m);
    });
  }

  /* --- Normalisasi level kosakata lama --- */
  VOCABULARY.forEach(function (v) {
    v.levelId = vocabLevelOf(v);
  });

  /* --- Gabungkan kosakata lanjutan --- */
  if (typeof VOCABULARY_ADVANCED !== 'undefined') {
    VOCABULARY_ADVANCED.forEach(function (v) {
      v.levelId = normalizeLevel(v.level);
      VOCABULARY.push(v);
    });
  }

  /* --- Gabungkan kosakata tambahan --- */
  if (typeof VOCABULARY_EXTRA !== 'undefined') {
    const seen = {};
    VOCABULARY.forEach(function (v) { seen[v.hanzi] = 1; });
    VOCABULARY_EXTRA.forEach(function (v) {
      if (!seen[v.hanzi]) {
        v.levelId = normalizeLevel(v.level);
        VOCABULARY.push(v);
        seen[v.hanzi] = 1;
      }
    });
  }

  /* --- Normalisasi level percakapan lama --- */
  CONVERSATIONS.forEach(function (c) {
    c.levelId = normalizeLevel(c.level);
  });

  /* --- Gabungkan percakapan lanjutan --- */
  if (typeof CONVERSATIONS_ADVANCED !== 'undefined') {
    CONVERSATIONS_ADVANCED.forEach(function (c) {
      c.levelId = normalizeLevel(c.level);
      CONVERSATIONS.push(c);
    });
  }

  /* --- Gabungkan percakapan tambahan --- */
  if (typeof CONVERSATIONS_EXTRA !== 'undefined') {
    CONVERSATIONS_EXTRA.forEach(function (c) {
      c.levelId = normalizeLevel(c.level);
      CONVERSATIONS.push(c);
    });
  }

  /* --- Normalisasi level soal lama --- */
  /* Soal lama belum punya field level: infer dari kosakata yang dipakai,
     lalu fallback ke HSK 1 (materi salam/angka/keluarga/warna/makanan). */
  const vocabLevelIndex = {};
  VOCABULARY.forEach(function (v) {
    if (!vocabLevelIndex[v.hanzi]) vocabLevelIndex[v.hanzi] = v.levelId;
  });

  function inferQuizLevel(q) {
    if (q.level) return normalizeLevel(q.level);
    if (q.hanzi && vocabLevelIndex[q.hanzi]) return vocabLevelIndex[q.hanzi];
    if (q.audio && vocabLevelIndex[q.audio]) return vocabLevelIndex[q.audio];
    return 'hsk1';
  }

  QUIZ_BANK.forEach(function (q) {
    q.levelId = inferQuizLevel(q);
  });

  /* --- Gabungkan soal lanjutan --- */
  if (typeof QUIZ_BANK_ADVANCED !== 'undefined') {
    QUIZ_BANK_ADVANCED.forEach(function (q) {
      q.levelId = normalizeLevel(q.level);
      QUIZ_BANK.push(q);
    });
  }

  /* --- Gabungkan target latihan bicara --- */
  if (typeof SPEECH_TARGETS_EXTRA !== 'undefined') {
    const seen = {};
    SPEECH_TARGETS.forEach(function (t) { seen[t.hanzi] = 1; });
    SPEECH_TARGETS_EXTRA.forEach(function (t) {
      if (!seen[t.hanzi]) { SPEECH_TARGETS.push(t); seen[t.hanzi] = 1; }
    });
  }

  /* --- Urutkan materi berdasarkan order --- */
  MATERIALS.sort(function (a, b) { return a.order - b.order; });

  /* --- Helper: filter berdasarkan level --- */
  window.byLevel = function (list, levelId) {
    if (!levelId || levelId === 'all') return list.slice();
    return list.filter(function (x) { return x.levelId === levelId; });
  };

  /* --- Statistik per level --- */
  window.levelStats = function (levelId) {
    return {
      materials: byLevel(MATERIALS, levelId).length,
      vocab: byLevel(VOCABULARY, levelId).length,
      conversations: byLevel(CONVERSATIONS, levelId).length,
      quiz: byLevel(QUIZ_BANK, levelId).length
    };
  };
})();
