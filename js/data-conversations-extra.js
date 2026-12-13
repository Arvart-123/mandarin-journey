/* =========================================================
   Mandarin Journey — Percakapan Tambahan (Batch 2)
   ========================================================= */

const CONVERSATIONS_EXTRA = [
  {
    id: 'c16',
    level: 'basic',
    title: 'Menyapa Tetangga',
    icon: '🏘️',
    scene: 'Bertemu tetangga di lift.',
    lines: [
      { who: 'A', name: '王阿姨 Wáng āyí', hanzi: '早上好！上班去吗？', pinyin: 'Zǎoshang hǎo! Shàngbān qù ma?', id: 'Selamat pagi! Mau kerja?' },
      { who: 'B', name: 'Andi', hanzi: '早上好！是的，今天有点忙。', pinyin: 'Zǎoshang hǎo! Shì de, jīntiān yǒudiǎn máng.', id: 'Selamat pagi! Ya, hari ini agak sibuk.' },
      { who: 'A', name: '王阿姨 Wáng āyí', hanzi: '你妈妈身体好吗？', pinyin: 'Nǐ māma shēntǐ hǎo ma?', id: 'Ibu kamu sehat?' },
      { who: 'B', name: 'Andi', hanzi: '她很好，谢谢您关心。', pinyin: 'Tā hěn hǎo, xièxie nín guānxīn.', id: 'Dia baik, terima kasih perhatiannya.' },
      { who: 'A', name: '王阿姨 Wáng āyí', hanzi: '那就好。路上小心！', pinyin: 'Nà jiù hǎo. Lùshang xiǎoxīn!', id: 'Syukurlah. Hati-hati di jalan!' },
      { who: 'B', name: 'Andi', hanzi: '好的，再见！', pinyin: 'Hǎo de, zàijiàn!', id: 'Baik, sampai jumpa!' }
    ],
    notes: [
      '您 (nín) dipakai untuk orang yang lebih tua — bentuk sopan dari 你.',
      '身体好吗 (shēntǐ hǎo ma) adalah sapaan umum untuk menanyakan kesehatan.',
      '路上小心 (lùshang xiǎoxīn) = hati-hati di jalan, ucapan perpisahan yang umum.'
    ]
  },
  {
    id: 'c17',
    level: 'basic',
    title: 'Di Kelas Bahasa',
    icon: '🏫',
    scene: 'Hari pertama kelas bahasa Mandarin.',
    lines: [
      { who: 'A', name: '老师 Lǎoshī', hanzi: '大家好！我是你们的汉语老师。', pinyin: 'Dàjiā hǎo! Wǒ shì nǐmen de hànyǔ lǎoshī.', id: 'Halo semua! Saya guru bahasa Mandarin kalian.' },
      { who: 'A', name: '老师 Lǎoshī', hanzi: '请打开书，翻到第五页。', pinyin: 'Qǐng dǎkāi shū, fān dào dì wǔ yè.', id: 'Silakan buka buku, halaman lima.' },
      { who: 'B', name: '学生 Xuésheng', hanzi: '老师，这个字怎么读？', pinyin: 'Lǎoshī, zhè ge zì zěnme dú?', id: 'Guru, bagaimana membaca aksara ini?' },
      { who: 'A', name: '老师 Lǎoshī', hanzi: '这个字读“学”，xué，意思是 belajar。', pinyin: 'Zhè ge zì dú “xué”, xué, yìsi shì belajar.', id: 'Aksara ini dibaca "xué", artinya belajar.' },
      { who: 'B', name: '学生 Xuésheng', hanzi: '我明白了，谢谢老师！', pinyin: 'Wǒ míngbai le, xièxie lǎoshī!', id: 'Saya mengerti, terima kasih guru!' },
      { who: 'A', name: '老师 Lǎoshī', hanzi: '很好！请大家跟我读。', pinyin: 'Hěn hǎo! Qǐng dàjiā gēn wǒ dú.', id: 'Bagus! Semua tolong ikuti saya membaca.' }
    ],
    notes: [
      '翻到 (fān dào) = membuka ke halaman tertentu.',
      '怎么读 (zěnme dú) = bagaimana cara membacanya.',
      '跟我读 (gēn wǒ dú) = ikuti saya membaca.'
    ]
  },
  {
    id: 'c18',
    level: 'basic',
    title: 'Naik Taksi',
    icon: '🚕',
    scene: 'Menaiki taksi menuju hotel.',
    lines: [
      { who: 'A', name: 'Penumpang', hanzi: '师傅，请去这个地址。', pinyin: 'Shīfu, qǐng qù zhè ge dìzhǐ.', id: 'Pak, tolong ke alamat ini.' },
      { who: 'B', name: 'Sopir', hanzi: '好的。大概二十分钟。', pinyin: 'Hǎo de. Dàgài èrshí fēnzhōng.', id: 'Baik. Sekitar dua puluh menit.' },
      { who: 'A', name: 'Penumpang', hanzi: '多少钱？', pinyin: 'Duōshao qián?', id: 'Berapa harganya?' },
      { who: 'B', name: 'Sopir', hanzi: '大概五十块。', pinyin: 'Dàgài wǔshí kuài.', id: 'Sekitar lima puluh yuan.' },
      { who: 'A', name: 'Penumpang', hanzi: '可以刷卡吗？', pinyin: 'Kěyǐ shuākǎ ma?', id: 'Bisa bayar dengan kartu?' },
      { who: 'B', name: 'Sopir', hanzi: '不好意思，只收现金。', pinyin: 'Bù hǎoyìsi, zhǐ shōu xiànjīn.', id: 'Maaf, hanya menerima tunai.' },
      { who: 'A', name: 'Penumpang', hanzi: '没关系，我有现金。', pinyin: 'Méi guānxi, wǒ yǒu xiànjīn.', id: 'Tidak apa-apa, saya punya tunai.' }
    ],
    notes: [
      '师傅 (shīfu) adalah sapaan sopan untuk sopir taksi atau pekerja terampil.',
      '只收现金 (zhǐ shōu xiànjīn) = hanya menerima uang tunai.',
      '不好意思 (bù hǎoyìsi) = maaf/permisi, lebih ringan daripada 对不起.'
    ]
  },
  {
    id: 'c19',
    level: 'hsk1',
    title: 'Menelepon Teman',
    icon: '📞',
    scene: 'Menelepon teman untuk mengajak makan.',
    lines: [
      { who: 'A', name: 'Rina', hanzi: '喂，是安迪吗？', pinyin: 'Wéi, shì Āndí ma?', id: 'Halo, Andi?' },
      { who: 'B', name: 'Andi', hanzi: '是我。有什么事吗？', pinyin: 'Shì wǒ. Yǒu shénme shì ma?', id: 'Ini saya. Ada apa?' },
      { who: 'A', name: 'Rina', hanzi: '晚上一起吃饭，怎么样？', pinyin: 'Wǎnshang yìqǐ chīfàn, zěnmeyàng?', id: 'Makan malam bersama, bagaimana?' },
      { who: 'B', name: 'Andi', hanzi: '好啊！几点？在哪儿？', pinyin: 'Hǎo a! Jǐ diǎn? Zài nǎr?', id: 'Boleh! Jam berapa? Di mana?' },
      { who: 'A', name: 'Rina', hanzi: '六点半，在学校门口。', pinyin: 'Liù diǎn bàn, zài xuéxiào ménkǒu.', id: 'Jam setengah tujuh, di depan sekolah.' },
      { who: 'B', name: 'Andi', hanzi: '没问题，到时候见！', pinyin: 'Méi wèntí, dào shíhou jiàn!', id: 'Tidak masalah, sampai jumpa nanti!' }
    ],
    notes: [
      '喂 (wéi) dipakai saat menjawab telepon, seperti "halo".',
      '门口 (ménkǒu) = pintu masuk / gerbang.',
      '到时候见 (dào shíhou jiàn) = sampai jumpa nanti.'
    ]
  },
  {
    id: 'c20',
    level: 'hsk1',
    title: 'Di Toko Baju',
    icon: '👕',
    scene: 'Membeli kemeja di toko.',
    lines: [
      { who: 'A', name: 'Penjual', hanzi: '欢迎光临！您想看什么？', pinyin: 'Huānyíng guānglín! Nín xiǎng kàn shénme?', id: 'Selamat datang! Mau lihat apa?' },
      { who: 'B', name: 'Pembeli', hanzi: '我想买一件衬衫。', pinyin: 'Wǒ xiǎng mǎi yí jiàn chènshān.', id: 'Saya mau beli satu kemeja.' },
      { who: 'A', name: 'Penjual', hanzi: '您穿什么尺寸？', pinyin: 'Nín chuān shénme chǐcùn?', id: 'Anda pakai ukuran berapa?' },
      { who: 'B', name: 'Pembeli', hanzi: '中号。可以试穿吗？', pinyin: 'Zhōnghào. Kěyǐ shìchuān ma?', id: 'Ukuran sedang. Boleh dicoba?' },
      { who: 'A', name: 'Penjual', hanzi: '当然可以，试衣间在那边。', pinyin: 'Dāngrán kěyǐ, shìyījiān zài nàbiān.', id: 'Tentu boleh, kamar pas di sebelah sana.' },
      { who: 'B', name: 'Pembeli', hanzi: '这件很合适，多少钱？', pinyin: 'Zhè jiàn hěn héshì, duōshao qián?', id: 'Ini sangat cocok, berapa harganya?' },
      { who: 'A', name: 'Penjual', hanzi: '一百二十块。', pinyin: 'Yìbǎi èrshí kuài.', id: 'Seratus dua puluh yuan.' }
    ],
    notes: [
      '件 (jiàn) adalah satuan untuk pakaian atas.',
      '试衣间 (shìyījiān) = kamar pas.',
      '合适 (héshì) = cocok/pas, berbeda dari 适合 (shìhé) yang berarti "cocok untuk".'
    ]
  },
  {
    id: 'c21',
    level: 'hsk2',
    title: 'Membuat Janji',
    icon: '📅',
    scene: 'Mengatur waktu bertemu lewat pesan.',
    lines: [
      { who: 'A', name: 'Lina', hanzi: '你明天有空吗？', pinyin: 'Nǐ míngtiān yǒu kòng ma?', id: 'Kamu besok ada waktu luang?' },
      { who: 'B', name: 'Doni', hanzi: '上午有课，下午可以。', pinyin: 'Shàngwǔ yǒu kè, xiàwǔ kěyǐ.', id: 'Pagi ada kelas, sore bisa.' },
      { who: 'A', name: 'Lina', hanzi: '那我们三点在咖啡馆见面吧。', pinyin: 'Nà wǒmen sān diǎn zài kāfēiguǎn jiànmiàn ba.', id: 'Kalau begitu kita bertemu jam tiga di kafe.' },
      { who: 'B', name: 'Doni', hanzi: '好，哪家咖啡馆？', pinyin: 'Hǎo, nǎ jiā kāfēiguǎn?', id: 'Baik, kafe yang mana?' },
      { who: 'A', name: 'Lina', hanzi: '学校旁边那家，环境很安静。', pinyin: 'Xuéxiào pángbiān nà jiā, huánjìng hěn ānjìng.', id: 'Yang di samping sekolah, suasananya tenang.' },
      { who: 'B', name: 'Doni', hanzi: '知道了，我会准时到。', pinyin: 'Zhīdào le, wǒ huì zhǔnshí dào.', id: 'Mengerti, saya akan datang tepat waktu.' }
    ],
    notes: [
      '有空 (yǒu kòng) = punya waktu luang.',
      '哪家 (nǎ jiā) = yang mana (untuk tempat usaha, memakai 家).',
      '准时 (zhǔnshí) = tepat waktu.'
    ]
  },
  {
    id: 'c22',
    level: 'hsk2',
    title: 'Bertanya di Bank',
    icon: '🏦',
    scene: 'Menukar uang di bank.',
    lines: [
      { who: 'A', name: 'Nasabah', hanzi: '你好，我想换钱。', pinyin: 'Nǐ hǎo, wǒ xiǎng huàn qián.', id: 'Halo, saya mau tukar uang.' },
      { who: 'B', name: 'Petugas', hanzi: '您要换什么货币？', pinyin: 'Nín yào huàn shénme huòbì?', id: 'Anda mau tukar mata uang apa?' },
      { who: 'A', name: 'Nasabah', hanzi: '印尼盾换人民币。', pinyin: 'Yìnnídùn huàn Rénmínbì.', id: 'Rupiah ke yuan.' },
      { who: 'B', name: 'Petugas', hanzi: '今天的汇率是这个数。', pinyin: 'Jīntiān de huìlǜ shì zhè ge shù.', id: 'Kurs hari ini adalah angka ini.' },
      { who: 'A', name: 'Nasabah', hanzi: '好的，我换一千块人民币。', pinyin: 'Hǎo de, wǒ huàn yìqiān kuài Rénmínbì.', id: 'Baik, saya tukar seribu yuan.' },
      { who: 'B', name: 'Petugas', hanzi: '请出示护照，稍等一下。', pinyin: 'Qǐng chūshì hùzhào, shāo děng yíxià.', id: 'Tolong tunjukkan paspor, tunggu sebentar.' }
    ],
    notes: [
      '换钱 (huàn qián) = menukar uang.',
      '汇率 (huìlǜ) = kurs/nilai tukar.',
      '稍等 (shāo děng) = tunggu sebentar, lebih formal daripada 等一下.'
    ]
  },
  {
    id: 'c23',
    level: 'hsk3',
    title: 'Mengeluh Layanan',
    icon: '📦',
    scene: 'Barang pesanan datang rusak.',
    lines: [
      { who: 'A', name: 'Pembeli', hanzi: '你好，我收到的包裹是坏的。', pinyin: 'Nǐ hǎo, wǒ shōudào de bāoguǒ shì huài de.', id: 'Halo, paket yang saya terima rusak.' },
      { who: 'B', name: 'Layanan', hanzi: '非常抱歉，能发张照片给我吗？', pinyin: 'Fēicháng bàoqiàn, néng fā zhāng zhàopiàn gěi wǒ ma?', id: 'Mohon maaf, bisa kirim foto ke saya?' },
      { who: 'A', name: 'Pembeli', hanzi: '已经发了。你们打算怎么解决？', pinyin: 'Yǐjīng fā le. Nǐmen dǎsuàn zěnme jiějué?', id: 'Sudah dikirim. Kalian mau menyelesaikannya bagaimana?' },
      { who: 'B', name: 'Layanan', hanzi: '我们可以给您换一个新的。', pinyin: 'Wǒmen kěyǐ gěi nín huàn yí ge xīn de.', id: 'Kami bisa menggantinya dengan yang baru.' },
      { who: 'A', name: 'Pembeli', hanzi: '那运费谁付？', pinyin: 'Nà yùnfèi shéi fù?', id: 'Lalu siapa yang bayar ongkir?' },
      { who: 'B', name: 'Layanan', hanzi: '运费由我们承担，请您放心。', pinyin: 'Yùnfèi yóu wǒmen chéngdān, qǐng nín fàngxīn.', id: 'Ongkir kami tanggung, silakan tenang.' }
    ],
    notes: [
      '包裹 (bāoguǒ) = paket.',
      '打算 (dǎsuàn) = berencana.',
      '由…承担 (yóu… chéngdān) = ditanggung oleh…'
    ]
  },
  {
    id: 'c24',
    level: 'hsk3',
    title: 'Membahas Film',
    icon: '🎬',
    scene: 'Setelah menonton film bersama.',
    lines: [
      { who: 'A', name: 'Sinta', hanzi: '你觉得这部电影怎么样？', pinyin: 'Nǐ juéde zhè bù diànyǐng zěnmeyàng?', id: 'Menurutmu film ini bagaimana?' },
      { who: 'B', name: 'Bayu', hanzi: '剧情很有意思，但是结尾有点突然。', pinyin: 'Jùqíng hěn yǒu yìsi, dànshì jiéwěi yǒudiǎn tūrán.', id: 'Ceritanya menarik, tapi endingnya agak mendadak.' },
      { who: 'A', name: 'Sinta', hanzi: '我同意。不过演员演得非常好。', pinyin: 'Wǒ tóngyì. Búguò yǎnyuán yǎn de fēicháng hǎo.', id: 'Saya setuju. Tapi aktornya bermain sangat bagus.' },
      { who: 'B', name: 'Bayu', hanzi: '尤其是男主角，他的表情很自然。', pinyin: 'Yóuqí shì nánzhǔjué, tā de biǎoqíng hěn zìrán.', id: 'Terutama aktor utamanya, ekspresinya sangat natural.' },
      { who: 'A', name: 'Sinta', hanzi: '下次我们看喜剧吧，轻松一点。', pinyin: 'Xià cì wǒmen kàn xǐjù ba, qīngsōng yìdiǎn.', id: 'Lain kali kita nonton komedi, lebih santai.' },
      { who: 'B', name: 'Bayu', hanzi: '好主意！', pinyin: 'Hǎo zhǔyì!', id: 'Ide bagus!' }
    ],
    notes: [
      '部 (bù) adalah satuan untuk film.',
      '剧情 (jùqíng) = alur cerita.',
      '不过 (búguò) = tetapi, lebih ringan daripada 但是.'
    ]
  },
  {
    id: 'c25',
    level: 'hsk4',
    title: 'Negosiasi Harga Proyek',
    icon: '🤝',
    scene: 'Diskusi harga dengan klien.',
    lines: [
      { who: 'A', name: 'Klien', hanzi: '你们的报价比我们预期的高。', pinyin: 'Nǐmen de bàojià bǐ wǒmen yùqī de gāo.', id: 'Penawaran kalian lebih tinggi dari perkiraan kami.' },
      { who: 'B', name: 'Vendor', hanzi: '我理解。不过我们的服务包括后期维护。', pinyin: 'Wǒ lǐjiě. Búguò wǒmen de fúwù bāokuò hòuqī wéihù.', id: 'Saya paham. Tapi layanan kami termasuk pemeliharaan lanjutan.' },
      { who: 'A', name: 'Klien', hanzi: '如果减少维护，价格能降多少？', pinyin: 'Rúguǒ jiǎnshǎo wéihù, jiàgé néng jiàng duōshao?', id: 'Kalau pemeliharaan dikurangi, harga bisa turun berapa?' },
      { who: 'B', name: 'Vendor', hanzi: '大概能降百分之十。', pinyin: 'Dàgài néng jiàng bǎifēnzhī shí.', id: 'Sekitar bisa turun sepuluh persen.' },
      { who: 'A', name: 'Klien', hanzi: '这样比较合理。我们可以签合同了。', pinyin: 'Zhèyàng bǐjiào hélǐ. Wǒmen kěyǐ qiān hétong le.', id: 'Ini cukup masuk akal. Kita bisa tanda tangan kontrak.' },
      { who: 'B', name: 'Vendor', hanzi: '太好了，合作愉快！', pinyin: 'Tài hǎo le, hézuò yúkuài!', id: 'Bagus sekali, semoga kerja sama menyenangkan!' }
    ],
    notes: [
      '报价 (bàojià) = penawaran harga.',
      '百分之… (bǎifēnzhī…) = persen.',
      '合作愉快 (hézuò yúkuài) = semoga kerja sama berjalan menyenangkan.'
    ]
  },
  {
    id: 'c26',
    level: 'hsk4',
    title: 'Diskusi Lingkungan',
    icon: '♻️',
    scene: 'Diskusi tentang sampah plastik.',
    lines: [
      { who: 'A', name: 'Moderator', hanzi: '您认为塑料污染最大的问题是什么？', pinyin: 'Nín rènwéi sùliào wūrǎn zuì dà de wèntí shì shénme?', id: 'Menurut Anda apa masalah terbesar polusi plastik?' },
      { who: 'B', name: 'Pakar', hanzi: '不仅污染环境，而且很难分解。', pinyin: 'Bùjǐn wūrǎn huánjìng, érqiě hěn nán fēnjiě.', id: 'Tidak hanya mencemari lingkungan, tapi juga sulit terurai.' },
      { who: 'A', name: 'Moderator', hanzi: '普通人能做什么？', pinyin: 'Pǔtōng rén néng zuò shénme?', id: 'Apa yang bisa dilakukan orang biasa?' },
      { who: 'B', name: 'Pakar', hanzi: '即使只减少一个塑料袋，也有意义。', pinyin: 'Jíshǐ zhǐ jiǎnshǎo yí ge sùliào dài, yě yǒu yìyì.', id: 'Meskipun hanya mengurangi satu kantong plastik, itu berarti.' },
      { who: 'A', name: 'Moderator', hanzi: '政策方面呢？', pinyin: 'Zhèngcè fāngmiàn ne?', id: 'Kalau dari sisi kebijakan?' },
      { who: 'B', name: 'Pakar', hanzi: '政府应该加强回收体系。', pinyin: 'Zhèngfǔ yīnggāi jiāqiáng huíshōu tǐxì.', id: 'Pemerintah seharusnya memperkuat sistem daur ulang.' }
    ],
    notes: [
      '不仅…而且… sama dengan 不但…而且…, lebih formal.',
      '分解 (fēnjiě) = terurai.',
      '回收 (huíshōu) = daur ulang.'
    ]
  },
  {
    id: 'c27',
    level: 'hsk5',
    title: 'Wawancara Beasiswa',
    icon: '🎓',
    scene: 'Wawancara beasiswa belajar di Tiongkok.',
    lines: [
      { who: 'A', name: 'Pewawancara', hanzi: '为什么您选择来中国留学？', pinyin: 'Wèishénme nín xuǎnzé lái Zhōngguó liúxué?', id: 'Mengapa Anda memilih belajar di Tiongkok?' },
      { who: 'B', name: 'Pelamar', hanzi: '随着两国合作加深，我想成为沟通的桥梁。', pinyin: 'Suízhe liǎng guó hézuò jiāshēn, wǒ xiǎng chéngwéi gōutōng de qiáoliáng.', id: 'Seiring kerja sama kedua negara menguat, saya ingin menjadi jembatan komunikasi.' },
      { who: 'A', name: 'Pewawancara', hanzi: '您的汉语水平如何？', pinyin: 'Nín de hànyǔ shuǐpíng rúhé?', id: 'Bagaimana tingkat bahasa Mandarin Anda?' },
      { who: 'B', name: 'Pelamar', hanzi: '我已经通过 HSK 4，正在准备 HSK 5。', pinyin: 'Wǒ yǐjīng tōngguò HSK 4, zhèngzài zhǔnbèi HSK 5.', id: 'Saya sudah lulus HSK 4, sedang mempersiapkan HSK 5.' },
      { who: 'A', name: 'Pewawancara', hanzi: '如果遇到文化差异，您会怎么处理？', pinyin: 'Rúguǒ yùdào wénhuà chāyì, nín huì zěnme chǔlǐ?', id: 'Jika menghadapi perbedaan budaya, bagaimana Anda menanganinya?' },
      { who: 'B', name: 'Pelamar', hanzi: '我会保持开放的态度，入乡随俗。', pinyin: 'Wǒ huì bǎochí kāifàng de tàidu, rùxiāng suísú.', id: 'Saya akan menjaga sikap terbuka dan menyesuaikan diri dengan adat setempat.' },
      { who: 'A', name: 'Pewawancara', hanzi: '很好，祝您申请顺利。', pinyin: 'Hěn hǎo, zhù nín shēnqǐng shùnlì.', id: 'Bagus, semoga aplikasi Anda lancar.' }
    ],
    notes: [
      '桥梁 (qiáoliáng) = jembatan, sering dipakai kiasan "penghubung".',
      '通过 (tōngguò) = lulus/melalui.',
      '祝…顺利 (zhù… shùnlì) = semoga… lancar.'
    ]
  },
  {
    id: 'c28',
    level: 'hsk5',
    title: 'Diskusi Ekonomi Digital',
    icon: '📱',
    scene: 'Diskusi panel tentang ekonomi digital.',
    lines: [
      { who: 'A', name: 'Panelis', hanzi: '数字经济对传统行业有什么影响？', pinyin: 'Shùzì jīngjì duì chuántǒng hángyè yǒu shénme yǐngxiǎng?', id: 'Apa dampak ekonomi digital terhadap industri tradisional?' },
      { who: 'B', name: 'Pakar', hanzi: '一方面带来挑战，另一方面也创造了新机会。', pinyin: 'Yì fāngmiàn dàilái tiǎozhàn, lìng yì fāngmiàn yě chuàngzào le xīn jīhuì.', id: 'Di satu sisi membawa tantangan, di sisi lain juga menciptakan peluang baru.' },
      { who: 'A', name: 'Panelis', hanzi: '中小企业应该如何应对？', pinyin: 'Zhōngxiǎo qǐyè yīnggāi rúhé yìngduì?', id: 'Bagaimana UKM harus menyikapinya?' },
      { who: 'B', name: 'Pakar', hanzi: '与其抗拒变化，不如主动学习新技术。', pinyin: 'Yǔqí kàngjù biànhuà, bùrú zhǔdòng xuéxí xīn jìshù.', id: 'Daripada menolak perubahan, lebih baik aktif mempelajari teknologi baru.' },
      { who: 'A', name: 'Panelis', hanzi: '政府在其中扮演什么角色？', pinyin: 'Zhèngfǔ zài qízhōng bànyǎn shénme juésè?', id: 'Apa peran pemerintah di dalamnya?' },
      { who: 'B', name: 'Pakar', hanzi: '政府需要提供培训，并且完善相关法规。', pinyin: 'Zhèngfǔ xūyào tígōng péixùn, bìngqiě wánshàn xiāngguān fǎguī.', id: 'Pemerintah perlu menyediakan pelatihan dan menyempurnakan regulasi terkait.' }
    ],
    notes: [
      '一方面…另一方面… = di satu sisi… di sisi lain…',
      '应对 (yìngduì) = menyikapi/menghadapi.',
      '扮演角色 (bànyǎn juésè) = memainkan peran.'
    ]
  }
];
