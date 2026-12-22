/* =========================================================
   Mandarin Journey — Latihan Bicara (Speech Assessment)
   Pengguna berbicara, sistem menilai akurasi pelafalan
   pada level karakter, suku kata, konsonan, dan vokal.
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;
  const clamp = App.clamp;

  let speechReady = false;
  let currentTarget = null;
  let lastResult = null;
  let isRecording = false;
  let interimText = '';
  let targetFilter = 'all';

  function targetsForLevel() {
    const lv = App.activeLevel();
    if (lv === 'all') return SPEECH_TARGETS.slice();
    return SPEECH_TARGETS.filter(function (t) { return t.level === lv; });
  }

  function pickTarget() {
    const pool = targetsForLevel();
    if (!pool.length) return null;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function isSpeechRoute() {
    return /^#\/speech(\/|$)/.test(location.hash || '');
  }

  function ensureInit() {
    if (speechReady) return true;
    if (!Speech.isSupported()) return false;
    speechReady = Speech.init({
      onResult: function (result) {
        if (!isSpeechRoute()) return;
        lastResult = result;
        isRecording = false;
        interimText = '';
        recordAttempt(result);
        App.render();
      },
      onState: function (state, text) {
        if (!isSpeechRoute()) return;
        if (state === 'listening') { isRecording = true; App.render(); }
        if (state === 'interim') { interimText = text; updateInterim(); }
        if (state === 'idle') { isRecording = false; App.render(); }
      },
      onError: function (code) {
        if (!isSpeechRoute()) return;
        isRecording = false;
        App.toast(Speech.errorMessage(code), 'err');
        App.render();
      }
    });
    return speechReady;
  }

  App.onRouteLeave(function (from) {
    if (from !== 'speech') return;
    if (speechReady) {
      try { Speech.stop(); } catch (e) { /* abaikan */ }
    }
    isRecording = false;
    interimText = '';
  });

  function updateInterim() {
    const el = document.getElementById('speechInterim');
    if (el) el.textContent = interimText;
  }

  function recordAttempt(result) {
    const st = App.state;
    st.speech.attempts += 1;
    st.speech.totalScore += result.score;
    if (result.score > st.speech.best) st.speech.best = result.score;
    st.speech.history.unshift({
      date: new Date().toISOString(),
      hanzi: result.target.hanzi,
      pinyin: result.target.pinyin,
      score: result.score
    });
    if (st.speech.history.length > 50) st.speech.history.length = 50;

    if (result.score >= 70) {
      App.touchActivity();
      App.addPoints(Math.round(result.score / 10), 'Latihan bicara: ' + result.target.hanzi + ' (' + result.score + '%)');
    }
    App.save();
  }

  /* ---------------- Render ---------------- */
  function renderUnsupported() {
    const secure = Speech.isSecure();
    return '<div class="card card-pad">' +
      '<div class="row gap-12 mb-16">' +
        '<div class="stat-ico red" style="width:44px;height:44px;flex-basis:44px;font-size:20px">🎤</div>' +
        '<div><h3 style="font-size:16px">Pengenalan suara tidak tersedia</h3>' +
        '<p class="small muted">Browser ini belum mendukung Web Speech Recognition.</p></div>' +
      '</div>' +
      '<div class="stack gap-8 small" style="color:var(--ink-700)">' +
        '<div>• Gunakan <b>Google Chrome</b> atau <b>Microsoft Edge</b> versi terbaru.</div>' +
        '<div>• Pastikan halaman dibuka lewat <b>https</b> atau <b>localhost</b>' + (secure ? ' (saat ini sudah aman)' : ' — saat ini belum') + '.</div>' +
        '<div>• Izinkan akses mikrofon saat browser meminta.</div>' +
        '<div>• Pengenalan suara memerlukan koneksi internet.</div>' +
      '</div>' +
      '<div class="row gap-8 mt-16 wrap">' +
        '<button class="btn btn-primary btn-sm" data-goto="pronunciation">🎵 Latihan nada</button>' +
        '<button class="btn btn-ghost btn-sm" data-goto="pinyin">🔤 Belajar pinyin</button>' +
      '</div>' +
    '</div>';
  }

  function renderScoreRing(score) {
    return App.ring(score, { size: 118, stroke: 10, label: 'akurasi', gold: score >= 85 });
  }

  function renderResult(result) {
    const syllables = result.syllables.map(function (s) {
      let cls = 'syl-chip';
      if (s.ok) cls += ' ok';
      else if (s.initialOk === false) cls += ' bad-initial';
      else if (s.finalOk === false) cls += ' bad-final';
      else cls += ' bad';

      const marks = [];
      if (s.initial) marks.push('<span class="syl-part">' + esc(s.initial) + '</span>');
      if (s.final) marks.push('<span class="syl-part">' + esc(s.final) + '</span>');

      return '<div class="' + cls + '">' +
        '<div class="syl-char hanzi">' + esc(s.char) + '</div>' +
        '<div class="syl-py">' + esc(s.pinyin || '—') + '</div>' +
        '<div class="syl-parts">' + marks.join('') + '</div>' +
        '<div class="syl-mark">' + (s.ok ? '✓' : '✕') + '</div>' +
      '</div>';
    }).join('');

    const issues = result.issues.length
      ? '<div class="stack gap-8 mt-16">' + result.issues.map(function (i) {
          const icon = i.type === 'konsonan' ? '🔤' : i.type === 'vokal' ? '🅰️' : i.type === 'suku-kata' ? '🔉' : '🈶';
          return '<div class="issue-row">' +
            '<span class="issue-ico">' + icon + '</span>' +
            '<div><b class="small">' + esc(i.type.charAt(0).toUpperCase() + i.type.slice(1)) + '</b>' +
            '<div class="tiny muted">' + esc(i.msg) + '</div></div>' +
          '</div>';
        }).join('') + '</div>'
      : '<div class="feedback ok mt-16"><b>✓ Semua suku kata tepat</b>Pelafalanmu sangat jelas. Pertahankan!</div>';

    return '<div class="card card-pad mt-16">' +
      '<div class="row gap-16 wrap" style="justify-content:space-between;align-items:flex-start">' +
        '<div class="grow" style="min-width:200px">' +
          '<span class="eyebrow">Hasil penilaian</span>' +
          '<div class="row gap-12 mt-8 wrap">' +
            '<span class="hanzi" style="font-size:30px">' + esc(result.target.hanzi) + '</span>' +
            '<div>' +
              '<div class="pinyin" style="font-size:15px">' + esc(result.target.pinyin) + '</div>' +
              '<div class="small muted">' + esc(result.target.id) + '</div>' +
            '</div>' +
            App.audioBtn(result.target.hanzi, 'sm') +
          '</div>' +
          '<div class="mt-16">' +
            '<div class="tiny muted mb-8">Yang terdengar sistem:</div>' +
            '<div class="heard-box">' + (result.transcript ? esc(result.transcript) : '<i>tidak ada suara terdeteksi</i>') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="center">' +
          renderScoreRing(result.score) +
          '<div class="mt-8"><span class="badge ' + result.gradeClass + '">' + esc(result.grade) + '</span></div>' +
        '</div>' +
      '</div>' +

      '<div class="mt-24">' +
        '<div class="row gap-8 mb-8" style="justify-content:space-between">' +
          '<b class="small">Analisis per suku kata</b>' +
          '<span class="tiny muted">' + result.perChar.filter(function (c) { return c.ok; }).length + '/' + result.perChar.length + ' karakter tepat</span>' +
        '</div>' +
        '<div class="syl-row">' + syllables + '</div>' +
      '</div>' +

      issues +

      '<div class="row gap-8 mt-16 wrap">' +
        '<button class="btn btn-primary btn-sm" id="btnSpeakAgain">🎤 Coba lagi</button>' +
        '<button class="btn btn-ghost btn-sm" id="btnNextTarget">Soal berikutnya →</button>' +
        '<button class="btn btn-ghost btn-sm" data-goto="pinyin">🔤 Perbaiki konsonan/vokal</button>' +
      '</div>' +
    '</div>';
  }

  App.register('speech', {
    title: 'Latihan Bicara',
    subtitle: 'Ucapkan dan dapatkan penilaian akurasi',
    render: function () {
      const supported = Speech.isSupported();
      const st = App.state;
      const avg = st.speech.attempts ? Math.round(st.speech.totalScore / st.speech.attempts) : 0;

      if (!currentTarget) currentTarget = pickTarget();

      const stats = '<div class="stat-grid mb-24">' +
        '<div class="stat"><div class="stat-ico">🎤</div><div class="stat-body"><b>' + st.speech.attempts + '</b><span>Percobaan</span></div></div>' +
        '<div class="stat"><div class="stat-ico gold">🎯</div><div class="stat-body"><b>' + avg + '%</b><span>Rata-rata akurasi</span></div></div>' +
        '<div class="stat"><div class="stat-ico blue">🏆</div><div class="stat-body"><b>' + st.speech.best + '%</b><span>Skor terbaik</span></div></div>' +
        '<div class="stat"><div class="stat-ico red">📖</div><div class="stat-body"><b>' + st.speech.history.length + '</b><span>Riwayat</span></div></div>' +
      '</div>';

      if (!supported) {
        return '<div class="page-head"><h2>Latihan Bicara</h2>' +
          '<p>Ucapkan kata atau kalimat Mandarin, lalu sistem menilai akurasi pelafalanmu.</p></div>' +
          stats + renderUnsupported();
      }

      const pool = targetsForLevel();
      const target = currentTarget && pool.indexOf(currentTarget) !== -1 ? currentTarget : (currentTarget = pickTarget());

      if (!target) {
        return '<div class="page-head"><h2>Latihan Bicara</h2></div>' +
          '<div class="empty-state"><div class="em">🎤</div><h3>Belum ada target untuk level ini</h3>' +
          '<p>Pilih level lain atau tampilkan semua level.</p>' +
          '<button class="btn btn-primary btn-sm mt-16" data-goto="levels">Pilih level</button></div>';
      }

      const micState = isRecording
        ? '<div class="mic-listening"><span class="mic-pulse"></span> Mendengarkan… ucapkan sekarang</div>'
        : '<div class="mic-idle">Tekan tombol mikrofon lalu ucapkan dengan jelas</div>';

      return '' +
      '<div class="page-head">' +
        '<h2>Latihan Bicara</h2>' +
        '<p>Ucapkan kata atau kalimat Mandarin. Sistem akan menilai akurasi pada level karakter, suku kata, konsonan (inisial), dan vokal (final).</p>' +
      '</div>' +

      stats +

      '<div class="speech-card">' +
        '<div class="row gap-8 mb-16 wrap" style="justify-content:space-between">' +
          '<span class="badge gold">' + esc(levelInfo(target.level).short) + '</span>' +
          '<span class="badge gray">' + esc(target.type) + '</span>' +
        '</div>' +

        '<div class="speech-target">' +
          '<div class="hanzi speech-hanzi">' + esc(target.hanzi) + '</div>' +
          '<div class="pinyin speech-pinyin">' + esc(target.pinyin) + '</div>' +
          '<div class="small muted">' + esc(target.id) + '</div>' +
        '</div>' +

        '<div class="row gap-12 mt-16" style="justify-content:center;flex-wrap:wrap">' +
          App.audioBtn(target.hanzi, 'lg') +
          '<button class="mic-btn' + (isRecording ? ' recording' : '') + '" id="btnMic" aria-label="Mulai merekam">' +
            '<span class="mic-ico">' + (isRecording ? '⏹' : '🎤') + '</span>' +
          '</button>' +
          '<button class="btn btn-ghost btn-sm" id="btnSkipTarget">Ganti kata</button>' +
        '</div>' +

        micState +
        '<div class="interim-box" id="speechInterim">' + esc(interimText) + '</div>' +
      '</div>' +

      (lastResult ? renderResult(lastResult) : '') +

      '<div class="card card-pad mt-24">' +
        '<h3 style="font-size:14px;margin-bottom:10px">Cara mendapat skor tinggi</h3>' +
        '<div class="stack gap-8 small" style="color:var(--ink-700)">' +
          '<div>1. <b>Dengar dulu</b> — tekan 🔊 sebelum berbicara.</div>' +
          '<div>2. <b>Dekatkan mikrofon</b> — sekitar 15–20 cm dari mulut.</div>' +
          '<div>3. <b>Ucapkan jelas</b> — jangan terlalu cepat, tonjolkan nadanya.</div>' +
          '<div>4. <b>Perhatikan konsonan</b> — zh/ch/sh butuh lidah digulung.</div>' +
          '<div>5. <b>Ulangi</b> — bandingkan skor untuk melihat kemajuan.</div>' +
        '</div>' +
      '</div>' +

      (st.speech.history.length
        ? '<div class="card card-pad mt-16">' +
            '<h3 style="font-size:14px;margin-bottom:10px">Riwayat latihan bicara</h3>' +
            st.speech.history.slice(0, 8).map(function (h) {
              const cls = h.score >= 85 ? 'gold' : h.score >= 70 ? '' : 'red';
              return '<div class="row gap-12" style="padding:9px 0;border-bottom:1px solid var(--line)">' +
                '<span class="badge ' + cls + '">' + h.score + '%</span>' +
                '<span class="hanzi" style="font-size:16px">' + esc(h.hanzi) + '</span>' +
                '<span class="small muted grow">' + esc(h.pinyin) + '</span>' +
                '<span class="tiny muted">' + App.formatDate(h.date) + '</span>' +
              '</div>';
            }).join('') +
          '</div>'
        : '');
    },
    after: function () {
      const mic = document.getElementById('btnMic');
      if (mic) {
        mic.addEventListener('click', function () {
          if (!ensureInit()) {
            App.toast('Pengenalan suara tidak tersedia di browser ini.', 'err');
            return;
          }
          if (isRecording) {
            Speech.stop();
            isRecording = false;
            App.render();
            return;
          }
          lastResult = null;
          interimText = '';
          const ok = Speech.start(currentTarget);
          if (!ok) App.toast('Tidak bisa memulai mikrofon. Coba lagi.', 'err');
        });
      }

      const skip = document.getElementById('btnSkipTarget');
      if (skip) {
        skip.addEventListener('click', function () {
          currentTarget = pickTarget();
          lastResult = null;
          interimText = '';
          App.render();
        });
      }

      const again = document.getElementById('btnSpeakAgain');
      if (again) {
        again.addEventListener('click', function () {
          lastResult = null;
          interimText = '';
          App.render();
          setTimeout(function () {
            const m = document.getElementById('btnMic');
            if (m) m.click();
          }, 120);
        });
      }

      const next = document.getElementById('btnNextTarget');
      if (next) {
        next.addEventListener('click', function () {
          currentTarget = pickTarget();
          lastResult = null;
          interimText = '';
          App.render();
        });
      }
    }
  });

})();
