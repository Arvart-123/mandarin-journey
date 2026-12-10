/* =========================================================
   Mandarin Journey — Panduan Konsonan & Vokal (Pinyin)
   Inisial (声母) dan Final (韵母) lengkap dengan contoh
   ========================================================= */

/* ---------- 21 Inisial (声母 shēngmǔ) ---------- */
const PINYIN_INITIALS = [
  {
    group: 'Bibir',
    items: [
      { p: 'b', approx: 'seperti "p" pada "papa" tanpa hembusan', hanzi: '爸', pinyin: 'bà', id: 'ayah', tip: 'Bibir rapat lalu lepas, tanpa semburan udara.' },
      { p: 'p', approx: 'seperti "p" dengan hembusan kuat', hanzi: '怕', pinyin: 'pà', id: 'takut', tip: 'Sama seperti b, tetapi ada semburan udara. Uji dengan kertas di depan mulut.' },
      { p: 'm', approx: 'seperti "m" pada "mama"', hanzi: '妈', pinyin: 'mā', id: 'ibu', tip: 'Bibir rapat, suara keluar lewat hidung.' },
      { p: 'f', approx: 'seperti "f" pada "fajar"', hanzi: '饭', pinyin: 'fàn', id: 'nasi', tip: 'Gigi atas menyentuh bibir bawah.' }
    ]
  },
  {
    group: 'Ujung lidah (gigi)',
    items: [
      { p: 'd', approx: 'seperti "t" pada "tari" tanpa hembusan', hanzi: '大', pinyin: 'dà', id: 'besar', tip: 'Ujung lidah menyentuh gusi atas, tanpa semburan.' },
      { p: 't', approx: 'seperti "t" dengan hembusan kuat', hanzi: '他', pinyin: 'tā', id: 'dia', tip: 'Posisi sama seperti d, tetapi ada semburan udara.' },
      { p: 'n', approx: 'seperti "n" pada "nasi"', hanzi: '你', pinyin: 'nǐ', id: 'kamu', tip: 'Ujung lidah di gusi, suara lewat hidung.' },
      { p: 'l', approx: 'seperti "l" pada "lampu"', hanzi: '来', pinyin: 'lái', id: 'datang', tip: 'Ujung lidah di gusi, udara keluar lewat sisi lidah.' }
    ]
  },
  {
    group: 'Belakang lidah',
    items: [
      { p: 'g', approx: 'seperti "k" pada "kaki" tanpa hembusan', hanzi: '哥', pinyin: 'gē', id: 'kakak laki-laki', tip: 'Pangkal lidah menyentuh langit-langit lunak.' },
      { p: 'k', approx: 'seperti "k" dengan hembusan kuat', hanzi: '看', pinyin: 'kàn', id: 'melihat', tip: 'Posisi sama seperti g, dengan semburan udara.' },
      { p: 'h', approx: 'seperti "h" pada "hari", agak kasar', hanzi: '喝', pinyin: 'hē', id: 'minum', tip: 'Gesekan di pangkal tenggorokan, lebih kasar dari h Indonesia.' }
    ]
  },
  {
    group: 'Depan lidah (langit-langit)',
    items: [
      { p: 'j', approx: 'antara "c" dan "j", tanpa hembusan', hanzi: '家', pinyin: 'jiā', id: 'rumah', tip: 'Bibir agak tersenyum, lidah depan menempel langit-langit. Tidak ada semburan.' },
      { p: 'q', approx: 'seperti "ch" dengan hembusan', hanzi: '去', pinyin: 'qù', id: 'pergi', tip: 'Posisi sama seperti j, tetapi dengan semburan udara kuat.' },
      { p: 'x', approx: 'seperti "sy" pada "syukur"', hanzi: '小', pinyin: 'xiǎo', id: 'kecil', tip: 'Lidah depan dekat langit-langit, udara menggesek. Seperti "sh" tapi lebih tipis.' }
    ]
  },
  {
    group: 'Retroflex (lidah digulung)',
    items: [
      { p: 'zh', approx: 'seperti "j" dengan lidah digulung', hanzi: '中', pinyin: 'zhōng', id: 'tengah', tip: 'Ujung lidah digulung ke belakang langit-langit. Tanpa semburan.' },
      { p: 'ch', approx: 'seperti "c" dengan lidah digulung', hanzi: '吃', pinyin: 'chī', id: 'makan', tip: 'Sama seperti zh, dengan semburan udara kuat.' },
      { p: 'sh', approx: 'seperti "sy" dengan lidah digulung', hanzi: '是', pinyin: 'shì', id: 'adalah', tip: 'Lidah digulung, udara menggesek. Bandingkan dengan x yang lebih tipis.' },
      { p: 'r', approx: 'antara "r" dan "z"', hanzi: '人', pinyin: 'rén', id: 'orang', tip: 'Lidah digulung seperti sh, tetapi bersuara. Tidak seperti r Indonesia.' }
    ]
  },
  {
    group: 'Depan gigi (dental)',
    items: [
      { p: 'z', approx: 'seperti "ts" pada "tsunami"', hanzi: '在', pinyin: 'zài', id: 'di', tip: 'Ujung lidah di belakang gigi atas, tanpa semburan.' },
      { p: 'c', approx: 'seperti "ts" dengan hembusan', hanzi: '菜', pinyin: 'cài', id: 'sayur', tip: 'Sama seperti z, dengan semburan udara kuat.' },
      { p: 's', approx: 'seperti "s" pada "satu"', hanzi: '三', pinyin: 'sān', id: 'tiga', tip: 'Ujung lidah dekat gigi atas, udara menggesek.' }
    ]
  }
];

