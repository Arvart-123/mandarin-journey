/* =========================================================
   Mandarin Journey — Data Materi Pembelajaran
   12 materi bertahap, dari pengenalan sampai HSK 1
   ========================================================= */

const MATERIALS = [
  {
    id: 'm01',
    order: 1,
    title: 'Pengenalan Bahasa Mandarin',
    subtitle: 'Kenali bahasa, aksara, dan cara belajarnya',
    level: 'Dasar',
    icon: '🌏',
    minutes: 8,
    summary: 'Sebelum mulai, pahami dulu apa itu bahasa Mandarin, mengapa disebut 普通话, dan bagaimana aksara Hanzi bekerja.',
    sections: [
      {
        h: 'Bahasa dengan penutur terbanyak di dunia',
        p: 'Bahasa Mandarin (汉语 hànyǔ) adalah bahasa ibu bagi lebih dari 900 juta orang. Bentuk standarnya disebut 普通话 (pǔtōnghuà) — "bahasa umum" — dan digunakan sebagai bahasa resmi Tiongkok, Taiwan, serta salah satu bahasa resmi Singapura.'
      },
      {
        h: 'Tiga pilar yang harus kamu kuasai',
        p: '<b>1. Pinyin</b> — sistem romanisasi untuk membaca bunyi. <b>2. Nada (声调)</b> — tinggi-rendah suara yang mengubah arti kata. <b>3. Hanzi (汉字)</b> — aksara asli Mandarin. Di Mandarin Journey, kamu belajar ketiganya sekaligus agar tidak buta aksara.'
      },
      {
        h: 'Hanzi: aksara yang menyimpan makna',
        p: 'Setiap Hanzi adalah satu suku kata dan satu morfem. Banyak karakter tersusun dari <i>radikal</i> yang memberi petunjuk arti. Contoh: 女 (nǚ, perempuan) muncul pada 妈 (mā, ibu), 姐 (jiě, kakak perempuan), dan 妹 (mèi, adik perempuan).'
      },
      {
        h: 'Tidak ada konjugasi, tapi ada urutan kata',
        p: 'Kabar baik: kata kerja Mandarin tidak berubah bentuk. Kabar tantangan: urutan kata sangat menentukan makna. Pola dasar yang harus dihafal adalah <b>Subjek + Predikat + Objek</b>, sama seperti bahasa Indonesia.'
      }
    ],
    vocab: [
      { hanzi: '汉语', pinyin: 'hànyǔ', id: 'bahasa Mandarin', example: { hanzi: '我在学习汉语。', pinyin: 'Wǒ zài xuéxí hànyǔ.', id: 'Saya sedang belajar bahasa Mandarin.' } },
      { hanzi: '中文', pinyin: 'Zhōngwén', id: 'bahasa Mandarin (tertulis)', example: { hanzi: '你会说中文吗？', pinyin: 'Nǐ huì shuō Zhōngwén ma?', id: 'Apakah kamu bisa berbicara bahasa Mandarin?' } },
      { hanzi: '普通话', pinyin: 'pǔtōnghuà', id: 'bahasa Mandarin standar', example: { hanzi: '普通话是中国的官方语言。', pinyin: 'Pǔtōnghuà shì Zhōngguó de guānfāng yǔyán.', id: 'Bahasa Mandarin standar adalah bahasa resmi Tiongkok.' } },
      { hanzi: '汉字', pinyin: 'hànzì', id: 'aksara Han', example: { hanzi: '汉字很难写。', pinyin: 'Hànzì hěn nán xiě.', id: 'Aksara Han sulit ditulis.' } },
      { hanzi: '拼音', pinyin: 'pīnyīn', id: 'pinyin (romanisasi)', example: { hanzi: '拼音帮助我们发音。', pinyin: 'Pīnyīn bāngzhù wǒmen fāyīn.', id: 'Pinyin membantu kita melafalkan kata.' } },
      { hanzi: '中国', pinyin: 'Zhōngguó', id: 'Tiongkok', example: { hanzi: '我想去中国旅行。', pinyin: 'Wǒ xiǎng qù Zhōngguó lǚxíng.', id: 'Saya ingin bepergian ke Tiongkok.' } },
      { hanzi: '你好', pinyin: 'nǐ hǎo', id: 'halo', example: { hanzi: '你好，我叫安迪。', pinyin: 'Nǐ hǎo, wǒ jiào Āndí.', id: 'Halo, nama saya Andi.' } }
    ],
    tips: [
      'Belajar 15 menit setiap hari jauh lebih efektif daripada 3 jam sekali seminggu.',
      'Selalu baca Hanzi sambil mendengar audio — jangan hanya menghafal pinyin.',
      'Jangan takut salah nada. Nada diperbaiki lewat latihan mendengar, bukan teori.'
    ]
  },
  {
    id: 'm02',
    order: 2,
    title: 'Pengenalan Pinyin',
    subtitle: 'Cara membaca bunyi Mandarin dengan benar',
    level: 'Dasar',
    icon: '🔤',
    minutes: 10,
    summary: 'Pinyin adalah "jembatan" antara tulisan dan suara. Kuasai inisial, final, dan aturan penulisannya.',
    sections: [
      {
        h: 'Struktur suku kata Mandarin',
        p: 'Satu suku kata Mandarin terdiri dari <b>inisial</b> (声母 shēngmǔ) + <b>final</b> (韵母 yùnmǔ) + <b>nada</b>. Contoh: <b>mā</b> = m (inisial) + a (final) + nada 1. Ada juga suku kata tanpa inisial, seperti 爱 ài.'
      },
      {
        h: '21 inisial yang perlu dikenali',
        p: 'b, p, m, f, d, t, n, l, g, k, h, j, q, x, zh, ch, sh, r, z, c, s. Perhatikan pasangan yang sering tertukar: <b>j/q/x</b> (lidah depan) vs <b>zh/ch/sh</b> (lidah digulung ke belakang).'
      },
      {
        h: 'Final dasar dan gabungan',
        p: 'Final tunggal: a, o, e, i, u, ü. Final gabungan: ai, ei, ao, ou, an, en, ang, eng, ong, ia, ie, iao, iu, ian, in, iang, ing, ua, uo, uai, ui, uan, un, üe, üan, ün.'
      },
      {
        h: 'Aturan penulisan penting',
        p: '<b>1.</b> ü ditulis <b>u</b> setelah j, q, x, y (jü → ju, qü → qu, xü → xu). <b>2.</b> iu = iou, ui = uei, un = uen. <b>3.</b> i berdiri sendiri ditulis <b>yi</b>, u menjadi <b>wu</b>, ü menjadi <b>yu</b>. <b>4.</b> Nada diletakkan di vokal utama: a/o/e didahulukan, lalu i/u/ü terakhir.'
      }
    ],
    vocab: [
      { hanzi: '声母', pinyin: 'shēngmǔ', id: 'inisial', example: { hanzi: '“b” 是一个声母。', pinyin: '“b” shì yí ge shēngmǔ.', id: '“b” adalah sebuah inisial.' } },
      { hanzi: '韵母', pinyin: 'yùnmǔ', id: 'final', example: { hanzi: '“a” 是一个韵母。', pinyin: '“a” shì yí ge yùnmǔ.', id: '“a” adalah sebuah final.' } },
      { hanzi: '声调', pinyin: 'shēngdiào', id: 'nada', example: { hanzi: '汉语有四个声调。', pinyin: 'Hànyǔ yǒu sì ge shēngdiào.', id: 'Bahasa Mandarin memiliki empat nada.' } },
      { hanzi: '发音', pinyin: 'fāyīn', id: 'pelafalan', example: { hanzi: '你的发音很标准。', pinyin: 'Nǐ de fāyīn hěn biāozhǔn.', id: 'Pelafalanmu sangat standar.' } },
      { hanzi: '字母', pinyin: 'zìmǔ', id: 'huruf', example: { hanzi: '拼音字母和英文字母很像。', pinyin: 'Pīnyīn zìmǔ hé Yīngwén zìmǔ hěn xiàng.', id: 'Huruf pinyin mirip dengan huruf Latin.' } },
      { hanzi: '读', pinyin: 'dú', id: 'membaca', example: { hanzi: '请读这个词。', pinyin: 'Qǐng dú zhè ge cí.', id: 'Silakan baca kata ini.' } }
    ],
    tips: [
      'Latih pasangan sulit: z/zh, c/ch, s/sh, j/zh, q/ch, x/sh.',
      'Gunakan cermin untuk memastikan posisi lidah saat mengucapkan zh, ch, sh, r.',
      'Baca pinyin dengan nada, bukan tanpa nada — nada adalah bagian dari kata.'
    ]
  },
  {
    id: 'm03',
    order: 3,
    title: 'Empat Nada dan Nada Netral',
    subtitle: 'Rahasia yang membuat Mandarin terdengar "hidup"',
    level: 'Dasar',
    icon: '🎵',
    minutes: 12,
    summary: 'Nada mengubah arti kata. Satu suku kata yang sama bisa berarti empat hal berbeda hanya karena nadanya.',
    sections: [
      {
        h: 'Nada 1 — 阴平 (nada tinggi datar)',
        p: 'Diucapkan tinggi dan rata, seperti menyanyi satu not panjang. Contoh: <b>mā</b> (妈, ibu). Bayangkan suara dokter memeriksa tenggorokan: "aaa" yang stabil.'
      },
      {
        h: 'Nada 2 — 阳平 (nada naik)',
        p: 'Mulai sedang lalu naik, seperti bertanya "hah?". Contoh: <b>má</b> (麻, rami). Nada ini sering dipakai pada kata tanya.'
      },
      {
        h: 'Nada 3 — 上声 (nada turun-naik)',
        p: 'Turun rendah lalu naik sedikit, seperti menghela napas lalu mengangkat suara. Contoh: <b>mǎ</b> (马, kuda). Dalam percakapan cepat, nada 3 sering hanya diucapkan setengah (rendah datar).'
      },
      {
        h: 'Nada 4 — 去声 (nada turun tajam)',
        p: 'Mulai tinggi lalu turun tajam dan tegas, seperti memberi perintah. Contoh: <b>mà</b> (骂, memarahi).'
      },
      {
        h: 'Nada netral (轻声 qīngshēng)',
        p: 'Diucapkan pendek, ringan, tanpa tanda nada. Contoh: <b>ma</b> (吗, partikel tanya) dan suku kata kedua pada 妈妈 (māma). Nada netral tidak punya kontur sendiri — ia "menempel" pada nada sebelumnya.'
      }
    ],
    vocab: [
      { hanzi: '妈', pinyin: 'mā', id: 'ibu (nada 1)', example: { hanzi: '我妈妈是老师。', pinyin: 'Wǒ māma shì lǎoshī.', id: 'Ibu saya seorang guru.' } },
      { hanzi: '麻', pinyin: 'má', id: 'rami (nada 2)', example: { hanzi: '这种布是麻做的。', pinyin: 'Zhè zhǒng bù shì má zuò de.', id: 'Kain ini terbuat dari rami.' } },
      { hanzi: '马', pinyin: 'mǎ', id: 'kuda (nada 3)', example: { hanzi: '那匹马跑得很快。', pinyin: 'Nà pǐ mǎ pǎo de hěn kuài.', id: 'Kuda itu berlari sangat cepat.' } },
      { hanzi: '骂', pinyin: 'mà', id: 'memarahi (nada 4)', example: { hanzi: '妈妈不要骂我。', pinyin: 'Māma bú yào mà wǒ.', id: 'Ibu, jangan marahi saya.' } },
      { hanzi: '吗', pinyin: 'ma', id: 'partikel tanya (netral)', example: { hanzi: '你好吗？', pinyin: 'Nǐ hǎo ma?', id: 'Apa kabar?' } },
      { hanzi: '汤', pinyin: 'tāng', id: 'sup (nada 1)', example: { hanzi: '汤很热。', pinyin: 'Tāng hěn rè.', id: 'Supnya sangat panas.' } },
      { hanzi: '糖', pinyin: 'táng', id: 'gula (nada 2)', example: { hanzi: '咖啡里要放糖吗？', pinyin: 'Kāfēi lǐ yào fàng táng ma?', id: 'Apakah kopinya perlu diberi gula?' } },
      { hanzi: '躺', pinyin: 'tǎng', id: 'berbaring (nada 3)', example: { hanzi: '他躺在床上。', pinyin: 'Tā tǎng zài chuáng shang.', id: 'Dia berbaring di atas tempat tidur.' } },
      { hanzi: '烫', pinyin: 'tàng', id: 'panas (menyengat) (nada 4)', example: { hanzi: '水很烫，小心！', pinyin: 'Shuǐ hěn tàng, xiǎoxīn!', id: 'Airnya sangat panas, hati-hati!' } }
    ],
    tips: [
      'Ucapkan mā-má-mǎ-mà berulang sambil merekam suara sendiri, lalu bandingkan.',
      'Nada 3 di akhir kalimat terdengar lebih jelas; di tengah kalimat sering melemah.',
      'Kesalahan nada bisa mengubah arti total: 问 (wèn, bertanya) vs 吻 (wěn, mencium).'
    ]
  },
  {
    id: 'm04',
    order: 4,
    title: 'Salam dan Perkenalan',
    subtitle: 'Kesan pertama dalam bahasa Mandarin',
    level: 'HSK 1',
    icon: '🤝',
    minutes: 10,
    summary: 'Sapaan, ucapan terima kasih, permintaan maaf, dan cara memperkenalkan diri dengan sopan.',
    sections: [
      {
        h: 'Sapaan sepanjang hari',
        p: '早上好 (zǎoshang hǎo) untuk pagi, 下午好 (xiàwǔ hǎo) untuk siang/sore, 晚上好 (wǎnshang hǎo) untuk malam. 你好 (nǐ hǎo) bisa dipakai kapan saja. Gunakan 您好 (nín hǎo) untuk orang yang lebih tua atau dihormati.'
      },
      {
        h: 'Memperkenalkan diri',
        p: 'Pola paling penting: <b>我叫 + nama</b> (nama saya ...) dan <b>我是 + nama/orang</b>. Untuk menanyakan nama: <b>你叫什么名字？</b> (nǐ jiào shénme míngzi?).'
      },
      {
        h: 'Etika sopan',
        p: 'Saat meminta sesuatu, awali dengan 请 (qǐng, silakan/mohon). Saat mengganggu perhatian, gunakan 请问 (qǐngwèn, permisi, boleh saya tanya). Saat berterima kasih: 谢谢 (xièxie). Balasannya: 不客气 (bú kèqi).'
      }
    ],
    vocab: [
      { hanzi: '你好', pinyin: 'nǐ hǎo', id: 'halo', example: { hanzi: '你好，很高兴认识你。', pinyin: 'Nǐ hǎo, hěn gāoxìng rènshi nǐ.', id: 'Halo, senang berkenalan denganmu.' } },
      { hanzi: '您好', pinyin: 'nín hǎo', id: 'halo (sopan)', example: { hanzi: '老师，您好！', pinyin: 'Lǎoshī, nín hǎo!', id: 'Guru, halo!' } },
      { hanzi: '早上好', pinyin: 'zǎoshang hǎo', id: 'selamat pagi', example: { hanzi: '早上好，妈妈。', pinyin: 'Zǎoshang hǎo, māma.', id: 'Selamat pagi, ibu.' } },
      { hanzi: '晚上好', pinyin: 'wǎnshang hǎo', id: 'selamat malam', example: { hanzi: '晚上好，请进。', pinyin: 'Wǎnshang hǎo, qǐng jìn.', id: 'Selamat malam, silakan masuk.' } },
      { hanzi: '再见', pinyin: 'zàijiàn', id: 'selamat tinggal', example: { hanzi: '明天见，再见！', pinyin: 'Míngtiān jiàn, zàijiàn!', id: 'Sampai jumpa besok, selamat tinggal!' } },
      { hanzi: '谢谢', pinyin: 'xièxie', id: 'terima kasih', example: { hanzi: '谢谢你的帮助。', pinyin: 'Xièxie nǐ de bāngzhù.', id: 'Terima kasih atas bantuanmu.' } },
      { hanzi: '不客气', pinyin: 'bú kèqi', id: 'sama-sama', example: { hanzi: '不客气，这是我应该做的。', pinyin: 'Bú kèqi, zhè shì wǒ yīnggāi zuò de.', id: 'Sama-sama, ini yang seharusnya saya lakukan.' } },
      { hanzi: '对不起', pinyin: 'duìbuqǐ', id: 'maaf', example: { hanzi: '对不起，我来晚了。', pinyin: 'Duìbuqǐ, wǒ lái wǎn le.', id: 'Maaf, saya datang terlambat.' } },
      { hanzi: '没关系', pinyin: 'méi guānxi', id: 'tidak apa-apa', example: { hanzi: '没关系，我们等一下。', pinyin: 'Méi guānxi, wǒmen děng yíxià.', id: 'Tidak apa-apa, kita tunggu sebentar.' } },
      { hanzi: '我叫', pinyin: 'wǒ jiào', id: 'nama saya', example: { hanzi: '我叫安迪，我是印尼人。', pinyin: 'Wǒ jiào Āndí, wǒ shì Yìnní rén.', id: 'Nama saya Andi, saya orang Indonesia.' } },
      { hanzi: '你叫什么名字？', pinyin: 'nǐ jiào shénme míngzi?', id: 'siapa namamu?', example: { hanzi: '你好，你叫什么名字？', pinyin: 'Nǐ hǎo, nǐ jiào shénme míngzi?', id: 'Halo, siapa namamu?' } },
      { hanzi: '很高兴认识你', pinyin: 'hěn gāoxìng rènshi nǐ', id: 'senang berkenalan', example: { hanzi: '很高兴认识你，希望我们常联系。', pinyin: 'Hěn gāoxìng rènshi nǐ, xīwàng wǒmen cháng liánxì.', id: 'Senang berkenalan, semoga kita sering berkomunikasi.' } }
    ],
    tips: [
      'Orang Tiongkok sering menyebut nama keluarga lebih dulu: 王小明 (Wáng Xiǎomíng) → marga Wang.',
      'Jangan memeluk orang yang baru dikenal; jabat tangan atau angguk sudah cukup.',
      'Untuk menanyakan asal: 你是哪国人？ (nǐ shì nǎ guó rén?) — kamu orang negara mana?'
    ]
  },
  {
    id: 'm05',
    order: 5,
    title: 'Angka dan Waktu',
    subtitle: 'Dari 0 sampai 10.000 dan cara membaca jam',
    level: 'HSK 1',
    icon: '🕐',
    minutes: 12,
    summary: 'Angka Mandarin sangat logis. Setelah menguasai 1–10, kamu bisa membentuk angka apa pun.',
    sections: [
      {
        h: 'Angka dasar 0–10',
        p: '零 (líng) 0, 一 (yī) 1, 二 (èr) 2, 三 (sān) 3, 四 (sì) 4, 五 (wǔ) 5, 六 (liù) 6, 七 (qī) 7, 八 (bā) 8, 九 (jiǔ) 9, 十 (shí) 10.'
      },
      {
        h: 'Membentuk angka besar',
        p: '11 = 十一 (shí yī), 20 = 二十 (èrshí), 25 = 二十五 (èrshí wǔ), 100 = 一百 (yìbǎi), 1000 = 一千 (yìqiān), 10.000 = 一万 (yíwàn). Perhatikan: 2 sebelum satuan ukur memakai <b>两</b> (liǎng), bukan 二 — contoh 两个人 (liǎng ge rén, dua orang).'
      },
      {
        h: 'Membaca jam',
        p: 'Pola: <b>现在几点？</b> (xiànzài jǐ diǎn?) — sekarang jam berapa? Jawab: <b>三点半</b> (sān diǎn bàn) = jam 3 lewat 30 menit. <b>七点一刻</b> (qī diǎn yí kè) = jam 7 lewat 15. <b>差五分八点</b> (chà wǔ fēn bā diǎn) = jam 8 kurang 5 menit.'
      },
      {
        h: 'Hari, tanggal, dan bulan',
        p: 'Urutan tanggal dari besar ke kecil: <b>2026 年 12 月 10 日</b>. Hari dalam seminggu: 星期一 (Senin) sampai 星期六 (Sabtu), 星期日/星期天 (Minggu).'
      }
    ],
    vocab: [
      { hanzi: '零', pinyin: 'líng', id: 'nol', example: { hanzi: '我的电话号码里有两个零。', pinyin: 'Wǒ de diànhuà hàomǎ lǐ yǒu liǎng ge líng.', id: 'Nomor telepon saya ada dua angka nol.' } },
      { hanzi: '一', pinyin: 'yī', id: 'satu', example: { hanzi: '我要一杯茶。', pinyin: 'Wǒ yào yì bēi chá.', id: 'Saya mau satu cangkir teh.' } },
      { hanzi: '二', pinyin: 'èr', id: 'dua', example: { hanzi: '二月很冷。', pinyin: 'Èr yuè hěn lěng.', id: 'Bulan Februari sangat dingin.' } },
      { hanzi: '三', pinyin: 'sān', id: 'tiga', example: { hanzi: '我家有三口人。', pinyin: 'Wǒ jiā yǒu sān kǒu rén.', id: 'Keluarga saya ada tiga orang.' } },
      { hanzi: '十', pinyin: 'shí', id: 'sepuluh', example: { hanzi: '十点上课。', pinyin: 'Shí diǎn shàngkè.', id: 'Kelas dimulai jam sepuluh.' } },
      { hanzi: '两', pinyin: 'liǎng', id: 'dua (untuk satuan)', example: { hanzi: '我买了两个苹果。', pinyin: 'Wǒ mǎi le liǎng ge píngguǒ.', id: 'Saya membeli dua buah apel.' } },
      { hanzi: '点', pinyin: 'diǎn', id: 'jam (titik waktu)', example: { hanzi: '现在几点？', pinyin: 'Xiànzài jǐ diǎn?', id: 'Sekarang jam berapa?' } },
      { hanzi: '半', pinyin: 'bàn', id: 'setengah', example: { hanzi: '我们七点半吃饭。', pinyin: 'Wǒmen qī diǎn bàn chīfàn.', id: 'Kita makan jam setengah delapan.' } },
      { hanzi: '今天', pinyin: 'jīntiān', id: 'hari ini', example: { hanzi: '今天星期几？', pinyin: 'Jīntiān xīngqī jǐ?', id: 'Hari ini hari apa?' } },
      { hanzi: '明天', pinyin: 'míngtiān', id: 'besok', example: { hanzi: '明天见！', pinyin: 'Míngtiān jiàn!', id: 'Sampai jumpa besok!' } },
      { hanzi: '星期', pinyin: 'xīngqī', id: 'minggu (pekan)', example: { hanzi: '星期六我去公园。', pinyin: 'Xīngqīliù wǒ qù gōngyuán.', id: 'Hari Sabtu saya pergi ke taman.' } },
      { hanzi: '分钟', pinyin: 'fēnzhōng', id: 'menit', example: { hanzi: '请等我五分钟。', pinyin: 'Qǐng děng wǒ wǔ fēnzhōng.', id: 'Tolong tunggu saya lima menit.' } }
    ],
    tips: [
      'Angka 1 (yī) berubah nada sebelum nada 4: 一个 dibaca yí ge.',
      'Untuk nomor telepon, angka dibaca satu per satu: 一三八… bukan seratus tiga puluh delapan.',
      'Hafalkan 星期一–星期日 sebagai satu blok, bukan satu per satu.'
    ]
  },
  {
    id: 'm06',
    order: 6,
    title: 'Keluarga',
    subtitle: 'Menyebut anggota keluarga dengan tepat',
    level: 'HSK 1',
    icon: '👨‍👩‍👧',
    minutes: 10,
    summary: 'Bahasa Mandarin membedakan kakak/adik dan sisi ayah/ibu. Ini kunci agar tidak salah sebut.',
    sections: [
      {
        h: 'Kakak dan adik dibedakan',
        p: '哥哥 (gēge) kakak laki-laki, 弟弟 (dìdi) adik laki-laki, 姐姐 (jiějie) kakak perempuan, 妹妹 (mèimei) adik perempuan. Tidak ada kata umum "saudara" yang sesederhana bahasa Indonesia — pilih berdasarkan usia dan gender.'
      },
      {
        h: 'Sisi ayah dan sisi ibu',
        p: 'Kakek dari ayah: 爷爷 (yéye). Kakek dari ibu: 外公 (wàigōng). Nenek dari ayah: 奶奶 (nǎinai). Nenek dari ibu: 外婆 (wàipó). Perbedaan ini menunjukkan betapa pentingnya silsilah dalam budaya Tiongkok.'
      },
      {
        h: 'Menanyakan jumlah anggota keluarga',
        p: 'Pola: <b>你家有几口人？</b> (nǐ jiā yǒu jǐ kǒu rén?) — keluargamu ada berapa orang? Jawab: <b>我家有四口人。</b> (wǒ jiā yǒu sì kǒu rén.) Kata 口 (kǒu) dipakai khusus untuk menghitung anggota keluarga.'
      }
    ],
    vocab: [
      { hanzi: '爸爸', pinyin: 'bàba', id: 'ayah', example: { hanzi: '我爸爸是医生。', pinyin: 'Wǒ bàba shì yīshēng.', id: 'Ayah saya seorang dokter.' } },
      { hanzi: '妈妈', pinyin: 'māma', id: 'ibu', example: { hanzi: '妈妈做的菜很好吃。', pinyin: 'Māma zuò de cài hěn hǎochī.', id: 'Masakan ibu sangat enak.' } },
      { hanzi: '哥哥', pinyin: 'gēge', id: 'kakak laki-laki', example: { hanzi: '我哥哥在北京工作。', pinyin: 'Wǒ gēge zài Běijīng gōngzuò.', id: 'Kakak saya bekerja di Beijing.' } },
      { hanzi: '姐姐', pinyin: 'jiějie', id: 'kakak perempuan', example: { hanzi: '姐姐喜欢看书。', pinyin: 'Jiějie xǐhuan kàn shū.', id: 'Kakak perempuan saya suka membaca buku.' } },
      { hanzi: '弟弟', pinyin: 'dìdi', id: 'adik laki-laki', example: { hanzi: '弟弟今年十岁。', pinyin: 'Dìdi jīnnián shí suì.', id: 'Adik laki-laki saya tahun ini sepuluh tahun.' } },
      { hanzi: '妹妹', pinyin: 'mèimei', id: 'adik perempuan', example: { hanzi: '妹妹很可爱。', pinyin: 'Mèimei hěn kě ài.', id: 'Adik perempuan saya sangat menggemaskan.' } },
      { hanzi: '儿子', pinyin: 'érzi', id: 'anak laki-laki', example: { hanzi: '他们有一个儿子。', pinyin: 'Tāmen yǒu yí ge érzi.', id: 'Mereka punya satu anak laki-laki.' } },
      { hanzi: '女儿', pinyin: 'nǚ ér', id: 'anak perempuan', example: { hanzi: '我女儿喜欢唱歌。', pinyin: 'Wǒ nǚ ér xǐhuan chànggē.', id: 'Anak perempuan saya suka menyanyi.' } },
      { hanzi: '爷爷', pinyin: 'yéye', id: 'kakek (dari ayah)', example: { hanzi: '爷爷每天早上散步。', pinyin: 'Yéye měitiān zǎoshang sànbù.', id: 'Kakek berjalan kaki setiap pagi.' } },
      { hanzi: '奶奶', pinyin: 'nǎinai', id: 'nenek (dari ayah)', example: { hanzi: '奶奶做的饺子最好吃。', pinyin: 'Nǎinai zuò de jiǎozi zuì hǎochī.', id: 'Jiaozi buatan nenek paling enak.' } },
      { hanzi: '几口人', pinyin: 'jǐ kǒu rén', id: 'berapa orang (keluarga)', example: { hanzi: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', id: 'Keluargamu ada berapa orang?' } },
      { hanzi: '有', pinyin: 'yǒu', id: 'punya / ada', example: { hanzi: '我有一个姐姐。', pinyin: 'Wǒ yǒu yí ge jiějie.', id: 'Saya punya satu kakak perempuan.' } }
    ],
    tips: [
      'Untuk menyebut "orang tua" secara umum: 父母 (fùmǔ).',
      'Sebutan untuk pasangan: 丈夫 (zhàngfu) suami, 妻子 (qīzi) istri.',
      'Dalam keluarga besar, urutan usia menentukan sebutan — bukan hanya gender.'
    ]
  },
  {
    id: 'm07',
    order: 7,
    title: 'Warna',
    subtitle: 'Mendeskripsikan benda di sekitarmu',
    level: 'HSK 1',
    icon: '🎨',
    minutes: 8,
    summary: 'Warna dalam Mandarin sering memakai pola 颜色 (yánsè) + nama warna, dan kata 色 (sè) berarti "warna".',
    sections: [
      {
        h: 'Pola dasar',
        p: 'Kata sifat warna langsung diikuti 的 (de) sebelum kata benda: <b>红色的苹果</b> (hóngsè de píngguǒ) — apel merah. Dalam percakapan, 色 sering dihilangkan: 红花 (hóng huā) — bunga merah.'
      },
      {
        h: 'Makna budaya warna',
        p: 'Merah (红) = keberuntungan dan kebahagiaan. Putih (白) sering dikaitkan dengan duka. Kuning (黄) pernah menjadi warna kekaisaran. Hijau (绿) berarti kehidupan, tetapi 绿帽子 (lǜ màozi) memiliki makna kiasan negatif — hati-hati.'
      },
      {
        h: 'Menanyakan warna',
        p: '<b>这是什么颜色？</b> (zhè shì shénme yánsè?) — ini warna apa? Jawab: <b>这是蓝色。</b> (zhè shì lánsè.) — ini biru.'
      }
    ],
    vocab: [
      { hanzi: '颜色', pinyin: 'yánsè', id: 'warna', example: { hanzi: '你最喜欢什么颜色？', pinyin: 'Nǐ zuì xǐhuan shénme yánsè?', id: 'Kamu paling suka warna apa?' } },
      { hanzi: '红色', pinyin: 'hóngsè', id: 'merah', example: { hanzi: '春节的时候，大家都穿红色衣服。', pinyin: 'Chūnjié de shíhou, dàjiā dōu chuān hóngsè yīfu.', id: 'Saat Imlek, semua orang memakai baju merah.' } },
      { hanzi: '黄色', pinyin: 'huángsè', id: 'kuning', example: { hanzi: '香蕉是黄色的。', pinyin: 'Xiāngjiāo shì huángsè de.', id: 'Pisang berwarna kuning.' } },
      { hanzi: '蓝色', pinyin: 'lánsè', id: 'biru', example: { hanzi: '天空是蓝色的。', pinyin: 'Tiānkōng shì lánsè de.', id: 'Langit berwarna biru.' } },
      { hanzi: '绿色', pinyin: 'lǜsè', id: 'hijau', example: { hanzi: '我喜欢绿色的茶。', pinyin: 'Wǒ xǐhuan lǜsè de chá.', id: 'Saya suka teh hijau.' } },
      { hanzi: '黑色', pinyin: 'hēisè', id: 'hitam', example: { hanzi: '他有一辆黑色的车。', pinyin: 'Tā yǒu yí liàng hēisè de chē.', id: 'Dia punya satu mobil hitam.' } },
      { hanzi: '白色', pinyin: 'báisè', id: 'putih', example: { hanzi: '她穿白色的裙子。', pinyin: 'Tā chuān báisè de qúnzi.', id: 'Dia memakai rok putih.' } },
      { hanzi: '紫色', pinyin: 'zǐsè', id: 'ungu', example: { hanzi: '这些花是紫色的。', pinyin: 'Zhèxiē huā shì zǐsè de.', id: 'Bunga-bunga ini berwarna ungu.' } },
      { hanzi: '粉红色', pinyin: 'fěnhóngsè', id: 'merah muda', example: { hanzi: '妹妹喜欢粉红色。', pinyin: 'Mèimei xǐhuan fěnhóngsè.', id: 'Adik perempuan saya suka warna merah muda.' } }
    ],
    tips: [
      'Pola "X 色" bisa dipakai untuk hampir semua warna dasar.',
      'Untuk warna muda/tua tambahkan 浅 (qiǎn, muda) atau 深 (shēn, tua): 浅蓝色, 深绿色.',
      'Jangan tertukar 蓝 (lán, biru) dengan 篮 (lán, keranjang) — nadanya sama, aksaranya beda.'
    ]
  },
  {
    id: 'm08',
    order: 8,
    title: 'Makanan dan Minuman',
    subtitle: 'Memesan, memuji, dan membayar',
    level: 'HSK 1',
    icon: '🍜',
    minutes: 12,
    summary: 'Kosakata kuliner yang paling sering dipakai, plus frasa penting saat makan di restoran.',
    sections: [
      {
        h: 'Makan dan minum',
        p: '吃 (chī) = makan, 喝 (hē) = minum. Perhatikan: untuk sup dipakai 喝 (喝汤 hē tāng), bukan 吃. Untuk obat juga 吃药 (chī yào).'
      },
      {
        h: 'Memuji makanan',
        p: '<b>好吃</b> (hǎochī) untuk makanan, <b>好喝</b> (hǎohē) untuk minuman. Untuk penampilan makanan: <b>好看</b> (hǎokàn). Jangan pakai 好吃 untuk minuman — kedengarannya aneh.'
      },
      {
        h: 'Di restoran',
        p: 'Memanggil pelayan: <b>服务员！</b> (fúwùyuán!). Memesan: <b>我要一个…</b> (wǒ yào yí ge…). Membayar: <b>买单</b> (mǎidān) atau <b>结账</b> (jiézhàng). Menanyakan rekomendasi: <b>有什么好吃的？</b> (yǒu shénme hǎochī de?)'
      }
    ],
    vocab: [
      { hanzi: '米饭', pinyin: 'mǐfàn', id: 'nasi', example: { hanzi: '我要一碗米饭。', pinyin: 'Wǒ yào yì wǎn mǐfàn.', id: 'Saya mau satu mangkuk nasi.' } },
      { hanzi: '面条', pinyin: 'miàntiáo', id: 'mi', example: { hanzi: '这家店的面条很好吃。', pinyin: 'Zhè jiā diàn de miàntiáo hěn hǎochī.', id: 'Mi di toko ini sangat enak.' } },
      { hanzi: '饺子', pinyin: 'jiǎozi', id: 'jiaozi (pangsit Tiongkok)', example: { hanzi: '我们包饺子吧。', pinyin: 'Wǒmen bāo jiǎozi ba.', id: 'Ayo kita membuat jiaozi.' } },
      { hanzi: '鸡蛋', pinyin: 'jīdàn', id: 'telur ayam', example: { hanzi: '我早上吃两个鸡蛋。', pinyin: 'Wǒ zǎoshang chī liǎng ge jīdàn.', id: 'Saya makan dua telur di pagi hari.' } },
      { hanzi: '苹果', pinyin: 'píngguǒ', id: 'apel', example: { hanzi: '苹果多少钱一斤？', pinyin: 'Píngguǒ duōshao qián yì jīn?', id: 'Apel berapa harganya per setengah kilo?' } },
      { hanzi: '茶', pinyin: 'chá', id: 'teh', example: { hanzi: '请给我一杯茶。', pinyin: 'Qǐng gěi wǒ yì bēi chá.', id: 'Tolong beri saya satu cangkir teh.' } },
      { hanzi: '咖啡', pinyin: 'kāfēi', id: 'kopi', example: { hanzi: '我每天喝一杯咖啡。', pinyin: 'Wǒ měitiān hē yì bēi kāfēi.', id: 'Saya minum satu cangkir kopi setiap hari.' } },
      { hanzi: '水', pinyin: 'shuǐ', id: 'air', example: { hanzi: '请给我一瓶水。', pinyin: 'Qǐng gěi wǒ yì píng shuǐ.', id: 'Tolong beri saya satu botol air.' } },
      { hanzi: '好吃', pinyin: 'hǎochī', id: 'enak (makanan)', example: { hanzi: '这个菜真好吃！', pinyin: 'Zhè ge cài zhēn hǎochī!', id: 'Masakan ini benar-benar enak!' } },
      { hanzi: '我饿了', pinyin: 'wǒ è le', id: 'saya lapar', example: { hanzi: '我饿了，我们去吃饭吧。', pinyin: 'Wǒ è le, wǒmen qù chīfàn ba.', id: 'Saya lapar, ayo kita makan.' } }
    ],
    tips: [
      'Satuan porsi: 碗 (wǎn) mangkuk, 杯 (bēi) cangkir, 瓶 (píng) botol, 盘 (pán) piring.',
      'Untuk menyatakan tidak pedas: 不要辣 (bú yào là). Untuk tidak terlalu manis: 不要太甜.',
      'Kata 菜 (cài) berarti "masakan" sekaligus "sayur" — konteks menentukan.'
    ]
  },
  {
    id: 'm09',
    order: 9,
    title: 'Aktivitas Sehari-hari',
    subtitle: 'Menceritakan rutinitas harianmu',
    level: 'HSK 1',
    icon: '🌅',
    minutes: 10,
    summary: 'Kata kerja rutinitas + kata keterangan frekuensi untuk membentuk cerita harian yang natural.',
    sections: [
      {
        h: 'Urutan waktu dalam kalimat',
        p: 'Keterangan waktu selalu di depan kata kerja: <b>我早上七点起床。</b> (wǒ zǎoshang qī diǎn qǐchuáng.) — Saya bangun jam 7 pagi. Bukan "saya bangun jam 7 pagi" dengan urutan bebas.'
      },
      {
        h: 'Kata keterangan frekuensi',
        p: '总是 (zǒngshì) selalu, 常常 (chángcháng) sering, 有时候 (yǒushíhou) kadang-kadang, 很少 (hěn shǎo) jarang, 从来不 (cónglái bù) tidak pernah. Letaknya <b>setelah subjek, sebelum kata kerja</b>.'
      },
      {
        h: 'Pola "setiap hari"',
        p: '每天 (měitiān) + kata kerja. Contoh: <b>我每天学习汉语。</b> (wǒ měitiān xuéxí hànyǔ.) — Saya belajar Mandarin setiap hari.'
      }
    ],
    vocab: [
      { hanzi: '起床', pinyin: 'qǐchuáng', id: 'bangun tidur', example: { hanzi: '我每天六点半起床。', pinyin: 'Wǒ měitiān liù diǎn bàn qǐchuáng.', id: 'Saya bangun jam setengah tujuh setiap hari.' } },
      { hanzi: '刷牙', pinyin: 'shuā yá', id: 'menyikat gigi', example: { hanzi: '起床以后先刷牙。', pinyin: 'Qǐchuáng yǐhòu xiān shuā yá.', id: 'Setelah bangun, sikat gigi dulu.' } },
      { hanzi: '洗澡', pinyin: 'xǐzǎo', id: 'mandi', example: { hanzi: '我晚上洗澡。', pinyin: 'Wǒ wǎnshang xǐzǎo.', id: 'Saya mandi pada malam hari.' } },
      { hanzi: '吃早饭', pinyin: 'chī zǎofàn', id: 'sarapan', example: { hanzi: '你吃早饭了吗？', pinyin: 'Nǐ chī zǎofàn le ma?', id: 'Apakah kamu sudah sarapan?' } },
      { hanzi: '上班', pinyin: 'shàngbān', id: 'pergi bekerja', example: { hanzi: '爸爸八点上班。', pinyin: 'Bàba bā diǎn shàngbān.', id: 'Ayah pergi bekerja jam delapan.' } },
      { hanzi: '学习', pinyin: 'xuéxí', id: 'belajar', example: { hanzi: '我在学习汉语。', pinyin: 'Wǒ zài xuéxí hànyǔ.', id: 'Saya sedang belajar bahasa Mandarin.' } },
      { hanzi: '回家', pinyin: 'huí jiā', id: 'pulang ke rumah', example: { hanzi: '我六点回家。', pinyin: 'Wǒ liù diǎn huí jiā.', id: 'Saya pulang ke rumah jam enam.' } },
      { hanzi: '睡觉', pinyin: 'shuìjiào', id: 'tidur', example: { hanzi: '我十一点睡觉。', pinyin: 'Wǒ shíyī diǎn shuìjiào.', id: 'Saya tidur jam sebelas.' } },
      { hanzi: '每天', pinyin: 'měitiān', id: 'setiap hari', example: { hanzi: '我每天听中文歌。', pinyin: 'Wǒ měitiān tīng Zhōngwén gē.', id: 'Saya mendengarkan lagu Mandarin setiap hari.' } },
      { hanzi: '常常', pinyin: 'chángcháng', id: 'sering', example: { hanzi: '他常常去图书馆。', pinyin: 'Tā chángcháng qù túshūguǎn.', id: 'Dia sering pergi ke perpustakaan.' } }
    ],
    tips: [
      'Gunakan 先…然后… (xiān… ránhòu…) untuk urutan: 先刷牙，然后吃早饭.',
      'Kata 了 menandai aksi yang sudah selesai: 我吃了早饭 (saya sudah sarapan).',
      'Untuk kebiasaan, jangan pakai 了: 我每天吃早饭 (bukan 吃了).'
    ]
  },
  {
    id: 'm10',
    order: 10,
    title: 'Kalimat Dasar',
    subtitle: 'Kerangka kalimat yang bisa dipakai di mana saja',
    level: 'HSK 1',
    icon: '💬',
    minutes: 12,
    summary: 'Enam pola kalimat inti + kata tanya. Kuasai ini dan kamu sudah bisa bercakap sederhana.',
    sections: [
      {
        h: 'Pola 1 — 是 (adalah)',
        p: '<b>Subjek + 是 + kata benda.</b> 我是学生。(wǒ shì xuésheng.) — Saya adalah pelajar. Untuk negasi: 我不是学生 (wǒ bú shì xuésheng).'
      },
      {
        h: 'Pola 2 — 有 (punya/ada)',
        p: '<b>Subjek + 有 + objek.</b> 我有一只猫。(wǒ yǒu yì zhī māo.) — Saya punya satu kucing. Negasi memakai 没有 (méiyǒu), bukan 不有.'
      },
      {
        h: 'Pola 3 — 在 (berada di)',
        p: '<b>Subjek + 在 + tempat.</b> 他在学校。(tā zài xuéxiào.) — Dia di sekolah. 在 juga bisa menjadi kata kerja "sedang": 我在吃饭 (wǒ zài chīfàn) — saya sedang makan.'
      },
      {
        h: 'Pola 4 — kata sifat tanpa 是',
        p: '<b>Subjek + 很 + kata sifat.</b> 她很漂亮。(tā hěn piàoliang.) — Dia sangat cantik. Jangan bilang 她是漂亮 — ini kesalahan pemula paling umum. 很 di sini sering tidak berarti "sangat", hanya penghubung.'
      },
      {
        h: 'Pola 5 — kata tanya',
        p: 'Pertanyaan yes/no: tambahkan <b>吗</b> di akhir. 你是印尼人吗？(nǐ shì Yìnní rén ma?) Kata tanya khusus: 什么 (apa), 谁 (siapa), 哪儿 (di mana), 几 (berapa), 怎么 (bagaimana), 为什么 (mengapa).'
      },
      {
        h: 'Pola 6 — 喜欢 / 想 / 要 / 会',
        p: '喜欢 (suka), 想 (ingin), 要 (mau), 会 (bisa karena belajar), 能 (bisa karena kondisi). Contoh: 我想喝茶 (wǒ xiǎng hē chá) — saya ingin minum teh. 我会说汉语 (wǒ huì shuō hànyǔ) — saya bisa berbahasa Mandarin.'
      }
    ],
    vocab: [
      { hanzi: '是', pinyin: 'shì', id: 'adalah', example: { hanzi: '我是印尼人。', pinyin: 'Wǒ shì Yìnní rén.', id: 'Saya orang Indonesia.' } },
      { hanzi: '有', pinyin: 'yǒu', id: 'punya / ada', example: { hanzi: '你有时间吗？', pinyin: 'Nǐ yǒu shíjiān ma?', id: 'Apakah kamu punya waktu?' } },
      { hanzi: '在', pinyin: 'zài', id: 'di / sedang', example: { hanzi: '妈妈在厨房。', pinyin: 'Māma zài chúfáng.', id: 'Ibu ada di dapur.' } },
      { hanzi: '叫', pinyin: 'jiào', id: 'bernama / memanggil', example: { hanzi: '他叫小明。', pinyin: 'Tā jiào Xiǎomíng.', id: 'Namanya Xiaoming.' } },
      { hanzi: '喜欢', pinyin: 'xǐhuan', id: 'suka', example: { hanzi: '我喜欢中国菜。', pinyin: 'Wǒ xǐhuan Zhōngguó cài.', id: 'Saya suka masakan Tiongkok.' } },
      { hanzi: '会', pinyin: 'huì', id: 'bisa (hasil belajar)', example: { hanzi: '我会说一点汉语。', pinyin: 'Wǒ huì shuō yìdiǎn hànyǔ.', id: 'Saya bisa berbicara sedikit bahasa Mandarin.' } },
      { hanzi: '想', pinyin: 'xiǎng', id: 'ingin / berpikir', example: { hanzi: '我想去中国。', pinyin: 'Wǒ xiǎng qù Zhōngguó.', id: 'Saya ingin pergi ke Tiongkok.' } },
      { hanzi: '要', pinyin: 'yào', id: 'mau / perlu', example: { hanzi: '我要一杯咖啡。', pinyin: 'Wǒ yào yì bēi kāfēi.', id: 'Saya mau satu cangkir kopi.' } },
      { hanzi: '什么', pinyin: 'shénme', id: 'apa', example: { hanzi: '这是什么？', pinyin: 'Zhè shì shénme?', id: 'Ini apa?' } },
      { hanzi: '谁', pinyin: 'shéi', id: 'siapa', example: { hanzi: '他是谁？', pinyin: 'Tā shì shéi?', id: 'Dia siapa?' } },
      { hanzi: '哪儿', pinyin: 'nǎr', id: 'di mana', example: { hanzi: '厕所在哪儿？', pinyin: 'Cèsuǒ zài nǎr?', id: 'Di mana toilet?' } },
      { hanzi: '怎么', pinyin: 'zěnme', id: 'bagaimana', example: { hanzi: '这个字怎么读？', pinyin: 'Zhè ge zì zěnme dú?', id: 'Bagaimana cara membaca aksara ini?' } }
    ],
    tips: [
      'Jangan pakai 是 sebelum kata sifat: salah 她是漂亮, benar 她很漂亮.',
      'Untuk negasi "tidak punya" selalu 没有, bukan 不有.',
      'Kata tanya tetap di posisi objek: 你吃什么？ bukan 什么你吃？'
    ]
  },
  {
    id: 'm11',
    order: 11,
    title: 'Tata Bahasa Dasar',
    subtitle: 'Partikel, kata bantu bilangan, dan penghubung',
    level: 'HSK 1',
    icon: '🧩',
    minutes: 14,
    summary: 'Bagian yang membuat kalimatmu terdengar "benar" dan bukan hanya "bisa dimengerti".',
    sections: [
      {
        h: 'Partikel 的 (de)',
        p: 'Menandai kepemilikan atau deskripsi: 我的书 (buku saya), 红色的苹果 (apel merah). Struktur: <b>pemilik/deskripsi + 的 + kata benda</b>. Untuk keluarga dekat, 的 sering dihilangkan: 我妈妈 (ibu saya).'
      },
      {
        h: 'Partikel 了 (le)',
        p: 'Menandai aksi selesai atau perubahan keadaan: 我吃了 (saya sudah makan), 下雨了 (sekarang hujan). Letaknya setelah kata kerja, bukan di akhir kalimat secara otomatis.'
      },
      {
        h: 'Kata bantu bilangan (measure words)',
        p: 'Wajib dipakai antara angka dan kata benda: 一个人 (satu orang), 两本书 (dua buku), 三只猫 (tiga kucing), 一件衣服 (satu baju), 一杯茶 (satu cangkir teh), 一张纸 (satu lembar kertas). 个 adalah yang paling umum dan aman untuk pemula.'
      },
      {
        h: 'Kata penghubung',
        p: '也 (yě) juga, 都 (dōu) semua, 和 (hé) dan, 但是 (dànshì) tetapi, 因为…所以… (yīnwèi… suǒyǐ…) karena… maka…. Contoh: 因为下雨，所以我没去。(yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.) — Karena hujan, saya tidak pergi.'
      },
      {
        h: 'Perbandingan dengan 比 (bǐ)',
        p: '<b>A + 比 + B + kata sifat.</b> 我比他高。(wǒ bǐ tā gāo.) — Saya lebih tinggi darinya. Untuk "paling": 最好 (paling baik), 最漂亮 (paling cantik).'
      }
    ],
    vocab: [
      { hanzi: '的', pinyin: 'de', id: 'partikel kepemilikan', example: { hanzi: '这是我的手机。', pinyin: 'Zhè shì wǒ de shǒujī.', id: 'Ini adalah ponsel saya.' } },
      { hanzi: '了', pinyin: 'le', id: 'partikel aspek selesai', example: { hanzi: '我吃了午饭。', pinyin: 'Wǒ chī le wǔfàn.', id: 'Saya sudah makan siang.' } },
      { hanzi: '个', pinyin: 'ge', id: 'kata bantu bilangan umum', example: { hanzi: '我有一个问题。', pinyin: 'Wǒ yǒu yí ge wèntí.', id: 'Saya punya satu pertanyaan.' } },
      { hanzi: '本', pinyin: 'běn', id: 'satuan untuk buku', example: { hanzi: '我买了两本书。', pinyin: 'Wǒ mǎi le liǎng běn shū.', id: 'Saya membeli dua buku.' } },
      { hanzi: '只', pinyin: 'zhī', id: 'satuan untuk hewan', example: { hanzi: '她有一只狗。', pinyin: 'Tā yǒu yì zhī gǒu.', id: 'Dia punya satu anjing.' } },
      { hanzi: '也', pinyin: 'yě', id: 'juga', example: { hanzi: '我也喜欢喝茶。', pinyin: 'Wǒ yě xǐhuan hē chá.', id: 'Saya juga suka minum teh.' } },
      { hanzi: '都', pinyin: 'dōu', id: 'semua', example: { hanzi: '我们都是学生。', pinyin: 'Wǒmen dōu shì xuésheng.', id: 'Kami semua adalah pelajar.' } },
      { hanzi: '和', pinyin: 'hé', id: 'dan', example: { hanzi: '我喜欢茶和咖啡。', pinyin: 'Wǒ xǐhuan chá hé kāfēi.', id: 'Saya suka teh dan kopi.' } },
      { hanzi: '因为', pinyin: 'yīnwèi', id: 'karena', example: { hanzi: '因为下雨，所以我没去。', pinyin: 'Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.', id: 'Karena hujan, saya tidak pergi.' } },
      { hanzi: '但是', pinyin: 'dànshì', id: 'tetapi', example: { hanzi: '他很忙，但是每天学习。', pinyin: 'Tā hěn máng, dànshì měitiān xuéxí.', id: 'Dia sibuk, tetapi belajar setiap hari.' } },
      { hanzi: '比', pinyin: 'bǐ', id: 'dibandingkan', example: { hanzi: '今天比昨天热。', pinyin: 'Jīntiān bǐ zuótiān rè.', id: 'Hari ini lebih panas daripada kemarin.' } }
    ],
    tips: [
      'Jangan menerjemahkan "yang" secara harfiah — gunakan 的 sebagai penghubung.',
      'Kata bantu bilangan tidak bisa dilewati setelah angka: salah 一猫, benar 一只猫.',
      '也 dan 都 diletakkan setelah subjek, sebelum kata kerja.'
    ]
  },
  {
    id: 'm12',
    order: 12,
    title: 'Materi HSK 1',
    subtitle: 'Ringkasan resmi level pemula',
    level: 'HSK 1',
    icon: '🏅',
    minutes: 15,
    summary: 'HSK 1 menguji 150 kosakata dan pola dasar. Ini rangkuman strategi dan contoh soal nyata.',
    sections: [
      {
        h: 'Apa itu HSK?',
        p: 'HSK (汉语水平考试) adalah ujian kemampuan bahasa Mandarin resmi. HSK 1 setara dengan kemampuan memahami dan menggunakan frasa sederhana untuk kebutuhan dasar sehari-hari. Total 150 kosakata, 40 soal, sekitar 40 menit.'
      },
      {
        h: 'Struktur ujian HSK 1',
        p: '<b>Bagian 1 — Mendengar (20 soal):</b> memilih gambar sesuai kalimat. <b>Bagian 2 — Membaca (20 soal):</b> mencocokkan kalimat dengan gambar dan melengkapi kalimat. Tidak ada bagian menulis pada HSK 1.'
      },
      {
        h: 'Kosakata inti yang wajib hafal',
        p: 'Kata ganti (我, 你, 他, 我们), kata tanya (什么, 谁, 哪儿, 几, 怎么), kata kerja dasar (是, 有, 去, 来, 吃, 喝, 看, 听, 说, 买), kata sifat (好, 大, 小, 多, 少, 热, 冷), dan angka 1–100.'
      },
      {
        h: 'Strategi lulus HSK 1',
        p: '<b>1.</b> Hafalkan 150 kosakata sampai otomatis, bukan sekadar kenal. <b>2.</b> Latih mendengar angka dan jam — sering muncul. <b>3.</b> Biasakan membaca Hanzi tanpa pinyin. <b>4.</b> Kerjakan simulasi dengan batas waktu.'
      }
    ],
    vocab: [
      { hanzi: '我们', pinyin: 'wǒmen', id: 'kami / kita', example: { hanzi: '我们是同学。', pinyin: 'Wǒmen shì tóngxué.', id: 'Kami adalah teman sekelas.' } },
      { hanzi: '这', pinyin: 'zhè', id: 'ini', example: { hanzi: '这是我的书。', pinyin: 'Zhè shì wǒ de shū.', id: 'Ini buku saya.' } },
      { hanzi: '那', pinyin: 'nà', id: 'itu', example: { hanzi: '那是他的车。', pinyin: 'Nà shì tā de chē.', id: 'Itu mobilnya.' } },
      { hanzi: '多少', pinyin: 'duōshao', id: 'berapa (jumlah)', example: { hanzi: '这个多少钱？', pinyin: 'Zhè ge duōshao qián?', id: 'Ini berapa harganya?' } },
      { hanzi: '认识', pinyin: 'rènshi', id: 'mengenal', example: { hanzi: '我认识他。', pinyin: 'Wǒ rènshi tā.', id: 'Saya mengenalnya.' } },
      { hanzi: '觉得', pinyin: 'juéde', id: 'merasa / berpendapat', example: { hanzi: '我觉得汉语很有意思。', pinyin: 'Wǒ juéde hànyǔ hěn yǒu yìsi.', id: 'Saya merasa bahasa Mandarin sangat menarik.' } },
      { hanzi: '知道', pinyin: 'zhīdào', id: 'tahu', example: { hanzi: '我不知道他在哪儿。', pinyin: 'Wǒ bù zhīdào tā zài nǎr.', id: 'Saya tidak tahu dia di mana.' } },
      { hanzi: '天气', pinyin: 'tiānqì', id: 'cuaca', example: { hanzi: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', id: 'Cuaca hari ini sangat baik.' } },
      { hanzi: '高兴', pinyin: 'gāoxìng', id: 'senang', example: { hanzi: '很高兴见到你。', pinyin: 'Hěn gāoxìng jiàndào nǐ.', id: 'Senang bertemu denganmu.' } },
      { hanzi: '打电话', pinyin: 'dǎ diànhuà', id: 'menelepon', example: { hanzi: '我晚上给你打电话。', pinyin: 'Wǒ wǎnshang gěi nǐ dǎ diànhuà.', id: 'Saya akan meneleponmu malam ini.' } },
      { hanzi: '便宜', pinyin: 'piányi', id: 'murah', example: { hanzi: '这个太贵了，有便宜的吗？', pinyin: 'Zhè ge tài guì le, yǒu piányi de ma?', id: 'Ini terlalu mahal, ada yang lebih murah?' } },
      { hanzi: '一起', pinyin: 'yìqǐ', id: 'bersama-sama', example: { hanzi: '我们一起去吃饭吧。', pinyin: 'Wǒmen yìqǐ qù chīfàn ba.', id: 'Ayo kita makan bersama.' } }
    ],
    tips: [
      'Target realistis: 5 kosakata baru per hari → 150 kata dalam 30 hari.',
      'Ulangi kosakata dengan sistem 1-3-7-14 hari agar masuk memori jangka panjang.',
      'Setelah HSK 1, lanjut ke HSK 2 (300 kata) dengan pola 了, 过, dan 比 yang lebih kompleks.'
    ]
  }
];
