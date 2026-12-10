/* =========================================================
   Mandarin Journey — Materi Lanjutan (HSK 2 – HSK 5)
   ========================================================= */

const MATERIALS_ADVANCED = [
  /* ================= HSK 2 ================= */
  {
    id: 'm13',
    order: 13,
    level: 'HSK 2',
    title: 'Rutinitas dan Kebiasaan',
    subtitle: 'Menceritakan kegiatan dengan 正在 dan 过',
    icon: '⏰',
    minutes: 12,
    summary: 'HSK 2 mulai membahas aspek waktu: aksi yang sedang berlangsung (正在) dan pengalaman masa lalu (过).',
    sections: [
      {
        h: '正在 — aksi sedang berlangsung',
        p: 'Pola: <b>Subjek + 正在 + kata kerja</b>. 我正在吃饭。(wǒ zhèngzài chīfàn.) — Saya sedang makan. 正在 lebih tegas daripada 在 saja, dan sering dipakai untuk menekankan "tepat sekarang".'
      },
      {
        h: '过 — pengalaman pernah dilakukan',
        p: 'Partikel <b>过</b> diletakkan setelah kata kerja untuk menyatakan "pernah". 我去过中国。(wǒ qù guo Zhōngguó.) — Saya pernah ke Tiongkok. Bandingkan dengan 了 yang menandai aksi selesai, bukan pengalaman.'
      },
      {
        h: 'Kata keterangan frekuensi lanjutan',
        p: '经常 (jīngcháng) sering, 偶尔 (ǒu\'ěr) kadang-kadang, 从来 (cónglái) selalu (dalam kalimat negatif berarti "tidak pernah"), 一般 (yībān) biasanya. Letaknya setelah subjek, sebelum kata kerja.'
      },
      {
        h: 'Pola 一边…一边…',
        p: 'Menyatakan dua aksi bersamaan: 他一边听音乐，一边做作业。(tā yìbiān tīng yīnyuè, yìbiān zuò zuòyè.) — Dia mendengarkan musik sambil mengerjakan PR.'
      }
    ],
    vocab: [
      { hanzi: '正在', pinyin: 'zhèngzài', id: 'sedang (tepat sekarang)', example: { hanzi: '他正在打电话。', pinyin: 'Tā zhèngzài dǎ diànhuà.', id: 'Dia sedang menelepon.' } },
      { hanzi: '过', pinyin: 'guo', id: 'pernah (partikel pengalaman)', example: { hanzi: '我吃过北京烤鸭。', pinyin: 'Wǒ chī guo Běijīng kǎoyā.', id: 'Saya pernah makan bebek panggang Beijing.' } },
      { hanzi: '经常', pinyin: 'jīngcháng', id: 'sering', example: { hanzi: '他经常去健身房。', pinyin: 'Tā jīngcháng qù jiànshēnfáng.', id: 'Dia sering pergi ke gym.' } },
      { hanzi: '偶尔', pinyin: 'ǒu\'ěr', id: 'kadang-kadang', example: { hanzi: '我偶尔喝一点酒。', pinyin: 'Wǒ ǒu\'ěr hē yìdiǎn jiǔ.', id: 'Saya kadang-kadang minum sedikit alkohol.' } },
      { hanzi: '从来', pinyin: 'cónglái', id: 'tidak pernah (dengan 不)', example: { hanzi: '我从来没去过日本。', pinyin: 'Wǒ cónglái méi qù guo Rìběn.', id: 'Saya tidak pernah ke Jepang.' } },
      { hanzi: '一般', pinyin: 'yībān', id: 'biasanya', example: { hanzi: '我一般七点起床。', pinyin: 'Wǒ yībān qī diǎn qǐchuáng.', id: 'Saya biasanya bangun jam tujuh.' } },
      { hanzi: '一边', pinyin: 'yìbiān', id: 'sambil (dua aksi)', example: { hanzi: '她一边走路，一边看手机。', pinyin: 'Tā yìbiān zǒulù, yìbiān kàn shǒujī.', id: 'Dia berjalan sambil melihat ponsel.' } },
      { hanzi: '习惯', pinyin: 'xíguàn', id: 'kebiasaan / terbiasa', example: { hanzi: '我已经习惯早起。', pinyin: 'Wǒ yǐjīng xíguàn zǎoqǐ.', id: 'Saya sudah terbiasa bangun pagi.' } },
      { hanzi: '锻炼', pinyin: 'duànliàn', id: 'berolahraga', example: { hanzi: '每天锻炼对身体好。', pinyin: 'Měitiān duànliàn duì shēntǐ hǎo.', id: 'Berolahraga setiap hari baik untuk tubuh.' } },
      { hanzi: '加班', pinyin: 'jiābān', id: 'lembur', example: { hanzi: '他昨天加班到十点。', pinyin: 'Tā zuótiān jiābān dào shí diǎn.', id: 'Dia lembur sampai jam sepuluh kemarin.' } },
      { hanzi: '迟到', pinyin: 'chídào', id: 'terlambat', example: { hanzi: '对不起，我迟到了。', pinyin: 'Duìbuqǐ, wǒ chídào le.', id: 'Maaf, saya terlambat.' } },
      { hanzi: '准时', pinyin: 'zhǔnshí', id: 'tepat waktu', example: { hanzi: '请准时到会议室。', pinyin: 'Qǐng zhǔnshí dào huìyìshì.', id: 'Tolong datang tepat waktu ke ruang rapat.' } }
    ],
    tips: [
      '过 tidak bisa dipakai untuk aksi yang belum pernah terjadi di masa depan.',
      '正在 sering disingkat 在 dalam percakapan santai.',
      '一边…一边… hanya untuk dua aksi yang benar-benar bersamaan.'
    ]
  },
  {
    id: 'm14',
    order: 14,
    level: 'HSK 2',
    title: 'Belanja dan Negosiasi Harga',
    subtitle: 'Pola 比, 太…了, dan tawar-menawar',
    icon: '💰',
    minutes: 12,
    summary: 'Kosakata transaksi jual beli plus pola perbandingan 比 yang wajib untuk HSK 2.',
    sections: [
      {
        h: 'Pola perbandingan 比',
        p: '<b>A + 比 + B + kata sifat</b>. 这件衣服比那件贵。(zhè jiàn yīfu bǐ nà jiàn guì.) — Baju ini lebih mahal daripada itu. Jangan tambahkan 很 setelah kata sifat dalam pola 比.'
      },
      {
        h: 'Tingkat perbedaan',
        p: 'Tambahkan 一点儿 (yìdiǎnr, sedikit) atau 得多 (de duō, jauh lebih): 便宜一点儿 (lebih murah sedikit), 贵得多 (jauh lebih mahal). Untuk "sama": 一样 (yíyàng) + kata sifat.'
      },
      {
        h: 'Frasa tawar-menawar',
        p: '太贵了 (tài guì le) terlalu mahal, 便宜点儿吧 (piányi diǎnr ba) kurangi sedikit, 最低多少钱？(zuìdī duōshao qián?) harga paling rendah berapa?, 就这个价 (jiù zhège jià) ya sudah harga segini.'
      },
      {
        h: 'Ukuran dan satuan',
        p: '尺寸 (chǐcùn) ukuran, 大号 (dàhào) ukuran besar, 中号 (zhōnghào) sedang, 小号 (xiǎohào) kecil. 试穿 (shìchuān) mencoba pakaian. 打折 (dǎzhé) diskon.'
      }
    ],
    vocab: [
      { hanzi: '比', pinyin: 'bǐ', id: 'dibandingkan dengan', example: { hanzi: '今天比昨天冷。', pinyin: 'Jīntiān bǐ zuótiān lěng.', id: 'Hari ini lebih dingin daripada kemarin.' } },
      { hanzi: '一样', pinyin: 'yíyàng', id: 'sama', example: { hanzi: '这两件衣服一样贵。', pinyin: 'Zhè liǎng jiàn yīfu yíyàng guì.', id: 'Dua baju ini sama mahalnya.' } },
      { hanzi: '打折', pinyin: 'dǎzhé', id: 'diskon', example: { hanzi: '这家店周末打折。', pinyin: 'Zhè jiā diàn zhōumò dǎzhé.', id: 'Toko ini diskon akhir pekan.' } },
      { hanzi: '试穿', pinyin: 'shìchuān', id: 'mencoba pakaian', example: { hanzi: '我可以试穿这件吗？', pinyin: 'Wǒ kěyǐ shìchuān zhè jiàn ma?', id: 'Boleh saya coba baju ini?' } },
      { hanzi: '尺寸', pinyin: 'chǐcùn', id: 'ukuran', example: { hanzi: '这个尺寸太小了。', pinyin: 'Zhè ge chǐcùn tài xiǎo le.', id: 'Ukuran ini terlalu kecil.' } },
      { hanzi: '收银台', pinyin: 'shōuyíntái', id: 'kasir', example: { hanzi: '请到收银台付款。', pinyin: 'Qǐng dào shōuyíntái fùkuǎn.', id: 'Silakan bayar di kasir.' } },
      { hanzi: '现金', pinyin: 'xiànjīn', id: 'uang tunai', example: { hanzi: '可以付现金吗？', pinyin: 'Kěyǐ fù xiànjīn ma?', id: 'Bisa bayar tunai?' } },
      { hanzi: '刷卡', pinyin: 'shuākǎ', id: 'membayar dengan kartu', example: { hanzi: '这里可以刷卡。', pinyin: 'Zhèlǐ kěyǐ shuākǎ.', id: 'Di sini bisa bayar dengan kartu.' } },
      { hanzi: '发票', pinyin: 'fāpiào', id: 'faktur / struk', example: { hanzi: '请给我一张发票。', pinyin: 'Qǐng gěi wǒ yì zhāng fāpiào.', id: 'Tolong beri saya satu faktur.' } },
      { hanzi: '退货', pinyin: 'tuìhuò', id: 'mengembalikan barang', example: { hanzi: '七天内可以退货。', pinyin: 'Qī tiān nèi kěyǐ tuìhuò.', id: 'Bisa dikembalikan dalam tujuh hari.' } },
      { hanzi: '质量', pinyin: 'zhìliàng', id: 'kualitas', example: { hanzi: '这个牌子的质量很好。', pinyin: 'Zhè ge páizi de zhìliàng hěn hǎo.', id: 'Kualitas merek ini sangat bagus.' } },
      { hanzi: '划算', pinyin: 'huásuàn', id: 'menguntungkan / hemat', example: { hanzi: '买两个更划算。', pinyin: 'Mǎi liǎng ge gèng huásuàn.', id: 'Beli dua lebih hemat.' } }
    ],
    tips: [
      'Dalam pola 比, jangan pakai 很: salah 比他很高, benar 比他高.',
      '一样 harus diikuti kata sifat: 一样大, 一样贵.',
      '打折 memakai angka persen: 打八折 = diskon 20% (bayar 80%).'
    ]
  },
  {
    id: 'm15',
    order: 15,
    level: 'HSK 2',
    title: 'Cuaca dan Musim',
    subtitle: 'Membicarakan cuaca dengan pola 越来越',
    icon: '🌦️',
    minutes: 10,
    summary: 'Cuaca adalah topik pembuka percakapan paling aman. Kuasai kosakata musim dan pola perubahan.',
    sections: [
      {
        h: 'Menanyakan cuaca',
        p: '<b>今天天气怎么样？</b> (jīntiān tiānqì zěnmeyàng?) — Bagaimana cuaca hari ini? Jawab: 今天很热 (hari ini panas), 有点儿冷 (agak dingin), 要下雨了 (akan hujan).'
      },
      {
        h: 'Pola 越来越 + kata sifat',
        p: 'Menyatakan perubahan yang berlangsung: 天气越来越热了。(tiānqì yuè lái yuè rè le.) — Cuacanya semakin panas. Bisa juga dengan kata kerja psikologis: 越来越喜欢 (semakin suka).'
      },
      {
        h: 'Empat musim',
        p: '春天 (chūntiān) musim semi, 夏天 (xiàtiān) musim panas, 秋天 (qiūtiān) musim gugur, 冬天 (dōngtiān) musim dingin. Indonesia hanya punya 旱季 (hànjì, musim kering) dan 雨季 (yǔjì, musim hujan).'
      },
      {
        h: 'Suhu dan satuan',
        p: '度 (dù) derajat: 今天三十五度 (35 derajat). 零下 (língxià) di bawah nol: 零下十度 (-10°C). 摄氏度 (shèshìdù) Celsius.'
      }
    ],
    vocab: [
      { hanzi: '天气', pinyin: 'tiānqì', id: 'cuaca', example: { hanzi: '天气预报说明天有雨。', pinyin: 'Tiānqì yùbào shuō míngtiān yǒu yǔ.', id: 'Prakiraan cuaca bilang besok hujan.' } },
      { hanzi: '越来越', pinyin: 'yuè lái yuè', id: 'semakin lama semakin', example: { hanzi: '城市越来越大了。', pinyin: 'Chéngshì yuè lái yuè dà le.', id: 'Kotanya semakin besar.' } },
      { hanzi: '下雨', pinyin: 'xià yǔ', id: 'hujan', example: { hanzi: '外面在下雨。', pinyin: 'Wàimiàn zài xià yǔ.', id: 'Di luar sedang hujan.' } },
      { hanzi: '下雪', pinyin: 'xià xuě', id: 'turun salju', example: { hanzi: '北京冬天经常下雪。', pinyin: 'Běijīng dōngtiān jīngcháng xià xuě.', id: 'Musim dingin di Beijing sering turun salju.' } },
      { hanzi: '刮风', pinyin: 'guā fēng', id: 'berangin', example: { hanzi: '今天刮大风。', pinyin: 'Jīntiān guā dà fēng.', id: 'Hari ini anginnya kencang.' } },
      { hanzi: '晴天', pinyin: 'qíngtiān', id: 'hari cerah', example: { hanzi: '明天是晴天。', pinyin: 'Míngtiān shì qíngtiān.', id: 'Besok hari cerah.' } },
      { hanzi: '阴天', pinyin: 'yīntiān', id: 'hari mendung', example: { hanzi: '阴天的时候心情不好。', pinyin: 'Yīntiān de shíhou xīnqíng bù hǎo.', id: 'Saat mendung suasana hati tidak bagus.' } },
      { hanzi: '温度', pinyin: 'wēndù', id: 'suhu', example: { hanzi: '今天温度是多少？', pinyin: 'Jīntiān wēndù shì duōshao?', id: 'Berapa suhu hari ini?' } },
      { hanzi: '季节', pinyin: 'jìjié', id: 'musim', example: { hanzi: '你最喜欢哪个季节？', pinyin: 'Nǐ zuì xǐhuan nǎ ge jìjié?', id: 'Kamu paling suka musim apa?' } },
      { hanzi: '春天', pinyin: 'chūntiān', id: 'musim semi', example: { hanzi: '春天花都开了。', pinyin: 'Chūntiān huā dōu kāi le.', id: 'Di musim semi semua bunga mekar.' } },
      { hanzi: '夏天', pinyin: 'xiàtiān', id: 'musim panas', example: { hanzi: '夏天很热，要多喝水。', pinyin: 'Xiàtiān hěn rè, yào duō hē shuǐ.', id: 'Musim panas sangat panas, harus banyak minum air.' } },
      { hanzi: '冬天', pinyin: 'dōngtiān', id: 'musim dingin', example: { hanzi: '这里的冬天不太冷。', pinyin: 'Zhèlǐ de dōngtiān bú tài lěng.', id: 'Musim dingin di sini tidak terlalu dingin.' } }
    ],
    tips: [
      '越来越 tidak bisa diikuti kata benda; hanya kata sifat atau kata kerja psikologis.',
      '有点儿 + kata sifat bernuansa negatif; 一点儿 dipakai dalam perbandingan.',
      'Untuk cuaca Indonesia, gunakan 雨季 dan 旱季, bukan 春天/夏天.'
    ]
  },
  {
    id: 'm16',
    order: 16,
    level: 'HSK 2',
    title: 'Perjalanan dan Transportasi',
    subtitle: 'Naik transportasi, beli tiket, dan bertanya jalan',
    icon: '🚄',
    minutes: 14,
    summary: 'Kosakata perjalanan yang paling praktis: tiket, stasiun, arah, dan pola 从…到…',
    sections: [
      {
        h: 'Pola 从…到…',
        p: '<b>从 A 到 B</b> = dari A ke B. 从北京到上海坐高铁要五个小时。(cóng Běijīng dào Shànghǎi zuò gāotiě yào wǔ ge xiǎoshí.) — Dari Beijing ke Shanghai naik kereta cepat butuh lima jam.'
      },
      {
        h: 'Membeli tiket',
        p: '<b>我要一张去…的票。</b> (wǒ yào yì zhāng qù… de piào.) — Saya mau satu tiket ke… 单程 (dānchéng) sekali jalan, 往返 (wǎngfǎn) pulang-pergi. 靠窗 (kào chuāng) dekat jendela, 靠过道 (kào guòdào) dekat lorong.'
      },
      {
        h: 'Moda transportasi',
        p: '飞机 (fēijī) pesawat, 高铁 (gāotiě) kereta cepat, 火车 (huǒchē) kereta, 地铁 (dìtiě) MRT, 公交车 (gōngjiāochē) bus, 出租车 (chūzūchē) taksi, 自行车 (zìxíngchē) sepeda.'
      },
      {
        h: 'Menanyakan arah dengan 怎么走',
        p: '<b>请问，去…怎么走？</b> (qǐngwèn, qù… zěnme zǒu?) — Permisi, bagaimana jalan ke…? Jawaban umum: 一直走 (jalan terus), 左转 (belok kiri), 右转 (belok kanan), 过马路 (menyeberang jalan), 在…对面 (di seberang…).'
      }
    ],
    vocab: [
      { hanzi: '飞机', pinyin: 'fēijī', id: 'pesawat', example: { hanzi: '我坐飞机去广州。', pinyin: 'Wǒ zuò fēijī qù Guǎngzhōu.', id: 'Saya naik pesawat ke Guangzhou.' } },
      { hanzi: '高铁', pinyin: 'gāotiě', id: 'kereta cepat', example: { hanzi: '高铁比飞机方便。', pinyin: 'Gāotiě bǐ fēijī fāngbiàn.', id: 'Kereta cepat lebih praktis daripada pesawat.' } },
      { hanzi: '地铁', pinyin: 'dìtiě', id: 'MRT / kereta bawah tanah', example: { hanzi: '坐地铁去市中心很快。', pinyin: 'Zuò dìtiě qù shìzhōngxīn hěn kuài.', id: 'Naik MRT ke pusat kota cepat.' } },
      { hanzi: '出租车', pinyin: 'chūzūchē', id: 'taksi', example: { hanzi: '请帮我叫一辆出租车。', pinyin: 'Qǐng bāng wǒ jiào yí liàng chūzūchē.', id: 'Tolong panggilkan saya taksi.' } },
      { hanzi: '车票', pinyin: 'chēpiào', id: 'tiket', example: { hanzi: '车票买好了吗？', pinyin: 'Chēpiào mǎi hǎo le ma?', id: 'Tiketnya sudah dibeli?' } },
      { hanzi: '单程', pinyin: 'dānchéng', id: 'sekali jalan', example: { hanzi: '我要一张单程票。', pinyin: 'Wǒ yào yì zhāng dānchéng piào.', id: 'Saya mau satu tiket sekali jalan.' } },
      { hanzi: '往返', pinyin: 'wǎngfǎn', id: 'pulang-pergi', example: { hanzi: '往返票便宜一点。', pinyin: 'Wǎngfǎn piào piányi yìdiǎn.', id: 'Tiket pulang-pergi sedikit lebih murah.' } },
      { hanzi: '出发', pinyin: 'chūfā', id: 'berangkat', example: { hanzi: '我们八点出发。', pinyin: 'Wǒmen bā diǎn chūfā.', id: 'Kita berangkat jam delapan.' } },
      { hanzi: '到达', pinyin: 'dàodá', id: 'tiba', example: { hanzi: '飞机几点到达？', pinyin: 'Fēijī jǐ diǎn dàodá?', id: 'Pesawat tiba jam berapa?' } },
      { hanzi: '行李', pinyin: 'xíngli', id: 'bagasi', example: { hanzi: '我的行李不见了。', pinyin: 'Wǒ de xíngli bú jiàn le.', id: 'Bagasi saya hilang.' } },
      { hanzi: '护照', pinyin: 'hùzhào', id: 'paspor', example: { hanzi: '请出示您的护照。', pinyin: 'Qǐng chūshì nín de hùzhào.', id: 'Tolong tunjukkan paspor Anda.' } },
      { hanzi: '迷路', pinyin: 'mílù', id: 'tersesat', example: { hanzi: '我迷路了，能帮我吗？', pinyin: 'Wǒ mílù le, néng bāng wǒ ma?', id: 'Saya tersesat, bisa bantu saya?' } }
    ],
    tips: [
      'Satuan tiket adalah 张 (zhāng), satuan kendaraan adalah 辆 (liàng).',
      '坐 (zuò) dipakai untuk menaiki kendaraan; 骑 (qí) untuk sepeda/motor.',
      '过马路 (guò mǎlù) = menyeberang jalan, bukan "melewati".'
    ]
  },

  /* ================= HSK 3 ================= */
  {
    id: 'm17',
    order: 17,
    level: 'HSK 3',
    title: 'Menceritakan Pengalaman',
    subtitle: 'Struktur cerita dengan 的时候 dan 后来',
    icon: '📖',
    minutes: 14,
    summary: 'HSK 3 menuntut kemampuan bercerita. Kuasai penanda waktu dan urutan peristiwa.',
    sections: [
      {
        h: 'Penanda waktu dalam cerita',
        p: '…的时候 (de shíhou) saat…, 以前 (yǐqián) dulu, 后来 (hòulái) kemudian, 然后 (ránhòu) lalu, 最后 (zuìhòu) akhirnya, 结果 (jiéguǒ) hasilnya. Rangkai menjadi alur: 小时候…后来…然后…最后…'
      },
      {
        h: 'Pola 除了…以外，还/也…',
        p: 'Menyatakan "selain… juga…": 除了汉语以外，他还会说日语。(chúle hànyǔ yǐwài, tā hái huì shuō Rìyǔ.) — Selain bahasa Mandarin, dia juga bisa bahasa Jepang.'
      },
      {
        h: 'Pola 如果…就…',
        p: 'Pengandaian: 如果明天下雨，我们就不去。(rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù.) — Kalau besok hujan, kita tidak pergi. 就 wajib ada di klausa kedua.'
      },
      {
        h: 'Kata kerja hasil (结果补语)',
        p: 'Kata kerja + hasil: 看见 (kàn jiàn) melihat, 听见 (tīng jiàn) mendengar, 找到 (zhǎo dào) menemukan, 做完 (zuò wán) menyelesaikan, 吃完 (chī wán) menghabiskan. Hasil ditekankan, bukan prosesnya.'
      }
    ],
    vocab: [
      { hanzi: '的时候', pinyin: 'de shíhou', id: 'saat / ketika', example: { hanzi: '我小的时候住在农村。', pinyin: 'Wǒ xiǎo de shíhou zhù zài nóngcūn.', id: 'Saat kecil saya tinggal di desa.' } },
      { hanzi: '后来', pinyin: 'hòulái', id: 'kemudian', example: { hanzi: '后来我们搬家了。', pinyin: 'Hòulái wǒmen bānjiā le.', id: 'Kemudian kami pindah rumah.' } },
      { hanzi: '然后', pinyin: 'ránhòu', id: 'lalu', example: { hanzi: '先吃饭，然后看电影。', pinyin: 'Xiān chīfàn, ránhòu kàn diànyǐng.', id: 'Makan dulu, lalu nonton film.' } },
      { hanzi: '最后', pinyin: 'zuìhòu', id: 'akhirnya', example: { hanzi: '最后我们还是去了。', pinyin: 'Zuìhòu wǒmen háishi qù le.', id: 'Akhirnya kami tetap pergi.' } },
      { hanzi: '结果', pinyin: 'jiéguǒ', id: 'hasilnya', example: { hanzi: '结果他迟到了一个小时。', pinyin: 'Jiéguǒ tā chídào le yí ge xiǎoshí.', id: 'Hasilnya dia terlambat satu jam.' } },
      { hanzi: '除了', pinyin: 'chúle', id: 'selain', example: { hanzi: '除了茶，我还喜欢咖啡。', pinyin: 'Chúle chá, wǒ hái xǐhuan kāfēi.', id: 'Selain teh, saya juga suka kopi.' } },
      { hanzi: '如果', pinyin: 'rúguǒ', id: 'jika', example: { hanzi: '如果你有时间，就来吧。', pinyin: 'Rúguǒ nǐ yǒu shíjiān, jiù lái ba.', id: 'Kalau kamu ada waktu, datanglah.' } },
      { hanzi: '经历', pinyin: 'jīnglì', id: 'pengalaman', example: { hanzi: '这是一次难忘的经历。', pinyin: 'Zhè shì yí cì nánwàng de jīnglì.', id: 'Ini pengalaman yang tak terlupakan.' } },
      { hanzi: '难忘', pinyin: 'nánwàng', id: 'tak terlupakan', example: { hanzi: '那次旅行很难忘。', pinyin: 'Nà cì lǚxíng hěn nánwàng.', id: 'Perjalanan itu sangat tak terlupakan.' } },
      { hanzi: '发现', pinyin: 'fāxiàn', id: 'menemukan / menyadari', example: { hanzi: '我发现他变了。', pinyin: 'Wǒ fāxiàn tā biàn le.', id: 'Saya menyadari dia berubah.' } },
      { hanzi: '决定', pinyin: 'juédìng', id: 'memutuskan', example: { hanzi: '我决定明年去中国留学。', pinyin: 'Wǒ juédìng míngnián qù Zhōngguó liúxué.', id: 'Saya memutuskan tahun depan belajar di Tiongkok.' } },
      { hanzi: '后悔', pinyin: 'hòuhuǐ', id: 'menyesal', example: { hanzi: '我后悔没早点开始学。', pinyin: 'Wǒ hòuhuǐ méi zǎodiǎn kāishǐ xué.', id: 'Saya menyesal tidak mulai belajar lebih awal.' } }
    ],
    tips: [
      '如果…就… : 就 tidak boleh diganti 也.',
      '除了…以外 bisa berarti "kecuali" bila klausa kedua negatif.',
      '结果补语 (看见, 找到) tidak bisa dipisah oleh 了 di tengah.'
    ]
  },
  {
    id: 'm18',
    order: 18,
    level: 'HSK 3',
    title: 'Struktur 把 dan 被',
    subtitle: 'Kalimat dengan objek di depan',
    icon: '🔀',
    minutes: 15,
    summary: 'Dua struktur yang paling sering muncul di HSK 3 dan paling sering salah dipakai pemula.',
    sections: [
      {
        h: 'Struktur 把 (kalimat aktif dengan objek spesifik)',
        p: '<b>Subjek + 把 + objek + kata kerja + hasil</b>. 我把书放在桌子上了。(wǒ bǎ shū fàng zài zhuōzi shang le.) — Saya meletakkan buku di atas meja. Objek harus spesifik (sudah diketahui), dan kata kerja harus punya hasil/keterangan.'
      },
      {
        h: 'Struktur 被 (kalimat pasif)',
        p: '<b>Objek + 被 + pelaku + kata kerja + hasil</b>. 我的手机被弟弟弄坏了。(wǒ de shǒujī bèi dìdi nòng huài le.) — Ponsel saya dirusak adik. Pelaku bisa dihilangkan: 我的钱包被偷了 (dompet saya dicuri).'
      },
      {
        h: 'Kapan memakai 把?',
        p: 'Ketika ada tindakan yang mengubah posisi/keadaan objek: 把门关上 (tutup pintu), 把作业做完 (selesaikan PR), 把水喝完 (habiskan air). Jangan pakai 把 untuk kata kerja persepsi seperti 看见 atau 喜欢.'
      },
      {
        h: 'Perbedaan nuansa',
        p: '把 menekankan <b>tindakan pada objek</b>; 被 menekankan <b>objek yang terkena dampak</b>. 被 sering bernuansa kurang menyenangkan, meski tidak selalu.'
      }
    ],
    vocab: [
      { hanzi: '把', pinyin: 'bǎ', id: 'partikel objek (aktif)', example: { hanzi: '请把窗户打开。', pinyin: 'Qǐng bǎ chuānghu dǎkāi.', id: 'Tolong buka jendelanya.' } },
      { hanzi: '被', pinyin: 'bèi', id: 'partikel pasif', example: { hanzi: '蛋糕被孩子吃完了。', pinyin: 'Dàngāo bèi háizi chī wán le.', id: 'Kuenya dihabiskan anak-anak.' } },
      { hanzi: '放', pinyin: 'fàng', id: 'meletakkan', example: { hanzi: '把钥匙放在包里。', pinyin: 'Bǎ yàoshi fàng zài bāo lǐ.', id: 'Letakkan kunci di dalam tas.' } },
      { hanzi: '关', pinyin: 'guān', id: 'menutup', example: { hanzi: '走的时候请把灯关掉。', pinyin: 'Zǒu de shíhou qǐng bǎ dēng guān diào.', id: 'Saat pergi, tolong matikan lampunya.' } },
      { hanzi: '打开', pinyin: 'dǎkāi', id: 'membuka', example: { hanzi: '把电脑打开吧。', pinyin: 'Bǎ diànnǎo dǎkāi ba.', id: 'Nyalakan komputernya.' } },
      { hanzi: '弄坏', pinyin: 'nòng huài', id: 'merusak', example: { hanzi: '他不小心弄坏了我的相机。', pinyin: 'Tā bù xiǎoxīn nòng huài le wǒ de xiàngjī.', id: 'Dia tidak sengaja merusak kamera saya.' } },
      { hanzi: '偷', pinyin: 'tōu', id: 'mencuri', example: { hanzi: '我的自行车被偷了。', pinyin: 'Wǒ de zìxíngchē bèi tōu le.', id: 'Sepeda saya dicuri.' } },
      { hanzi: '打扫', pinyin: 'dǎsǎo', id: 'membersihkan', example: { hanzi: '周末我要把房间打扫干净。', pinyin: 'Zhōumò wǒ yào bǎ fángjiān dǎsǎo gānjìng.', id: 'Akhir pekan saya akan membersihkan kamar.' } },
      { hanzi: '整理', pinyin: 'zhěnglǐ', id: 'merapikan', example: { hanzi: '请把文件整理好。', pinyin: 'Qǐng bǎ wénjiàn zhěnglǐ hǎo.', id: 'Tolong rapikan dokumennya.' } },
      { hanzi: '浪费', pinyin: 'làngfèi', id: 'membuang-buang', example: { hanzi: '不要把时间浪费在手机上。', pinyin: 'Bú yào bǎ shíjiān làngfèi zài shǒujī shang.', id: 'Jangan buang waktu di ponsel.' } },
      { hanzi: '弄错', pinyin: 'nòng cuò', id: 'salah / keliru', example: { hanzi: '你把日期弄错了。', pinyin: 'Nǐ bǎ rìqī nòng cuò le.', id: 'Kamu salah tanggal.' } },
      { hanzi: '翻译', pinyin: 'fānyì', id: 'menerjemahkan', example: { hanzi: '请把这句话翻译成印尼语。', pinyin: 'Qǐng bǎ zhè jù huà fānyì chéng Yìnníyǔ.', id: 'Tolong terjemahkan kalimat ini ke bahasa Indonesia.' } }
    ],
    tips: [
      'Objek dalam kalimat 把 harus sudah diketahui pendengar (bukan "sebuah buku" yang abstrak).',
      '被 tidak dipakai untuk hal yang menyenangkan: hindari 我被表扬了, gunakan 我受到了表扬.',
      'Kata kerja dalam kalimat 把/被 tidak boleh berdiri sendiri tanpa hasil atau keterangan.'
    ]
  },
  {
    id: 'm19',
    order: 19,
    level: 'HSK 3',
    title: 'Perbandingan Lanjutan',
    subtitle: '比, 不如, 越来越, dan 越…越…',
    icon: '⚖️',
    minutes: 12,
    summary: 'Cara membandingkan dengan presisi: lebih, kurang, sama, dan makin… makin…',
    sections: [
      {
        h: '不如 — tidak sebaik',
        p: '<b>A + 不如 + B</b>. 这个不如那个好。(zhè ge bùrú nà ge hǎo.) — Ini tidak sebaik itu. 不如 lebih halus daripada 比…差.'
      },
      {
        h: '越…越… — makin… makin…',
        p: '越 + kata sifat/kata kerja + 越 + kata sifat/kata kerja. 越学越有意思。(yuè xué yuè yǒu yìsi.) — Semakin belajar semakin menarik. Subjek bisa sama atau berbeda.'
      },
      {
        h: '跟…一样 dan 没有…那么',
        p: '跟 A 一样 + kata sifat = sama dengan A. 没有 A 那么 + kata sifat = tidak se… A. 他没有我那么高。(tā méiyǒu wǒ nàme gāo.) — Dia tidak setinggi saya.'
      },
      {
        h: 'Perbandingan dengan angka',
        p: 'Tambahkan jumlah perbedaan: 我比他大三岁。(wǒ bǐ tā dà sān suì.) — Saya tiga tahun lebih tua. 这件比那件贵五十块 (ini 50 yuan lebih mahal).'
      }
    ],
    vocab: [
      { hanzi: '不如', pinyin: 'bùrú', id: 'tidak sebaik', example: { hanzi: '坐公交不如坐地铁快。', pinyin: 'Zuò gōngjiāo bùrú zuò dìtiě kuài.', id: 'Naik bus tidak secepat naik MRT.' } },
      { hanzi: '越', pinyin: 'yuè', id: 'semakin', example: { hanzi: '雨越下越大。', pinyin: 'Yǔ yuè xià yuè dà.', id: 'Hujannya semakin deras.' } },
      { hanzi: '跟', pinyin: 'gēn', id: 'dengan / seperti', example: { hanzi: '他跟我一样高。', pinyin: 'Tā gēn wǒ yíyàng gāo.', id: 'Dia sama tingginya dengan saya.' } },
      { hanzi: '那么', pinyin: 'nàme', id: 'se… (itu)', example: { hanzi: '今天没有昨天那么热。', pinyin: 'Jīntiān méiyǒu zuótiān nàme rè.', id: 'Hari ini tidak sepanas kemarin.' } },
      { hanzi: '差不多', pinyin: 'chàbuduō', id: 'hampir sama', example: { hanzi: '我们俩的年龄差不多。', pinyin: 'Wǒmen liǎ de niánlíng chàbuduō.', id: 'Umur kami berdua hampir sama.' } },
      { hanzi: '区别', pinyin: 'qūbié', id: 'perbedaan', example: { hanzi: '这两个词有什么区别？', pinyin: 'Zhè liǎng ge cí yǒu shénme qūbié?', id: 'Apa perbedaan dua kata ini?' } },
      { hanzi: '明显', pinyin: 'míngxiǎn', id: 'jelas / nyata', example: { hanzi: '进步很明显。', pinyin: 'Jìnbù hěn míngxiǎn.', id: 'Kemajuannya sangat jelas.' } },
      { hanzi: '比较', pinyin: 'bǐjiào', id: 'relatif / cukup', example: { hanzi: '这个方案比较合理。', pinyin: 'Zhè ge fāng\'àn bǐjiào hélǐ.', id: 'Rencana ini relatif masuk akal.' } },
      { hanzi: '甚至', pinyin: 'shènzhì', id: 'bahkan', example: { hanzi: '他甚至连饭都没吃。', pinyin: 'Tā shènzhì lián fàn dōu méi chī.', id: 'Dia bahkan tidak makan.' } },
      { hanzi: '尤其', pinyin: 'yóuqí', id: 'terutama', example: { hanzi: '我喜欢水果，尤其是芒果。', pinyin: 'Wǒ xǐhuan shuǐguǒ, yóuqí shì mángguǒ.', id: 'Saya suka buah, terutama mangga.' } }
    ],
    tips: [
      '不如 tidak bisa diikuti 很 atau 更.',
      '跟…一样 tidak memakai 比.',
      '越…越… kedua bagian harus mengandung perubahan, bukan keadaan statis.'
    ]
  },
  {
    id: 'm20',
    order: 20,
    level: 'HSK 3',
    title: 'Kesehatan dan Tubuh',
    subtitle: 'Ke dokter, gejala, dan saran',
    icon: '🏥',
    minutes: 12,
    summary: 'Kosakata medis dasar plus pola 应该 dan 最好 untuk memberi saran.',
    sections: [
      {
        h: 'Mengeluh sakit',
        p: 'Pola: <b>bagian tubuh + 疼</b>. 我头疼 (kepala saya sakit), 嗓子疼 (tenggorokan sakit), 肚子疼 (perut sakit). Untuk demam: 发烧 (fāshāo). Pilek: 感冒 (gǎnmào).'
      },
      {
        h: 'Memberi saran',
        p: '应该 (yīnggāi) seharusnya, 最好 (zuìhǎo) sebaiknya, 必须 (bìxū) harus, 别 (bié) jangan. 你应该多休息。(nǐ yīnggāi duō xiūxi.) — Kamu seharusnya banyak istirahat.'
      },
      {
        h: 'Di apotek dan rumah sakit',
        p: '挂号 (guàhào) mendaftar, 看病 (kànbìng) berobat, 开药 (kāi yào) meresepkan obat, 药店 (yàodiàn) apotek, 一天三次 (yì tiān sān cì) tiga kali sehari, 饭后吃 (fàn hòu chī) diminum setelah makan.'
      },
      {
        h: 'Pola 对…有好处/坏处',
        p: '对 + objek + 有好处 (bermanfaat) / 有坏处 (berbahaya). 多运动对身体有好处。(duō yùndòng duì shēntǐ yǒu hǎochu.) — Banyak olahraga bermanfaat bagi tubuh.'
      }
    ],
    vocab: [
      { hanzi: '头疼', pinyin: 'tóuténg', id: 'sakit kepala', example: { hanzi: '我头疼得厉害。', pinyin: 'Wǒ tóuténg de lìhai.', id: 'Kepala saya sakit sekali.' } },
      { hanzi: '发烧', pinyin: 'fāshāo', id: 'demam', example: { hanzi: '他发烧三十八度。', pinyin: 'Tā fāshāo sānshíbā dù.', id: 'Dia demam 38 derajat.' } },
      { hanzi: '感冒', pinyin: 'gǎnmào', id: 'pilek / masuk angin', example: { hanzi: '我感冒了，嗓子很疼。', pinyin: 'Wǒ gǎnmào le, sǎngzi hěn téng.', id: 'Saya pilek, tenggorokan sakit.' } },
      { hanzi: '咳嗽', pinyin: 'késou', id: 'batuk', example: { hanzi: '孩子晚上一直咳嗽。', pinyin: 'Háizi wǎnshang yìzhí késou.', id: 'Anak itu batuk terus sepanjang malam.' } },
      { hanzi: '应该', pinyin: 'yīnggāi', id: 'seharusnya', example: { hanzi: '你应该早点睡觉。', pinyin: 'Nǐ yīnggāi zǎodiǎn shuìjiào.', id: 'Kamu seharusnya tidur lebih awal.' } },
      { hanzi: '最好', pinyin: 'zuìhǎo', id: 'sebaiknya', example: { hanzi: '你最好去医院看看。', pinyin: 'Nǐ zuìhǎo qù yīyuàn kànkan.', id: 'Sebaiknya kamu ke rumah sakit.' } },
      { hanzi: '必须', pinyin: 'bìxū', id: 'harus', example: { hanzi: '你必须按时吃药。', pinyin: 'Nǐ bìxū ànshí chī yào.', id: 'Kamu harus minum obat tepat waktu.' } },
      { hanzi: '休息', pinyin: 'xiūxi', id: 'istirahat', example: { hanzi: '你需要好好休息。', pinyin: 'Nǐ xūyào hǎohǎo xiūxi.', id: 'Kamu perlu istirahat dengan baik.' } },
      { hanzi: '药店', pinyin: 'yàodiàn', id: 'apotek', example: { hanzi: '附近有药店吗？', pinyin: 'Fùjìn yǒu yàodiàn ma?', id: 'Apakah di dekat sini ada apotek?' } },
      { hanzi: '挂号', pinyin: 'guàhào', id: 'mendaftar (berobat)', example: { hanzi: '请先挂号再看病。', pinyin: 'Qǐng xiān guàhào zài kànbìng.', id: 'Silakan daftar dulu baru berobat.' } },
      { hanzi: '健康', pinyin: 'jiànkāng', id: 'kesehatan', example: { hanzi: '健康比什么都重要。', pinyin: 'Jiànkāng bǐ shénme dōu zhòngyào.', id: 'Kesehatan lebih penting dari apa pun.' } },
      { hanzi: '压力', pinyin: 'yālì', id: 'tekanan / stres', example: { hanzi: '工作压力太大了。', pinyin: 'Gōngzuò yālì tài dà le.', id: 'Tekanan kerja terlalu besar.' } }
    ],
    tips: [
      '疼 (téng) untuk rasa sakit; 痛 (tòng) lebih formal dan sering dalam kata majemuk.',
      '最好 tidak bisa dipakai untuk diri sendiri saat memberi perintah sopan; gunakan 我觉得…比较好.',
      '别 + kata kerja = jangan. Untuk larangan halus: 不用 (tidak perlu).'
    ]
  },

  /* ================= HSK 4 ================= */
  {
    id: 'm21',
    order: 21,
    level: 'HSK 4',
    title: 'Pekerjaan dan Karier',
    subtitle: 'Wawancara kerja dan diskusi profesional',
    icon: '💼',
    minutes: 15,
    summary: 'Kosakata dunia kerja plus pola 不但…而且 dan 即使…也 untuk argumen yang lebih kompleks.',
    sections: [
      {
        h: 'Pola 不但…而且…',
        p: 'Menyatakan dua hal positif yang bertingkat: 他不但会说汉语，而且说得很流利。(tā búdàn huì shuō hànyǔ, érqiě shuō de hěn liúlì.) — Dia tidak hanya bisa bahasa Mandarin, tapi juga sangat lancar.'
      },
      {
        h: 'Pola 即使…也…',
        p: 'Pengandaian ekstrem: 即使再忙，他也会回消息。(jíshǐ zài máng, tā yě huì huí xiāoxi.) — Meskipun sangat sibuk, dia tetap membalas pesan.'
      },
      {
        h: 'Wawancara kerja',
        p: '自我介绍 (perkenalan diri), 工作经验 (pengalaman kerja), 优点 (kelebihan), 缺点 (kekurangan), 期望薪资 (gaji yang diharapkan), 团队合作 (kerja sama tim), 责任心 (tanggung jawab).'
      },
      {
        h: 'Pola 对…来说',
        p: 'Bagi/sejauh menyangkut: 对我来说，这份工作很有意义。(duì wǒ lái shuō, zhè fèn gōngzuò hěn yǒu yìyì.) — Bagi saya, pekerjaan ini sangat bermakna.'
      }
    ],
    vocab: [
      { hanzi: '不但', pinyin: 'búdàn', id: 'tidak hanya', example: { hanzi: '他不但聪明，而且很努力。', pinyin: 'Tā búdàn cōngming, érqiě hěn nǔlì.', id: 'Dia tidak hanya pintar, tapi juga rajin.' } },
      { hanzi: '而且', pinyin: 'érqiě', id: 'dan juga', example: { hanzi: '这里环境好，而且交通方便。', pinyin: 'Zhèlǐ huánjìng hǎo, érqiě jiāotōng fāngbiàn.', id: 'Lingkungannya bagus, dan transportasinya praktis.' } },
      { hanzi: '即使', pinyin: 'jíshǐ', id: 'meskipun', example: { hanzi: '即使失败，我也不后悔。', pinyin: 'Jíshǐ shībài, wǒ yě bú hòuhuǐ.', id: 'Meskipun gagal, saya tidak menyesal.' } },
      { hanzi: '经验', pinyin: 'jīngyàn', id: 'pengalaman', example: { hanzi: '他有五年工作经验。', pinyin: 'Tā yǒu wǔ nián gōngzuò jīngyàn.', id: 'Dia punya lima tahun pengalaman kerja.' } },
      { hanzi: '面试', pinyin: 'miànshì', id: 'wawancara', example: { hanzi: '我明天有一个面试。', pinyin: 'Wǒ míngtiān yǒu yí ge miànshì.', id: 'Besok saya ada wawancara.' } },
      { hanzi: '简历', pinyin: 'jiǎnlì', id: 'CV / resume', example: { hanzi: '请把简历发给我。', pinyin: 'Qǐng bǎ jiǎnlì fā gěi wǒ.', id: 'Tolong kirim CV ke saya.' } },
      { hanzi: '负责', pinyin: 'fùzé', id: 'bertanggung jawab', example: { hanzi: '他负责这个项目。', pinyin: 'Tā fùzé zhè ge xiàngmù.', id: 'Dia bertanggung jawab atas proyek ini.' } },
      { hanzi: '团队', pinyin: 'tuánduì', id: 'tim', example: { hanzi: '我们的团队很年轻。', pinyin: 'Wǒmen de tuánduì hěn niánqīng.', id: 'Tim kami sangat muda.' } },
      { hanzi: '效率', pinyin: 'xiàolǜ', id: 'efisiensi', example: { hanzi: '这样能提高工作效率。', pinyin: 'Zhèyàng néng tígāo gōngzuò xiàolǜ.', id: 'Dengan begitu bisa meningkatkan efisiensi kerja.' } },
      { hanzi: '挑战', pinyin: 'tiǎozhàn', id: 'tantangan', example: { hanzi: '这是一个很大的挑战。', pinyin: 'Zhè shì yí ge hěn dà de tiǎozhàn.', id: 'Ini tantangan yang sangat besar.' } },
      { hanzi: '升职', pinyin: 'shēngzhí', id: 'naik jabatan', example: { hanzi: '他去年升职了。', pinyin: 'Tā qùnián shēngzhí le.', id: 'Dia naik jabatan tahun lalu.' } },
      { hanzi: '辞职', pinyin: 'cízhí', id: 'mengundurkan diri', example: { hanzi: '她决定辞职去创业。', pinyin: 'Tā juédìng cízhí qù chuàngyè.', id: 'Dia memutuskan berhenti kerja untuk berwirausaha.' } }
    ],
    tips: [
      '不但…而且… : 而且 tidak bisa diganti 但是.',
      '即使…也… berbeda dari 虽然…但是…: 即使 untuk situasi hipotetis.',
      '对…来说 selalu di awal klausa, bukan di akhir.'
    ]
  },
  {
    id: 'm22',
    order: 22,
    level: 'HSK 4',
    title: 'Menyampaikan Pendapat',
    subtitle: 'Diskusi, argumen, dan kesepakatan',
    icon: '🗣️',
    minutes: 14,
    summary: 'Frasa untuk berpendapat, menyetujui, menolak dengan sopan, dan menyimpulkan.',
    sections: [
      {
        h: 'Membuka pendapat',
        p: '我认为 (wǒ rènwéi) saya berpendapat, 在我看来 (zài wǒ kànlái) menurut saya, 说实话 (shuō shíhuà) sejujurnya, 从…角度 (cóng… jiǎodù) dari sudut pandang…'
      },
      {
        h: 'Menyetujui dan menolak',
        p: '我同意 (saya setuju), 完全同意 (sangat setuju), 有道理 (masuk akal), 我不同意 (saya tidak setuju), 我理解你的意思，但是… (saya paham maksudmu, tetapi…), 恐怕不行 (sepertinya tidak bisa).'
      },
      {
        h: 'Pola 无论…都…',
        p: 'Tanpa kecuali: 无论多难，我都要试试。(wúlùn duō nán, wǒ dōu yào shìshi.) — Tidak peduli sesulit apa, saya tetap mau mencoba.'
      },
      {
        h: 'Menyimpulkan',
        p: '总的来说 (secara keseluruhan), 总之 (singkatnya), 由此可见 (dari sini terlihat), 换句话说 (dengan kata lain).'
      }
    ],
    vocab: [
      { hanzi: '认为', pinyin: 'rènwéi', id: 'berpendapat', example: { hanzi: '我认为这个想法不错。', pinyin: 'Wǒ rènwéi zhè ge xiǎngfǎ búcuò.', id: 'Saya berpendapat ide ini bagus.' } },
      { hanzi: '同意', pinyin: 'tóngyì', id: 'setuju', example: { hanzi: '我完全同意你的看法。', pinyin: 'Wǒ wánquán tóngyì nǐ de kànfǎ.', id: 'Saya sangat setuju dengan pandanganmu.' } },
      { hanzi: '反对', pinyin: 'fǎnduì', id: 'menolak / menentang', example: { hanzi: '很多人反对这个计划。', pinyin: 'Hěn duō rén fǎnduì zhè ge jìhuà.', id: 'Banyak orang menentang rencana ini.' } },
      { hanzi: '无论', pinyin: 'wúlùn', id: 'tidak peduli', example: { hanzi: '无论下雨还是晴天，他都跑步。', pinyin: 'Wúlùn xià yǔ háishi qíngtiān, tā dōu pǎobù.', id: 'Tidak peduli hujan atau cerah, dia tetap berlari.' } },
      { hanzi: '观点', pinyin: 'guāndiǎn', id: 'pandangan', example: { hanzi: '我们的观点不太一样。', pinyin: 'Wǒmen de guāndiǎn bú tài yíyàng.', id: 'Pandangan kami agak berbeda.' } },
      { hanzi: '理由', pinyin: 'lǐyóu', id: 'alasan', example: { hanzi: '你有什么理由？', pinyin: 'Nǐ yǒu shénme lǐyóu?', id: 'Apa alasanmu?' } },
      { hanzi: '建议', pinyin: 'jiànyì', id: 'saran', example: { hanzi: '我建议我们先讨论一下。', pinyin: 'Wǒ jiànyì wǒmen xiān tǎolùn yíxià.', id: 'Saya sarankan kita diskusikan dulu.' } },
      { hanzi: '讨论', pinyin: 'tǎolùn', id: 'berdiskusi', example: { hanzi: '这个问题需要讨论。', pinyin: 'Zhè ge wèntí xūyào tǎolùn.', id: 'Masalah ini perlu didiskusikan.' } },
      { hanzi: '解决', pinyin: 'jiějué', id: 'menyelesaikan', example: { hanzi: '我们一定能解决这个问题。', pinyin: 'Wǒmen yídìng néng jiějué zhè ge wèntí.', id: 'Kita pasti bisa menyelesaikan masalah ini.' } },
      { hanzi: '总之', pinyin: 'zǒngzhī', id: 'singkatnya', example: { hanzi: '总之，我们要更努力。', pinyin: 'Zǒngzhī, wǒmen yào gèng nǔlì.', id: 'Singkatnya, kita harus lebih berusaha.' } },
      { hanzi: '显然', pinyin: 'xiǎnrán', id: 'jelas / nyata', example: { hanzi: '显然他不同意。', pinyin: 'Xiǎnrán tā bù tóngyì.', id: 'Jelas dia tidak setuju.' } },
      { hanzi: '误会', pinyin: 'wùhuì', id: 'kesalahpahaman', example: { hanzi: '这只是一个误会。', pinyin: 'Zhè zhǐshì yí ge wùhuì.', id: 'Ini hanya kesalahpahaman.' } }
    ],
    tips: [
      '无论…都… : 都 wajib ada; 也 bisa menggantikan 都 dalam beberapa konteks.',
      '认为 lebih formal daripada 觉得; 觉得 lebih umum dalam percakapan.',
      '反对 lebih kuat daripada 不太同意.'
    ]
  },
  {
    id: 'm23',
    order: 23,
    level: 'HSK 4',
    title: 'Teknologi dan Media',
    subtitle: 'Internet, aplikasi, dan komunikasi digital',
    icon: '💻',
    minutes: 13,
    summary: 'Kosakata teknologi modern plus pola 连…都… untuk penekanan.',
    sections: [
      {
        h: 'Pola 连…都/也…',
        p: 'Penekanan ekstrem: 他连饭都没吃就走了。(tā lián fàn dōu méi chī jiù zǒu le.) — Dia bahkan tidak makan lalu pergi. 连 menandai hal yang paling tidak terduga.'
      },
      {
        h: 'Kosakata digital',
        p: '网络 (wǎngluò) internet, 网站 (wǎngzhàn) situs web, 软件 (ruǎnjiàn) perangkat lunak, 下载 (xiàzài) mengunduh, 上传 (shàngchuán) mengunggah, 密码 (mìmǎ) kata sandi, 账号 (zhànghào) akun.'
      },
      {
        h: 'Pola 被…所…',
        p: 'Bentuk pasif formal: 这个问题被大家所关注。(zhè ge wèntí bèi dàjiā suǒ guānzhù.) — Masalah ini menjadi perhatian semua orang. Sering muncul di teks tertulis.'
      },
      {
        h: 'Membahas dampak',
        p: '带来 (membawa dampak), 影响 (memengaruhi), 方便 (memudahkan), 依赖 (bergantung pada), 隐私 (privasi), 上瘾 (kecanduan).'
      }
    ],
    vocab: [
      { hanzi: '网络', pinyin: 'wǎngluò', id: 'internet / jaringan', example: { hanzi: '这里的网络不太稳定。', pinyin: 'Zhèlǐ de wǎngluò bú tài wěndìng.', id: 'Internet di sini kurang stabil.' } },
      { hanzi: '软件', pinyin: 'ruǎnjiàn', id: 'perangkat lunak', example: { hanzi: '这个软件很好用。', pinyin: 'Zhè ge ruǎnjiàn hěn hǎoyòng.', id: 'Perangkat lunak ini sangat berguna.' } },
      { hanzi: '下载', pinyin: 'xiàzài', id: 'mengunduh', example: { hanzi: '我下载了一个新应用。', pinyin: 'Wǒ xiàzài le yí ge xīn yìngyòng.', id: 'Saya mengunduh aplikasi baru.' } },
      { hanzi: '上传', pinyin: 'shàngchuán', id: 'mengunggah', example: { hanzi: '请上传你的照片。', pinyin: 'Qǐng shàngchuán nǐ de zhàopiàn.', id: 'Tolong unggah fotomu.' } },
      { hanzi: '密码', pinyin: 'mìmǎ', id: 'kata sandi', example: { hanzi: '我忘记密码了。', pinyin: 'Wǒ wàngjì mìmǎ le.', id: 'Saya lupa kata sandi.' } },
      { hanzi: '账号', pinyin: 'zhànghào', id: 'akun', example: { hanzi: '请登录你的账号。', pinyin: 'Qǐng dēnglù nǐ de zhànghào.', id: 'Silakan masuk ke akunmu.' } },
      { hanzi: '连', pinyin: 'lián', id: 'bahkan', example: { hanzi: '他连周末都在工作。', pinyin: 'Tā lián zhōumò dōu zài gōngzuò.', id: 'Dia bahkan bekerja di akhir pekan.' } },
      { hanzi: '影响', pinyin: 'yǐngxiǎng', id: 'memengaruhi', example: { hanzi: '手机对我们的生活影响很大。', pinyin: 'Shǒujī duì wǒmen de shēnghuó yǐngxiǎng hěn dà.', id: 'Ponsel sangat memengaruhi kehidupan kita.' } },
      { hanzi: '依赖', pinyin: 'yīlài', id: 'bergantung pada', example: { hanzi: '不要过度依赖手机。', pinyin: 'Bú yào guòdù yīlài shǒujī.', id: 'Jangan terlalu bergantung pada ponsel.' } },
      { hanzi: '隐私', pinyin: 'yǐnsī', id: 'privasi', example: { hanzi: '保护个人隐私很重要。', pinyin: 'Bǎohù gèrén yǐnsī hěn zhòngyào.', id: 'Melindungi privasi pribadi sangat penting.' } },
      { hanzi: '方便', pinyin: 'fāngbiàn', id: 'praktis / nyaman', example: { hanzi: '网上支付很方便。', pinyin: 'Wǎngshàng zhīfù hěn fāngbiàn.', id: 'Pembayaran online sangat praktis.' } },
      { hanzi: '上瘾', pinyin: 'shàngyǐn', id: 'kecanduan', example: { hanzi: '有些游戏容易让人上瘾。', pinyin: 'Yǒuxiē yóuxì róngyì ràng rén shàngyǐn.', id: 'Sebagian game mudah membuat orang kecanduan.' } }
    ],
    tips: [
      '连…都… : 都 bisa diganti 也, tetapi 都 lebih umum.',
      '影响 bisa menjadi kata benda dan kata kerja.',
      '被…所… hanya untuk tulisan formal; dalam percakapan cukup 被.'
    ]
  },

  /* ================= HSK 5 ================= */
  {
    id: 'm24',
    order: 24,
    level: 'HSK 5',
    title: 'Budaya dan Tradisi',
    subtitle: 'Festival, adat, dan nilai budaya',
    icon: '🏮',
    minutes: 16,
    summary: 'HSK 5 menuntut pemahaman budaya. Materi ini membahas festival utama dan kosakata abstrak.',
    sections: [
      {
        h: 'Festival utama',
        p: '春节 (Chūnjié) Tahun Baru Imlek, 元宵节 (Yuánxiāojié) Cap Go Meh, 端午节 (Duānwǔjié) Peh Cun, 中秋节 (Zhōngqiūjié) Pertengahan Musim Gugur, 国庆节 (Guóqìngjié) Hari Nasional.'
      },
      {
        h: 'Tradisi dan simbol',
        p: '红包 (hóngbāo) angpao, 春联 (chūnlián) kertas merah bertuliskan pantun, 灯笼 (dēnglong) lenterah, 月饼 (yuèbǐng) kue bulan, 粽子 (zòngzi) bacang, 舞龙 (wǔ lóng) barongsai naga.'
      },
      {
        h: 'Nilai budaya',
        p: '孝顺 (xiàoshùn) berbakti, 面子 (miànzi) harga diri/muka, 关系 (guānxi) relasi, 礼貌 (lǐmào) sopan santun, 谦虚 (qiānxū) rendah hati, 团圆 (tuányuán) berkumpul bersama keluarga.'
      },
      {
        h: 'Pola 与其…不如…',
        p: 'Daripada… lebih baik…: 与其抱怨，不如行动。(yǔqí bàoyuàn, bùrú xíngdòng.) — Daripada mengeluh, lebih baik bertindak.'
      }
    ],
    vocab: [
      { hanzi: '春节', pinyin: 'Chūnjié', id: 'Tahun Baru Imlek', example: { hanzi: '春节是中国最重要的节日。', pinyin: 'Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.', id: 'Imlek adalah festival terpenting di Tiongkok.' } },
      { hanzi: '中秋节', pinyin: 'Zhōngqiūjié', id: 'Festival Pertengahan Musim Gugur', example: { hanzi: '中秋节我们吃月饼。', pinyin: 'Zhōngqiūjié wǒmen chī yuèbǐng.', id: 'Saat Festival Pertengahan Musim Gugur kami makan kue bulan.' } },
      { hanzi: '红包', pinyin: 'hóngbāo', id: 'angpao', example: { hanzi: '长辈给孩子红包。', pinyin: 'Zhǎngbèi gěi háizi hóngbāo.', id: 'Orang tua memberi angpao kepada anak-anak.' } },
      { hanzi: '团圆', pinyin: 'tuányuán', id: 'berkumpul bersama', example: { hanzi: '春节是家人团圆的时候。', pinyin: 'Chūnjié shì jiārén tuányuán de shíhou.', id: 'Imlek adalah saat keluarga berkumpul.' } },
      { hanzi: '传统', pinyin: 'chuántǒng', id: 'tradisi', example: { hanzi: '这是一个古老的传统。', pinyin: 'Zhè shì yí ge gǔlǎo de chuántǒng.', id: 'Ini tradisi yang kuno.' } },
      { hanzi: '孝顺', pinyin: 'xiàoshùn', id: 'berbakti', example: { hanzi: '在中国，孝顺父母很重要。', pinyin: 'Zài Zhōngguó, xiàoshùn fùmǔ hěn zhòngyào.', id: 'Di Tiongkok, berbakti kepada orang tua sangat penting.' } },
      { hanzi: '面子', pinyin: 'miànzi', id: 'harga diri / muka', example: { hanzi: '他不想丢面子。', pinyin: 'Tā bù xiǎng diū miànzi.', id: 'Dia tidak mau kehilangan muka.' } },
      { hanzi: '关系', pinyin: 'guānxi', id: 'relasi / hubungan', example: { hanzi: '他们之间的关系很好。', pinyin: 'Tāmen zhījiān de guānxi hěn hǎo.', id: 'Hubungan mereka sangat baik.' } },
      { hanzi: '谦虚', pinyin: 'qiānxū', id: 'rendah hati', example: { hanzi: '他虽然很有名，但很谦虚。', pinyin: 'Tā suīrán hěn yǒumíng, dàn hěn qiānxū.', id: 'Meskipun terkenal, dia sangat rendah hati.' } },
      { hanzi: '与其', pinyin: 'yǔqí', id: 'daripada', example: { hanzi: '与其等他，不如我们先走。', pinyin: 'Yǔqí děng tā, bùrú wǒmen xiān zǒu.', id: 'Daripada menunggunya, lebih baik kita pergi dulu.' } },
      { hanzi: '象征', pinyin: 'xiàngzhēng', id: 'melambangkan', example: { hanzi: '红色象征好运。', pinyin: 'Hóngsè xiàngzhēng hǎoyùn.', id: 'Warna merah melambangkan keberuntungan.' } },
      { hanzi: '尊重', pinyin: 'zūnzhòng', id: 'menghormati', example: { hanzi: '我们应该尊重不同的文化。', pinyin: 'Wǒmen yīnggāi zūnzhòng bùtóng de wénhuà.', id: 'Kita harus menghormati budaya yang berbeda.' } }
    ],
    tips: [
      '与其…不如… : kedua klausa harus berupa pilihan yang sebanding.',
      '面子 adalah konsep budaya, bukan sekadar "wajah" fisik.',
      '关系 dalam bisnis Tiongkok sangat menentukan; jangan diremehkan.'
    ]
  },
  {
    id: 'm25',
    order: 25,
    level: 'HSK 5',
    title: 'Berita dan Masyarakat',
    subtitle: 'Membaca berita dan membahas isu sosial',
    icon: '📰',
    minutes: 16,
    summary: 'Kosakata formal untuk membaca berita, memahami laporan, dan berdiskusi tentang masyarakat.',
    sections: [
      {
        h: 'Struktur berita Mandarin',
        p: 'Berita dimulai dengan inti (导语), lalu detail, lalu latar belakang. Frasa umum: 据报道 (jù bàodào) menurut laporan, 据悉 (jù xī) menurut informasi, 专家表示 (zhuānjiā biǎoshì) pakar menyatakan.'
      },
      {
        h: 'Kosakata isu sosial',
        p: '经济 (jīngjì) ekonomi, 政策 (zhèngcè) kebijakan, 环境 (huánjìng) lingkungan, 教育 (jiàoyù) pendidikan, 就业 (jiùyè) lapangan kerja, 人口 (rénkǒu) populasi, 发展 (fāzhǎn) pembangunan.'
      },
      {
        h: 'Pola 随着…',
        p: 'Seiring dengan: 随着科技的发展，生活越来越方便。(suízhe kējì de fāzhǎn, shēnghuó yuè lái yuè fāngbiàn.) — Seiring perkembangan teknologi, hidup semakin praktis.'
      },
      {
        h: 'Menyatakan tren',
        p: '增长 (tumbuh), 下降 (menurun), 保持稳定 (tetap stabil), 达到 (mencapai), 占 (menyumbang/menempati), 比例 (proporsi).'
      }
    ],
    vocab: [
      { hanzi: '经济', pinyin: 'jīngjì', id: 'ekonomi', example: { hanzi: '经济发展带来了新机会。', pinyin: 'Jīngjì fāzhǎn dàilái le xīn jīhuì.', id: 'Pembangunan ekonomi membawa peluang baru.' } },
      { hanzi: '政策', pinyin: 'zhèngcè', id: 'kebijakan', example: { hanzi: '政府出台了新政策。', pinyin: 'Zhèngfǔ chūtái le xīn zhèngcè.', id: 'Pemerintah mengeluarkan kebijakan baru.' } },
      { hanzi: '环境', pinyin: 'huánjìng', id: 'lingkungan', example: { hanzi: '保护环境是每个人的责任。', pinyin: 'Bǎohù huánjìng shì měi ge rén de zérèn.', id: 'Melindungi lingkungan adalah tanggung jawab setiap orang.' } },
      { hanzi: '教育', pinyin: 'jiàoyù', id: 'pendidikan', example: { hanzi: '教育改变了很多人的命运。', pinyin: 'Jiàoyù gǎibiàn le hěn duō rén de mìngyùn.', id: 'Pendidikan mengubah nasib banyak orang.' } },
      { hanzi: '随着', pinyin: 'suízhe', id: 'seiring dengan', example: { hanzi: '随着年龄的增长，他变得更成熟。', pinyin: 'Suízhe niánlíng de zēngzhǎng, tā biàn de gèng chéngshú.', id: 'Seiring bertambahnya usia, dia menjadi lebih dewasa.' } },
      { hanzi: '增长', pinyin: 'zēngzhǎng', id: 'meningkat', example: { hanzi: '人口增长带来了压力。', pinyin: 'Rénkǒu zēngzhǎng dàilái le yālì.', id: 'Pertumbuhan populasi membawa tekanan.' } },
      { hanzi: '下降', pinyin: 'xiàjiàng', id: 'menurun', example: { hanzi: '失业率有所下降。', pinyin: 'Shīyèlǜ yǒu suǒ xiàjiàng.', id: 'Tingkat pengangguran sedikit menurun.' } },
      { hanzi: '达到', pinyin: 'dádào', id: 'mencapai', example: { hanzi: '销售额达到一亿元。', pinyin: 'Xiāoshòu\'é dádào yí yì yuán.', id: 'Penjualan mencapai seratus juta yuan.' } },
      { hanzi: '比例', pinyin: 'bǐlì', id: 'proporsi', example: { hanzi: '女性员工的比例在上升。', pinyin: 'Nǚxìng yuángōng de bǐlì zài shàngshēng.', id: 'Proporsi karyawan perempuan meningkat.' } },
      { hanzi: '报道', pinyin: 'bàodào', id: 'laporan berita', example: { hanzi: '据报道，事故没有造成伤亡。', pinyin: 'Jù bàodào, shìgù méiyǒu zàochéng shāngwáng.', id: 'Menurut laporan, kecelakaan tidak menimbulkan korban.' } },
      { hanzi: '专家', pinyin: 'zhuānjiā', id: 'pakar', example: { hanzi: '专家建议多运动。', pinyin: 'Zhuānjiā jiànyì duō yùndòng.', id: 'Pakar menyarankan banyak berolahraga.' } },
      { hanzi: '责任', pinyin: 'zérèn', id: 'tanggung jawab', example: { hanzi: '这是我们的共同责任。', pinyin: 'Zhè shì wǒmen de gòngtóng zérèn.', id: 'Ini tanggung jawab bersama kita.' } }
    ],
    tips: [
      '随着 selalu diikuti perubahan (发展, 增长, 提高), bukan keadaan statis.',
      '据报道 dan 据悉 bersifat formal; dalam percakapan gunakan 听说.',
      '比例 dan 率 berbeda: 比例 = proporsi, 率 = tingkat/rasio.'
    ]
  },
  {
    id: 'm26',
    order: 26,
    level: 'HSK 5',
    title: 'Idiom dan Ungkapan (成语)',
    subtitle: 'Empat aksara yang menyimpan cerita',
    icon: '🀄',
    minutes: 18,
    summary: '成语 adalah inti keindahan bahasa Mandarin. Materi ini membahas 12 idiom paling sering dipakai.',
    sections: [
      {
        h: 'Apa itu 成语?',
        p: '成语 (chéngyǔ) adalah idiom empat aksara yang berasal dari cerita sejarah atau sastra klasik. Maknanya tidak bisa ditebak dari aksara satu per satu. Ada lebih dari 5.000 成语; 500 paling umum sudah cukup untuk HSK 5.'
      },
      {
        h: '成语 untuk usaha dan sikap',
        p: '<b>努力</b>: 坚持不懈 (jiānchí búxiè) gigih tanpa henti. <b>Belajar</b>: 温故知新 (wēngù zhīxīn) mengulang yang lama untuk memahami yang baru. <b>Rendah hati</b>: 虚心求教 (xūxīn qiújiào) rendah hati meminta bimbingan.'
      },
      {
        h: '成语 untuk situasi',
        p: '<b>Mudah</b>: 轻而易举 (qīng\'éryìjǔ) sangat mudah. <b>Sulit</b>: 千辛万苦 (qiānxīn wànkǔ) melalui ribuan kesulitan. <b>Berubah cepat</b>: 变化无常 (biànhuà wúcháng) berubah tak menentu. <b>Sepakat</b>: 不谋而合 (bùmóu ér hé) sepaham tanpa direncanakan.'
      },
      {
        h: 'Cara memakai 成语',
        p: '成语 berfungsi sebagai kata sifat atau keterangan, bukan kata kerja berkonjugasi. Contoh: 他坚持不懈地学习汉语。(tā jiānchí búxiè de xuéxí hànyǔ.) — Dia belajar Mandarin dengan gigih. Gunakan 地 (de) saat menjadi keterangan.'
      }
    ],
    vocab: [
      { hanzi: '坚持不懈', pinyin: 'jiānchí búxiè', id: 'gigih tanpa henti', example: { hanzi: '只要坚持不懈，就一定能成功。', pinyin: 'Zhǐyào jiānchí búxiè, jiù yídìng néng chénggōng.', id: 'Asal gigih tanpa henti, pasti bisa berhasil.' } },
      { hanzi: '温故知新', pinyin: 'wēngù zhīxīn', id: 'mengulang lama, memahami baru', example: { hanzi: '学习要温故知新。', pinyin: 'Xuéxí yào wēngù zhīxīn.', id: 'Belajar harus mengulang yang lama untuk memahami yang baru.' } },
      { hanzi: '轻而易举', pinyin: 'qīng\'éryìjǔ', id: 'sangat mudah', example: { hanzi: '对他来说，这轻而易举。', pinyin: 'Duì tā lái shuō, zhè qīng\'éryìjǔ.', id: 'Bagi dia, ini sangat mudah.' } },
      { hanzi: '千辛万苦', pinyin: 'qiānxīn wànkǔ', id: 'melewati banyak kesulitan', example: { hanzi: '他千辛万苦才找到工作。', pinyin: 'Tā qiānxīn wànkǔ cái zhǎodào gōngzuò.', id: 'Dia melewati banyak kesulitan baru mendapat pekerjaan.' } },
      { hanzi: '不谋而合', pinyin: 'bùmóu ér hé', id: 'sepaham tanpa direncanakan', example: { hanzi: '我们的想法不谋而合。', pinyin: 'Wǒmen de xiǎngfǎ bùmóu ér hé.', id: 'Pikiran kita sepaham tanpa direncanakan.' } },
      { hanzi: '变化无常', pinyin: 'biànhuà wúcháng', id: 'berubah tak menentu', example: { hanzi: '这里的天气变化无常。', pinyin: 'Zhèlǐ de tiānqì biànhuà wúcháng.', id: 'Cuaca di sini berubah tak menentu.' } },
      { hanzi: '一举两得', pinyin: 'yìjǔ liǎngdé', id: 'satu tindakan dua manfaat', example: { hanzi: '骑车上班一举两得：省钱又健康。', pinyin: 'Qí chē shàngbān yìjǔ liǎngdé: shěng qián yòu jiànkāng.', id: 'Bersepeda ke kantor satu tindakan dua manfaat: hemat dan sehat.' } },
      { hanzi: '实事求是', pinyin: 'shíshì qiúshì', id: 'berdasarkan fakta', example: { hanzi: '做事要实事求是。', pinyin: 'Zuòshì yào shíshì qiúshì.', id: 'Bekerja harus berdasarkan fakta.' } },
      { hanzi: '入乡随俗', pinyin: 'rùxiāng suísú', id: 'menyesuaikan diri dengan adat setempat', example: { hanzi: '到了新地方要入乡随俗。', pinyin: 'Dàole xīn dìfāng yào rùxiāng suísú.', id: 'Di tempat baru harus menyesuaikan diri dengan adat setempat.' } },
      { hanzi: '画蛇添足', pinyin: 'huàshé tiānzú', id: 'menambah yang tidak perlu', example: { hanzi: '解释太多反而画蛇添足。', pinyin: 'Jiěshì tài duō fǎn\'ér huàshé tiānzú.', id: 'Terlalu banyak menjelaskan justru menambah yang tidak perlu.' } },
      { hanzi: '自相矛盾', pinyin: 'zìxiāng máodùn', id: 'kontradiksi diri sendiri', example: { hanzi: '他的说法自相矛盾。', pinyin: 'Tā de shuōfǎ zìxiāng máodùn.', id: 'Pernyataannya kontradiksi dengan dirinya sendiri.' } },
      { hanzi: '一石二鸟', pinyin: 'yìshí èrniǎo', id: 'satu batu dua burung', example: { hanzi: '这个方案一石二鸟。', pinyin: 'Zhè ge fāng\'àn yìshí èrniǎo.', id: 'Rencana ini satu batu dua burung.' } }
    ],
    tips: [
      'Jangan mengubah urutan aksara dalam 成语 — maknanya akan hilang.',
      '成语 biasanya tidak dipakai dalam bahasa lisan santai; lebih cocok untuk tulisan.',
      'Pelajari 成语 lewat cerita asalnya agar mudah diingat.'
    ]
  }
];
