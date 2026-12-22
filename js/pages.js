/* =========================================================
   Mandarin Journey — Quiz, Percakapan, dan Progres
   Dimuat setelah script.js (memakai App.register)
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;
  const shuffle = App.shuffle;
  const pick = App.pick;
  const clamp = App.clamp;

  /* =========================================================
     QUIZ ENGINE
     ========================================================= */
  const QUIZ_SIZE = 10;
  let session = null;

  const TYPE_LABEL = {
    meaning: 'Tebak arti Hanzi',
    pinyin: 'Tebak pinyin',
    fill: 'Lengkapi kalimat',
    mc: 'Pilihan ganda',
    listen: 'Latihan mendengarkan',
    order: 'Susun kalimat',
    translate: 'Terjemahkan',
    match: 'Mencocokkan kosakata'
  };

  /* Penjelasan mengapa sebuah opsi salah */
  function optionHint(q, wrongOpt) {
    if (!wrongOpt) return '';

    if (q.type === 'pinyin') {
      const target = q.hanzi ? (Speech.dictionary[q.hanzi] || '') : '';
      const w = String(wrongOpt);
      if (target) {
        const tTone = w.split('').map(function (c) { return Speech.toneOf(c) || ''; }).join('');
        const tPlain = Speech.stripTone(target);
        const wPlain = Speech.stripTone(w);
        if (wPlain === tPlain && w !== target) {
          return 'Ejaan benar, tetapi tanda nadanya salah. Target "' + target + '" — perhatikan posisi dan jenis tanda nada.';
        }
        return 'Pinyin yang benar adalah "' + target + '". Opsi "' + w + '" mengubah bunyi atau nadanya.';
      }
      return 'Periksa kembali ejaan dan tanda nada pada "' + w + '".';
    }

    if (q.type === 'meaning') {
      return '"' + wrongOpt + '" bukan arti dari ' + (q.hanzi || 'kata ini') + '. Arti yang tepat: ' + q.options[q.answer] + '.';
    }

    if (q.type === 'listen') {
      return 'Audio membacakan ' + (q.audio || '') + ', bukan "' + wrongOpt + '".';
    }

    if (q.type === 'fill') {
      return 'Kata "' + wrongOpt + '" tidak melengkapi pola kalimat ini. Pola yang benar membutuhkan "' + q.options[q.answer] + '".';
    }

    if (q.type === 'translate') {
      return 'Terjemahan "' + wrongOpt + '" mengubah makna atau struktur kalimat. Yang tepat: ' + q.options[q.answer] + '.';
    }

    return '';
  }

  function buildQuestions() {
    const pool = App.filterByLevel(QUIZ_BANK);
    const byType = {};
    pool.forEach(function (q) {
      (byType[q.type] = byType[q.type] || []).push(q);
    });

    const plan = [
      { type: 'meaning', n: 3 },
      { type: 'pinyin', n: 2 },
      { type: 'fill', n: 2 },
      { type: 'mc', n: 2 },
      { type: 'listen', n: 1 },
      { type: 'order', n: 1 },
      { type: 'translate', n: 1 }
    ];

    const out = [];
    plan.forEach(function (p) {
      const src = shuffle(byType[p.type] || []);
      out.push.apply(out, src.slice(0, p.n));
    });

    // Lengkapi bila bank soal untuk level ini kurang
    if (out.length < QUIZ_SIZE) {
      const rest = shuffle(pool.filter(function (q) { return out.indexOf(q) === -1; }));
      out.push.apply(out, rest.slice(0, QUIZ_SIZE - out.length));
    }

    return shuffle(out).slice(0, QUIZ_SIZE).map(function (q) {
      if (q.type === 'order') {
        return Object.assign({}, q, { shuffled: shuffle(q.tokens) });
      }
      const correctText = q.options[q.answer];
      const opts = shuffle(q.options);
      return Object.assign({}, q, {
        options: opts,
        answer: opts.indexOf(correctText)
      });
    });
  }

  function startQuiz() {
    session = {
      questions: buildQuestions(),
      index: 0,
      answers: [],
      score: 0,
      finished: false,
      matchSet: pick(MATCH_SETS),
      matchState: null
    };
    if (location.hash === '#/quiz') App.render();
    else App.go('quiz');
  }

  function quizIntro() {
    const history = App.state.quizHistory;
    const pool = App.filterByLevel(QUIZ_BANK);
    const lv = App.activeLevel();
    const best = history.length
      ? Math.max.apply(null, history.map(function (h) { return Math.round((h.score / h.total) * 100); }))
      : 0;
    const avg = history.length
      ? Math.round(history.reduce(function (a, h) { return a + (h.score / h.total) * 100; }, 0) / history.length)
      : 0;

    return '' +
    '<div class="page-head">' +
      '<h2>Quiz & Latihan</h2>' +
      '<p>10 soal acak dari bank soal: tebak arti, tebak pinyin, melengkapi kalimat, pilihan ganda, mendengarkan, menyusun kalimat, dan menerjemahkan. Setiap jawaban langsung diberi penjelasan.</p>' +
    '</div>' +

    '<div class="mb-16">' + App.levelChipHtml() + '</div>' +

    '<div class="quiz-shell">' +
      '<div class="card card-pad mb-16">' +
        '<div class="row gap-16 wrap" style="justify-content:space-between">' +
          '<div class="grow" style="min-width:220px">' +
            '<span class="eyebrow">Siap mulai?</span>' +
            '<h3 style="font-size:19px;margin:6px 0 6px">Uji pemahamanmu</h3>' +
            '<p class="small muted">' +
              (lv === 'all'
                ? pool.length + ' soal tersedia dari semua level.'
                : pool.length + ' soal tersedia untuk level ' + esc(levelInfo(lv).name) + '.') +
              ' Soal diacak setiap sesi.</p>' +
          '</div>' +
          '<div class="row gap-16">' +
            '<div class="center"><b style="display:block;font-size:22px;color:var(--green-700)">' + best + '%</b><span class="tiny muted">Terbaik</span></div>' +
            '<div class="center"><b style="display:block;font-size:22px;color:var(--green-700)">' + avg + '%</b><span class="tiny muted">Rata-rata</span></div>' +
            '<div class="center"><b style="display:block;font-size:22px;color:var(--green-700)">' + history.length + '</b><span class="tiny muted">Sesi</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="row gap-8 mt-24 wrap">' +
          '<button class="btn btn-primary" id="btnStartQuiz">▶ Mulai quiz (10 soal)</button>' +
          '<button class="btn btn-ghost" id="btnStartMatch">🧩 Latihan mencocokkan</button>' +
        '</div>' +
      '</div>' +

      '<div class="card card-pad">' +
        '<h3 style="font-size:14px;margin-bottom:12px">Jenis soal yang akan kamu temui</h3>' +
        '<div class="stack gap-8">' +
          Object.keys(TYPE_LABEL).map(function (k) {
            const icons = { meaning: '🈶', pinyin: '🔤', fill: '✏️', mc: '✅', listen: '🎧', order: '🧱', translate: '🌐', match: '🧩' };
            return '<div class="row gap-12" style="padding:9px 12px;border-radius:11px;background:var(--green-50)">' +
              '<span style="font-size:16px">' + icons[k] + '</span>' +
              '<span class="small" style="font-weight:600">' + TYPE_LABEL[k] + '</span></div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function quizQuestion() {
    const q = session.questions[session.index];
    const total = session.questions.length;
    const pct = (session.index / total) * 100;
    const answered = session.answers[session.index] != null;

    let prompt = '';
    let questionText = q.q;
    if (q.type === 'meaning') {
      prompt = '<div class="quiz-prompt"><div class="big-hanzi">' + esc(q.hanzi) + '</div>' +
        App.audioBtn(q.hanzi, 'lg') + '</div>';
    } else if (q.type === 'pinyin') {
      prompt = '<div class="quiz-prompt"><div class="big-hanzi">' + esc(q.hanzi) + '</div>' +
        App.audioBtn(q.hanzi, 'lg') + '</div>';
    } else if (q.type === 'listen') {
      prompt = '<div class="quiz-prompt">' +
        '<button class="audio-btn lg" data-speak="' + esc(q.audio) + '" aria-label="Putar audio soal">🔊</button>' +
        '<div class="big-py">Klik untuk memutar audio</div></div>';
    } else if (q.type === 'fill') {
      const sentence = q.q.replace(/^Lengkapi:\s*/, '');
      questionText = 'Lengkapi kalimat berikut';
      prompt = '<div class="quiz-prompt"><div style="font-size:17px;font-weight:600;color:var(--green-800);text-align:center;line-height:1.7">' +
        esc(sentence) + '</div></div>';
    } else if (q.type === 'order') {
      questionText = q.q;
      const chosen = session.orderPicks || [];
      prompt = '<div class="order-answer">' +
        (chosen.length
          ? chosen.map(function (t, i) {
              return '<button class="order-token picked" data-unpick="' + i + '">' + esc(t) + '</button>';
            }).join('')
          : '<span class="tiny muted">Klik kata di bawah untuk menyusun kalimat</span>') +
      '</div>' +
      '<div class="order-pool">' +
        q.shuffled.map(function (t, i) {
          const used = chosen.indexOf(t) !== -1;
          return '<button class="order-token' + (used ? ' used' : '') + '" data-pick="' + i + '"' + (used ? ' disabled' : '') + '>' + esc(t) + '</button>';
        }).join('') +
      '</div>';
    } else if (q.type === 'translate') {
      questionText = q.q;
      prompt = '<div class="quiz-prompt"><div style="font-size:15px;font-weight:600;color:var(--green-800);text-align:center;line-height:1.7">' +
        esc(q.q) + '</div></div>';
    }

    const options = q.type === 'order' ? '' : q.options.map(function (opt, i) {
      let cls = 'option';
      if (answered) {
        if (i === q.answer) cls += ' correct';
        else if (i === session.answers[session.index]) cls += ' wrong';
        else cls += ' dim';
      }
      const isHanzi = /[\u4e00-\u9fff]/.test(opt) && opt.length <= 8;
      return '<button class="' + cls + '" data-opt="' + i + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="key">' + String.fromCharCode(65 + i) + '</span>' +
        '<span class="txt' + (isHanzi ? ' hanzi' : '') + '">' + esc(opt) + '</span>' +
      '</button>';
    }).join('');

    let feedback = '';
    if (answered) {
      const ok = session.answers[session.index] === q.answer;
      const answerText = q.type === 'order' ? q.answer : q.options[q.answer];
      const chosenText = q.type === 'order' ? session.answers[session.index] : q.options[session.answers[session.index]];

      let whyWrong = '';
      if (!ok && q.type !== 'order') {
        const wrongOpt = q.options[session.answers[session.index]];
        const hint = optionHint(q, wrongOpt);
        whyWrong = '<div class="why-wrong">' +
          '<div class="why-row"><span class="why-tag bad">Jawabanmu</span><span class="why-val">' + esc(wrongOpt) + '</span></div>' +
          (hint ? '<div class="why-note">' + esc(hint) + '</div>' : '') +
          '<div class="why-row"><span class="why-tag good">Jawaban benar</span><span class="why-val">' + esc(answerText) + '</span></div>' +
        '</div>';
      } else if (!ok) {
        whyWrong = '<div class="why-wrong">' +
          '<div class="why-row"><span class="why-tag bad">Susunanmu</span><span class="why-val hanzi">' + esc(chosenText) + '</span></div>' +
          '<div class="why-row"><span class="why-tag good">Susunan benar</span><span class="why-val hanzi">' + esc(answerText) + '</span></div>' +
        '</div>';
      }

      feedback = '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' +
        '<b>' + (ok ? '✓ Jawaban benar' : '✕ Belum tepat') + '</b>' +
        '<div class="fb-explain">' + esc(q.explain) + '</div>' +
        whyWrong +
      '</div>';
    }

    const isLast = session.index === total - 1;

    return '' +
    '<div class="quiz-shell">' +
      '<div class="quiz-top">' +
        '<button class="btn btn-ghost btn-sm" id="btnQuitQuiz">✕</button>' +
        App.progressBar(pct) +
        '<span class="quiz-counter">' + (session.index + 1) + ' / ' + total + '</span>' +
      '</div>' +

      '<div class="quiz-card">' +
        '<span class="quiz-type">' + TYPE_LABEL[q.type] + '</span>' +
        '<div class="quiz-q">' + esc(questionText) + '</div>' +
        prompt +
        '<div class="options">' + options + '</div>' +
        (q.type === 'order' && !answered
          ? '<div class="row gap-8 mt-16"><button class="btn btn-primary btn-sm" id="btnCheckOrder">Periksa jawaban</button>' +
            '<button class="btn btn-ghost btn-sm" id="btnResetOrder">Ulangi</button></div>'
          : '') +
        feedback +
        '<div class="quiz-foot">' +
          '<span class="score-live">Skor: ' + session.score + ' / ' + total + '</span>' +
          (answered
            ? '<button class="btn btn-primary" id="btnNextQ">' + (isLast ? 'Lihat hasil →' : 'Soal berikutnya →') + '</button>'
            : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function quizResult() {
    const total = session.questions.length;
    const score = session.score;
    const pct = Math.round((score / total) * 100);

    let emoji = '📚', title = 'Terus berlatih!', msg = 'Jangan menyerah — ulangi materi lalu coba lagi.';
    if (pct >= 90) { emoji = '🏆'; title = 'Luar biasa!'; msg = 'Penguasaanmu sangat baik. Pertahankan!'; }
    else if (pct >= 70) { emoji = '🎉'; title = 'Bagus sekali!'; msg = 'Kamu sudah memahami sebagian besar materi.'; }
    else if (pct >= 50) { emoji = '💪'; title = 'Cukup baik!'; msg = 'Sedikit lagi. Fokus pada soal yang salah.'; }

    const review = session.questions.map(function (q, i) {
      const chosen = session.answers[i];
      const ok = chosen === q.answer;
      const label = q.type === 'order'
        ? q.answer
        : q.hanzi
          ? q.hanzi + (q.pinyin ? ' (' + q.pinyin + ')' : '')
          : q.q;
      const detail = ok
        ? 'Benar'
        : q.type === 'order'
          ? 'Jawabanmu: ' + esc(chosen) + ' · Benar: ' + esc(q.answer)
          : 'Jawabanmu: ' + esc(q.options[chosen]) + ' · Benar: ' + esc(q.options[q.answer]);
      return '<div class="review-item">' +
        '<span class="mark">' + (ok ? '✅' : '❌') + '</span>' +
        '<span class="body"><b>' + esc(label) + '</b>' +
        '<span>' + detail + '</span></span>' +
      '</div>';
    }).join('');

    return '' +
    '<div class="quiz-shell">' +
      '<div class="result-card">' +
        '<div class="result-emoji">' + emoji + '</div>' +
        '<h2>' + title + '</h2>' +
        '<p>' + msg + '</p>' +
        '<div class="result-score"><b>' + pct + '</b><span>%</span></div>' +
        '<div class="result-stats">' +
          '<div class="result-stat"><b>' + score + '/' + total + '</b><span>Jawaban benar</span></div>' +
          '<div class="result-stat"><b>+' + (score * 5) + '</b><span>Poin diperoleh</span></div>' +
          '<div class="result-stat"><b>' + (total - score) + '</b><span>Perlu diulang</span></div>' +
        '</div>' +
        '<div class="row gap-8" style="justify-content:center;flex-wrap:wrap">' +
          '<button class="btn btn-primary" id="btnRetryQuiz">🔄 Ulangi quiz</button>' +
          '<button class="btn btn-ghost" data-goto="materials">📚 Ulangi materi</button>' +
          '<button class="btn btn-ghost" data-goto="progress">📈 Lihat progres</button>' +
        '</div>' +
        '<div class="review-list"><h3 style="font-size:14px;margin-bottom:10px">Pembahasan</h3>' + review + '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Mencocokkan ---------- */
  function matchView() {
    const set = session.matchSet;
    if (!session.matchState) {
      session.matchState = {
        left: shuffle(set.pairs.map(function (p, i) { return { i: i, text: p.hanzi, hanzi: true }; })),
        right: shuffle(set.pairs.map(function (p, i) { return { i: i, text: p.id, hanzi: false }; })),
        selected: null,
        matched: [],
        wrong: 0
      };
    }
    const st = session.matchState;
    const done = st.matched.length === set.pairs.length;

    const left = st.left.map(function (item) {
      const isMatched = st.matched.indexOf(item.i) !== -1;
      const isSel = st.selected && st.selected.side === 'left' && st.selected.i === item.i;
      return '<button class="match-item' + (isMatched ? ' matched' : '') + (isSel ? ' sel' : '') + '" ' +
        'data-side="left" data-i="' + item.i + '"' + (isMatched ? ' disabled' : '') + '>' +
        '<span class="hanzi">' + esc(item.text) + '</span></button>';
    }).join('');

    const right = st.right.map(function (item) {
      const isMatched = st.matched.indexOf(item.i) !== -1;
      const isSel = st.selected && st.selected.side === 'right' && st.selected.i === item.i;
      return '<button class="match-item' + (isMatched ? ' matched' : '') + (isSel ? ' sel' : '') + '" ' +
        'data-side="right" data-i="' + item.i + '"' + (isMatched ? ' disabled' : '') + '>' +
        esc(item.text) + '</button>';
    }).join('');

    return '' +
    '<div class="quiz-shell">' +
      '<div class="row gap-8 mb-16 wrap">' +
        '<button class="btn btn-ghost btn-sm" data-goto="quiz">← Kembali</button>' +
        '<span class="badge">' + esc(set.title) + '</span>' +
        '<span class="badge gold">' + st.matched.length + '/' + set.pairs.length + ' cocok</span>' +
      '</div>' +
      '<div class="quiz-card">' +
        '<span class="quiz-type">🧩 Mencocokkan kosakata</span>' +
        '<div class="quiz-q">Pasangkan Hanzi dengan arti yang tepat</div>' +
        '<p class="small muted">Klik satu kartu di kolom kiri, lalu klik pasangannya di kolom kanan.</p>' +
        '<div class="match-board">' +
          '<div class="match-col">' + left + '</div>' +
          '<div class="match-col">' + right + '</div>' +
        '</div>' +
        (done
          ? '<div class="feedback ok mt-16"><b>🎉 Semua pasangan benar!</b>' +
            'Kamu menyelesaikan latihan dengan ' + st.wrong + ' kesalahan. +' + (set.pairs.length * 3) + ' poin.</div>' +
            '<div class="row gap-8 mt-16"><button class="btn btn-primary" id="btnMatchAgain">Latihan set lain</button>' +
            '<button class="btn btn-ghost" data-goto="quiz">Kembali ke quiz</button></div>'
          : '') +
      '</div>' +
    '</div>';
  }

  function bindMatch() {
    const st = session.matchState;
    if (!st) return;

    document.querySelectorAll('.match-item').forEach(function (el) {
      el.addEventListener('click', function () {
        const side = el.getAttribute('data-side');
        const i = parseInt(el.getAttribute('data-i'), 10);

        if (!st.selected) {
          st.selected = { side: side, i: i };
          App.render();
          return;
        }

        if (st.selected.side === side) {
          st.selected = { side: side, i: i };
          App.render();
          return;
        }

        if (st.selected.i === i) {
          st.matched.push(i);
          st.selected = null;
          if (st.matched.length === session.matchSet.pairs.length) {
            App.touchActivity();
            App.addPoints(session.matchSet.pairs.length * 3, 'Menyelesaikan latihan mencocokkan');
            App.toast('Semua pasangan benar! +' + (session.matchSet.pairs.length * 3) + ' poin', 'gold');
          }
          App.render();
        } else {
          st.wrong += 1;
          st.selected = null;
          App.toast('Belum cocok, coba lagi', 'err');
          App.render();
        }
      });
    });

    const again = document.getElementById('btnMatchAgain');
    if (again) {
      again.addEventListener('click', function () {
        session.matchSet = pick(MATCH_SETS);
        session.matchState = null;
        App.render();
      });
    }
  }

  /* ---------- Registrasi view quiz ---------- */
  App.onRouteLeave(function (from) {
    if (from === 'quiz') session = null;
  });

  App.register('quiz', {
    title: 'Quiz & Latihan',
    subtitle: 'Uji pemahaman dengan 8 jenis soal',
    render: function () {
      if (!session) return quizIntro();
      if (session.mode === 'match') return matchView();
      if (session.finished) return quizResult();
      return quizQuestion();
    },
    after: function () {
      if (!session) {
        App.bindLevelChips();
        const start = document.getElementById('btnStartQuiz');
        if (start) start.addEventListener('click', function () {
          session = null;
          startQuiz();
        });
        const match = document.getElementById('btnStartMatch');
        if (match) match.addEventListener('click', function () {
          session = { mode: 'match', matchSet: pick(MATCH_SETS), matchState: null };
          App.render();
        });
        return;
      }

      if (session.mode === 'match') { bindMatch(); return; }
      if (session.finished) {
        const retry = document.getElementById('btnRetryQuiz');
        if (retry) retry.addEventListener('click', function () { session = null; startQuiz(); });
        return;
      }

      const q = session.questions[session.index];
      const answered = session.answers[session.index] != null;

      if (q.type === 'order' && !answered) {
        if (!session.orderPicks) session.orderPicks = [];

        document.querySelectorAll('[data-pick]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const i = parseInt(btn.getAttribute('data-pick'), 10);
            const token = q.shuffled[i];
            if (session.orderPicks.indexOf(token) !== -1) return;
            session.orderPicks.push(token);
            App.render();
          });
        });

        document.querySelectorAll('[data-unpick]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const i = parseInt(btn.getAttribute('data-unpick'), 10);
            session.orderPicks.splice(i, 1);
            App.render();
          });
        });

        const check = document.getElementById('btnCheckOrder');
        if (check) {
          check.addEventListener('click', function () {
            const built = session.orderPicks.join('');
            const correct = q.answer.replace(/[，。！？、\s]/g, '');
            const ok = built.replace(/[，。！？、\s]/g, '') === correct;
            session.answers[session.index] = ok ? q.answer : built;
            if (ok) session.score += 1;
            session.orderPicks = [];
            App.render();
          });
        }

        const reset = document.getElementById('btnResetOrder');
        if (reset) {
          reset.addEventListener('click', function () {
            session.orderPicks = [];
            App.render();
          });
        }
        return;
      }

      document.querySelectorAll('[data-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (session.answers[session.index] != null) return;
          const chosen = parseInt(btn.getAttribute('data-opt'), 10);
          session.answers[session.index] = chosen;
          if (chosen === q.answer) session.score += 1;
          App.render();
        });
      });

      const next = document.getElementById('btnNextQ');
      if (next) {
        next.addEventListener('click', function () {
          if (session.index < session.questions.length - 1) {
            session.index += 1;
            App.render();
          } else {
            finishQuiz();
          }
        });
      }

      const quit = document.getElementById('btnQuitQuiz');
      if (quit) {
        quit.addEventListener('click', function () {
          App.openModal(
            '<h3>Keluar dari quiz?</h3><p>Progres sesi ini akan hilang dan tidak dicatat.</p>' +
            '<div class="modal-actions"><button class="btn btn-ghost btn-sm" data-close="1">Lanjut mengerjakan</button>' +
            '<button class="btn btn-primary btn-sm" id="quitYes">Keluar</button></div>'
          );
          document.getElementById('quitYes').addEventListener('click', function () {
            session = null;
            App.closeModal();
            App.render();
          });
        });
      }

      if (answered && q.type === 'listen') {
        // tidak auto-play agar tidak mengganggu
      }
    }
  });

  function finishQuiz() {    const total = session.questions.length;
    const score = session.score;
    const pct = Math.round((score / total) * 100);

    session.finished = true;

    App.state.quizHistory.unshift({
      date: new Date().toISOString(),
      score: score,
      total: total
    });
    if (App.state.quizHistory.length > 40) App.state.quizHistory.length = 40;

    App.state.daily.quizzes += 1;
    App.touchActivity();
    App.addPoints(score * 5, 'Menyelesaikan quiz: ' + score + '/' + total);
    App.save();
    App.render();

    if (pct >= 70) App.toast('Quiz selesai! +' + (score * 5) + ' poin', 'gold');
  }

  /* =========================================================
     VIEW: Conversation
     ========================================================= */
  let activeConv = CONVERSATIONS[0].id;
  let playAllToken = 0;

  function stopConversationPlayback() {
    playAllToken += 1;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
    }
  }

  App.onRouteLeave(function (from) {
    if (from === 'conversation') stopConversationPlayback();
  });

  App.register('conversation', {
    title: 'Percakapan',
    subtitle: 'Latihan dialog sehari-hari',
    render: function () {
      const pool = App.filterByLevel(CONVERSATIONS);
      const conv = pool.find(function (c) { return c.id === activeConv; }) || pool[0];

      if (!conv) {
        return '<div class="page-head"><h2>Latihan Percakapan</h2></div>' +
          '<div class="empty-state"><div class="em">💬</div><h3>Belum ada percakapan di level ini</h3>' +
          '<p>Pilih level lain atau tampilkan semua level.</p>' +
          '<button class="btn btn-primary btn-sm mt-16" data-goto="levels">Pilih level</button></div>';
      }

      // Samakan pilihan aktif dengan dialog yang benar-benar ditampilkan
      // agar tombol "Putar semua" tidak memutar dialog lain.
      if (activeConv !== conv.id) activeConv = conv.id;

      const list = pool.map(function (c) {
        return '<button class="conv-item' + (c.id === conv.id ? ' active' : '') + '" data-conv="' + c.id + '">' +
          '<span class="ci-ico">' + c.icon + '</span>' +
          '<span class="ci-body"><b>' + esc(c.title) + '</b><span class="ci-sub">' + c.lines.length + ' baris · ' + esc(levelInfo(c.levelId).short) + '</span></span>' +
        '</button>';
      }).join('');

      const bubbles = conv.lines.map(function (l) {
        const right = l.who === 'B';
        return '<div class="bubble-row' + (right ? ' right' : '') + '">' +
          '<div class="bubble-avatar">' + esc(l.name.charAt(0)) + '</div>' +
          '<div class="bubble">' +
            '<div class="who">' + esc(l.name) + '</div>' +
            '<div class="h">' + esc(l.hanzi) + '</div>' +
            '<div class="p">' + esc(l.pinyin) + '</div>' +
            '<div class="t">' + esc(l.id) + '</div>' +
            '<div class="bubble-foot">' + App.audioBtn(l.hanzi, 'sm') + '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      const notes = conv.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');

      return '' +
      '<div class="page-head">' +
        '<h2>Latihan Percakapan</h2>' +
        '<p>' + CONVERSATIONS.length + ' situasi sehari-hari dari Basic Mandarin sampai HSK 5, dengan Hanzi, pinyin, terjemahan Indonesia, dan audio. Klik 🔊 pada setiap baris untuk mendengar pelafalannya.</p>' +
      '</div>' +

      '<div class="mb-16">' + App.levelChipHtml() + '</div>' +

      '<div class="conv-layout">' +
        '<div class="conv-list">' + list + '</div>' +
        '<div class="chat-panel">' +
          '<div class="chat-head">' +
            '<div class="mat-ico" style="width:42px;height:42px;flex-basis:42px;font-size:19px">' + conv.icon + '</div>' +
            '<div class="grow"><h3>' + esc(conv.title) + '</h3><p>' + esc(conv.scene) + '</p></div>' +
            '<button class="btn btn-ghost btn-sm" id="btnPlayAll">▶ Putar semua</button>' +
          '</div>' +
          '<div class="chat-body">' + bubbles + '</div>' +
          '<div class="chat-notes"><h4>Catatan bahasa</h4><ul>' + notes + '</ul></div>' +
        '</div>' +
      '</div>';
    },
    after: function () {
      App.bindLevelChips();
      document.querySelectorAll('[data-conv]').forEach(function (el) {
        el.addEventListener('click', function () {
          stopConversationPlayback();
          activeConv = el.getAttribute('data-conv');
          App.render();
        });
      });

      const playAll = document.getElementById('btnPlayAll');
      if (playAll) {
        playAll.addEventListener('click', function () {
          const conv = CONVERSATIONS.find(function (c) { return c.id === activeConv; });
          if (!conv) return;
          stopConversationPlayback();
          const token = playAllToken;
          let i = 0;
          let failures = 0;
          const nextLine = function () {
            if (token !== playAllToken) return;
            if (i >= conv.lines.length) {
              App.toast('Pemutaran percakapan selesai');
              return;
            }
            const line = conv.lines[i++];
            App.speak(line.hanzi, null, function (ok) {
              if (token !== playAllToken) return;
              if (!ok) {
                failures += 1;
                if (failures >= 2) return; // suara tidak tersedia, hentikan antrean
              }
              window.setTimeout(nextLine, 250);
            });
          };
          nextLine();
          App.toast('Memutar seluruh percakapan');
        });
      }
    }
  });

  /* =========================================================
     VIEW: Progress
     ========================================================= */
  App.register('progress', {
    title: 'Progres Belajar',
    subtitle: 'Statistik dan riwayat aktivitas',
    render: function () {
      const st = App.state;
      const done = st.completed.length;
      const total = MATERIALS.length;
      const pct = App.materialProgress();
      const learned = st.learned.length;
      const vocabTotal = App.totalVocabCount();
      const history = st.quizHistory;
      const avg = history.length
        ? Math.round(history.reduce(function (a, h) { return a + (h.score / h.total) * 100; }, 0) / history.length)
        : 0;
      const best = history.length
        ? Math.max.apply(null, history.map(function (h) { return Math.round((h.score / h.total) * 100); }))
        : 0;
      const goal = st.profile.dailyGoal || 20;
      const goalPct = Math.round((st.daily.points / goal) * 100);

      const levelRows = LEVELS.map(function (lv) {
        const items = MATERIALS.filter(function (m) { return m.levelId === lv.id; });
        const doneCount = items.filter(function (m) { return st.completed.indexOf(m.id) !== -1; }).length;
        const p = items.length ? Math.round((doneCount / items.length) * 100) : 0;
        return '<div class="level-row">' +
          '<span class="lv-name">' + lv.icon + ' ' + esc(lv.short) + '</span>' +
          App.progressBar(p, lv.id === 'basic' ? '' : 'gold') +
          '<span class="lv-val">' + doneCount + '/' + items.length + '</span>' +
        '</div>';
      }).join('');

      const catRows = VOCAB_CATEGORIES.map(function (c) {
        const items = VOCABULARY.filter(function (v) { return v.cat === c.id; });
        const learnedCount = items.filter(function (v) { return st.learned.indexOf(v.hanzi) !== -1; }).length;
        const p = items.length ? Math.round((learnedCount / items.length) * 100) : 0;
        return '<div class="level-row">' +
          '<span class="lv-name">' + c.icon + ' ' + esc(c.name) + '</span>' +
          App.progressBar(p, 'gold') +
          '<span class="lv-val">' + learnedCount + '/' + items.length + '</span>' +
        '</div>';
      }).join('');

      const speechAvg = st.speech.attempts ? Math.round(st.speech.totalScore / st.speech.attempts) : 0;

      const timeline = st.activity.length
        ? st.activity.slice(0, 14).map(function (a, i) {
            return '<div class="tl-item' + (i === 0 ? ' gold' : '') + '">' +
              '<b>' + esc(a.text) + '</b>' +
              '<span>' + App.formatDate(a.date) + '</span>' +
            '</div>';
          }).join('')
        : '<p class="small muted">Belum ada aktivitas. Mulai materi pertamamu untuk melihat riwayat di sini.</p>';

      const quizRows = history.length
        ? history.slice(0, 8).map(function (h) {
            const p = Math.round((h.score / h.total) * 100);
            const cls = p >= 70 ? 'gold' : p >= 50 ? '' : 'red';
            return '<div class="row gap-12" style="padding:10px 0;border-bottom:1px solid var(--line)">' +
              '<span class="badge ' + cls + '">' + p + '%</span>' +
              '<span class="small grow">' + h.score + ' / ' + h.total + ' benar</span>' +
              '<span class="tiny muted">' + App.formatDate(h.date) + '</span>' +
            '</div>';
          }).join('')
        : '<p class="small muted">Belum ada riwayat quiz.</p>';

      return '' +
      '<div class="page-head">' +
        '<h2>Progres Belajar</h2>' +
        '<p>Semua data tersimpan otomatis di browser ini. Kamu bisa mengulang materi dan quiz kapan saja.</p>' +
      '</div>' +

      '<div class="stat-grid stagger mb-24">' +
        '<div class="stat"><div class="stat-ico">📚</div><div class="stat-body"><b>' + done + '/' + total + '</b><span>Materi selesai</span></div></div>' +
        '<div class="stat"><div class="stat-ico gold">📖</div><div class="stat-body"><b>' + learned + '/' + vocabTotal + '</b><span>Kosakata dipelajari</span></div></div>' +
        '<div class="stat"><div class="stat-ico blue">🎯</div><div class="stat-body"><b>' + avg + '%</b><span>Rata-rata quiz</span></div></div>' +
        '<div class="stat"><div class="stat-ico red">🔥</div><div class="stat-body"><b>' + App.displayStreak() + '</b><span>Streak hari</span></div></div>' +
        '<div class="stat"><div class="stat-ico blue">🎤</div><div class="stat-body"><b>' + speechAvg + '%</b><span>Akurasi bicara</span></div></div>' +
      '</div>' +

      '<div class="progress-grid mb-24">' +
        '<div class="card card-pad">' +
          '<div class="row gap-16" style="justify-content:space-between;align-items:flex-start">' +
            '<div><h3 style="font-size:15px;margin-bottom:4px">Progres keseluruhan</h3>' +
            '<p class="small muted">' + done + ' dari ' + total + ' materi</p></div>' +
            App.ring(pct, { size: 96, stroke: 9, label: 'selesai' }) +
          '</div>' +
          '<div class="mt-16">' + App.progressBar(pct) + '</div>' +
          '<div class="row gap-8 mt-16 wrap">' +
            '<span class="badge">⭐ ' + st.points + ' poin</span>' +
            '<span class="badge gold">🏆 Terbaik ' + best + '%</span>' +
            '<span class="badge gray">🎯 ' + history.length + ' sesi quiz</span>' +
          '</div>' +
        '</div>' +

        '<div class="card card-pad">' +
          '<h3 style="font-size:15px;margin-bottom:4px">Target harian</h3>' +
          '<p class="small muted mb-16">' + st.daily.points + ' dari ' + goal + ' poin hari ini</p>' +
          App.progressBar(goalPct, 'gold thick') +
          '<div class="row gap-16 mt-16">' +
            '<div><b style="font-size:18px;color:var(--green-700)">' + st.daily.materials + '</b><div class="tiny muted">materi hari ini</div></div>' +
            '<div><b style="font-size:18px;color:var(--green-700)">' + st.daily.quizzes + '</b><div class="tiny muted">quiz hari ini</div></div>' +
            '<div><b style="font-size:18px;color:var(--green-700)">' + st.favorites.length + '</b><div class="tiny muted">favorit</div></div>' +
          '</div>' +
          '<p class="tiny muted mt-16">' + (goalPct >= 100 ? '🎉 Target hari ini tercapai!' : 'Selesaikan materi atau quiz untuk menambah poin.') + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="progress-grid mb-24">' +
        '<div class="card card-pad">' +
          '<h3 style="font-size:15px;margin-bottom:8px">Progres per tingkatan</h3>' +
          levelRows +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3 style="font-size:15px;margin-bottom:8px">Kosakata per kategori</h3>' +
          catRows +
        '</div>' +
      '</div>' +

      '<div class="progress-grid">' +
        '<div class="card card-pad">' +
          '<h3 style="font-size:15px;margin-bottom:14px">Riwayat aktivitas</h3>' +
          '<div class="timeline">' + timeline + '</div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<h3 style="font-size:15px;margin-bottom:10px">Riwayat quiz</h3>' +
          quizRows +
          '<div class="row gap-8 mt-16 wrap">' +
            '<button class="btn btn-primary btn-sm" data-goto="quiz">Mulai quiz baru</button>' +
            '<button class="btn btn-ghost btn-sm" data-goto="materials">Lanjut materi</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
  });

})();