/* ---------- Final (韵母 yùnmǔ) ---------- */
const PINYIN_FINALS = [
  {
    group: 'Final tunggal',
    items: [
      { p: 'a', approx: 'seperti "a" pada "ayah"', hanzi: '大', pinyin: 'dà', id: 'besar', tip: 'Mulut terbuka lebar, lidah rendah.' },
      { p: 'o', approx: 'seperti "o" pada "obat"', hanzi: '我', pinyin: 'wǒ', id: 'saya', tip: 'Bibir bulat, lidah di belakang.' },
      { p: 'e', approx: 'seperti "e" pada "enak" tapi lebih dalam', hanzi: '喝', pinyin: 'hē', id: 'minum', tip: 'Mulut setengah terbuka, lidah di tengah-belakang. Bukan "e" seperti "meja".' },
      { p: 'i', approx: 'seperti "i" pada "ibu"', hanzi: '你', pinyin: 'nǐ', id: 'kamu', tip: 'Bibir melebar seperti tersenyum.' },
      { p: 'u', approx: 'seperti "u" pada "ular"', hanzi: '书', pinyin: 'shū', id: 'buku', tip: 'Bibir dibulatkan ke depan.' },
      { p: 'ü', approx: 'seperti "u" tapi bibir seperti "i"', hanzi: '女', pinyin: 'nǚ', id: 'perempuan', tip: 'Ucapkan "i" lalu bulatkan bibir seperti "u". Setelah j/q/x/y ditulis "u".' }
    ]
  },
  {
    group: 'Diftong (gabungan vokal)',
    items: [
      { p: 'ai', approx: 'seperti "ai" pada "pantai"', hanzi: '爱', pinyin: 'ài', id: 'cinta', tip: 'Dari a ke i, vokal pertama lebih kuat.' },
      { p: 'ei', approx: 'seperti "ei" pada "geiser"', hanzi: '北', pinyin: 'běi', id: 'utara', tip: 'Dari e ke i, singkat.' },
      { p: 'ao', approx: 'seperti "au" pada "kalau"', hanzi: '好', pinyin: 'hǎo', id: 'baik', tip: 'Dari a ke o, mulut membulat di akhir.' },
      { p: 'ou', approx: 'seperti "ou" pada "souvenir"', hanzi: '手', pinyin: 'shǒu', id: 'tangan', tip: 'Dari o ke u, bibir membulat.' },
      { p: 'ia', approx: 'i + a cepat', hanzi: '家', pinyin: 'jiā', id: 'rumah', tip: 'i pendek lalu a panjang.' },
      { p: 'ie', approx: 'seperti "ye" pada "yesus"', hanzi: '谢', pinyin: 'xiè', id: 'terima kasih', tip: 'i pendek lalu e terbuka.' },
      { p: 'ua', approx: 'u + a cepat', hanzi: '花', pinyin: 'huā', id: 'bunga', tip: 'u pendek lalu a panjang.' },
      { p: 'uo', approx: 'u + o cepat', hanzi: '说', pinyin: 'shuō', id: 'berbicara', tip: 'u pendek lalu o bulat.' },
      { p: 'üe', approx: 'ü + e', hanzi: '学', pinyin: 'xué', id: 'belajar', tip: 'Ditulis "ue" setelah j/q/x/y.' }
    ]
  },
  {
    group: 'Final dengan -n (alveolar)',
    items: [
      { p: 'an', approx: 'seperti "an" pada "angan"', hanzi: '三', pinyin: 'sān', id: 'tiga', tip: 'Ujung lidah menyentuh gusi di akhir.' },
      { p: 'en', approx: 'seperti "en" pada "enak"', hanzi: '人', pinyin: 'rén', id: 'orang', tip: 'Mulut netral, lidah ke gusi.' },
      { p: 'in', approx: 'seperti "in" pada "indah"', hanzi: '心', pinyin: 'xīn', id: 'hati', tip: 'i lalu n, bibir tetap melebar.' },
      { p: 'un', approx: 'u + n', hanzi: '论', pinyin: 'lùn', id: 'berdebat', tip: 'Ditulis "un", sebenarnya "uen".' },
      { p: 'ün', approx: 'ü + n', hanzi: '云', pinyin: 'yún', id: 'awan', tip: 'Ditulis "un" setelah j/q/x/y.' },
      { p: 'ian', approx: 'i + en', hanzi: '天', pinyin: 'tiān', id: 'langit', tip: 'Terdengar seperti "ien", bukan "ian".' },
      { p: 'uan', approx: 'u + an', hanzi: '关', pinyin: 'guān', id: 'menutup', tip: 'u pendek lalu an.' }
    ]
  },
  {
    group: 'Final dengan -ng (velar)',
    items: [
      { p: 'ang', approx: 'seperti "ang" pada "angin"', hanzi: '忙', pinyin: 'máng', id: 'sibuk', tip: 'Pangkal lidah naik ke langit-langit lunak.' },
      { p: 'eng', approx: 'seperti "eng" pada "eneng"', hanzi: '冷', pinyin: 'lěng', id: 'dingin', tip: 'Mulut netral, suara ke hidung.' },
      { p: 'ing', approx: 'seperti "ing" pada "ingin"', hanzi: '明', pinyin: 'míng', id: 'terang', tip: 'i lalu ng, bibir melebar.' },
      { p: 'ong', approx: 'seperti "ong" pada "ongkos"', hanzi: '中', pinyin: 'zhōng', id: 'tengah', tip: 'o bulat lalu ng.' },
      { p: 'iang', approx: 'i + ang', hanzi: '想', pinyin: 'xiǎng', id: 'ingin', tip: 'i pendek lalu ang.' },
      { p: 'iong', approx: 'i + ong', hanzi: '穷', pinyin: 'qióng', id: 'miskin', tip: 'Terdengar seperti "yong".' },
      { p: 'uang', approx: 'u + ang', hanzi: '黄', pinyin: 'huáng', id: 'kuning', tip: 'u pendek lalu ang.' }
    ]
  }
];

