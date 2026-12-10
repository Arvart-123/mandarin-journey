/* =========================================================
   Mandarin Journey — Percakapan Lanjutan (HSK 2 – HSK 5)
   ========================================================= */

const CONVERSATIONS_ADVANCED = [
  {
    id: 'c08',
    level: 'HSK 2',
    title: 'Di Restoran Cepat Saji',
    icon: '🍔',
    levelLabel: 'HSK 2',
    scene: 'Memesan makanan di restoran cepat saji.',
    lines: [
      { who: 'A', name: 'Kasir', hanzi: '您好，请问您要点什么？', pinyin: 'Nín hǎo, qǐngwèn nín yào diǎn shénme?', id: 'Halo, mau pesan apa?' },
      { who: 'B', name: 'Tamu', hanzi: '我要一个汉堡和一份薯条。', pinyin: 'Wǒ yào yí ge hànbǎo hé yí fèn shǔtiáo.', id: 'Saya mau satu burger dan satu porsi kentang goreng.' },
      { who: 'A', name: 'Kasir', hanzi: '要喝点什么吗？', pinyin: 'Yào hē diǎn shénme ma?', id: 'Mau minum apa?' },
      { who: 'B', name: 'Tamu', hanzi: '一杯可乐，不加冰。', pinyin: 'Yì bēi kělè, bù jiā bīng.', id: 'Satu cola, tanpa es.' },
      { who: 'A', name: 'Kasir', hanzi: '在这里吃还是带走？', pinyin: 'Zài zhèlǐ chī háishi dài zǒu?', id: 'Makan di sini atau dibawa pulang?' },
      { who: 'B', name: 'Tamu', hanzi: '带走，谢谢。一共多少钱？', pinyin: 'Dài zǒu, xièxie. Yígòng duōshao qián?', id: 'Dibawa pulang, terima kasih. Totalnya berapa?' },
      { who: 'A', name: 'Kasir', hanzi: '一共四十五块。', pinyin: 'Yígòng sìshíwǔ kuài.', id: 'Totalnya empat puluh lima yuan.' }
    ],
    notes: [
      '还是 (háishi) dipakai untuk pilihan dalam pertanyaan; 或者 (huòzhě) untuk pernyataan.',
      '份 (fèn) adalah satuan untuk porsi makanan.',
      '不加冰 (bù jiā bīng) = tanpa es; 少冰 (shǎo bīng) = es sedikit.'
    ]
  },
  {
    id: 'c09',
    level: 'HSK 2',
    title: 'Bertanya di Stasiun',
    icon: '🚉',
    levelLabel: 'HSK 2',
    scene: 'Membeli tiket kereta di stasiun.',
    lines: [
      { who: 'A', name: 'Penumpang', hanzi: '你好，我要一张去上海的票。', pinyin: 'Nǐ hǎo, wǒ yào yì zhāng qù Shànghǎi de piào.', id: 'Halo, saya mau satu tiket ke Shanghai.' },
      { who: 'B', name: 'Petugas', hanzi: '单程还是往返？', pinyin: 'Dānchéng háishi wǎngfǎn?', id: 'Sekali jalan atau pulang-pergi?' },
      { who: 'A', name: 'Penumpang', hanzi: '单程。最早的一班是几点？', pinyin: 'Dānchéng. Zuì zǎo de yì bān shì jǐ diǎn?', id: 'Sekali jalan. Yang paling awal jam berapa?' },
      { who: 'B', name: 'Petugas', hanzi: '早上七点半，高铁。', pinyin: 'Zǎoshang qī diǎn bàn, gāotiě.', id: 'Jam setengah delapan pagi, kereta cepat.' },
      { who: 'A', name: 'Penumpang', hanzi: '要坐多长时间？', pinyin: 'Yào zuò duō cháng shíjiān?', id: 'Berapa lama perjalanannya?' },
      { who: 'B', name: 'Petugas', hanzi: '大约五个小时。', pinyin: 'Dàyuē wǔ ge xiǎoshí.', id: 'Sekitar lima jam.' },
      { who: 'A', name: 'Penumpang', hanzi: '好的，我要靠窗的座位。', pinyin: 'Hǎo de, wǒ yào kào chuāng de zuòwèi.', id: 'Baik, saya mau kursi dekat jendela.' }
    ],
    notes: [
      '班 (bān) adalah satuan untuk jadwal keberangkatan.',
      '大约 (dàyuē) = sekitar; 左右 (zuǒyòu) juga bisa: 五个小时左右.',
      '靠窗 (kào chuāng) dekat jendela; 靠过道 (kào guòdào) dekat lorong.'
    ]
  },
  {
    id: 'c10',
    level: 'HSK 3',
    title: 'Menceritakan Liburan',
    icon: '🏖️',
    levelLabel: 'HSK 3',
    scene: 'Dua teman bertemu setelah liburan.',
    lines: [
      { who: 'A', name: 'Lina', hanzi: '你假期去哪儿了？', pinyin: 'Nǐ jiàqī qù nǎr le?', id: 'Kamu pergi ke mana saat liburan?' },
      { who: 'B', name: 'Doni', hanzi: '我去了云南，玩了一个星期。', pinyin: 'Wǒ qù le Yúnnán, wán le yí ge xīngqī.', id: 'Saya ke Yunnan, bermain selama satu minggu.' },
      { who: 'A', name: 'Lina', hanzi: '真的吗？那边怎么样？', pinyin: 'Zhēn de ma? Nàbiān zěnmeyàng?', id: 'Benarkah? Bagaimana di sana?' },
      { who: 'B', name: 'Doni', hanzi: '风景特别美，天气也很舒服。', pinyin: 'Fēngjǐng tèbié měi, tiānqì yě hěn shūfu.', id: 'Pemandangannya sangat indah, cuacanya juga nyaman.' },
      { who: 'A', name: 'Lina', hanzi: '你是一个人去的吗？', pinyin: 'Nǐ shì yí ge rén qù de ma?', id: 'Kamu pergi sendirian?' },
      { who: 'B', name: 'Doni', hanzi: '不是，我和两个朋友一起去的。', pinyin: 'Bú shì, wǒ hé liǎng ge péngyou yìqǐ qù de.', id: 'Bukan, saya pergi bersama dua teman.' },
      { who: 'A', name: 'Lina', hanzi: '听起来很有意思，下次我也想去。', pinyin: 'Tīng qǐlái hěn yǒu yìsi, xià cì wǒ yě xiǎng qù.', id: 'Kedengarannya menarik, lain kali saya juga ingin pergi.' }
    ],
    notes: [
      '是…的 (shì…de) menekankan detail kejadian lampau: 我是坐飞机去的.',
      '特别 (tèbié) = sangat/istimewa, lebih kuat daripada 很.',
      '听起来 (tīng qǐlái) = kedengarannya — pola kata kerja + 起来.'
    ]
  },
  {
    id: 'c11',
    level: 'HSK 3',
    title: 'Ke Dokter',
    icon: '🩺',
    levelLabel: 'HSK 3',
    scene: 'Konsultasi di klinik.',
    lines: [
      { who: 'A', name: 'Dokter', hanzi: '你哪里不舒服？', pinyin: 'Nǐ nǎlǐ bù shūfu?', id: 'Bagian mana yang tidak nyaman?' },
      { who: 'B', name: 'Pasien', hanzi: '我头疼，还发烧。', pinyin: 'Wǒ tóuténg, hái fāshāo.', id: 'Kepala saya sakit, dan juga demam.' },
      { who: 'A', name: 'Dokter', hanzi: '几天了？', pinyin: 'Jǐ tiān le?', id: 'Sudah berapa hari?' },
      { who: 'B', name: 'Pasien', hanzi: '从昨天开始的。', pinyin: 'Cóng zuótiān kāishǐ de.', id: 'Mulai dari kemarin.' },
      { who: 'A', name: 'Dokter', hanzi: '你感冒了。要多喝水，好好休息。', pinyin: 'Nǐ gǎnmào le. Yào duō hē shuǐ, hǎohǎo xiūxi.', id: 'Kamu pilek. Harus banyak minum air dan istirahat dengan baik.' },
      { who: 'B', name: 'Pasien', hanzi: '需要吃药吗？', pinyin: 'Xūyào chī yào ma?', id: 'Perlu minum obat?' },
      { who: 'A', name: 'Dokter', hanzi: '我给你开点药，一天三次，饭后吃。', pinyin: 'Wǒ gěi nǐ kāi diǎn yào, yì tiān sān cì, fàn hòu chī.', id: 'Saya resepkan obat, tiga kali sehari, diminum setelah makan.' }
    ],
    notes: [
      '哪里不舒服 adalah cara paling umum menanyakan keluhan.',
      '开药 (kāi yào) = meresepkan obat, bukan "membuka obat".',
      '从…开始的 menandai titik awal kejadian.'
    ]
  },
  {
    id: 'c12',
    level: 'HSK 4',
    title: 'Wawancara Kerja',
    icon: '💼',
    levelLabel: 'HSK 4',
    scene: 'Wawancara untuk posisi pemasaran.',
    lines: [
      { who: 'A', name: 'Pewawancara', hanzi: '请先简单介绍一下自己。', pinyin: 'Qǐng xiān jiǎndān jièshào yíxià zìjǐ.', id: 'Silakan perkenalkan diri Anda secara singkat.' },
      { who: 'B', name: 'Pelamar', hanzi: '我叫王明，毕业三年了，一直做市场营销。', pinyin: 'Wǒ jiào Wáng Míng, bìyè sān nián le, yìzhí zuò shìchǎng yíngxiāo.', id: 'Nama saya Wang Ming, lulus tiga tahun lalu, selalu bekerja di pemasaran.' },
      { who: 'A', name: 'Pewawancara', hanzi: '你觉得你最大的优点是什么？', pinyin: 'Nǐ juéde nǐ zuì dà de yōudiǎn shì shénme?', id: 'Menurut Anda apa kelebihan terbesar Anda?' },
      { who: 'B', name: 'Pelamar', hanzi: '我不仅善于沟通，而且抗压能力很强。', pinyin: 'Wǒ bùjǐn shànyú gōutōng, érqiě kàngyā nénglì hěn qiáng.', id: 'Saya tidak hanya pandai berkomunikasi, tapi juga tahan tekanan.' },
      { who: 'A', name: 'Pewawancara', hanzi: '你为什么想加入我们公司？', pinyin: 'Nǐ wèishénme xiǎng jiārù wǒmen gōngsī?', id: 'Mengapa Anda ingin bergabung dengan perusahaan kami?' },
      { who: 'B', name: 'Pelamar', hanzi: '贵公司的团队氛围很好，而且发展空间大。', pinyin: 'Guì gōngsī de tuánduì fēnwéi hěn hǎo, érqiě fāzhǎn kōngjiān dà.', id: 'Suasana tim perusahaan Anda bagus, dan ruang pengembangannya luas.' },
      { who: 'A', name: 'Pewawancara', hanzi: '好的，我们会在一周内通知你。', pinyin: 'Hǎo de, wǒmen huì zài yì zhōu nèi tōngzhī nǐ.', id: 'Baik, kami akan menghubungi Anda dalam satu minggu.' }
    ],
    notes: [
      '不仅…而且… sama dengan 不但…而且…, lebih formal.',
      '贵公司 (guì gōngsī) = perusahaan Anda — bentuk sopan dalam wawancara.',
      '抗压能力 (kàngyā nénglì) = kemampuan menahan tekanan.'
    ]
  },
  {
    id: 'c13',
    level: 'HSK 4',
    title: 'Diskusi Rencana Proyek',
    icon: '📊',
    levelLabel: 'HSK 4',
    scene: 'Rapat tim membahas tenggat proyek.',
    lines: [
      { who: 'A', name: 'Manajer', hanzi: '这个项目下周五必须完成。', pinyin: 'Zhè ge xiàngmù xià zhōuwǔ bìxū wánchéng.', id: 'Proyek ini harus selesai Jumat depan.' },
      { who: 'B', name: 'Anggota', hanzi: '时间有点紧，我们人手不够。', pinyin: 'Shíjiān yǒudiǎn jǐn, wǒmen rénshǒu bú gòu.', id: 'Waktunya agak ketat, tenaga kami kurang.' },
      { who: 'A', name: 'Manajer', hanzi: '那我们把任务重新分配一下。', pinyin: 'Nà wǒmen bǎ rènwu chóngxīn fēnpèi yíxià.', id: 'Kalau begitu kita bagi ulang tugasnya.' },
      { who: 'B', name: 'Anggota', hanzi: '我建议把测试环节提前。', pinyin: 'Wǒ jiànyì bǎ cèshì huánjié tíqián.', id: 'Saya sarankan tahap pengujian dimajukan.' },
      { who: 'A', name: 'Manajer', hanzi: '有道理。即使加班，我们也要保证质量。', pinyin: 'Yǒu dàolǐ. Jíshǐ jiābān, wǒmen yě yào bǎozhèng zhìliàng.', id: 'Masuk akal. Meskipun lembur, kita harus menjaga kualitas.' },
      { who: 'B', name: 'Anggota', hanzi: '没问题，我今天就调整计划。', pinyin: 'Méi wèntí, wǒ jīntiān jiù tiáozhěng jìhuà.', id: 'Tidak masalah, hari ini saya sesuaikan rencananya.' }
    ],
    notes: [
      '人手不够 (rénshǒu bú gòu) = tenaga kerja kurang.',
      '把…一下 memakai 把 untuk tindakan pada objek spesifik.',
      '即使…也… menekankan konsekuensi yang tetap berlaku.'
    ]
  },
  {
    id: 'c14',
    level: 'HSK 5',
    title: 'Diskusi Budaya',
    icon: '🏮',
    levelLabel: 'HSK 5',
    scene: 'Percakapan antara dua kolega tentang perbedaan budaya.',
    lines: [
      { who: 'A', name: '陈先生', hanzi: '你来中国多久了？适应得怎么样？', pinyin: 'Nǐ lái Zhōngguó duō jiǔ le? Shìyìng de zěnmeyàng?', id: 'Sudah berapa lama kamu di Tiongkok? Bagaimana adaptasinya?' },
      { who: 'B', name: 'Rina', hanzi: '快两年了。刚开始不太习惯，现在好多了。', pinyin: 'Kuài liǎng nián le. Gāng kāishǐ bú tài xíguàn, xiànzài hǎo duō le.', id: 'Hampir dua tahun. Awalnya kurang terbiasa, sekarang jauh lebih baik.' },
      { who: 'A', name: '陈先生', hanzi: '你觉得最大的文化差异是什么？', pinyin: 'Nǐ juéde zuì dà de wénhuà chāyì shì shénme?', id: 'Menurutmu perbedaan budaya terbesar apa?' },
      { who: 'B', name: 'Rina', hanzi: '我觉得是“面子”这个概念。中国人说话比较委婉。', pinyin: 'Wǒ juéde shì “miànzi” zhè ge gàiniàn. Zhōngguó rén shuōhuà bǐjiào wěiwǎn.', id: 'Saya rasa konsep "muka". Orang Tiongkok berbicara lebih tidak langsung.' },
      { who: 'A', name: '陈先生', hanzi: '确实。我们很少直接拒绝别人。', pinyin: 'Quèshí. Wǒmen hěn shǎo zhíjiē jùjué biérén.', id: 'Benar. Kami jarang menolak orang secara langsung.' },
      { who: 'B', name: 'Rina', hanzi: '入乡随俗嘛，我现在也学会委婉表达了。', pinyin: 'Rùxiāng suísú ma, wǒ xiànzài yě xuéhuì wěiwǎn biǎodá le.', id: 'Namanya juga menyesuaikan diri, sekarang saya juga belajar berbicara tidak langsung.' },
      { who: 'A', name: '陈先生', hanzi: '说得好！这种态度很难得。', pinyin: 'Shuō de hǎo! Zhè zhǒng tàidu hěn nándé.', id: 'Bagus sekali! Sikap seperti ini jarang ditemukan.' }
    ],
    notes: [
      '委婉 (wěiwǎn) = tidak langsung/halus dalam berbicara.',
      '确实 (quèshí) = memang benar, dipakai untuk menyetujui.',
      '难得 (nándé) = jarang ditemukan/sulit didapat.'
    ]
  },
  {
    id: 'c15',
    level: 'HSK 5',
    title: 'Diskusi Isu Sosial',
    icon: '📰',
    levelLabel: 'HSK 5',
    scene: 'Diskusi tentang teknologi dan generasi muda.',
    lines: [
      { who: 'A', name: '记者', hanzi: '您怎么看待年轻人对手机的依赖？', pinyin: 'Nín zěnme kàndài niánqīngrén duì shǒujī de yīlài?', id: 'Bagaimana Anda memandang ketergantungan anak muda pada ponsel?' },
      { who: 'B', name: 'Pakar', hanzi: '随着科技的发展，这个问题越来越普遍。', pinyin: 'Suízhe kējì de fāzhǎn, zhè ge wèntí yuè lái yuè pǔbiàn.', id: 'Seiring perkembangan teknologi, masalah ini semakin umum.' },
      { who: 'A', name: '记者', hanzi: '那您认为应该怎么解决呢？', pinyin: 'Nà nín rènwéi yīnggāi zěnme jiějué ne?', id: 'Lalu menurut Anda bagaimana seharusnya diatasi?' },
      { who: 'B', name: 'Pakar', hanzi: '与其一味禁止，不如培养自律能力。', pinyin: 'Yǔqí yíwèi jìnzhǐ, bùrú péiyǎng zìlǜ nénglì.', id: 'Daripada melarang begitu saja, lebih baik menumbuhkan kemampuan disiplin diri.' },
      { who: 'A', name: '记者', hanzi: '家庭教育是不是也很关键？', pinyin: 'Jiātíng jiàoyù shì bu shì yě hěn guānjiàn?', id: 'Apakah pendidikan keluarga juga krusial?' },
      { who: 'B', name: 'Pakar', hanzi: '没错。父母的行为对孩子有深刻的影响。', pinyin: 'Méicuò. Fùmǔ de xíngwéi duì háizi yǒu shēnkè de yǐngxiǎng.', id: 'Benar. Perilaku orang tua punya pengaruh mendalam pada anak.' },
      { who: 'A', name: '记者', hanzi: '谢谢您的分享。', pinyin: 'Xièxie nín de fēnxiǎng.', id: 'Terima kasih atas penjelasannya.' }
    ],
    notes: [
      '看待 (kàndài) = memandang/menyikapi, lebih formal daripada 看.',
      '一味 (yíwèi) = terus-menerus (dengan konotasi negatif).',
      '自律 (zìlǜ) = disiplin diri.'
    ]
  }
];
