/* =========================================================
   Mandarin Journey — Urutan Gores (笔顺 bǐshùn)
   Memakai HanziWriter + data resmi dari hanzi-writer-data
   ========================================================= */

const StrokeOrder = (function () {
  'use strict';

  const CDN = 'https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/';
  const cache = {};
  const writers = {};

  function isAvailable() {
    return typeof window.HanziWriter !== 'undefined';
  }

  function charDataUrl(ch) {
    return CDN + encodeURIComponent(ch) + '.json';
  }

  function loadCharData(ch) {
    if (cache[ch]) return Promise.resolve(cache[ch]);
    return fetch(charDataUrl(ch))
      .then(function (r) {
        if (!r.ok) throw new Error('data tidak tersedia');
        return r.json();
      })
      .then(function (data) {
        cache[ch] = data;
        return data;
      });
  }

  /* Render satu karakter dengan animasi goresan */
  function render(container, ch, opts) {
    opts = opts || {};
    if (!isAvailable() || !container) return null;

    const size = opts.size || 120;
    container.innerHTML = '';
    const target = document.createElement('div');
    target.style.width = size + 'px';
    target.style.height = size + 'px';
    container.appendChild(target);

    const writer = window.HanziWriter.create(target, ch, {
      width: size,
      height: size,
      padding: 6,
      strokeColor: opts.strokeColor || '#14503c',
      radicalColor: opts.radicalColor || '#c9a227',
      highlightColor: opts.highlightColor || '#e0b84c',
      strokeAnimationSpeed: opts.speed || 1,
      delayBetweenStrokes: opts.delay || 220,
      showOutline: true,
      outlineColor: '#e3ebe7',
      showCharacter: opts.showCharacter !== false,
      charDataLoader: function (char, onComplete, onError) {
        loadCharData(char).then(onComplete).catch(onError);
      }
    });

    writers[ch] = writer;
    return writer;
  }

  function animate(ch) {
    const w = writers[ch];
    if (w) w.animateCharacter();
  }

  function quiz(ch, opts) {
    const w = writers[ch];
    if (!w) return;
    w.quiz(Object.assign({
      onComplete: function (summary) {
        if (opts && opts.onComplete) opts.onComplete(summary);
      },
      onMistake: function (strokeData) {
        if (opts && opts.onMistake) opts.onMistake(strokeData);
      }
    }, opts || {}));
  }

  function cancelQuiz(ch) {
    const w = writers[ch];
    if (w) w.cancelQuiz();
  }

  /* Hitung jumlah goresan dari data */
  function strokeCount(ch) {
    const data = cache[ch];
    if (!data || !data.strokes) return 0;
    return data.strokes.length;
  }

  /* Ambil daftar karakter unik dari sebuah teks */
  function chars(text) {
    const out = [];
    Array.from(String(text || '')).forEach(function (c) {
      if (/[\u4e00-\u9fff]/.test(c) && out.indexOf(c) === -1) out.push(c);
    });
    return out;
  }

  return {
    isAvailable: isAvailable,
    render: render,
    animate: animate,
    quiz: quiz,
    cancelQuiz: cancelQuiz,
    strokeCount: strokeCount,
    chars: chars,
    loadCharData: loadCharData
  };
})();
