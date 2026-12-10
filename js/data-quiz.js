/* =========================================================
   Mandarin Journey — Bank Soal Quiz & Latihan Nada
   ========================================================= */

/* Tipe soal:
   mc      : pilihan ganda (Hanzi -> arti)
   meaning : tebak arti Hanzi
   pinyin  : tebak pinyin yang benar
   fill    : melengkapi kalimat
   listen  : latihan mendengarkan (audio -> pilih Hanzi)
   match   : mencocokkan (ditangani terpisah di UI)
*/

const QUIZ_BANK = [
  /* ---------- TEBAK ARTI HANZI ---------- */
  { type: 'meaning', hanzi: '谢谢', pinyin: 'xièxie', q: 'Apa arti kata berikut?', options: ['Terima kasih', 'Maaf', 'Selamat pagi', 'Sama-sama'], answer: 0, explain: '谢谢 (xièxie) berarti terima kasih. Balasannya 不客气 (bú kèqi).' },
  { type: 'meaning', hanzi: '妈妈', pinyin: 'māma', q: 'Apa arti kata berikut?', options: ['Ayah', 'Ibu', 'Kakak', 'Nenek'], answer: 1, explain: '妈妈 (māma) = ibu. Perhatikan nada 1 pada suku kata pertama dan nada netral pada suku kata kedua.' },
  { type: 'meaning', hanzi: '苹果', pinyin: 'píngguǒ', q: 'Apa arti kata berikut?', options: ['Jeruk', 'Pisang', 'Apel', 'Anggur'], answer: 2, explain: '苹果 (píngguǒ) = apel. 果 (guǒ) berarti buah.' },
  { type: 'meaning', hanzi: '学校', pinyin: 'xuéxiào', q: 'Apa arti kata berikut?', options: ['Rumah sakit', 'Sekolah', 'Toko', 'Kantor'], answer: 1, explain: '学校 (xuéxiào) = sekolah. 学 (belajar) + 校 (lembaga).' },
  { type: 'meaning', hanzi: '熊猫', pinyin: 'xióngmāo', q: 'Apa arti kata berikut?', options: ['Harimau', 'Monyet', 'Panda', 'Gajah'], answer: 2, explain: '熊猫 (xióngmāo) = panda. Secara harfiah "kucing beruang".' },
  { type: 'meaning', hanzi: '便宜', pinyin: 'piányi', q: 'Apa arti kata berikut?', options: ['Mahal', 'Murah', 'Bagus', 'Cepat'], answer: 1, explain: '便宜 (piányi) = murah. Lawannya 贵 (guì) = mahal.' },
  { type: 'meaning', hanzi: '睡觉', pinyin: 'shuìjiào', q: 'Apa arti kata berikut?', options: ['Bangun', 'Mandi', 'Tidur', 'Makan'], answer: 2, explain: '睡觉 (shuìjiào) = tidur. 起床 (qǐchuáng) = bangun tidur.' },
  { type: 'meaning', hanzi: '医生', pinyin: 'yīshēng', q: 'Apa arti kata berikut?', options: ['Guru', 'Dokter', 'Insinyur', 'Pelajar'], answer: 1, explain: '医生 (yīshēng) = dokter. 老师 (lǎoshī) = guru.' },
  { type: 'meaning', hanzi: '朋友', pinyin: 'péngyou', q: 'Apa arti kata berikut?', options: ['Keluarga', 'Teman', 'Tetangga', 'Guru'], answer: 1, explain: '朋友 (péngyou) = teman. 好朋友 (hǎo péngyou) = teman baik.' },
  { type: 'meaning', hanzi: '天气', pinyin: 'tiānqì', q: 'Apa arti kata berikut?', options: ['Waktu', 'Cuaca', 'Musim', 'Suhu'], answer: 1, explain: '天气 (tiānqì) = cuaca. 今天天气很好 = cuaca hari ini bagus.' },

  /* ---------- TEBAK PINYIN ---------- */
  { type: 'pinyin', hanzi: '你好', q: 'Bagaimana pinyin yang benar?', options: ['nǐ hǎo', 'ní hǎo', 'nì hǎo', 'ni hao'], answer: 0, explain: '你好 = nǐ hǎo. Keduanya nada 3; nada 3 + nada 3 membuat suku kata pertama diucapkan nada 2 (nǐ → ní) dalam percakapan cepat.' },
  { type: 'pinyin', hanzi: '汉语', q: 'Bagaimana pinyin yang benar?', options: ['hànyǔ', 'hànyú', 'hānyǔ', 'hànyu'], answer: 0, explain: '汉语 = hànyǔ. 语 (yǔ) bernada 3, ditulis dengan ü karena setelah y.' },
  { type: 'pinyin', hanzi: '中国', q: 'Bagaimana pinyin yang benar?', options: ['Zhōngguó', 'Zhòngguó', 'Zhōngguò', 'Zhongguo'], answer: 0, explain: '中国 = Zhōngguó. 中 nada 1, 国 nada 2.' },
  { type: 'pinyin', hanzi: '咖啡', q: 'Bagaimana pinyin yang benar?', options: ['kāfēi', 'kǎfēi', 'kāféi', 'kāfèi'], answer: 0, explain: '咖啡 = kāfēi. Keduanya nada 1 — kata serapan dari "coffee".' },
  { type: 'pinyin', hanzi: '老师', q: 'Bagaimana pinyin yang benar?', options: ['lǎoshī', 'láoshī', 'lǎoshí', 'lāoshī'], answer: 0, explain: '老师 = lǎoshī. 老 nada 3, 师 nada 1.' },
  { type: 'pinyin', hanzi: '谢谢', q: 'Bagaimana pinyin yang benar?', options: ['xièxie', 'xiēxiē', 'xièxiè', 'xiéxie'], answer: 0, explain: '谢谢 = xièxie. Suku kata kedua bernada netral, jadi ditulis tanpa tanda nada.' },
  { type: 'pinyin', hanzi: '米饭', q: 'Bagaimana pinyin yang benar?', options: ['mǐfàn', 'mífàn', 'mǐfān', 'mìfàn'], answer: 0, explain: '米饭 = mǐfàn. 米 nada 3, 饭 nada 4.' },
  { type: 'pinyin', hanzi: '女儿', q: 'Bagaimana pinyin yang benar?', options: ['nǚ ér', 'nǔ ér', 'nǚ èr', 'nú ér'], answer: 0, explain: '女儿 = nǚ ér. 女 memakai ü (nǚ), 儿 bernada 2.' },

  /* ---------- MELENGKAPI KALIMAT ---------- */
  { type: 'fill', q: 'Lengkapi: 我___印尼人。(Saya orang Indonesia.)', options: ['是', '有', '在', '叫'], answer: 0, explain: 'Pola "Subjek + 是 + kata benda" untuk menyatakan identitas. 我是印尼人 = saya orang Indonesia.' },
  { type: 'fill', q: 'Lengkapi: 我___一个姐姐。(Saya punya satu kakak perempuan.)', options: ['是', '有', '在', '和'], answer: 1, explain: '有 (yǒu) menyatakan kepemilikan. Negasinya 没有, bukan 不有.' },
  { type: 'fill', q: 'Lengkapi: 你___什么名字？(Siapa namamu?)', options: ['是', '有', '叫', '在'], answer: 2, explain: '叫 (jiào) dipakai untuk menanyakan/menyebut nama: 你叫什么名字？' },
  { type: 'fill', q: 'Lengkapi: 我___学习汉语。(Saya sedang belajar Mandarin.)', options: ['在', '是', '有', '也'], answer: 0, explain: '在 + kata kerja menyatakan aksi yang sedang berlangsung: 我在学习 = saya sedang belajar.' },
  { type: 'fill', q: 'Lengkapi: 她___漂亮。(Dia cantik.)', options: ['是', '很', '有', '在'], answer: 1, explain: 'Kata sifat tidak memakai 是. Pola yang benar: Subjek + 很 + kata sifat.' },
  { type: 'fill', q: 'Lengkapi: 我___喝茶。(Saya juga minum teh.)', options: ['都', '也', '和', '很'], answer: 1, explain: '也 (yě) = juga, diletakkan setelah subjek dan sebelum kata kerja.' },
  { type: 'fill', q: 'Lengkapi: 你___印尼人吗？(Apakah kamu orang Indonesia?)', options: ['是', '有', '在', '叫'], answer: 0, explain: 'Pertanyaan yes/no dibentuk dengan menambahkan 吗 di akhir kalimat.' },
  { type: 'fill', q: 'Lengkapi: 我买了___本书。(Saya membeli dua buku.)', options: ['二', '两', '俩', '第'], answer: 1, explain: 'Sebelum kata bantu bilangan (本), angka 2 memakai 两 (liǎng), bukan 二.' },
  { type: 'fill', q: 'Lengkapi: 因为下雨，___我没去。(Karena hujan, maka saya tidak pergi.)', options: ['但是', '所以', '还是', '因为'], answer: 1, explain: 'Pola 因为…所以… = karena… maka…' },
  { type: 'fill', q: 'Lengkapi: 今天比昨天___。(Hari ini lebih panas daripada kemarin.)', options: ['很热', '热', '太热', '热的'], answer: 1, explain: 'Pola perbandingan: A + 比 + B + kata sifat (tanpa 很).' },

  /* ---------- PILIHAN GANDA UMUM ---------- */
  { type: 'mc', q: 'Bagaimana cara mengatakan "selamat pagi"?', options: ['晚上好', '早上好', '再见', '晚安'], answer: 1, explain: '早上好 (zǎoshang hǎo) = selamat pagi. 晚上好 = selamat malam.' },
  { type: 'mc', q: 'Apa lawan kata dari 大 (dà)?', options: ['多', '小', '少', '高'], answer: 1, explain: '大 (besar) ↔ 小 (kecil). 多 (banyak) ↔ 少 (sedikit).' },
  { type: 'mc', q: 'Kata bantu bilangan yang paling umum dipakai adalah…', options: ['本', '只', '个', '杯'], answer: 2, explain: '个 (ge) adalah kata bantu bilangan paling umum dan aman untuk pemula.' },
  { type: 'mc', q: 'Bagaimana mengatakan "Saya tidak punya uang"?', options: ['我不有 钱', '我没有钱', '我不是钱', '我不在钱'], answer: 1, explain: 'Negasi dari 有 selalu 没有 (méiyǒu), bukan 不有.' },
  { type: 'mc', q: 'Partikel 吗 dipakai untuk…', options: ['menyatakan masa lalu', 'membentuk pertanyaan yes/no', 'menyatakan kepemilikan', 'menyatakan perbandingan'], answer: 1, explain: '吗 di akhir kalimat mengubah pernyataan menjadi pertanyaan yes/no.' },
  { type: 'mc', q: 'Manakah yang berarti "kakak perempuan"?', options: ['妹妹', '姐姐', '弟弟', '哥哥'], answer: 1, explain: '姐姐 (jiějie) = kakak perempuan. 妹妹 = adik perempuan.' },
  { type: 'mc', q: 'Apa arti 多少钱？', options: ['Jam berapa?', 'Berapa harganya?', 'Berapa orang?', 'Di mana?'], answer: 1, explain: '多少钱 (duōshao qián) = berapa uangnya / berapa harganya.' },
  { type: 'mc', q: 'Nada keempat dalam bahasa Mandarin adalah…', options: ['tinggi datar', 'naik', 'turun-naik', 'turun tajam'], answer: 3, explain: 'Nada 4 (去声) dimulai tinggi lalu turun tajam, seperti memberi perintah.' },
  { type: 'mc', q: 'Bagaimana menulis "10.000" dalam bahasa Mandarin?', options: ['一千', '一百', '一万', '十千'], answer: 2, explain: '一万 (yíwàn) = 10.000. Bahasa Mandarin mengelompokkan per 10.000, bukan per 1.000.' },
  { type: 'mc', q: 'Kata 好喝 dipakai untuk…', options: ['makanan', 'minuman', 'tempat', 'orang'], answer: 1, explain: '好喝 (hǎohē) untuk minuman; 好吃 (hǎochī) untuk makanan.' },

  /* ---------- LATIHAN MENDENGARKAN ---------- */
  { type: 'listen', audio: '你好', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['你好', '再见', '谢谢', '对不起'], answer: 0, explain: 'Audio membacakan 你好 (nǐ hǎo) = halo.' },
  { type: 'listen', audio: '谢谢', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['不客气', '谢谢', '没关系', '请问'], answer: 1, explain: 'Audio membacakan 谢谢 (xièxie) = terima kasih.' },
  { type: 'listen', audio: '苹果', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['香蕉', '苹果', '米饭', '面条'], answer: 1, explain: 'Audio membacakan 苹果 (píngguǒ) = apel.' },
  { type: 'listen', audio: '老师', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['学生', '医生', '老师', '朋友'], answer: 2, explain: 'Audio membacakan 老师 (lǎoshī) = guru.' },
  { type: 'listen', audio: '中国', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['中国', '印尼', '北京', '汉语'], answer: 0, explain: 'Audio membacakan 中国 (Zhōngguó) = Tiongkok.' },
  { type: 'listen', audio: '咖啡', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['茶', '水', '牛奶', '咖啡'], answer: 3, explain: 'Audio membacakan 咖啡 (kāfēi) = kopi.' },
  { type: 'listen', audio: '妈妈', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['爸爸', '妈妈', '哥哥', '姐姐'], answer: 1, explain: 'Audio membacakan 妈妈 (māma) = ibu.' },
  { type: 'listen', audio: '再见', q: 'Dengarkan audio. Hanzi mana yang sesuai?', options: ['你好', '晚安', '再见', '欢迎'], answer: 2, explain: 'Audio membacakan 再见 (zàijiàn) = selamat tinggal.' }
];