/* ---------- Pasangan yang sering tertukar ---------- */
const PINYIN_CONTRASTS = [
  {
    title: 'j / q / x  vs  zh / ch / sh',
    desc: 'j/q/x memakai lidah depan (bibir tersenyum). zh/ch/sh memakai lidah digulung ke belakang.',
    pairs: [
      { a: { p: 'ji', hanzi: '鸡', id: 'ayam' }, b: { p: 'zhi', hanzi: '知', id: 'tahu' } },
      { a: { p: 'qi', hanzi: '七', id: 'tujuh' }, b: { p: 'chi', hanzi: '吃', id: 'makan' } },
      { a: { p: 'xi', hanzi: '西', id: 'barat' }, b: { p: 'shi', hanzi: '是', id: 'adalah' } }
    ]
  },
  {
    title: 'z / c / s  vs  zh / ch / sh',
    desc: 'z/c/s memakai ujung lidah di belakang gigi. zh/ch/sh dengan lidah digulung.',
    pairs: [
      { a: { p: 'zi', hanzi: '字', id: 'aksara' }, b: { p: 'zhi', hanzi: '纸', id: 'kertas' } },
      { a: { p: 'ci', hanzi: '词', id: 'kata' }, b: { p: 'chi', hanzi: '吃', id: 'makan' } },
      { a: { p: 'si', hanzi: '四', id: 'empat' }, b: { p: 'shi', hanzi: '十', id: 'sepuluh' } }
    ]
  },
  {
    title: 'n vs l',
    desc: 'n keluar lewat hidung; l lewat sisi lidah. Coba tutup hidung — jika tidak bisa bersuara, itu n.',
    pairs: [
      { a: { p: 'na', hanzi: '那', id: 'itu' }, b: { p: 'la', hanzi: '拉', id: 'menarik' } },
      { a: { p: 'ni', hanzi: '你', id: 'kamu' }, b: { p: 'li', hanzi: '里', id: 'dalam' } },
      { a: { p: 'nan', hanzi: '南', id: 'selatan' }, b: { p: 'lan', hanzi: '蓝', id: 'biru' } }
    ]
  },
  {
    title: 'an / ang  dan  en / eng',
    desc: 'Akhiran -n: ujung lidah di gusi. Akhiran -ng: pangkal lidah di langit-langit lunak.',
    pairs: [
      { a: { p: 'ban', hanzi: '半', id: 'setengah' }, b: { p: 'bang', hanzi: '帮', id: 'membantu' } },
      { a: { p: 'fen', hanzi: '分', id: 'menit' }, b: { p: 'feng', hanzi: '风', id: 'angin' } },
      { a: { p: 'xin', hanzi: '新', id: 'baru' }, b: { p: 'xing', hanzi: '星', id: 'bintang' } }
    ]
  },
  {
    title: 'u vs ü',
    desc: 'u: bibir bulat ke depan. ü: lidah posisi i, bibir bulat seperti u.',
    pairs: [
      { a: { p: 'shu', hanzi: '书', id: 'buku' }, b: { p: 'xu', hanzi: '需', id: 'butuh' } },
      { a: { p: 'lu', hanzi: '路', id: 'jalan' }, b: { p: 'lü', hanzi: '绿', id: 'hijau' } },
      { a: { p: 'wu', hanzi: '五', id: 'lima' }, b: { p: 'yu', hanzi: '鱼', id: 'ikan' } }
    ]
  }
];

