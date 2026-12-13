/* =========================================================
   Build data karakter Hanzi dari Make Me a Hanzi
   Output: js/data/hanzi.js  (window.MJ_HANZI)
   Sumber: https://github.com/skishore/makemeahanzi
   Lisensi: Arphic Public License (data turunan Arphic)
   ========================================================= */

const fs = require('fs');
const path = require('path');
const https = require('https');

const OUT_DIR = path.join(__dirname, '..', 'js', 'data');
const CACHE = path.join(__dirname, 'data', 'dictionary.txt');
const URL = 'https://raw.githubusercontent.com/skishore/makemeahanzi/master/dictionary.txt';

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

(async () => {
  if (!fs.existsSync(CACHE)) {
    console.log('Mengunduh Make Me a Hanzi dictionary.txt ...');
    await download(URL, CACHE);
  }

  const lines = fs.readFileSync(CACHE, 'utf8').split('\n').filter(Boolean);
  console.log('Baris mentah:', lines.length);

  const chars = [];
  for (const line of lines) {
    let o;
    try { o = JSON.parse(line); } catch (e) { continue; }
    const ch = o.character;
    if (!ch) continue;

    // Hanya karakter tunggal (bukan komponen tanda baca)
    if ([...ch].length !== 1) continue;

    const decomposition = o.decomposition || '';
    const radical = o.radical || '';
    const definition = o.definition || '';
    const pinyin = Array.isArray(o.pinyin) ? o.pinyin.join(' ') : '';

    // Komponen: gabungkan hasil dekomposisi + info etimologi (semantik & fonetik)
    const parts = decomposition
      .replace(/[⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻]/g, ' ')
      .split(/\s+/)
      .filter(p => p && p !== '？' && p !== '?' && [...p].length === 1);

    const ety = o.etymology || {};
    const semantic = ety.semantic || '';
    const phonetic = ety.phonetic || '';
    const etyType = ety.type || '';
    const etyHint = ety.hint || '';

    // Pastikan semantik & fonetik ikut terdaftar sebagai komponen
    [semantic, phonetic].forEach(function (p) {
      if (p && [...p].length === 1 && parts.indexOf(p) === -1) parts.push(p);
    });

    chars.push([
      ch, radical, definition, pinyin, decomposition,
      parts.join(''), semantic, phonetic, etyType, etyHint
    ]);  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const header = `/* =========================================================
   Mandarin Journey — Data Karakter Hanzi
   Sumber: Make Me a Hanzi (https://github.com/skishore/makemeahanzi)
   Lisensi: Arphic Public License
   Dibangun: ${new Date().toISOString()}
   Jumlah karakter: ${chars.length}
   Format: [character, radical, definition, pinyin, decomposition, components, semantic, phonetic, etymologyType, etymologyHint]
   ========================================================= */

window.MJ_HANZI_META = {
  source: 'Make Me a Hanzi',
  url: 'https://github.com/skishore/makemeahanzi',
  license: 'Arphic Public License',
  characterCount: ${chars.length},
  builtAt: '${new Date().toISOString()}'
};

window.MJ_HANZI = `;

  const out = path.join(OUT_DIR, 'hanzi.js');
  fs.writeFileSync(out, header + JSON.stringify(chars) + ';\n', 'utf8');
  console.log(`OK: ${chars.length} karakter -> ${out} (${(fs.statSync(out).size / 1024 / 1024).toFixed(1)} MB)`);
})();
