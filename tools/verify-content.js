/* =========================================================
   Mandarin Journey — Verifikasi Jumlah Konten
   Jalankan: node tools/verify-content.js
   Membaca file data yang sama dengan yang dimuat index.html,
   lalu mencetak jumlah konten per level.
   ========================================================= */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const context = { console };
context.window = context;
vm.createContext(context);

const scripts = [...html.matchAll(/<script src="([^"]+)"/g)]
  .map(function (m) { return m[1]; })
  .filter(function (p) { return p.startsWith('js/data-'); });

scripts.forEach(function (rel) {
  const file = path.join(root, rel);
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: rel });
});

const result = vm.runInContext(`(function () {
  function countBy(list, key) {
    const out = {};
    list.forEach(function (item) {
      const k = item[key] || 'none';
      out[k] = (out[k] || 0) + 1;
    });
    return out;
  }
  return {
    materials: MATERIALS.length,
    materialsByLevel: countBy(MATERIALS, 'levelId'),
    vocabulary: VOCABULARY.length,
    vocabularyByLevel: countBy(VOCABULARY, 'levelId'),
    vocabularyByCategory: countBy(VOCABULARY, 'cat'),
    conversations: CONVERSATIONS.length,
    conversationsByLevel: countBy(CONVERSATIONS, 'levelId'),
    quiz: QUIZ_BANK.length,
    quizByLevel: countBy(QUIZ_BANK, 'levelId'),
    quizByType: countBy(QUIZ_BANK, 'type'),
    speech: SPEECH_TARGETS.length,
    speechByLevel: countBy(SPEECH_TARGETS, 'level'),
    speechByType: countBy(SPEECH_TARGETS, 'type'),
    pinyinInitials: PINYIN_INITIALS.reduce(function (a, g) { return a + g.items.length; }, 0),
    pinyinFinals: PINYIN_FINALS.reduce(function (a, g) { return a + g.items.length; }, 0),
    pinyinContrasts: PINYIN_CONTRASTS.length,
    pinyinRules: PINYIN_RULES.length,
    pinyinDrills: PINYIN_DRILLS.length,
    toneSets: TONE_TRAINING.length,
    matchSets: MATCH_SETS.length
  };
})()`, context);

console.log(JSON.stringify(result, null, 2));