/* ---------- PASANGAN UNTUK SOAL MENCOCOKKAN ---------- */
const MATCH_SETS = [
  {
    title: 'Salam & Ungkapan',
    pairs: [
      { hanzi: '你好', pinyin: 'nǐ hǎo', id: 'halo' },
      { hanzi: '谢谢', pinyin: 'xièxie', id: 'terima kasih' },
      { hanzi: '再见', pinyin: 'zàijiàn', id: 'selamat tinggal' },
      { hanzi: '对不起', pinyin: 'duìbuqǐ', id: 'maaf' },
      { hanzi: '不客气', pinyin: 'bú kèqi', id: 'sama-sama' }
    ]
  },
  {
    title: 'Keluarga',
    pairs: [
      { hanzi: '爸爸', pinyin: 'bàba', id: 'ayah' },
      { hanzi: '妈妈', pinyin: 'māma', id: 'ibu' },
      { hanzi: '哥哥', pinyin: 'gēge', id: 'kakak laki-laki' },
      { hanzi: '妹妹', pinyin: 'mèimei', id: 'adik perempuan' },
      { hanzi: '爷爷', pinyin: 'yéye', id: 'kakek' }
    ]
  },
  {
    title: 'Makanan & Minuman',
    pairs: [
      { hanzi: '米饭', pinyin: 'mǐfàn', id: 'nasi' },
      { hanzi: '面条', pinyin: 'miàntiáo', id: 'mi' },
      { hanzi: '茶', pinyin: 'chá', id: 'teh' },
      { hanzi: '咖啡', pinyin: 'kāfēi', id: 'kopi' },
      { hanzi: '苹果', pinyin: 'píngguǒ', id: 'apel' }
    ]
  },
  {
    title: 'Kata Kerja',
    pairs: [
      { hanzi: '吃', pinyin: 'chī', id: 'makan' },
      { hanzi: '喝', pinyin: 'hē', id: 'minum' },
      { hanzi: '看', pinyin: 'kàn', id: 'melihat' },
      { hanzi: '买', pinyin: 'mǎi', id: 'membeli' },
      { hanzi: '学习', pinyin: 'xuéxí', id: 'belajar' }
    ]
  }
];