/* ---------- Aturan penulisan pinyin ---------- */
const PINYIN_RULES = [
  { title: 'ü ditulis u setelah j, q, x, y', body: 'jü → ju, qü → qu, xü → xu, yü → yu. Contoh: 去 qù, 学 xué, 鱼 yú.' },
  { title: 'Nada diletakkan di vokal utama', body: 'Urutan prioritas: a > o > e > i/u/ü. Contoh: hǎo (di a), xiè (di e), liù (di u).' },
  { title: 'Suku kata tanpa inisial', body: 'i → yi, u → wu, ü → yu, ia → ya, ua → wa, uo → wo. Contoh: 一 yī, 五 wǔ, 我 wǒ.' },
  { title: 'Singkatan iu, ui, un', body: 'iu = iou, ui = uei, un = uen. Contoh: 六 liù (bukan liòu), 对 duì, 论 lùn.' },
  { title: 'Nada netral tanpa tanda', body: 'Suku kata kedua yang lemah tidak diberi tanda nada: 妈妈 māma, 谢谢 xièxie, 吗 ma.' },
  { title: 'Perubahan nada 3 + 3', body: 'Dua nada 3 berurutan: nada pertama diucapkan nada 2. 你好 nǐ hǎo → ní hǎo. Tulisan tetap nǐ hǎo.' },
  { title: '不 dan 一 berubah nada', body: '不 (bù) → bú sebelum nada 4: 不是 bú shì. 一 (yī) → yí sebelum nada 4, → yì sebelum nada 1/2/3.' }
];

