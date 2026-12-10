/* =========================================================
   Mandarin Journey — Halaman Level (Basic → HSK 5)
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;

  App.register('levels', {
    title: 'Level Pembelajaran',
    subtitle: 'Basic Mandarin sampai HSK 5',
    render: function () {
      const st = App.state;
      const active = App.activeLevel();

      const cards = LEVELS.map(function (lv) {
        const stats = levelStats(lv.id);
        const pct = App.levelProgress(lv.id);
        const doneCount = MATERIALS.filter(function (m) {
          return m.levelId === lv.id && st.completed.indexOf(m.id) !== -1;
        }).length;
        const isActive = active === lv.id;

        return '<div class="level-card' + (isActive ? ' active' : '') + '" style="--lv-accent:' + lv.accent + '">' +
          '<div class="level-head">' +
            '<div class="level-icon">' + lv.icon + '</div>' +
            '<div class="grow" style="min-width:0">' +
              '<div class="row gap-8 wrap">' +
                '<h3 style="font-size:16px">' + esc(lv.name) + '</h3>' +
                (isActive ? '<span class="badge gold">Aktif</span>' : '') +
              '</div>' +
              '<p class="small muted" style="margin-top:3px">' + esc(lv.desc) + '</p>' +
            '</div>' +
          '</div>' +

          '<div class="level-meta">' +
            '<span class="badge">📚 ' + stats.materials + ' materi</span>' +
            '<span class="badge">📖 ' + stats.vocab + ' kata</span>' +
            '<span class="badge">💬 ' + stats.conversations + ' dialog</span>' +
            '<span class="badge">✏️ ' + stats.quiz + ' soal</span>' +
          '</div>' +

          '<div class="mt-16">' +
            '<div class="row gap-8 mb-8" style="justify-content:space-between">' +
              '<span class="tiny muted">Progres materi</span>' +
              '<span class="tiny" style="font-weight:700">' + doneCount + '/' + stats.materials + '</span>' +
            '</div>' +
            App.progressBar(pct, lv.id === 'basic' ? '' : 'gold') +
          '</div>' +

          '<div class="level-foot">' +
            '<span class="tiny muted">Target ' + lv.vocabTarget + ' kosakata</span>' +
            '<div class="row gap-8">' +
              '<button class="btn btn-ghost btn-sm" data-level-open="' + lv.id + '">Lihat isi</button>' +
              '<button class="btn btn-primary btn-sm" data-level-set="' + lv.id + '">' +
                (isActive ? '✓ Dipilih' : 'Pilih level') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join('');

      return '' +
      '<div class="page-head">' +
        '<h2>Level Pembelajaran</h2>' +
        '<p>Pilih level sesuai kemampuanmu. Setiap level memiliki materi, kosakata, percakapan, dan quiz yang disesuaikan dengan standar HSK. Filter level berlaku di seluruh halaman belajar.</p>' +
      '</div>' +

      '<div class="card card-pad mb-24">' +
        '<div class="row gap-16 wrap" style="justify-content:space-between">' +
          '<div class="grow" style="min-width:220px">' +
            '<span class="eyebrow">Level aktif</span>' +
            '<h3 style="font-size:18px;margin:6px 0 4px">' +
              (active === 'all' ? '🌐 Semua level' : levelInfo(active).icon + ' ' + esc(levelInfo(active).name)) + '</h3>' +
            '<p class="small muted">' +
              (active === 'all'
                ? 'Semua materi, kosakata, dan quiz ditampilkan tanpa filter.'
                : 'Hanya konten level ini yang ditampilkan di Materi, Kosakata, Percakapan, dan Quiz.') + '</p>' +
          '</div>' +
          '<div class="row gap-8 wrap">' +
            '<button class="btn btn-ghost btn-sm" data-level-set="all">🌐 Tampilkan semua</button>' +
            '<button class="btn btn-primary btn-sm" data-goto="materials">Buka materi</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="level-grid stagger">' + cards + '</div>' +

      '<div class="card card-pad mt-24">' +
        '<h3 style="font-size:15px;margin-bottom:12px">Standar kosakata HSK</h3>' +
        '<div class="stack gap-8">' +
          LEVELS.map(function (lv) {
            return '<div class="row gap-12" style="padding:9px 12px;border-radius:11px;background:var(--green-50)">' +
              '<span style="font-size:16px">' + lv.icon + '</span>' +
              '<b class="small" style="flex:0 0 96px">' + esc(lv.short) + '</b>' +
              '<span class="small muted grow">' + lv.vocabTarget + ' kosakata</span>' +
              '<span class="tiny muted" style="text-align:right;max-width:52%">' + esc(lv.grammar) + '</span>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    },
    after: function () {
      document.querySelectorAll('[data-level-set]').forEach(function (el) {
        el.addEventListener('click', function () {
          const id = el.getAttribute('data-level-set');
          App.setActiveLevel(id);
          App.toast(id === 'all' ? 'Menampilkan semua level' : 'Level aktif: ' + levelInfo(id).name, 'gold');
          App.render();
        });
      });

      document.querySelectorAll('[data-level-open]').forEach(function (el) {
        el.addEventListener('click', function () {
          const id = el.getAttribute('data-level-open');
          App.setActiveLevel(id);
          App.go('materials');
        });
      });
    }
  });

})();
