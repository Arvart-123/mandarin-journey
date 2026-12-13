/* =========================================================
   Mandarin Journey — Modul Penilaian Pelafalan (Speech)
   Memakai Web Speech API (SpeechRecognition, zh-CN)
   Menilai akurasi pada level: karakter, suku kata,
   inisial (konsonan), dan final (vokal).
   ========================================================= */

const Speech = (function () {
  'use strict';

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  let recognition = null;
  let listening = false;
  let currentTarget = null;
  let onResultCb = null;
  let onStateCb = null;
  let onErrorCb = null;

  /* ---------------- Kamus hanzi → pinyin ---------------- */
  const HANZI_PINYIN = {};

  function buildDictionary() {
    const add = function (hanzi, pinyin) {
      if (!hanzi || !pinyin) return;
      const chars = Array.from(hanzi);
      const syls = pinyin.replace(/[.,!?;:。，！？；：、\s]+/g, ' ').trim().split(/\s+/);
      if (chars.length === syls.length) {
        chars.forEach(function (c, i) {
          if (!HANZI_PINYIN[c]) HANZI_PINYIN[c] = syls[i];
        });
      } else if (chars.length === 1) {
        HANZI_PINYIN[chars[0]] = syls[0];
      }
    };

    if (typeof MATERIALS !== 'undefined') {
      MATERIALS.forEach(function (m) {
        m.vocab.forEach(function (v) { add(v.hanzi, v.pinyin); });
      });
    }
    if (typeof MATERIALS_ADVANCED !== 'undefined') {
      MATERIALS_ADVANCED.forEach(function (m) {
        m.vocab.forEach(function (v) { add(v.hanzi, v.pinyin); });
      });
    }
    if (typeof VOCABULARY !== 'undefined') {
      VOCABULARY.forEach(function (v) { add(v.hanzi, v.pinyin); });
    }
    if (typeof VOCABULARY_ADVANCED !== 'undefined') {
      VOCABULARY_ADVANCED.forEach(function (v) { add(v.hanzi, v.pinyin); });
    }
    if (typeof PINYIN_DRILLS !== 'undefined') {
      PINYIN_DRILLS.forEach(function (d) { add(d.hanzi, d.pinyin); });
    }
    if (typeof PINYIN_INITIALS !== 'undefined') {
      PINYIN_INITIALS.forEach(function (group) {
        group.items.forEach(function (item) { add(item.hanzi, item.pinyin); });
      });
    }
  }

  /* ---------------- Utilitas teks ---------------- */
  function normalize(text) {
    return String(text || '')
      .replace(/[\s\u3000]+/g, '')
      .replace(/[.,!?;:。，！？；：、"'“”‘’()（）\-—…]/g, '')
      .toLowerCase();
  }

  function stripTone(pinyin) {
    const map = {
      'ā': 'a', 'á': 'a', 'ǎ': 'a', 'à': 'a',
      'ē': 'e', 'é': 'e', 'ě': 'e', 'è': 'e',
      'ī': 'i', 'í': 'i', 'ǐ': 'i', 'ì': 'i',
      'ō': 'o', 'ó': 'o', 'ǒ': 'o', 'ò': 'o',
      'ū': 'u', 'ú': 'u', 'ǔ': 'u', 'ù': 'u',
      'ǖ': 'v', 'ǘ': 'v', 'ǚ': 'v', 'ǜ': 'v', 'ü': 'v'
    };
    return String(pinyin || '').split('').map(function (c) { return map[c] || c; }).join('');
  }

  function toneOf(pinyin) {
    const marks = {
      'ā': 1, 'ē': 1, 'ī': 1, 'ō': 1, 'ū': 1, 'ǖ': 1,
      'á': 2, 'é': 2, 'í': 2, 'ó': 2, 'ú': 2, 'ǘ': 2,
      'ǎ': 3, 'ě': 3, 'ǐ': 3, 'ǒ': 3, 'ǔ': 3, 'ǚ': 3,
      'à': 4, 'è': 4, 'ì': 4, 'ò': 4, 'ù': 4, 'ǜ': 4
    };
    for (let i = 0; i < pinyin.length; i++) {
      if (marks[pinyin[i]]) return marks[pinyin[i]];
    }
    return 5;
  }

  /* Pisahkan suku kata pinyin menjadi inisial + final */
  const INITIALS = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l',
    'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's'];

  function splitSyllable(pinyin) {
    const plain = stripTone(pinyin);
    for (let i = 0; i < INITIALS.length; i++) {
      const ini = INITIALS[i];
      if (plain.indexOf(ini) === 0 && plain.length > ini.length) {
        return { initial: ini, final: plain.slice(ini.length) };
      }
    }
    return { initial: '', final: plain };
  }

  /* Levenshtein distance */
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Array(n + 1);
    let cur = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      const t = prev; prev = cur; cur = t;
    }
    return prev[n];
  }

  function similarity(a, b) {
    if (!a && !b) return 1;
    const max = Math.max(a.length, b.length);
    if (!max) return 1;
    return 1 - levenshtein(a, b) / max;
  }

  /* ---------------- Analisis hasil ---------------- */
  function analyze(target, transcript) {
    const tNorm = normalize(target.hanzi);
    const rNorm = normalize(transcript);
    const tChars = Array.from(tNorm);
    const rChars = Array.from(rNorm);

    const charSim = similarity(tNorm, rNorm);
    const exact = tNorm === rNorm;

    /* Cocokkan karakter target dengan karakter yang dikenali (urutan) */
    const perChar = [];
    let rIdx = 0;
    tChars.forEach(function (ch) {
      let found = -1;
      for (let k = rIdx; k < rChars.length; k++) {
        if (rChars[k] === ch) { found = k; break; }
      }
      if (found !== -1) {
        perChar.push({ char: ch, ok: true, heard: ch });
        rIdx = found + 1;
      } else {
        perChar.push({ char: ch, ok: false, heard: rChars[rIdx] || '' });
        if (rIdx < rChars.length) rIdx++;
      }
    });

    /* Analisis suku kata: inisial & final */
    const syllables = [];
    perChar.forEach(function (pc) {
      const py = HANZI_PINYIN[pc.char] || '';
      const parts = py ? splitSyllable(py) : { initial: '', final: '' };
      const heardPy = pc.heard ? (HANZI_PINYIN[pc.heard] || '') : '';
      const heardParts = heardPy ? splitSyllable(heardPy) : { initial: '', final: '' };

      let initialOk = null;
      let finalOk = null;
      if (py && heardPy) {
        initialOk = parts.initial === heardParts.initial;
        finalOk = parts.final === heardParts.final;
      }

      syllables.push({
        char: pc.char,
        pinyin: py,
        tone: py ? toneOf(py) : 0,
        initial: parts.initial,
        final: parts.final,
        heard: pc.heard,
        heardPinyin: heardPy,
        ok: pc.ok,
        initialOk: initialOk,
        finalOk: finalOk
      });
    });

    /* Skor akhir: gabungan kecocokan karakter dan kemiripan string */
    let score = Math.round((charSim * 0.65 + (exact ? 1 : 0) * 0.35) * 100);
    if (exact) score = 100;
    score = Math.max(0, Math.min(100, score));

    /* Diagnostik */
    const issues = [];
    syllables.forEach(function (s) {
      if (s.ok) return;
      if (s.initialOk === false && s.finalOk === false) {
        issues.push({ type: 'suku-kata', char: s.char, pinyin: s.pinyin, msg: 'Suku kata "' + s.pinyin + '" belum tepat.' });
      } else if (s.initialOk === false) {
        issues.push({ type: 'konsonan', char: s.char, pinyin: s.pinyin, msg: 'Inisial (konsonan) pada "' + s.pinyin + '" perlu diperbaiki — target "' + s.initial + '".' });
      } else if (s.finalOk === false) {
        issues.push({ type: 'vokal', char: s.char, pinyin: s.pinyin, msg: 'Final (vokal) pada "' + s.pinyin + '" perlu diperbaiki — target "' + s.final + '".' });
      } else {
        issues.push({ type: 'karakter', char: s.char, pinyin: s.pinyin, msg: 'Karakter ' + s.char + ' (' + s.pinyin + ') belum terdengar jelas.' });
      }
    });

    let grade = 'Perlu latihan';
    let gradeClass = 'red';
    if (score >= 95) { grade = 'Sempurna'; gradeClass = 'gold'; }
    else if (score >= 85) { grade = 'Sangat baik'; gradeClass = 'gold'; }
    else if (score >= 70) { grade = 'Baik'; gradeClass = ''; }
    else if (score >= 50) { grade = 'Cukup'; gradeClass = 'blue'; }

    return {
      target: target,
      transcript: transcript,
      score: score,
      grade: grade,
      gradeClass: gradeClass,
      exact: exact,
      perChar: perChar,
      syllables: syllables,
      issues: issues,
      charSimilarity: Math.round(charSim * 100)
    };
  }

  /* ---------------- Kontrol rekaman ---------------- */
  function isSupported() { return !!SR; }

  function isSecure() {
    return location.protocol === 'https:' ||
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1' ||
      location.protocol === 'file:';
  }

  function init(handlers) {
    if (!SR) return false;
    onResultCb = handlers.onResult || null;
    onStateCb = handlers.onState || null;
    onErrorCb = handlers.onError || null;

    recognition = new SR();
    recognition.lang = 'zh-CN';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    recognition.onstart = function () {
      listening = true;
      if (onStateCb) onStateCb('listening');
    };

    recognition.onresult = function (event) {
      let interim = '';
      let finalText = '';
      let confidence = 0;

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          finalText += res[0].transcript;
          confidence = Math.max(confidence, res[0].confidence || 0);
        } else {
          interim += res[0].transcript;
        }
      }

      if (interim && onStateCb) onStateCb('interim', interim);

      if (finalText) {
        const result = analyze(currentTarget, finalText);
        result.confidence = Math.round(confidence * 100);
        if (onResultCb) onResultCb(result);
      }
    };

    recognition.onerror = function (event) {
      listening = false;
      if (onStateCb) onStateCb('idle');
      if (onErrorCb) onErrorCb(event.error);
    };

    recognition.onend = function () {
      listening = false;
      if (onStateCb) onStateCb('idle');
    };

    return true;
  }

  function listenOnce(target, handlers) {
    if (!SR) return null;
    const callbacks = handlers || {};
    let session;
    try {
      session = new SR();
    } catch (e) {
      if (callbacks.onError) callbacks.onError('start-failed');
      return null;
    }

    session.lang = 'zh-CN';
    session.continuous = true;
    session.interimResults = true;
    session.maxAlternatives = 3;

    let completed = false;
    let finalText = '';
    let confidence = 0;
    let maxDurationTimer = null;
    let silenceTimer = null;

    function clearTimers() {
      if (maxDurationTimer) window.clearTimeout(maxDurationTimer);
      if (silenceTimer) window.clearTimeout(silenceTimer);
      maxDurationTimer = null;
      silenceTimer = null;
    }

    function stopAfterSilence() {
      if (silenceTimer) window.clearTimeout(silenceTimer);
      silenceTimer = window.setTimeout(function () {
        try { session.stop(); } catch (e) { /* sesi mungkin sudah berakhir */ }
      }, 1500);
    }

    session.onstart = function () {
      if (callbacks.onState) callbacks.onState('listening');
      maxDurationTimer = window.setTimeout(function () {
        try { session.stop(); } catch (e) { /* sesi mungkin sudah berakhir */ }
      }, 10000);
    };

    session.onresult = function (event) {
      let interim = '';
      let heardFinal = '';
      let heardConfidence = 0;

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        let best = res[0];
        for (let j = 1; j < res.length; j++) {
          if ((res[j].confidence || 0) > (best.confidence || 0)) best = res[j];
        }
        if (res.isFinal) {
          heardFinal += best.transcript;
          heardConfidence = Math.max(heardConfidence, best.confidence || 0);
        } else {
          interim += best.transcript;
        }
      }

      if (interim && callbacks.onState) callbacks.onState('interim', interim);
      if (heardFinal && !completed) {
        finalText += heardFinal;
        confidence = Math.max(confidence, heardConfidence);
        stopAfterSilence();
      }
    };

    session.onerror = function (event) {
      if (completed) return;
      completed = true;
      clearTimers();
      if (callbacks.onError) callbacks.onError(event.error);
    };

    session.onend = function () {
      clearTimers();
      if (!completed && finalText) {
        completed = true;
        const result = analyze(target, finalText);
        result.confidence = Math.round(confidence * 100);
        if (callbacks.onResult) callbacks.onResult(result);
      }
      if (!completed && callbacks.onState) callbacks.onState('idle');
    };

    try {
      session.start();
    } catch (e) {
      if (callbacks.onError) callbacks.onError('start-failed');
      return null;
    }

    return {
      stop: function () {
        try { session.stop(); } catch (e) { /* abaikan */ }
      }
    };
  }

  function start(target) {
    if (!recognition) return false;
    if (listening) { stop(); return false; }
    currentTarget = target;
    try {
      recognition.start();
      return true;
    } catch (e) {
      return false;
    }
  }

  function stop() {
    if (!recognition) return;
    try { recognition.stop(); } catch (e) { /* abaikan */ }
    listening = false;
  }

  function isListening() { return listening; }

  function errorMessage(code) {
    const map = {
      'not-allowed': 'Akses mikrofon ditolak. Izinkan mikrofon di pengaturan browser.',
      'service-not-allowed': 'Layanan pengenalan suara diblokir. Gunakan Chrome atau Edge.',
      'no-speech': 'Tidak ada suara terdeteksi. Coba bicara lebih dekat ke mikrofon.',
      'audio-capture': 'Mikrofon tidak ditemukan. Periksa perangkat input suara.',
      'network': 'Koneksi bermasalah. Pengenalan suara memerlukan internet.',
      'aborted': 'Rekaman dibatalkan.',
      'start-failed': 'Tidak bisa memulai mikrofon. Coba lagi.',
      'language-not-supported': 'Bahasa Mandarin belum didukung di browser ini.'
    };
    return map[code] || ('Terjadi kesalahan: ' + code);
  }

  buildDictionary();

  return {
    isSupported: isSupported,
    isSecure: isSecure,
    init: init,
    listenOnce: listenOnce,
    start: start,
    stop: stop,
    isListening: isListening,
    analyze: analyze,
    errorMessage: errorMessage,
    dictionary: HANZI_PINYIN,
    stripTone: stripTone,
    toneOf: toneOf,
    splitSyllable: splitSyllable,
    similarity: similarity
  };
})();
