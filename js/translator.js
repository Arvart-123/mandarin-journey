/* =========================================================
   Mandarin Journey — Mesin Penerjemah Indonesia ⇄ Mandarin
   Offline : kamus lokal CC-CIDICT (125.000+ entri) + frasa pilihan
   Online  : MyMemory (opsional, fallback otomatis ke offline)
   Dimuat setelah dictionary.js dan sebelum pages-translator.js
   ========================================================= */

const MJTranslate = (function () {
  'use strict';

  /* ---------------- Frasa pilihan (ID ⇄ ZH) ---------------- */
  const PHRASES = [
    { id: 'halo', zh: '你好', py: 'nǐ hǎo' },
    { id: 'hai', zh: '嗨', py: 'hāi' },
    { id: 'selamat pagi', zh: '早上好', py: 'zǎo shang hǎo' },
    { id: 'selamat siang', zh: '中午好', py: 'zhōng wǔ hǎo' },
    { id: 'selamat malam', zh: '晚安', py: 'wǎn ān' },
    { id: 'terima kasih', zh: '谢谢', py: 'xiè xie' },
    { id: 'sama-sama', zh: '不客气', py: 'bú kè qi' },
    { id: 'sama sama', zh: '不客气', py: 'bú kè qi' },
    { id: 'maaf', zh: '对不起', py: 'duì bu qǐ' },
    { id: 'permisi', zh: '打扰一下', py: 'dǎ rǎo yí xià' },
    { id: 'apa kabar', zh: '你好吗', py: 'nǐ hǎo ma' },
    { id: 'saya tidak mengerti', zh: '我不明白', py: 'wǒ bù míng bai' },
    { id: 'saya tidak paham', zh: '我不明白', py: 'wǒ bù míng bai' },
    { id: 'tolong bantu saya', zh: '请帮帮我', py: 'qǐng bāng bang wǒ' },
    { id: 'berapa harganya', zh: '多少钱', py: 'duō shao qián' },
    { id: 'berapa harga', zh: '多少钱', py: 'duō shao qián' },
    { id: 'di mana toilet', zh: '洗手间在哪里', py: 'xǐ shǒu jiān zài nǎ lǐ' },
    { id: 'di mana kamar mandi', zh: '洗手间在哪里', py: 'xǐ shǒu jiān zài nǎ lǐ' },
    { id: 'saya ingin makan nasi', zh: '我想吃米饭', py: 'wǒ xiǎng chī mǐ fàn' },
    { id: 'saya mau makan nasi', zh: '我想吃米饭', py: 'wǒ xiǎng chī mǐ fàn' },
    { id: 'saya mau makan', zh: '我想吃饭', py: 'wǒ xiǎng chī fàn' },
    { id: 'aku mau makan', zh: '我想吃饭', py: 'wǒ xiǎng chī fàn' },
    { id: 'saya ingin makan', zh: '我想吃饭', py: 'wǒ xiǎng chī fàn' },
    { id: 'aku ingin makan', zh: '我想吃饭', py: 'wǒ xiǎng chī fàn' },
    { id: 'saya mau minum', zh: '我想喝', py: 'wǒ xiǎng hē' },
    { id: 'aku mau minum', zh: '我想喝', py: 'wǒ xiǎng hē' },
    { id: 'saya ingin minum', zh: '我想喝', py: 'wǒ xiǎng hē' },
    { id: 'aku ingin minum', zh: '我想喝', py: 'wǒ xiǎng hē' },
    { id: 'saya suka belajar bahasa mandarin', zh: '我喜欢学习中文', py: 'wǒ xǐ huan xué xí Zhōng wén' },
    { id: 'sampai jumpa', zh: '再见', py: 'zài jiàn' },
    { id: 'selamat datang', zh: '欢迎', py: 'huān yíng' },
    { id: 'semoga berhasil', zh: '祝你成功', py: 'zhù nǐ chéng gōng' },
    { id: 'tidak apa-apa', zh: '没关系', py: 'méi guān xi' },
    { id: 'tidak apa apa', zh: '没关系', py: 'méi guān xi' },
    { id: 'siapa nama kamu', zh: '你叫什么名字', py: 'nǐ jiào shén me míng zi' },
    { id: 'siapa namamu', zh: '你叫什么名字', py: 'nǐ jiào shén me míng zi' },
    { id: 'siapa nama anda', zh: '您叫什么名字', py: 'nín jiào shén me míng zi' },
    { id: 'senang berkenalan', zh: '很高兴认识你', py: 'hěn gāo xìng rèn shi nǐ' },
    { id: 'saya dari indonesia', zh: '我来自印度尼西亚', py: 'wǒ lái zì Yìn dù ní xī yà' },
    { id: 'saya orang indonesia', zh: '我是印度尼西亚人', py: 'wǒ shì Yìn dù ní xī yà rén' },
    { id: 'saya lapar', zh: '我饿了', py: 'wǒ è le' },
    { id: 'saya haus', zh: '我渴了', py: 'wǒ kě le' },
    { id: 'saya lelah', zh: '我累了', py: 'wǒ lèi le' },
    { id: 'saya bahagia', zh: '我很开心', py: 'wǒ hěn kāi xīn' },
    { id: 'saya senang', zh: '我很高兴', py: 'wǒ hěn gāo xìng' },
    { id: 'kamu baik sekali', zh: '你真好', py: 'nǐ zhēn hǎo' },
    { id: 'selamat ulang tahun', zh: '生日快乐', py: 'shēng rì kuài lè' },
    { id: 'selamat tahun baru', zh: '新年快乐', py: 'xīn nián kuài lè' },
    { id: 'hati-hati', zh: '小心', py: 'xiǎo xīn' },
    { id: 'semoga sukses', zh: '祝你成功', py: 'zhù nǐ chéng gōng' }
  ];

  /* ---------------- Kosakata inti untuk susun kalimat offline ---------------- */
  const ID_WORDS = {
    'saya': ['我', 'wǒ'], 'aku': ['我', 'wǒ'], 'kamu': ['你', 'nǐ'], 'anda': ['您', 'nín'],
    'dia': ['他', 'tā'], 'kami': ['我们', 'wǒ men'], 'kita': ['我们', 'wǒ men'], 'mereka': ['他们', 'tā men'],
    'ini': ['这', 'zhè'], 'itu': ['那', 'nà'], 'apa': ['什么', 'shén me'], 'siapa': ['谁', 'shéi'],
    'kapan': ['什么时候', 'shén me shí hou'], 'berapa': ['多少', 'duō shao'], 'bagaimana': ['怎么样', 'zěn me yàng'],
    'mengapa': ['为什么', 'wèi shén me'], 'kenapa': ['为什么', 'wèi shén me'], 'mana': ['哪里', 'nǎ lǐ'],
    'di': ['在', 'zài'], 'ke': ['到', 'dào'], 'dari': ['从', 'cóng'], 'dan': ['和', 'hé'],
    'atau': ['或者', 'huò zhě'], 'tetapi': ['但是', 'dàn shì'], 'tapi': ['但是', 'dàn shì'],
    'karena': ['因为', 'yīn wèi'], 'jika': ['如果', 'rú guǒ'], 'kalau': ['如果', 'rú guǒ'],
    'tidak': ['不', 'bù'], 'bukan': ['不是', 'bú shì'], 'ya': ['是', 'shì'],
    'sudah': ['已经', 'yǐ jīng'], 'belum': ['还没', 'hái méi'], 'sedang': ['正在', 'zhèng zài'],
    'akan': ['会', 'huì'], 'mau': ['想', 'xiǎng'], 'ingin': ['想', 'xiǎng'], 'bisa': ['能', 'néng'],
    'dapat': ['可以', 'kě yǐ'], 'harus': ['必须', 'bì xū'], 'ada': ['有', 'yǒu'],
    'pergi': ['去', 'qù'], 'datang': ['来', 'lái'], 'makan': ['吃', 'chī'], 'minum': ['喝', 'hē'],
    'tidur': ['睡觉', 'shuì jiào'], 'suka': ['喜欢', 'xǐ huan'], 'cinta': ['爱', 'ài'],
    'tahu': ['知道', 'zhī dào'], 'mengerti': ['明白', 'míng bai'], 'paham': ['明白', 'míng bai'],
    'bicara': ['说', 'shuō'], 'berbicara': ['说话', 'shuō huà'], 'bilang': ['说', 'shuō'], 'katakan': ['说', 'shuō'],
    'lihat': ['看', 'kàn'], 'melihat': ['看', 'kàn'], 'dengar': ['听', 'tīng'], 'mendengar': ['听', 'tīng'],
    'baca': ['读', 'dú'], 'membaca': ['读', 'dú'], 'tulis': ['写', 'xiě'], 'menulis': ['写', 'xiě'],
    'beli': ['买', 'mǎi'], 'membeli': ['买', 'mǎi'], 'jual': ['卖', 'mài'], 'menjual': ['卖', 'mài'],
    'bayar': ['付钱', 'fù qián'], 'belajar': ['学习', 'xué xí'], 'mengajar': ['教', 'jiāo'],
    'bekerja': ['工作', 'gōng zuò'], 'kerja': ['工作', 'gōng zuò'], 'bermain': ['玩', 'wán'], 'main': ['玩', 'wán'],
    'tinggal': ['住', 'zhù'], 'duduk': ['坐', 'zuò'], 'berdiri': ['站', 'zhàn'], 'buka': ['打开', 'dǎ kāi'], 'tutup': ['关闭', 'guān bì'],
    'orang': ['人', 'rén'], 'teman': ['朋友', 'péng you'], 'keluarga': ['家人', 'jiā rén'],
    'rumah': ['家', 'jiā'], 'sekolah': ['学校', 'xué xiào'], 'kantor': ['办公室', 'bàn gōng shì'],
    'air': ['水', 'shuǐ'], 'nasi': ['米饭', 'mǐ fàn'], 'makanan': ['食物', 'shí wù'], 'kopi': ['咖啡', 'kā fēi'],
    'teh': ['茶', 'chá'], 'buah': ['水果', 'shuǐ guǒ'], 'uang': ['钱', 'qián'], 'harga': ['价格', 'jià gé'],
    'hari': ['天', 'tiān'], 'minggu': ['星期', 'xīng qī'], 'bulan': ['月', 'yuè'], 'tahun': ['年', 'nián'],
    'sekarang': ['现在', 'xiàn zài'], 'nanti': ['以后', 'yǐ hòu'], 'besok': ['明天', 'míng tiān'],
    'kemarin': ['昨天', 'zuó tiān'], 'pagi': ['早上', 'zǎo shang'], 'siang': ['中午', 'zhōng wǔ'],
    'sore': ['下午', 'xià wǔ'], 'malam': ['晚上', 'wǎn shang'], 'jam': ['点', 'diǎn'], 'menit': ['分钟', 'fēn zhōng'],
    'baik': ['好', 'hǎo'], 'bagus': ['好', 'hǎo'], 'besar': ['大', 'dà'], 'kecil': ['小', 'xiǎo'],
    'banyak': ['多', 'duō'], 'sedikit': ['少', 'shǎo'], 'cantik': ['漂亮', 'piào liang'], 'indah': ['美丽', 'měi lì'],
    'enak': ['好吃', 'hǎo chī'], 'lezat': ['好吃', 'hǎo chī'], 'senang': ['高兴', 'gāo xìng'], 'bahagia': ['开心', 'kāi xīn'],
    'sedih': ['难过', 'nán guò'], 'lelah': ['累', 'lèi'], 'capek': ['累', 'lèi'], 'lapar': ['饿', 'è'],
    'haus': ['渴', 'kě'], 'panas': ['热', 'rè'], 'dingin': ['冷', 'lěng'], 'cepat': ['快', 'kuài'],
    'lambat': ['慢', 'màn'], 'mahal': ['贵', 'guì'], 'murah': ['便宜', 'pián yi'], 'baru': ['新', 'xīn'], 'lama': ['旧', 'jiù'],
    'nama': ['名字', 'míng zi'], 'bahasa': ['语言', 'yǔ yán'], 'mandarin': ['中文', 'Zhōng wén'],
    'indonesia': ['印度尼西亚', 'Yìn dù ní xī yà'], 'inggris': ['英语', 'Yīng yǔ'],
    'tolong': ['请', 'qǐng'], 'maaf': ['对不起', 'duì bu qǐ'], 'sangat': ['很', 'hěn'], 'sekali': ['非常', 'fēi cháng'],
    'juga': ['也', 'yě'], 'lagi': ['正在', 'zhèng zài'], 'masih': ['还', 'hái'], 'hanya': ['只', 'zhǐ'],
    'semua': ['所有', 'suǒ yǒu'], 'setiap': ['每', 'měi'],
    'satu': ['一', 'yī'], 'dua': ['二', 'èr'], 'tiga': ['三', 'sān'], 'empat': ['四', 'sì'], 'lima': ['五', 'wǔ'],
    'enam': ['六', 'liù'], 'tujuh': ['七', 'qī'], 'delapan': ['八', 'bā'], 'sembilan': ['九', 'jiǔ'], 'sepuluh': ['十', 'shí'],
    'seratus': ['一百', 'yì bǎi'], 'seribu': ['一千', 'yì qiān'],
    'cangkir': ['杯', 'bēi'], 'gelas': ['杯', 'bēi'], 'piring': ['盘子', 'pán zi'], 'buku': ['书', 'shū'],
    'meja': ['桌子', 'zhuō zi'], 'kursi': ['椅子', 'yǐ zi'], 'mobil': ['车', 'chē'], 'bus': ['公共汽车', 'gōng gòng qì chē'],
    'kereta': ['火车', 'huǒ chē'], 'pesawat': ['飞机', 'fēi jī'], 'jalan': ['路', 'lù'], 'kota': ['城市', 'chéng shì'],
    'negara': ['国家', 'guó jiā'], 'dokter': ['医生', 'yī shēng'], 'guru': ['老师', 'lǎo shī'], 'murid': ['学生', 'xué sheng'],
    'anak': ['孩子', 'hái zi'], 'ibu': ['妈妈', 'mā ma'], 'ayah': ['爸爸', 'bà ba'], 'kakak': ['哥哥', 'gē ge'],
    'adik': ['弟弟', 'dì di'], 'suami': ['丈夫', 'zhàng fu'], 'istri': ['妻子', 'qī zi'], 'kamar': ['房间', 'fáng jiān']
  };

  /* Frasa majemuk untuk susun kalimat offline (kata kunci: huruf kecil, tanpa tanda baca). */
  const MULTI_ID = {
    'bahasa mandarin': ['中文', 'Zhōng wén'], 'bahasa indonesia': ['印尼语', 'Yìn ní yǔ'],
    'hari ini': ['今天', 'jīn tiān'], 'minggu depan': ['下周', 'xià zhōu'], 'bulan depan': ['下个月', 'xià ge yuè'],
    'tahun depan': ['明年', 'míng nián'], 'jam berapa': ['几点', 'jǐ diǎn'], 'berapa harganya': ['多少钱', 'duō shao qián'],
    'nama kamu': ['你的名字', 'nǐ de míng zi'], 'nama saya': ['我的名字', 'wǒ de míng zi'],
    'siapa namamu': ['你叫什么名字', 'nǐ jiào shén me míng zi'], 'siapa nama kamu': ['你叫什么名字', 'nǐ jiào shén me míng zi'],
    'siapa nama anda': ['您叫什么名字', 'nín jiào shén me míng zi'], 'saya mau': ['我想', 'wǒ xiǎng'], 'saya ingin': ['我想', 'wǒ xiǎng'],
    'kamu mau': ['你想', 'nǐ xiǎng'], 'kamu ingin': ['你想', 'nǐ xiǎng'], 'mau ke': ['想去', 'xiǎng qù'], 'ingin ke': ['想去', 'xiǎng qù'],
    'mau pergi': ['想去', 'xiǎng qù'], 'ingin pergi': ['想去', 'xiǎng qù'], 'mau makan': ['想吃饭', 'xiǎng chī fàn'],
    'ingin makan': ['想吃饭', 'xiǎng chī fàn'], 'mau minum': ['想喝', 'xiǎng hē'], 'ingin minum': ['想喝', 'xiǎng hē'],
    'saya mau makan': ['我想吃饭', 'wǒ xiǎng chī fàn'], 'aku mau makan': ['我想吃饭', 'wǒ xiǎng chī fàn'],
    'saya ingin makan': ['我想吃饭', 'wǒ xiǎng chī fàn'], 'aku ingin makan': ['我想吃饭', 'wǒ xiǎng chī fàn'],
    'saya mau minum': ['我想喝', 'wǒ xiǎng hē'], 'aku mau minum': ['我想喝', 'wǒ xiǎng hē'],
    'saya ingin minum': ['我想喝', 'wǒ xiǎng hē'], 'aku ingin minum': ['我想喝', 'wǒ xiǎng hē'],
    'makan nasi': ['吃米饭', 'chī mǐ fàn'], 'minum air': ['喝水', 'hē shuǐ'], 'minum teh': ['喝茶', 'hē chá'],
    'minum kopi': ['喝咖啡', 'hē kā fēi'], 'pergi ke': ['去', 'qù'], 'berasal dari': ['来自', 'lái zì'], 'dari indonesia': ['来自印度尼西亚', 'lái zì Yìn dù ní xī yà'],
    'sangat enak': ['很好吃', 'hěn hǎo chī'], 'sangat bagus': ['很好', 'hěn hǎo'], 'sangat cantik': ['很漂亮', 'hěn piào liang'],
    'saya cinta kamu': ['我爱你', 'wǒ ài nǐ'], 'aku cinta kamu': ['我爱你', 'wǒ ài nǐ'], 'aku sayang kamu': ['我爱你', 'wǒ ài nǐ'],
    'saya tidak suka': ['我不喜欢', 'wǒ bù xǐ huan'], 'saya tidak mau': ['我不想', 'wǒ bù xiǎng'],
    'saya tidak bisa': ['我不能', 'wǒ bù néng'], 'saya tidak tahu': ['我不知道', 'wǒ bù zhī dào'],
    'aku tidak tahu': ['我不知道', 'wǒ bù zhī dào'], 'tidak tahu': ['不知道', 'bù zhī dào'], 'tidak mengerti': ['不明白', 'bù míng bai'],
    'tidak masalah': ['没关系', 'méi guān xi'], 'tidak apa-apa': ['没关系', 'méi guān xi'], 'tidak apa apa': ['没关系', 'méi guān xi'],
    'saya mengerti': ['我明白', 'wǒ míng bai'], 'saya paham': ['我明白', 'wǒ míng bai'], 'tolong bantu saya': ['请帮帮我', 'qǐng bāng bang wǒ'],
    'tolong saya': ['请帮我', 'qǐng bāng wǒ'], 'boleh saya tanya': ['请问', 'qǐng wèn'], 'berapa umurmu': ['你多大了', 'nǐ duō dà le'],
    'berapa umur kamu': ['你多大了', 'nǐ duō dà le'], 'mau ke mana': ['想去哪里', 'xiǎng qù nǎ lǐ'], 'mau makan apa': ['想吃什么', 'xiǎng chī shén me'],
    'ini berapa': ['这个多少钱', 'zhè ge duō shao qián'], 'ini berapa harganya': ['这个多少钱', 'zhè ge duō shao qián'],
    'itu berapa harganya': ['那个多少钱', 'nà ge duō shao qián'], 'terlalu mahal': ['太贵了', 'tài guì le'],
    'di mana': ['在哪里', 'zài nǎ lǐ'], 'ke mana': ['去哪里', 'qù nǎ lǐ'], 'dari mana': ['从哪里来', 'cóng nǎ lǐ lái'],
    'apa kabar': ['你好吗', 'nǐ hǎo ma'], 'terima kasih': ['谢谢', 'xiè xie'], 'sama sama': ['不客气', 'bú kè qi'],
    'sama-sama': ['不客气', 'bú kè qi'], 'selamat pagi': ['早上好', 'zǎo shang hǎo'], 'selamat siang': ['中午好', 'zhōng wǔ hǎo'],
    'selamat malam': ['晚安', 'wǎn ān'], 'selamat datang': ['欢迎', 'huān yíng'], 'selamat jalan': ['一路平安', 'yí lù píng ān'],
    'selamat ulang tahun': ['生日快乐', 'shēng rì kuài lè'], 'selamat tahun baru': ['新年快乐', 'xīn nián kuài lè'],
    'sampai jumpa': ['再见', 'zài jiàn'], 'semoga berhasil': ['祝你成功', 'zhù nǐ chéng gōng'], 'semoga sukses': ['祝你成功', 'zhù nǐ chéng gōng'],
    'kamu baik sekali': ['你真好', 'nǐ zhēn hǎo'], 'baik sekali': ['真好', 'zhēn hǎo'], 'hati-hati': ['小心', 'xiǎo xīn'],
    'saya lapar': ['我饿了', 'wǒ è le'], 'saya haus': ['我渴了', 'wǒ kě le'], 'saya lelah': ['我累了', 'wǒ lèi le'],
    'saya bahagia': ['我很开心', 'wǒ hěn kāi xīn'], 'saya senang': ['我很高兴', 'wǒ hěn gāo xìng'], 'aku lapar': ['我饿了', 'wǒ è le'],
    'aku haus': ['我渴了', 'wǒ kě le'], 'aku lelah': ['我累了', 'wǒ lèi le'], 'aku bahagia': ['我很开心', 'wǒ hěn kāi xīn'],
    'aku suka': ['我喜欢', 'wǒ xǐ huan'], 'saya suka': ['我喜欢', 'wǒ xǐ huan'], 'kamu suka': ['你喜欢', 'nǐ xǐ huan'],
    'saya dari indonesia': ['我来自印度尼西亚', 'wǒ lái zì Yìn dù ní xī yà'], 'saya orang indonesia': ['我是印度尼西亚人', 'wǒ shì Yìn dù ní xī yà rén'],
    'senang berkenalan': ['很高兴认识你', 'hěn gāo xìng rèn shi nǐ'], 'di mana toilet': ['洗手间在哪里', 'xǐ shǒu jiān zài nǎ lǐ'],
    'di mana kamar mandi': ['洗手间在哪里', 'xǐ shǒu jiān zài nǎ lǐ'], 'saya tidak mengerti': ['我不明白', 'wǒ bù míng bai'],
    'saya tidak paham': ['我不明白', 'wǒ bù míng bai'], 'saya ingin makan nasi': ['我想吃米饭', 'wǒ xiǎng chī mǐ fàn'],
    'saya mau makan nasi': ['我想吃米饭', 'wǒ xiǎng chī mǐ fàn'], 'saya suka belajar bahasa mandarin': ['我喜欢学习中文', 'wǒ xǐ huan xué xí Zhōng wén'],
    'belajar bahasa mandarin': ['学习中文', 'xué xí Zhōng wén'], 'bisa bahasa mandarin': ['会说中文', 'huì shuō Zhōng wén'],
    'kamu dari mana': ['你从哪里来', 'nǐ cóng nǎ lǐ lái'], 'anda dari mana': ['您从哪里来', 'nín cóng nǎ lǐ lái'],
    'kamu tinggal di mana': ['你住在哪里', 'nǐ zhù zài nǎ lǐ'], 'ini apa': ['这是什么', 'zhè shì shén me'], 'itu apa': ['那是什么', 'nà shì shén me'],
    'siapa ini': ['这是谁', 'zhè shì shéi'], 'berapa harga': ['多少钱', 'duō shao qián'], 'maaf': ['对不起', 'duì bu qǐ'],
    'permisi': ['打扰一下', 'dǎ rǎo yí xià'], 'tolong': ['请', 'qǐng'], 'halo': ['你好', 'nǐ hǎo'], 'hai': ['嗨', 'hāi']
  };

  /* Arti Indonesia pilihan untuk kata Mandarin yang sering muncul. */
  const ZH_GLOSS = {
    '你好': 'halo', '谢谢': 'terima kasih', '再见': 'sampai jumpa', '请': 'tolong', '叫': 'bernama; memanggil',
    '的': 'yang', '了': 'sudah', '吗': '?', '呢': '?', '吧': 'yuk', '很': 'sangat', '太': 'terlalu',
    '我': 'saya', '你': 'kamu', '您': 'Anda', '他': 'dia (lk)', '她': 'dia (pr)', '我们': 'kami/kita', '他们': 'mereka',
    '这': 'ini', '那': 'itu', '什么': 'apa', '谁': 'siapa', '哪里': 'di mana', '哪儿': 'di mana', '名字': 'nama',
    '喜欢': 'suka', '想': 'ingin', '要': 'mau/ingin', '吃': 'makan', '喝': 'minum', '水': 'air', '饭': 'nasi/makanan',
    '米饭': 'nasi', '给': 'memberi', '一杯': 'secangkir', '杯': 'cangkir', '一': 'satu', '今天': 'hari ini',
    '明天': 'besok', '昨天': 'kemarin', '天气': 'cuaca', '好': 'baik', '很好': 'sangat baik', '大': 'besar', '小': 'kecil',
    '朋友': 'teman', '老师': 'guru', '学生': 'murid', '学习': 'belajar', '中文': 'bahasa Mandarin', '汉语': 'bahasa Mandarin',
    '爸爸': 'ayah', '妈妈': 'ibu', '哥哥': 'kakak (lk)', '姐姐': 'kakak (pr)', '弟弟': 'adik (lk)', '妹妹': 'adik (pr)',
    '家': 'rumah/keluarga', '学校': 'sekolah', '中国': 'Tiongkok', '印度尼西亚': 'Indonesia', '印尼': 'Indonesia',
    '是': 'adalah', '不': 'tidak', '没': 'belum/tidak', '有': 'ada/punya', '在': 'di', '去': 'pergi', '来': 'datang',
    '说': 'berkata', '说话': 'berbicara', '看': 'melihat', '听': 'mendengar', '读': 'membaca', '写': 'menulis',
    '买': 'membeli', '卖': 'menjual', '钱': 'uang', '多少钱': 'berapa harganya', '洗手间': 'toilet', '厕所': 'toilet',
    '机场': 'bandara', '火车站': 'stasiun kereta', '饭店': 'restoran/hotel',
    '好吃': 'enak', '漂亮': 'cantik', '高兴': 'senang', '开心': 'bahagia', '累': 'lelah', '饿': 'lapar', '渴': 'haus',
    '明天见': 'sampai jumpa besok', '对不起': 'maaf', '没关系': 'tidak apa-apa',
    '不客气': 'sama-sama', '你好吗': 'apa kabar?', '很高兴认识你': 'senang berkenalan', '我爱你': 'aku cinta kamu',
    '生日快乐': 'selamat ulang tahun', '新年快乐': 'selamat tahun baru', '一路平安': 'selamat jalan',
    '请问': 'permisi, boleh saya tanya', '谢谢你的帮助': 'terima kasih atas bantuannya'
  };

  const PUNCT_TO_ZH = { '.': '。', ',': '，', '!': '！', '?': '？', ':': '：', ';': '；' };

  /* Pinyin untuk karakter yang punya beberapa bacaan; dipakai saat memilih entri kamus. */
  const ZH_PINYIN = {
    '的': 'de', '了': 'le', '吗': 'ma', '呢': 'ne', '吧': 'ba', '地': 'de', '得': 'de', '着': 'zhe', '过': 'guo',
    '好': 'hǎo', '要': 'yào', '还': 'hái', '都': 'dōu', '长': 'cháng', '行': 'xíng', '为': 'wèi', '只': 'zhǐ',
    '种': 'zhǒng', '教': 'jiāo', '便': 'biàn', '差': 'chà', '觉': 'jué', '乐': 'lè', '重': 'zhòng', '数': 'shù',
    '干': 'gàn', '空': 'kōng', '少': 'shǎo', '相': 'xiāng', '应': 'yīng', '当': 'dāng', '分': 'fēn', '间': 'jiān',
    '没': 'méi', '有': 'yǒu', '不': 'bù', '和': 'hé', '哪': 'nǎ', '谁': 'shéi', '么': 'me', '子': 'zi', '们': 'men'
  };

  /* ---------------- Pemuatan data ---------------- */
  let loadPromise = null;

  function ensureLoaded() {
    if (loadPromise) return loadPromise;
    loadPromise = MJDict.ensureLoaded().then(function () {
      return true;
    }).catch(function (err) {
      loadPromise = null;
      throw err;
    });
    return loadPromise;
  }

  function dict() {
    return window.MJ_DICTIONARY || [];
  }

  /* ---------------- Deteksi bahasa otomatis ---------------- */
  function detectDirection(text) {
    const s = String(text || '');
    const hanzi = (s.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) || []).length;
    if (!hanzi) return 'id-zh';
    const latin = (s.match(/[A-Za-z]/g) || []).length;
    return hanzi >= latin ? 'zh-id' : 'id-zh';
  }

  /* ---------------- Normalisasi & pembersihan arti ---------------- */
  function normalizeIndonesian(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanGloss(raw) {
    return String(raw || '')
      .toLowerCase()
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\[[^\]]*\]/g, ' ')
      .replace(/["“”'‘’]/g, ' ')
      .replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function rawGlossPenalty(raw) {
    const r = String(raw || '').toLowerCase().trim();
    let penalty = 0;
    if (/^\(/.test(r)) penalty += 5;
    if (/\((bentuk terikat|sastra|kuno|klasik|varian|variasi|singkatan|slang|kasar|kata serapan|percakapan|kiasan|olahraga|komputasi|tentang|sopan|hormat|halus)/.test(r)) penalty += 12;
    if (/^varian dari|^variasi dari/.test(r)) penalty += 18;
    return penalty;
  }

  function idGlossForEntry(entry) {
    if (!entry) return '';
    if (ZH_GLOSS[entry.simplified]) return ZH_GLOSS[entry.simplified];
    const parts = String(entry.definitions || '').split(/[|;]/);
    for (let i = 0; i < parts.length; i++) {
      const raw = parts[i].trim();
      if (!raw) continue;
      const low = raw.toLowerCase();
      if (/^\(?(bentuk terikat|sastra|kuno|varian|variasi|singkatan|nama diri|marga)\b/.test(low)) continue;
      if (/^KP:/.test(raw)) continue;
      const clean = raw.replace(/\([^)]*\)/g, ' ').replace(/\[[^\]]*\]/g, ' ').replace(/KP:[^|]*/g, ' ')
        .replace(/["“”'‘’]/g, '').replace(/\s+/g, ' ').trim();
      if (!clean) continue;
      return clean.replace(/^;+/, '').replace(/;.*$/, '').trim();
    }
    const fallback = String(entry.definitions || '').split(/[|;]/)[0] || '';
    return fallback.replace(/\s+/g, ' ').trim();
  }

  /* ---------------- Pencarian balik Indonesia → Mandarin ---------------- */
  function lookupIndonesian(query, limit) {
    const q = normalizeIndonesian(query);
    if (!q) return [];
    const max = limit || 8;
    const rows = dict();
    const best = new Map();

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const defs = row[6];
      if (!defs) continue;
      const senses = defs.split(/[|;]/);
      for (let j = 0; j < senses.length; j++) {
        const raw = senses[j];
        const c = cleanGloss(raw);
        if (!c) continue;
        let score = 0;
        if (c === q) score = 100;
        else if (c.startsWith(q + ' ')) score = 80;
        else if (c.indexOf(' ' + q + ' ') !== -1) score = 64;
        else if (c.endsWith(' ' + q)) score = 58;
        if (!score) continue;

        score -= rawGlossPenalty(raw);
        score -= Math.min(12, Math.max(0, c.length - q.length) * 0.25);
        if (j === 0) score += 2.5;
        const freq = row[5] || 0;
        score += Math.log10(freq + 1) * 3;

        const cur = best.get(row[0]);
        if (!cur || score > cur.score || (score === cur.score && freq > cur.freq)) {
          best.set(row[0], {
            simplified: row[0], traditional: row[1], pinyin: row[2], nature: row[4] || '',
            frequency: freq, definitions: defs, matchedGloss: String(raw).trim(), score: score, freq: freq
          });
        }
        break;
      }
    }

    return Array.from(best.values()).sort(function (a, b) {
      if (Math.abs(b.score - a.score) > 0.5) return b.score - a.score;
      return (b.frequency || 0) - (a.frequency || 0);
    }).slice(0, max);
  }

  /* ---------------- Tokenisasi kalimat Indonesia ---------------- */
  function tokenizeIndonesian(text) {
    const cleaned = String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[“”"'‘’]/g, ' ')
      .replace(/[^a-z0-9\s.,!?:;-]/g, ' ');
    const out = [];
    const re = /\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[/.]\d{1,2}[/.]\d{2,4}|\d{1,2}[:.]\d{1,2}|[a-z0-9]+(?:-[a-z0-9]+)*|[.,!?:;]/g;
    let m;
    while ((m = re.exec(cleaned))) out.push(m[0]);
    return out;
  }

  /* Satu kali scan kamus untuk semua kata tunggal yang belum ada di peta inti. */
  function dictCandidatesForTokens(tokens) {
    const wanted = {};
    tokens.forEach(function (t) {
      if (/^[a-z][a-z-]*$/.test(t) && t.length >= 3 && !ID_WORDS[t]) wanted[t] = true;
    });
    const keys = Object.keys(wanted);
    const best = {};
    if (!keys.length) return best;

    const rows = dict();
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const defs = row[6];
      if (!defs) continue;
      const senses = defs.split(/[|;]/);
      for (let j = 0; j < senses.length; j++) {
        const raw = senses[j];
        const c = cleanGloss(raw);
        if (!c) continue;
        const sp = c.indexOf(' ');
        const head = sp === -1 ? c : c.slice(0, sp);
        if (!wanted[head]) continue;
        let score = c === head ? 100 : 82;
        score -= rawGlossPenalty(raw);
        score -= Math.min(10, Math.max(0, c.length - head.length) * 0.2);
        if (j === 0) score += 2.5;
        score += Math.log10((row[5] || 0) + 1) * 3;
        const cur = best[head];
        if (!cur || score > cur.score) {
          best[head] = {
            zh: row[0], py: row[2] || '', gloss: c, score: score
          };
        }
      }
    }
    return best;
  }

  function longestMapMatch(words, i, map) {
    for (let len = Math.min(4, words.length - i); len >= 1; len--) {
      const key = words.slice(i, i + len).join(' ');
      if (map[key]) return { len: len, val: map[key], key: key };
    }
    return null;
  }

  function composeIdToZh(text) {
    const tokens = tokenizeIndonesian(text);
    const words = tokens.filter(function (t) { return /^[a-z0-9]/.test(t); });
    const dictBest = dictCandidatesForTokens(words);
    const out = [];
    const missed = [];
    let zhText = '';
    const pinyinParts = [];

    let i = 0;
    while (i < tokens.length) {
      const tok = tokens[i];
      if (PUNCT_TO_ZH[tok]) {
        zhText += PUNCT_TO_ZH[tok];
        out.push({ id: tok, zh: PUNCT_TO_ZH[tok], pinyin: '', kind: 'punct' });
        i += 1;
        continue;
      }
      // Kumpulkan kata berurutan untuk pencocokan frasa majemuk.
      const run = [];
      let j = i;
      while (j < tokens.length && !PUNCT_TO_ZH[tokens[j]]) { run.push(tokens[j]); j++; }
      let k = 0;
      while (k < run.length) {
        let dateTimeMatch = null;
        for (let len = Math.min(5, run.length - k); len >= 1; len--) {
          const phrase = run.slice(k, k + len).join(' ');
          const translated = translateIdDateTime(phrase);
          if (translated) {
            dateTimeMatch = { len: len, text: phrase, translation: translated };
            break;
          }
        }
        if (dateTimeMatch) {
          zhText += dateTimeMatch.translation.zh;
          pinyinParts.push(dateTimeMatch.translation.pinyin);
          out.push({
            id: dateTimeMatch.text, zh: dateTimeMatch.translation.zh,
            pinyin: dateTimeMatch.translation.pinyin, kind: 'datetime'
          });
          k += dateTimeMatch.len;
          continue;
        }

        const match = longestMapMatch(run, k, MULTI_ID);
        if (match) {
          zhText += match.val[0];
          pinyinParts.push(match.val[1]);
          out.push({ id: match.key, zh: match.val[0], pinyin: match.val[1], kind: 'phrase' });
          k += match.len;
          continue;
        }
        const w = run[k];
        if (ID_WORDS[w]) {
          zhText += ID_WORDS[w][0];
          pinyinParts.push(ID_WORDS[w][1]);
          out.push({ id: w, zh: ID_WORDS[w][0], pinyin: ID_WORDS[w][1], kind: 'word' });
        } else if (dictBest[w]) {
          zhText += dictBest[w].zh;
          if (dictBest[w].py) pinyinParts.push(dictBest[w].py);
          out.push({ id: w, zh: dictBest[w].zh, pinyin: dictBest[w].py, gloss: dictBest[w].gloss, kind: 'dict' });
        } else {
          // Coba cocokkan frasa dari kamus untuk 2 kata (mis. "rumah sakit").
          let matchedPair = null;
          if (k + 1 < run.length) {
            const pair = run[k] + ' ' + run[k + 1];
            const found = lookupIndonesian(pair, 1);
            if (found.length && found[0].matchedGloss && cleanGloss(found[0].matchedGloss) === pair) matchedPair = found[0];
          }
          if (matchedPair) {
            zhText += matchedPair.simplified;
            if (matchedPair.pinyin) pinyinParts.push(matchedPair.pinyin);
            out.push({ id: run[k] + ' ' + run[k + 1], zh: matchedPair.simplified, pinyin: matchedPair.pinyin, kind: 'dict' });
            k += 2;
            continue;
          }
          missed.push(w);
          out.push({ id: w, zh: '', pinyin: '', kind: 'missed' });
        }
        k += 1;
      }
      i = j;
    }

    return {
      zh: zhText,
      pinyin: pinyinParts.join(' '),
      tokens: out,
      missed: missed,
      complete: missed.length === 0 && zhText.length > 0
    };
  }

  /* ---------------- Segmentasi Mandarin → Indonesia ---------------- */
  function entryScore(entry, word) {
    let s = Math.log10((entry.frequency || 0) + 1) * 2;
    const defs = String(entry.definitions || '');
    if (/^\(?(bentuk terikat|sastra|kuno|varian|variasi)/i.test(defs)) s -= 9;
    if (/^varian dari/i.test(defs)) s -= 12;
    if (/^\(kata serapan|^\(slang|^marga /i.test(defs)) s -= 6;
    if (entry.pinyin && /^[A-Z]/.test(entry.pinyin) && !/^[A-Z][a-z]+ [A-Z]/.test(entry.pinyin)) s -= 5;
    if (entry.simplified === word && entry.pinyin && entry.pinyin.charAt(0) === entry.pinyin.charAt(0).toLowerCase()) s += 1;
    // Di antara beberapa entri untuk karakter yang sama (mis. 好 hǎo vs hào),
    // entri dengan arti lebih lengkap biasanya entri utama.
    s += Math.min(8, defs.split(/[|;]/).length * 0.9 + defs.length / 35);
    return s;
  }

  function bestEntry(word) {
    const list = MJDict.getEntries ? MJDict.getEntries(word) : (MJDict.getEntry(word) ? [MJDict.getEntry(word)] : []);
    if (!list.length) return null;
    let best = list[0];
    let bestScore = entryScore(best, word);
    for (let i = 1; i < list.length; i++) {
      const sc = entryScore(list[i], word);
      if (sc > bestScore) { best = list[i]; bestScore = sc; }
    }
    return best;
  }

  function segmentChinese(text) {
    const chars = Array.from(String(text || ''));
    const out = [];
    let i = 0;
    while (i < chars.length) {
      const ch = chars[i];
      if (!/[\u3400-\u4dbf\u4e00-\u9fff]/.test(ch)) {
        if (/\s/.test(ch)) { i++; continue; }
        out.push({ raw: ch, nonHanzi: true });
        i++;
        continue;
      }
      let matched = null;
      const maxLen = Math.min(8, chars.length - i);
      for (let len = maxLen; len >= 1; len--) {
        const w = chars.slice(i, i + len).join('');
        const e = bestEntry(w);
        if (e) { matched = { word: w, entry: e, len: len }; break; }
      }
      if (matched) {
        out.push({
          raw: matched.word,
          simplified: matched.entry.simplified,
          pinyin: ZH_PINYIN[matched.entry.simplified] || matched.entry.pinyin || '',
          definitions: matched.entry.definitions || '',
          gloss: idGlossForEntry(matched.entry),
          kind: matched.len > 1 ? 'word' : 'char',
          isHanzi: true
        });
        i += matched.len;
      } else {
        const info = MJDict.getCharacter(ch);
        out.push({
          raw: ch, simplified: ch, pinyin: info ? info.pinyin : '',
          gloss: ZH_GLOSS[ch] || (info ? info.definition : ''), kind: 'char', isHanzi: true
        });
        i += 1;
      }
    }
    return out;
  }

  function joinIdTokens(tokens) {
    let out = '';
    tokens.forEach(function (t, idx) {
      if (t.nonHanzi) {
        if (t.raw === '？' || t.raw === '?') out = out.replace(/\s+$/, '') + '? ';
        else if (t.raw === '！' || t.raw === '!') out = out.replace(/\s+$/, '') + '! ';
        else if (t.raw === '。' || t.raw === '.') out = out.replace(/\s+$/, '') + '. ';
        else if (t.raw === '，' || t.raw === ',') out = out.replace(/\s+$/, '') + ', ';
        else if (t.raw === '、' || t.raw === '；' || t.raw === ';') out = out.replace(/\s+$/, '') + ', ';
        else if (t.raw === '：' || t.raw === ':') out = out.replace(/\s+$/, '') + ': ';
        else if (/[a-zA-Z0-9]/.test(t.raw)) { out += (idx && !/\s$/.test(out) ? ' ' : '') + t.raw; }
        return;
      }
      const g = (t.gloss || t.raw || '').trim();
      if (!g) return;
      if (g === '?') { out = out.replace(/\s+$/, '') + '? '; return; }
      if (g === 'yuk') { out += (out && !/\s$/.test(out) ? ' ' : '') + 'yuk '; return; }
      out += (out && !/\s$/.test(out) ? ' ' : '') + g + ' ';
    });
    return out.replace(/\s+/g, ' ').trim();
  }

  function translateZhOffline(text) {
    const tokens = segmentChinese(text);
    return { text: joinIdTokens(tokens), tokens: tokens };
  }

  function pinyinForChinese(text) {
    const tokens = segmentChinese(text);
    return tokens.filter(function (t) { return t.isHanzi && t.pinyin; }).map(function (t) { return t.pinyin; }).join(' ');
  }

  /* ---------------- Frasa pilihan ---------------- */
  function phraseById(text) {
    const q = normalizeIndonesian(text);
    for (let i = 0; i < PHRASES.length; i++) {
      if (normalizeIndonesian(PHRASES[i].id) === q) return PHRASES[i];
    }
    return null;
  }

  function phraseByZh(text) {
    const q = String(text || '').replace(/[\s.,!?，。！？、；;]/g, '');
    for (let i = 0; i < PHRASES.length; i++) {
      if (PHRASES[i].zh === q) return PHRASES[i];
    }
    return null;
  }

  /* ---------------- Tanggal dan waktu Indonesia → Mandarin ---------------- */
  const DIGIT_ZH = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  const DIGIT_PY = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];
  const MONTHS = {
    januari: 1, februari: 2, maret: 3, april: 4, mei: 5, juni: 6,
    juli: 7, agustus: 8, september: 9, oktober: 10, november: 11, desember: 12,
    january: 1, february: 2, march: 3, may: 5, june: 6, july: 7,
    august: 8, december: 12
  };
  const CALENDAR_WORDS = {
    'hari ini': ['今天', 'jīn tiān'], 'besok': ['明天', 'míng tiān'], 'lusa': ['后天', 'hòu tiān'],
    'kemarin': ['昨天', 'zuó tiān'], 'kemarin lusa': ['前天', 'qián tiān'],
    'minggu ini': ['这周', 'zhè zhōu'], 'minggu depan': ['下周', 'xià zhōu'], 'minggu lalu': ['上周', 'shàng zhōu'],
    'bulan ini': ['这个月', 'zhè ge yuè'], 'bulan depan': ['下个月', 'xià ge yuè'], 'bulan lalu': ['上个月', 'shàng ge yuè'],
    'tahun ini': ['今年', 'jīn nián'], 'tahun depan': ['明年', 'míng nián'], 'tahun lalu': ['去年', 'qù nián'],
    'senin': ['星期一', 'xīng qī yī'], 'selasa': ['星期二', 'xīng qī èr'], 'rabu': ['星期三', 'xīng qī sān'],
    'kamis': ['星期四', 'xīng qī sì'], 'jumat': ['星期五', 'xīng qī wǔ'], 'sabtu': ['星期六', 'xīng qī liù'],
    'minggu': ['星期日', 'xīng qī rì']
  };
  const TIME_PERIODS = {
    pagi: ['早上', 'zǎo shang'], siang: ['中午', 'zhōng wǔ'],
    sore: ['下午', 'xià wǔ'], malam: ['晚上', 'wǎn shang'],
    'tengah malam': ['凌晨', 'líng chén']
  };

  function chineseNumber(value, liangForTwo) {
    const n = Number(value);
    if (!Number.isInteger(n) || n < 0 || n > 99) return null;
    if (n < 10) {
      if (liangForTwo && n === 2) return { zh: '两', py: 'liǎng' };
      return { zh: DIGIT_ZH[n], py: DIGIT_PY[n] };
    }
    const tens = Math.floor(n / 10);
    const ones = n % 10;
    const tensZh = tens === 1 ? '十' : DIGIT_ZH[tens] + '十';
    const tensPy = tens === 1 ? 'shí' : DIGIT_PY[tens] + ' shí';
    return {
      zh: tensZh + (ones ? DIGIT_ZH[ones] : ''),
      py: tensPy + (ones ? ' ' + DIGIT_PY[ones] : '')
    };
  }

  function yearInChinese(year) {
    return {
      zh: String(year).split('').map(function (digit) { return DIGIT_ZH[Number(digit)]; }).join(''),
      py: String(year).split('').map(function (digit) { return DIGIT_PY[Number(digit)]; }).join(' ')
    };
  }

  function validDate(year, month, day) {
    if (month < 1 || month > 12 || day < 1 || day > 31) return false;
    const validationYear = year || 2000;
    const date = new Date(Date.UTC(validationYear, month - 1, day));
    return date.getUTCFullYear() === validationYear && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }

  function formatChineseDate(year, month, day) {
    const zh = [];
    const pinyin = [];
    if (year) {
      const y = yearInChinese(year);
      zh.push(y.zh + '年');
      pinyin.push(y.py + ' nián');
    }
    if (month) {
      const m = chineseNumber(month);
      zh.push(m.zh + '月');
      pinyin.push(m.py + ' yuè');
    }
    if (day) {
      const d = chineseNumber(day);
      zh.push(d.zh + '日');
      pinyin.push(d.py + ' rì');
    }
    return { zh: zh.join(''), pinyin: pinyin.join(' ') };
  }

  function translateIdDateTime(text) {
    const q = String(text || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s/.:!-]/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/^[.,!?;:\s]+|[.,!?;:\s]+$/g, '')
      .trim();
    if (!q) return null;
    if (CALENDAR_WORDS[q]) return { zh: CALENDAR_WORDS[q][0], pinyin: CALENDAR_WORDS[q][1] };

    const dateTimeMatch = q.match(/^(.+?)\s+(?:jam|pukul)\s+(.+)$/);
    if (dateTimeMatch) {
      const date = translateIdDateTime(dateTimeMatch[1]);
      const time = translateIdDateTime('jam ' + dateTimeMatch[2]);
      if (date && time) return { zh: date.zh + ' ' + time.zh, pinyin: date.pinyin + ' ' + time.pinyin };
    }

    const monthName = Object.keys(MONTHS).join('|');
    let match = q.match(new RegExp('^(?:tanggal\\s+)?(\\d{1,2})\\s+(' + monthName + ')(?:\\s+(\\d{4}))?$'));
    if (match) {
      const day = Number(match[1]);
      const month = MONTHS[match[2]];
      const year = match[3] ? Number(match[3]) : null;
      if (validDate(year, month, day)) return formatChineseDate(year, month, day);
      return null;
    }

    match = q.match(new RegExp('^(?:(' + monthName + ')\\s+(\\d{1,2})|(?:tanggal\\s+)?(\\d{1,2})\\s+(' + monthName + '))(?:\\s+(\\d{4}))?$'));
    if (match) {
      const month = MONTHS[match[1] || match[4]];
      const day = Number(match[2] || match[3]);
      const year = match[5] ? Number(match[5]) : null;
      if (validDate(year, month, day)) return formatChineseDate(year, month, day);
      return null;
    }

    match = q.match(/^(?:tanggal\s+)?(\d{1,2})[/. -](\d{1,2})[/. -](\d{2,4})$/);
    if (match) {
      const day = Number(match[1]);
      const month = Number(match[2]);
      let year = Number(match[3]);
      if (year < 100) year += year < 50 ? 2000 : 1900;
      if (validDate(year, month, day)) return formatChineseDate(year, month, day);
      return null;
    }

    match = q.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      if (validDate(year, month, day)) return formatChineseDate(year, month, day);
      return null;
    }

    match = q.match(/^(?:tahun\s+)?(1\d{3}|2\d{3})$/);
    if (match) {
      const year = yearInChinese(Number(match[1]));
      return { zh: year.zh + '年', pinyin: year.py + ' nián' };
    }

    if (MONTHS[q]) {
      const month = chineseNumber(MONTHS[q]);
      return { zh: month.zh + '月', pinyin: month.py + ' yuè' };
    }

    match = q.match(/^(?:(?:jam|pukul)\s*)?(\d{1,2})(?::|\.)(\d{1,2})(?:\s+(pagi|siang|sore|malam|tengah malam))?$/);
    if (match) {
      const hour = Number(match[1]);
      const minute = Number(match[2]);
      if (hour > 23 || minute > 59) return null;
      const period = match[3] ? TIME_PERIODS[match[3]] : null;
      const displayHour = period && hour > 12 ? hour - 12 : hour;
      const h = chineseNumber(displayHour, true);
      const m = chineseNumber(minute);
      const minuteZh = minute === 30 ? '半' : (minute === 0 ? '整' : (minute < 10 ? '零' + m.zh : m.zh) + '分');
      const minutePy = minute === 30 ? 'bàn' : (minute === 0 ? 'zhěng' : (minute < 10 ? 'líng ' : '') + m.py + ' fēn');
      return {
        zh: (period ? period[0] : '') + h.zh + '点' + minuteZh,
        pinyin: (period ? period[1] + ' ' : '') + h.py + ' diǎn ' + minutePy
      };
    }

    match = q.match(/^(?:jam|pukul)\s*(\d{1,2})(?:\s+(pagi|siang|sore|malam|tengah malam))?$/);
    if (match) {
      const hour = Number(match[1]);
      if (hour > 23) return null;
      const period = match[2] ? TIME_PERIODS[match[2]] : null;
      const displayHour = period && hour > 12 ? hour - 12 : hour;
      const h = chineseNumber(displayHour, true);
      return {
        zh: (period ? period[0] : '') + h.zh + '点',
        pinyin: (period ? period[1] + ' ' : '') + h.py + ' diǎn'
      };
    }
    return null;
  }

  function replaceDateTimesInTranslation(sourceText, translatedText) {
    const source = String(sourceText || '');
    let output = String(translatedText || '');
    const timePattern = /\b(?:(?:jam|pukul)\s*)?(\d{1,2}(?::|\.)\d{1,2})(?:\s+(?:pagi|siang|sore|malam|tengah malam))?/gi;
    let match;
    while ((match = timePattern.exec(source))) {
      const translated = translateIdDateTime(match[1]);
      if (translated) output = output.split(match[1]).join(translated.zh);
    }

    const monthName = Object.keys(MONTHS).join('|');
    const datePatterns = [
      new RegExp('\\b(?:tanggal\\s+)?\\d{1,2}[/.]\\d{1,2}[/.]\\d{2,4}\\b', 'gi'),
      new RegExp('\\b\\d{4}-\\d{1,2}-\\d{1,2}\\b', 'g'),
      new RegExp('\\b(?:tanggal\\s+)?\\d{1,2}\\s+(?:' + monthName + ')(?:\\s+\\d{4})?\\b', 'gi'),
      new RegExp('\\b(?:' + monthName + ')\\s+\\d{1,2}(?:\\s+\\d{4})?\\b', 'gi'),
      /\btahun\s+\d{4}\b/gi
    ];
    datePatterns.forEach(function (pattern) {
      let dateMatch;
      while ((dateMatch = pattern.exec(source))) {
        const translated = translateIdDateTime(dateMatch[0]);
        if (translated) output = output.split(dateMatch[0]).join(translated.zh);
      }
    });

    const outputDatePatterns = [
      new RegExp('\\b(?:' + monthName + ')\\s+\\d{1,2}(?:,?\\s+\\d{4})?\\b', 'gi'),
      new RegExp('\\b\\d{1,2}\\s+(?:' + monthName + ')(?:\\s+\\d{4})?\\b', 'gi')
    ];
    outputDatePatterns.forEach(function (pattern) {
      let dateMatch;
      const sourceOutput = output;
      while ((dateMatch = pattern.exec(sourceOutput))) {
        const translated = translateIdDateTime(dateMatch[0]);
        if (translated) output = output.split(dateMatch[0]).join(translated.zh);
      }
    });
    return output;
  }

  /* ---------------- Online (MyMemory) ---------------- */
  function decodeEntities(text) {
    return String(text || '')
      .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&#(\d+);/g, function (_, n) { return String.fromCharCode(parseInt(n, 10)); });
  }

  function onlineTranslate(text, from, to, signal) {
    const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) +
      '&langpair=' + encodeURIComponent(from + '|' + to);
    return fetch(url, { signal: signal }).then(function (res) {
      if (!res.ok) throw new Error('Layanan online membalas ' + res.status + '.');
      return res.json();
    }).then(function (data) {
      if (data && data.quotaFinished) {
        const e = new Error('Kuota terjemahan online hari ini habis.');
        e.code = 'quota';
        throw e;
      }
      if (!data || Number(data.responseStatus) !== 200 || !data.responseData) {
        throw new Error((data && data.responseDetails) || 'Layanan online tidak mengembalikan terjemahan.');
      }
      let out = String(data.responseData.translatedText || '').trim();
      out = decodeEntities(out).replace(/^[-–—]\s*/, '').replace(/\s+/g, ' ').trim();
      if (!out || /^[-–—?.\s]+$/.test(out)) throw new Error('Terjemahan online tidak tersedia untuk teks ini.');
      return out;
    });
  }

  return {
    PHRASES: PHRASES,
    ensureLoaded: ensureLoaded,
    detectDirection: detectDirection,
    normalizeIndonesian: normalizeIndonesian,
    lookupIndonesian: lookupIndonesian,
    composeIdToZh: composeIdToZh,
    segmentChinese: segmentChinese,
    translateZhOffline: translateZhOffline,
    pinyinForChinese: pinyinForChinese,
    phraseById: phraseById,
    phraseByZh: phraseByZh,
    translateIdDateTime: translateIdDateTime,
    replaceDateTimesInTranslation: replaceDateTimesInTranslation,
    onlineTranslate: onlineTranslate
  };
})();