/* ---------- LATIHAN NADA ---------- */
const TONE_TRAINING = [
  {
    syllable: 'ma',
    items: [
      { hanzi: '妈', pinyin: 'mā', tone: 1, id: 'ibu' },
      { hanzi: '麻', pinyin: 'má', tone: 2, id: 'rami' },
      { hanzi: '马', pinyin: 'mǎ', tone: 3, id: 'kuda' },
      { hanzi: '骂', pinyin: 'mà', tone: 4, id: 'memarahi' }
    ]
  },
  {
    syllable: 'tang',
    items: [
      { hanzi: '汤', pinyin: 'tāng', tone: 1, id: 'sup' },
      { hanzi: '糖', pinyin: 'táng', tone: 2, id: 'gula' },
      { hanzi: '躺', pinyin: 'tǎng', tone: 3, id: 'berbaring' },
      { hanzi: '烫', pinyin: 'tàng', tone: 4, id: 'panas (menyengat)' }
    ]
  },
  {
    syllable: 'shi',
    items: [
      { hanzi: '诗', pinyin: 'shī', tone: 1, id: 'puisi' },
      { hanzi: '十', pinyin: 'shí', tone: 2, id: 'sepuluh' },
      { hanzi: '史', pinyin: 'shǐ', tone: 3, id: 'sejarah' },
      { hanzi: '是', pinyin: 'shì', tone: 4, id: 'adalah' }
    ]
  },
  {
    syllable: 'yi',
    items: [
      { hanzi: '一', pinyin: 'yī', tone: 1, id: 'satu' },
      { hanzi: '姨', pinyin: 'yí', tone: 2, id: 'bibi (dari ibu)' },
      { hanzi: '椅', pinyin: 'yǐ', tone: 3, id: 'kursi' },
      { hanzi: '亿', pinyin: 'yì', tone: 4, id: 'seratus juta' }
    ]
  }
];

