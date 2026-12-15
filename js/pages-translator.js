/* =========================================================
   Mandarin Journey — Penerjemah Indonesia ke Mandarin
   Menggunakan layanan terjemahan MyMemory (perlu internet).
   ========================================================= */

(function () {
  'use strict';

  const esc = App.esc;
  const MAX_LENGTH = 500;
  let inputText = '';
  let result = '';
  let status = 'idle';
  let errorMessage = '';
  let debounceTimer = null;
  let controller = null;
  let requestId = 0;

  function resultMarkup() {
    if (status === 'idle') {
      return '<div class="translator-placeholder"><span>文</span><p>Hasil terjemahan akan muncul di sini.</p></div>';
    }
    if (status === 'loading') {
      return '<div class="translator-placeholder" role="status"><span>⏳</span><p>Sedang menerjemahkan…</p></div>';
    }
    if (status === 'error') {
      return '<div class="translator-error" role="alert">' + esc(errorMessage) + '</div>';
    }
    return '<div class="translator-output">' +
      '<div class="translator-output-heading">Mandarin Sederhana <span>简体中文</span></div>' +
      '<div class="translator-hanzi" lang="zh-CN">' + esc(result) + '</div>' +
      '<div class="translator-output-actions">' +
        '<button class="btn btn-ghost btn-sm" type="button" data-translate-copy>Salin</button>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-speak="' + esc(result) + '">🔊 Dengarkan</button>' +
      '</div>' +
    '</div>';
  }

  function updateResult() {
    const output = document.getElementById('translatorResult');
    const counter = document.getElementById('translatorCount');
    if (output) output.innerHTML = resultMarkup();
    if (counter) counter.textContent = inputText.length + '/' + MAX_LENGTH;
  }

  async function translateText(text, id) {
    if (controller) controller.abort();
    controller = typeof AbortController !== 'undefined' ? new AbortController() : null;

    const url = 'https://api.mymemory.translated.net/get?q=' +
      encodeURIComponent(text) + '&langpair=id%7Czh-CN';
    try {
      const response = await fetch(url, controller ? { signal: controller.signal } : {});
      if (!response.ok) throw new Error('Layanan terjemahan sedang bermasalah (' + response.status + ').');
      const data = await response.json();
      if (id !== requestId) return;
      if (Number(data.responseStatus) !== 200 || !data.responseData ||
          !String(data.responseData.translatedText || '').trim()) {
        throw new Error(data.responseDetails || 'Terjemahan tidak tersedia. Coba ubah kalimatnya.');
      }

      result = String(data.responseData.translatedText).trim();
      status = 'success';
      errorMessage = '';
      updateResult();
    } catch (error) {
      if (error.name === 'AbortError' || id !== requestId) return;
      status = 'error';
      errorMessage = error.message || 'Tidak dapat menghubungi layanan terjemahan. Periksa koneksi internet.';
      updateResult();
    }
  }

  App.register('translate', {
    title: 'Penerjemah',
    subtitle: 'Terjemahkan bahasa Indonesia ke Mandarin',
    render: function () {
      return '<div class="page-head">' +
        '<h2>Penerjemah Indonesia → Mandarin</h2>' +
        '<p>Ketik kata atau kalimat dalam bahasa Indonesia. Terjemahan Mandarin akan muncul otomatis.</p>' +
      '</div>' +
      '<section class="translator-card card card-pad">' +
        '<div class="translator-languages">' +
          '<div><span class="translator-language-label">Dari</span><b>Bahasa Indonesia</b></div>' +
          '<span class="translator-arrow" aria-hidden="true">→</span>' +
          '<div><span class="translator-language-label">Ke</span><b>中文 · Mandarin Sederhana</b></div>' +
        '</div>' +
        '<div class="translator-columns">' +
          '<div class="translator-input-wrap">' +
            '<label class="translator-label" for="translatorInput">Teks bahasa Indonesia</label>' +
            '<textarea id="translatorInput" class="translator-input" maxlength="' + MAX_LENGTH +
              '" placeholder="Contoh: Saya ingin makan nasi." aria-describedby="translatorCount translatorPrivacy">' +
              esc(inputText) + '</textarea>' +
            '<div class="translator-input-footer">' +
              '<span id="translatorCount">' + inputText.length + '/' + MAX_LENGTH + '</span>' +
              '<button class="btn btn-ghost btn-sm" type="button" data-translate-clear>Hapus</button>' +
            '</div>' +
          '</div>' +
          '<div class="translator-result-wrap">' +
            '<div class="translator-label">Hasil terjemahan</div>' +
            '<div id="translatorResult" class="translator-result" aria-live="polite">' +
              resultMarkup() +
            '</div>' +
          '</div>' +
        '</div>' +
        '<p class="translator-privacy" id="translatorPrivacy">Perlu koneksi internet. Teks yang kamu masukkan dikirim ke layanan MyMemory untuk diterjemahkan; hindari memasukkan informasi pribadi.</p>' +
      '</section>';
    },
    after: function () {
      const input = document.getElementById('translatorInput');
      inputText = inputText.slice(0, MAX_LENGTH);

      input.addEventListener('input', function () {
        inputText = input.value;
        result = '';
        errorMessage = '';
        status = inputText.trim() ? 'loading' : 'idle';
        requestId++;
        const thisRequestId = requestId;

        if (debounceTimer) window.clearTimeout(debounceTimer);
        if (controller) controller.abort();
        updateResult();

        const text = inputText.trim();
        if (!text) return;
        debounceTimer = window.setTimeout(function () {
          translateText(text, thisRequestId);
        }, 450);
      });

      document.querySelector('[data-translate-clear]').addEventListener('click', function () {
        if (debounceTimer) window.clearTimeout(debounceTimer);
        if (controller) controller.abort();
        requestId++;
        inputText = '';
        result = '';
        errorMessage = '';
        status = 'idle';
        input.value = '';
        input.focus();
        updateResult();
      });

      document.getElementById('translatorResult').addEventListener('click', function (event) {
        const copyButton = event.target.closest('[data-translate-copy]');
        if (!copyButton || status !== 'success') return;
        navigator.clipboard.writeText(result).then(function () {
          App.toast('Terjemahan disalin');
        }).catch(function () {
          App.toast('Tidak dapat menyalin. Coba pilih teks secara manual.', 'err');
        });
      });

      updateResult();
    }
  });
})();