/* ---------- Latihan baca: konsonan + vokal ---------- */
const PINYIN_DRILLS = [
  { syllable: 'ba', hanzi: '八', pinyin: 'bā', id: 'delapan', tone: 1 },
  { syllable: 'pa', hanzi: '怕', pinyin: 'pà', id: 'takut', tone: 4 },
  { syllable: 'ma', hanzi: '妈', pinyin: 'mā', id: 'ibu', tone: 1 },
  { syllable: 'fa', hanzi: '发', pinyin: 'fā', id: 'mengirim', tone: 1 },
  { syllable: 'da', hanzi: '大', pinyin: 'dà', id: 'besar', tone: 4 },
  { syllable: 'ta', hanzi: '他', pinyin: 'tā', id: 'dia', tone: 1 },
  { syllable: 'na', hanzi: '那', pinyin: 'nà', id: 'itu', tone: 4 },
  { syllable: 'la', hanzi: '拉', pinyin: 'lā', id: 'menarik', tone: 1 },
  { syllable: 'gao', hanzi: '高', pinyin: 'gāo', id: 'tinggi', tone: 1 },
  { syllable: 'kan', hanzi: '看', pinyin: 'kàn', id: 'melihat', tone: 4 },
  { syllable: 'hao', hanzi: '好', pinyin: 'hǎo', id: 'baik', tone: 3 },
  { syllable: 'ji', hanzi: '鸡', pinyin: 'jī', id: 'ayam', tone: 1 },
  { syllable: 'qu', hanzi: '去', pinyin: 'qù', id: 'pergi', tone: 4 },
  { syllable: 'xie', hanzi: '谢', pinyin: 'xiè', id: 'terima kasih', tone: 4 },
  { syllable: 'zhi', hanzi: '知', pinyin: 'zhī', id: 'tahu', tone: 1 },
  { syllable: 'chi', hanzi: '吃', pinyin: 'chī', id: 'makan', tone: 1 },
  { syllable: 'shi', hanzi: '是', pinyin: 'shì', id: 'adalah', tone: 4 },
  { syllable: 'ren', hanzi: '人', pinyin: 'rén', id: 'orang', tone: 2 },
  { syllable: 'zi', hanzi: '字', pinyin: 'zì', id: 'aksara', tone: 4 },
  { syllable: 'cai', hanzi: '菜', pinyin: 'cài', id: 'sayur', tone: 4 },
  { syllable: 'san', hanzi: '三', pinyin: 'sān', id: 'tiga', tone: 1 },
  { syllable: 'zhong', hanzi: '中', pinyin: 'zhōng', id: 'tengah', tone: 1 },
  { syllable: 'xue', hanzi: '学', pinyin: 'xué', id: 'belajar', tone: 2 },
  { syllable: 'nv', hanzi: '女', pinyin: 'nǚ', id: 'perempuan', tone: 3 }
];

