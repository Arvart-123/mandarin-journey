/* =========================================================
   Build data kamus Mandarin dari CC-CIDICT (SQLite)
   Output: js/data/dictionary.js  (window.MJ_DICTIONARY)
   Sumber: https://cidict.org — CC BY-SA 4.0
   ========================================================= */

const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');

const SRC = path.join(__dirname, 'data', 'cc-cidict.db');
const OUT_DIR = path.join(__dirname, '..', 'js', 'data');
const OUT = path.join(OUT_DIR, 'dictionary.js');

(async () => {
  const SQL = await initSqlJs();
  const db = new SQL.Database(fs.readFileSync(SRC));

  const rows = db.exec(`
    select e.id, e.simplified, e.traditional, e.pinyin_marks, e.pinyin_toneless,
           e.nature, e.frequency,
           (select group_concat(d.text, ' | ') from definitions d
             where d.entry_id = e.id order by d.sort_order) as defs
    from entries e
    where e.status = 'active'
    order by e.frequency desc
  `);

  if (!rows[0]) throw new Error('Tidak ada data');

  const cols = rows[0].columns;
  const idx = {};
  cols.forEach((c, i) => { idx[c] = i; });

  const entries = [];
  for (const r of rows[0].values) {
    const simplified = r[idx.simplified];
    const defs = r[idx.defs];
    if (!simplified || !defs) continue;

    entries.push([
      simplified,
      r[idx.traditional] || simplified,
      r[idx.pinyin_marks] || '',
      r[idx.pinyin_toneless] || '',
      r[idx.nature] || '',
      r[idx.frequency] || 0,
      defs
    ]);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const header = `/* =========================================================
   Mandarin Journey — Kamus Mandarin-Indonesia
   Sumber: CC-CIDICT (https://cidict.org)
   Lisensi data: CC BY-SA 4.0
   Dibangun: ${new Date().toISOString()}
   Jumlah entri: ${entries.length}
   Format tiap baris:
   [simplified, traditional, pinyin, pinyinToneless, nature, frequency, definitions]
   ========================================================= */

window.MJ_DICTIONARY_META = {
  source: 'CC-CIDICT',
  url: 'https://cidict.org',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  version: 29,
  entryCount: ${entries.length},
  builtAt: '${new Date().toISOString()}'
};

window.MJ_DICTIONARY = `;

  fs.writeFileSync(OUT, header + JSON.stringify(entries) + ';\n', 'utf8');

  const sizeMB = (fs.statSync(OUT).size / 1024 / 1024).toFixed(1);
  console.log(`OK: ${entries.length} entri -> ${OUT} (${sizeMB} MB)`);
})();