const TONE_INFO = [
  { tone: 1, name: 'Nada 1 — 阴平', mark: 'ā', desc: 'Tinggi dan datar. Seperti menyanyi satu not panjang.', tip: 'Bayangkan suara "aaa" dokter yang stabil.', example: 'mā 妈 (ibu)' },
  { tone: 2, name: 'Nada 2 — 阳平', mark: 'á', desc: 'Mulai sedang lalu naik. Seperti bertanya "hah?".', tip: 'Angkat ujung suara seperti sedang kaget.', example: 'má 麻 (rami)' },
  { tone: 3, name: 'Nada 3 — 上声', mark: 'ǎ', desc: 'Turun rendah lalu naik sedikit.', tip: 'Seperti menghela napas panjang lalu mengangkat suara.', example: 'mǎ 马 (kuda)' },
  { tone: 4, name: 'Nada 4 — 去声', mark: 'à', desc: 'Mulai tinggi lalu turun tajam dan tegas.', tip: 'Seperti memberi perintah singkat: "Pergi!"', example: 'mà 骂 (memarahi)' },
  { tone: 5, name: 'Nada Netral — 轻声', mark: 'a', desc: 'Pendek, ringan, tanpa kontur sendiri.', tip: 'Ucapkan cepat dan lembut, menempel pada nada sebelumnya.', example: 'ma 吗 (partikel tanya)' }
];