/* ---------- Target latihan berbicara ---------- */
const SPEECH_TARGETS = [
  { level: 'basic', type: 'kata', hanzi: '你好', pinyin: 'nǐ hǎo', id: 'halo' },
  { level: 'basic', type: 'kata', hanzi: '谢谢', pinyin: 'xièxie', id: 'terima kasih' },
  { level: 'basic', type: 'kata', hanzi: '再见', pinyin: 'zàijiàn', id: 'selamat tinggal' },
  { level: 'basic', type: 'kata', hanzi: '妈妈', pinyin: 'māma', id: 'ibu' },
  { level: 'basic', type: 'kata', hanzi: '老师', pinyin: 'lǎoshī', id: 'guru' },
  { level: 'basic', type: 'kata', hanzi: '中国', pinyin: 'Zhōngguó', id: 'Tiongkok' },
  { level: 'basic', type: 'kata', hanzi: '苹果', pinyin: 'píngguǒ', id: 'apel' },
  { level: 'basic', type: 'kata', hanzi: '米饭', pinyin: 'mǐfàn', id: 'nasi' },
  { level: 'basic', type: 'kata', hanzi: '喝水', pinyin: 'hē shuǐ', id: 'minum air' },
  { level: 'basic', type: 'kata', hanzi: '熊猫', pinyin: 'xióngmāo', id: 'panda' },
  { level: 'hsk1', type: 'kata', hanzi: '对不起', pinyin: 'duìbuqǐ', id: 'maaf' },
  { level: 'hsk1', type: 'kata', hanzi: '没关系', pinyin: 'méi guānxi', id: 'tidak apa-apa' },
  { level: 'hsk1', type: 'kata', hanzi: '很高兴', pinyin: 'hěn gāoxìng', id: 'sangat senang' },
  { level: 'hsk1', type: 'kalimat', hanzi: '我是印尼人。', pinyin: 'Wǒ shì Yìnní rén.', id: 'Saya orang Indonesia.' },
  { level: 'hsk1', type: 'kalimat', hanzi: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', id: 'Siapa namamu?' },
  { level: 'hsk1', type: 'kalimat', hanzi: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', id: 'Sekarang jam berapa?' },
  { level: 'hsk2', type: 'kata', hanzi: '正在', pinyin: 'zhèngzài', id: 'sedang' },
  { level: 'hsk2', type: 'kata', hanzi: '打折', pinyin: 'dǎzhé', id: 'diskon' },
  { level: 'hsk2', type: 'kata', hanzi: '季节', pinyin: 'jìjié', id: 'musim' },
  { level: 'hsk2', type: 'kalimat', hanzi: '我正在学习汉语。', pinyin: 'Wǒ zhèngzài xuéxí hànyǔ.', id: 'Saya sedang belajar Mandarin.' },
  { level: 'hsk2', type: 'kalimat', hanzi: '这件衣服比那件贵。', pinyin: 'Zhè jiàn yīfu bǐ nà jiàn guì.', id: 'Baju ini lebih mahal daripada itu.' },
  { level: 'hsk2', type: 'kalimat', hanzi: '今天天气怎么样？', pinyin: 'Jīntiān tiānqì zěnmeyàng?', id: 'Bagaimana cuaca hari ini?' },
  { level: 'hsk3', type: 'kata', hanzi: '解决', pinyin: 'jiějué', id: 'menyelesaikan' },
  { level: 'hsk3', type: 'kata', hanzi: '后悔', pinyin: 'hòuhuǐ', id: 'menyesal' },
  { level: 'hsk3', type: 'kalimat', hanzi: '我把书放在桌子上了。', pinyin: 'Wǒ bǎ shū fàng zài zhuōzi shang le.', id: 'Saya meletakkan buku di atas meja.' },
  { level: 'hsk3', type: 'kalimat', hanzi: '如果明天下雨，我们就不去。', pinyin: 'Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù.', id: 'Kalau besok hujan, kita tidak pergi.' },
  { level: 'hsk4', type: 'kata', hanzi: '沟通', pinyin: 'gōutōng', id: 'berkomunikasi' },
  { level: 'hsk4', type: 'kata', hanzi: '效率', pinyin: 'xiàolǜ', id: 'efisiensi' },
  { level: 'hsk4', type: 'kalimat', hanzi: '他不但聪明，而且很努力。', pinyin: 'Tā búdàn cōngming, érqiě hěn nǔlì.', id: 'Dia tidak hanya pintar, tapi juga rajin.' },
  { level: 'hsk4', type: 'kalimat', hanzi: '即使失败，我也不后悔。', pinyin: 'Jíshǐ shībài, wǒ yě bú hòuhuǐ.', id: 'Meskipun gagal, saya tidak menyesal.' },
  { level: 'hsk5', type: 'kata', hanzi: '象征', pinyin: 'xiàngzhēng', id: 'melambangkan' },
  { level: 'hsk5', type: 'kata', hanzi: '责任', pinyin: 'zérèn', id: 'tanggung jawab' },
  { level: 'hsk5', type: 'kalimat', hanzi: '随着科技的发展，生活越来越方便。', pinyin: 'Suízhe kējì de fāzhǎn, shēnghuó yuè lái yuè fāngbiàn.', id: 'Seiring perkembangan teknologi, hidup semakin praktis.' },
  { level: 'hsk5', type: 'kalimat', hanzi: '与其抱怨，不如行动。', pinyin: 'Yǔqí bàoyuàn, bùrú xíngdòng.', id: 'Daripada mengeluh, lebih baik bertindak.' }
];
