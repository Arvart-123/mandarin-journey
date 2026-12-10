/* =========================================================
   Mandarin Journey — Sistem Level (Basic → HSK 5)
   ========================================================= */

const LEVELS = [
  {
    id: 'basic',
    name: 'Basic Mandarin',
    short: 'Basic',
    order: 0,
    icon: '🌱',
    accent: '#23855f',
    desc: 'Fondasi bahasa Mandarin: pinyin, empat nada, salam, angka, keluarga, warna, dan makanan.',
    vocabTarget: 150,
    grammar: 'Pola S + P + O, kata tanya dasar, 是 / 有 / 在'
  },
  {
    id: 'hsk1',
    name: 'HSK 1',
    short: 'HSK 1',
    order: 1,
    icon: '🏅',
    accent: '#1b6b4f',
    desc: 'Level pemula resmi. 150 kosakata untuk kebutuhan dasar sehari-hari.',
    vocabTarget: 150,
    grammar: '吗, 的, 了, kata bantu bilangan, 很 + kata sifat'
  },
  {
    id: 'hsk2',
    name: 'HSK 2',
    short: 'HSK 2',
    order: 2,
    icon: '🥈',
    accent: '#2b6cb0',
    desc: '300 kosakata. Mampu berkomunikasi sederhana tentang rutinitas, belanja, dan cuaca.',
    vocabTarget: 300,
    grammar: '过, 比, 因为…所以, 正在, 得 (complement)'
  },
  {
    id: 'hsk3',
    name: 'HSK 3',
    short: 'HSK 3',
    order: 3,
    icon: '🥉',
    accent: '#a8842a',
    desc: '600 kosakata. Bisa menangani situasi sehari-hari, perjalanan, dan menceritakan pengalaman.',
    vocabTarget: 600,
    grammar: '把, 被, 越来越, 除了…以外, 如果…就'
  },
  {
    id: 'hsk4',
    name: 'HSK 4',
    short: 'HSK 4',
    order: 4,
    icon: '🎖️',
    accent: '#8f2c20',
    desc: '1.200 kosakata. Mampu membahas topik luas dan mengungkapkan pendapat dengan lancar.',
    vocabTarget: 1200,
    grammar: '不但…而且, 即使…也, 无论…都, 连…都, 趋向补语'
  },
  {
    id: 'hsk5',
    name: 'HSK 5',
    short: 'HSK 5',
    order: 5,
    icon: '🏆',
    accent: '#5b3a8f',
    desc: '2.500 kosakata. Membaca artikel, menonton film, dan berpidato dalam bahasa Mandarin.',
    vocabTarget: 2500,
    grammar: '成语, 书面语, 被动复杂句, 假设与让步'
  }
];

const LEVEL_MAP = {};
LEVELS.forEach(function (l) { LEVEL_MAP[l.id] = l; });

/* Normalisasi label level lama ('Dasar', 'HSK 1') ke id level */
function normalizeLevel(raw) {
  if (!raw) return 'basic';
  const s = String(raw).trim().toLowerCase();
  if (s === 'dasar' || s === 'basic' || s === 'pemula') return 'basic';
  const m = s.match(/hsk\s*([1-5])/);
  if (m) return 'hsk' + m[1];
  if (LEVEL_MAP[s]) return s;
  return 'basic';
}

function levelInfo(id) { return LEVEL_MAP[id] || LEVEL_MAP.basic; }

/* Level default untuk kosakata lama yang belum punya field level */
const VOCAB_LEVEL_MAP = {
  hsk1: [
    '外公', '外婆', '丈夫', '妻子', '孩子', '第一', '橙色', '紫色', '灰色', '粉红色',
    '咖啡色', '包子', '蔬菜', '水果', '香蕉', '牛奶', '辣', '甜', '老虎', '大象',
    '猴子', '车站', '机场', '银行', '欢迎', '好久不见', '请问', '请', '没关系', '对不起'
  ],
  hsk2: ['便宜', '高兴', '知道', '觉得', '认识', '一起', '多少', '这', '那', '我们']
};

function vocabLevelOf(word) {
  if (word.level) return normalizeLevel(word.level);
  if (VOCAB_LEVEL_MAP.hsk1.indexOf(word.hanzi) !== -1) return 'hsk1';
  if (VOCAB_LEVEL_MAP.hsk2.indexOf(word.hanzi) !== -1) return 'hsk2';
  return 'basic';
}
