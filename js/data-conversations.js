/* =========================================================
   Mandarin Journey — Percakapan Sehari-hari
   ========================================================= */

const CONVERSATIONS = [
  {
    id: 'c01',
    title: 'Memperkenalkan Diri',
    icon: '🙋',
    level: 'HSK 1',
    scene: 'Di kelas bahasa Mandarin, hari pertama.',
    lines: [
      { who: 'A', name: '安迪 Āndí', hanzi: '大家好，我叫安迪。', pinyin: 'Dàjiā hǎo, wǒ jiào Āndí.', id: 'Halo semua, nama saya Andi.' },
      { who: 'A', name: '安迪 Āndí', hanzi: '我是印尼人，我来自雅加达。', pinyin: 'Wǒ shì Yìnní rén, wǒ láizì Yǎjiādá.', id: 'Saya orang Indonesia, saya berasal dari Jakarta.' },
      { who: 'A', name: '安迪 Āndí', hanzi: '我在学习汉语。', pinyin: 'Wǒ zài xuéxí hànyǔ.', id: 'Saya sedang belajar bahasa Mandarin.' },
      { who: 'B', name: '老师 Lǎoshī', hanzi: '欢迎你，安迪！', pinyin: 'Huānyíng nǐ, Āndí!', id: 'Selamat datang, Andi!' },
      { who: 'B', name: '老师 Lǎoshī', hanzi: '你学了多长时间了？', pinyin: 'Nǐ xué le duō cháng shíjiān le?', id: 'Sudah berapa lama kamu belajar?' },
      { who: 'A', name: '安迪 Āndí', hanzi: '我学了三个月。', pinyin: 'Wǒ xué le sān ge yuè.', id: 'Saya sudah belajar tiga bulan.' },
      { who: 'B', name: '老师 Lǎoshī', hanzi: '很好！你的发音不错。', pinyin: 'Hěn hǎo! Nǐ de fāyīn búcuò.', id: 'Bagus! Pelafalanmu tidak buruk.' }
    ],
    notes: [
      '大家好 (dàjiā hǎo) dipakai saat menyapa banyak orang sekaligus.',
      '来自 (láizì) berarti "berasal dari" — lebih formal daripada 我是…人.',
      '不错 (búcuò) secara harfiah "tidak salah", tetapi bermakna "lumayan bagus".'
    ]
  },
  {
    id: 'c02',
    title: 'Berkenalan',
    icon: '🤝',
    level: 'HSK 1',
    scene: 'Dua orang bertemu pertama kali di sebuah acara.',
    lines: [
      { who: 'A', name: '小明 Xiǎomíng', hanzi: '你好，我叫小明。你叫什么名字？', pinyin: 'Nǐ hǎo, wǒ jiào Xiǎomíng. Nǐ jiào shénme míngzi?', id: 'Halo, nama saya Xiaoming. Siapa namamu?' },
      { who: 'B', name: 'Sari', hanzi: '我叫莎丽，很高兴认识你。', pinyin: 'Wǒ jiào Shālì, hěn gāoxìng rènshi nǐ.', id: 'Nama saya Sari, senang berkenalan denganmu.' },
      { who: 'A', name: '小明 Xiǎomíng', hanzi: '我也很高兴认识你。', pinyin: 'Wǒ yě hěn gāoxìng rènshi nǐ.', id: 'Saya juga senang berkenalan denganmu.' },
      { who: 'A', name: '小明 Xiǎomíng', hanzi: '你是学生吗？', pinyin: 'Nǐ shì xuésheng ma?', id: 'Apakah kamu pelajar?' },
      { who: 'B', name: 'Sari', hanzi: '是的，我在大学学习经济。', pinyin: 'Shì de, wǒ zài dàxué xuéxí jīngjì.', id: 'Ya, saya belajar ekonomi di universitas.' },
      { who: 'B', name: 'Sari', hanzi: '你呢？', pinyin: 'Nǐ ne?', id: 'Kalau kamu?' },
      { who: 'A', name: '小明 Xiǎomíng', hanzi: '我已经工作了，我是工程师。', pinyin: 'Wǒ yǐjīng gōngzuò le, wǒ shì gōngchéngshī.', id: 'Saya sudah bekerja, saya insinyur.' }
    ],
    notes: [
      '你呢？(nǐ ne?) adalah cara singkat bertanya balik "kalau kamu?".',
      '是的 (shì de) menegaskan jawaban "ya".',
      '已经 (yǐjīng) berarti "sudah", sering dipakai bersama 了.'
    ]
  },
  {
    id: 'c03',
    title: 'Menanyakan Nama dan Asal',
    icon: '🌏',
    level: 'HSK 1',
    scene: 'Percakapan di lobi hotel antara tamu dan resepsionis.',
    lines: [
      { who: 'A', name: 'Resepsionis', hanzi: '您好，请问您贵姓？', pinyin: 'Nín hǎo, qǐngwèn nín guìxìng?', id: 'Selamat datang, boleh tahu nama keluarga Anda?' },
      { who: 'B', name: 'Tamu', hanzi: '我姓李，叫李明。', pinyin: 'Wǒ xìng Lǐ, jiào Lǐ Míng.', id: 'Marga saya Li, nama saya Li Ming.' },
      { who: 'A', name: 'Resepsionis', hanzi: '李先生，您是从哪儿来的？', pinyin: 'Lǐ xiānsheng, nín shì cóng nǎr lái de?', id: 'Tuan Li, Anda datang dari mana?' },
      { who: 'B', name: 'Tamu', hanzi: '我从印尼来的。', pinyin: 'Wǒ cóng Yìnní lái de.', id: 'Saya datang dari Indonesia.' },
      { who: 'A', name: 'Resepsionis', hanzi: '您会说汉语吗？', pinyin: 'Nín huì shuō hànyǔ ma?', id: 'Apakah Anda bisa berbicara bahasa Mandarin?' },
      { who: 'B', name: 'Tamu', hanzi: '会说一点儿，说得不太好。', pinyin: 'Huì shuō yìdiǎnr, shuō de bú tài hǎo.', id: 'Bisa sedikit, tidak terlalu bagus.' },
      { who: 'A', name: 'Resepsionis', hanzi: '您说得很好！', pinyin: 'Nín shuō de hěn hǎo!', id: 'Anda berbicara dengan baik!' }
    ],
    notes: [
      '贵姓 (guìxìng) adalah cara sopan menanyakan marga seseorang.',
      '先生 (xiānsheng) = Tuan, 女士 (nǚshì) = Nyonya/Nona.',
      '一点儿 (yìdiǎnr) berarti "sedikit" — sering dipakai untuk merendah.'
    ]
  },
  {
    id: 'c04',
    title: 'Berbelanja',
    icon: '🛍️',
    level: 'HSK 1',
    scene: 'Di pasar tradisional, membeli buah.',
    lines: [
      { who: 'A', name: 'Pembeli', hanzi: '老板，苹果多少钱一斤？', pinyin: 'Lǎobǎn, píngguǒ duōshao qián yì jīn?', id: 'Bos, apel berapa harganya per setengah kilo?' },
      { who: 'B', name: 'Penjual', hanzi: '十块钱一斤。', pinyin: 'Shí kuài qián yì jīn.', id: 'Sepuluh yuan setengah kilo.' },
      { who: 'A', name: 'Pembeli', hanzi: '太贵了，便宜一点吧。', pinyin: 'Tài guì le, piányi yìdiǎn ba.', id: 'Terlalu mahal, kurangi sedikit harganya.' },
      { who: 'B', name: 'Penjual', hanzi: '好吧，八块一斤。', pinyin: 'Hǎo ba, bā kuài yì jīn.', id: 'Baiklah, delapan yuan setengah kilo.' },
      { who: 'A', name: 'Pembeli', hanzi: '我要两斤。', pinyin: 'Wǒ yào liǎng jīn.', id: 'Saya mau satu kilo.' },
      { who: 'B', name: 'Penjual', hanzi: '一共十六块。', pinyin: 'Yígòng shíliù kuài.', id: 'Totalnya enam belas yuan.' },
      { who: 'A', name: 'Pembeli', hanzi: '给你钱，谢谢！', pinyin: 'Gěi nǐ qián, xièxie!', id: 'Ini uangnya, terima kasih!' }
    ],
    notes: [
      '一斤 (yì jīn) = 500 gram. Satuan pasar yang paling umum di Tiongkok.',
      '块 (kuài) adalah bentuk lisan dari 元 (yuán), mata uang RMB.',
      '一共 (yígòng) berarti "total keseluruhan".'
    ]
  },
  {
    id: 'c05',
    title: 'Memesan Makanan',
    icon: '🍽️',
    level: 'HSK 1',
    scene: 'Di restoran, memesan makan siang.',
    lines: [
      { who: 'A', name: 'Pelayan', hanzi: '欢迎光临！请问几位？', pinyin: 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', id: 'Selamat datang! Berapa orang?' },
      { who: 'B', name: 'Tamu', hanzi: '两位。', pinyin: 'Liǎng wèi.', id: 'Dua orang.' },
      { who: 'A', name: 'Pelayan', hanzi: '请坐。这是菜单。', pinyin: 'Qǐng zuò. Zhè shì càidān.', id: 'Silakan duduk. Ini menunya.' },
      { who: 'B', name: 'Tamu', hanzi: '我要一碗牛肉面，不要太辣。', pinyin: 'Wǒ yào yì wǎn niúròu miàn, bú yào tài là.', id: 'Saya mau satu mangkuk mi daging sapi, jangan terlalu pedas.' },
      { who: 'A', name: 'Pelayan', hanzi: '好的。要喝点什么？', pinyin: 'Hǎo de. Yào hē diǎn shénme?', id: 'Baik. Mau minum apa?' },
      { who: 'B', name: 'Tamu', hanzi: '两杯茶，谢谢。', pinyin: 'Liǎng bēi chá, xièxie.', id: 'Dua cangkir teh, terima kasih.' },
      { who: 'B', name: 'Tamu', hanzi: '服务员，买单！', pinyin: 'Fúwùyuán, mǎidān!', id: 'Pelayan, minta bill!' }
    ],
    notes: [
      '几位 (jǐ wèi) menanyakan jumlah orang dengan sopan (位 = satuan untuk orang).',
      '菜单 (càidān) = menu. 点菜 (diǎn cài) = memesan makanan.',
      '买单 (mǎidān) lebih umum di Tiongkok selatan; 结账 (jiézhàng) di utara.'
    ]
  },
  {
    id: 'c06',
    title: 'Menanyakan Arah',
    icon: '🧭',
    level: 'HSK 1',
    scene: 'Di jalan, mencari stasiun kereta bawah tanah.',
    lines: [
      { who: 'A', name: 'Turis', hanzi: '请问，地铁站在哪儿？', pinyin: 'Qǐngwèn, dìtiězhàn zài nǎr?', id: 'Permisi, di mana stasiun MRT?' },
      { who: 'B', name: 'Warga', hanzi: '一直往前走，然后往右拐。', pinyin: 'Yìzhí wǎng qián zǒu, ránhòu wǎng yòu guǎi.', id: 'Jalan terus ke depan, lalu belok kanan.' },
      { who: 'A', name: 'Turis', hanzi: '远不远？', pinyin: 'Yuǎn bu yuǎn?', id: 'Jauh atau tidak?' },
      { who: 'B', name: 'Warga', hanzi: '不远，走路五分钟。', pinyin: 'Bù yuǎn, zǒulù wǔ fēnzhōng.', id: 'Tidak jauh, jalan kaki lima menit.' },
      { who: 'A', name: 'Turis', hanzi: '附近有便利店吗？', pinyin: 'Fùjìn yǒu biànlìdiàn ma?', id: 'Apakah di dekat sini ada minimarket?' },
      { who: 'B', name: 'Warga', hanzi: '有，就在地铁站旁边。', pinyin: 'Yǒu, jiù zài dìtiězhàn pángbiān.', id: 'Ada, tepat di samping stasiun MRT.' },
      { who: 'A', name: 'Turis', hanzi: '太谢谢你了！', pinyin: 'Tài xièxie nǐ le!', id: 'Terima kasih banyak!' }
    ],
    notes: [
      '往 (wǎng) + arah = "menuju". 往前走 = jalan ke depan.',
      '拐 (guǎi) = berbelok. 左拐 (kiri), 右拐 (kanan).',
      '旁边 (pángbiān) = di samping; 对面 (duìmiàn) = di seberang.'
    ]
  },
  {
    id: 'c07',
    title: 'Percakapan dengan Teman',
    icon: '☕',
    level: 'HSK 1',
    scene: 'Dua teman bertemu di kafe, akhir pekan.',
    lines: [
      { who: 'A', name: 'Rina', hanzi: '好久不见！你最近怎么样？', pinyin: 'Hǎojiǔ bú jiàn! Nǐ zuìjìn zěnmeyàng?', id: 'Lama tidak bertemu! Bagaimana kabarmu akhir-akhir ini?' },
      { who: 'B', name: 'Budi', hanzi: '还不错，就是有点忙。你呢？', pinyin: 'Hái búcuò, jiùshì yǒudiǎn máng. Nǐ ne?', id: 'Lumayan, hanya agak sibuk. Kamu?' },
      { who: 'A', name: 'Rina', hanzi: '我也很忙，周末想休息一下。', pinyin: 'Wǒ yě hěn máng, zhōumò xiǎng xiūxi yíxià.', id: 'Saya juga sibuk, akhir pekan ingin istirahat sebentar.' },
      { who: 'B', name: 'Budi', hanzi: '我们一起去喝咖啡吧。', pinyin: 'Wǒmen yìqǐ qù hē kāfēi ba.', id: 'Ayo kita pergi minum kopi bersama.' },
      { who: 'A', name: 'Rina', hanzi: '好啊！几点？', pinyin: 'Hǎo a! Jǐ diǎn?', id: 'Boleh! Jam berapa?' },
      { who: 'B', name: 'Budi', hanzi: '下午三点，怎么样？', pinyin: 'Xiàwǔ sān diǎn, zěnmeyàng?', id: 'Jam tiga sore, bagaimana?' },
      { who: 'A', name: 'Rina', hanzi: '没问题，到时候见！', pinyin: 'Méi wèntí, dào shíhou jiàn!', id: 'Tidak masalah, sampai jumpa nanti!' }
    ],
    notes: [
      '最近怎么样 (zuìjìn zěnmeyàng) = "bagaimana akhir-akhir ini?" — sapaan santai.',
      '就是 (jiùshì) di sini berarti "hanya saja", bukan "adalah".',
      '吧 (ba) di akhir kalimat membuat ajakan terdengar lebih halus.'
    ]
  }
];
