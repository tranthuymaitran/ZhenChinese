import { WordAnalysis, CommunityFeedback, SavedWord } from '../types';

export const HOTLINK_IMAGES = {
  cityAi: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlPxx_4Qk6YGs8YdggP5Kp4AvT86KLLIEvj2gpMaAMzFHsfRM7_333GmbFDYhAYmDbf2SSVilVOrGd192Ks5beZGNLOzbAKB-1E0z61Avk2hoKtgSobQdK02AnobxhDrwoXKwkShV4mx-qag2H9B7J3eSGMSm1PQw8K_MPtHPEC0zT5YDY2xfh6JxUMz4r2B-XLJLdeCLwyzAKLS1QsayK7V-NHJW-jDXVMac7iZruBI9HUFsGyC3NYwtQ0bbAXrrHn9Pm4SS7570",
  financialContext: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnAW0iiXkTzC3Se17Gs6-4qMcCqeZFqAchM-hhOGKBhU5yR7vkS4604QYFLURzf2uUMInNXT4651fbvCO_QNTmu5bZEUnN25fTWM3j5HR1bCQGtxhQdL9mSf3Cob0gBq0zBbdwdUQN_Ar8i2EzguZWWBrd5m1nUnmjYLiKgmXQCDDF85Qj463Kjne6KSEvDSaDWW1YAGqDocJAZIEcOGQZ4PCFRuAItPZy4KaIISL1UJPJ8Yo720XtaGwB7xjMKMSUJJe4YnCLU5Y",
  abstractBg: "https://lh3.googleusercontent.com/aida-public/AB6AXuCucXspTqeOiF-1_4QA27QGOY2PrOreD6G2himgDtjN_61kiSX44kO7IpEs7fS-fOMC54VcfLmBRZJN7xy8AAPvtLmGXzDoXyWTVQRx6e37zojD32E6aN9jswh_XxPWagk_slsrVlWKmcy-wavNQURxvFk6cj8Mp7P53Zr_5yghYirdXUbX2Z9qNKK4QWobHWHSDS8XMUCPU7afMYWjsFXD_4FZR_VZYIiLx7Ph56wrPRdIiKCwn7Z2pfxP4EEp4PT6St6uxsYKwBI",
  bookmarkIllustration: "https://lh3.googleusercontent.com/aida-public/AB6AXuCC4yeyvVkwVpbL2SMDYAq0t1klAzqz2nXFgYisLSen9_Sq-5nz-mkHmAasz0EiHwW_e7khjbb46hCmTuAaC8QndxdjWz5fllUN2dTd5oVGVJgM-V8oIc7Rf3uykFBx9Wjz2s8LeMz2sYdgZegpT7RJ3aItzuSl36JH0H6muDmj5HR2Hs4jLeirCtJq8epjL7gaGoa6g7HSB58Evn1KUHdWtTXcGeogK2-aY1Fdpt6LBCYkYDxHVVOjProIGid_rAyrddR1dLwN8rM",
  hskIllustration: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcD8lqhrPSCxSowm6hvuL26Kh9Ln4AlawZCZxm9wcpMACrpQkNd_R4uefMQibh2dCLzdLxpa1IyE6BBXXVBX9hqebmb3R00Q35v20xj9KZvilyTHvF_FMHAfbnoNtvX7l-pWzB3jxyNhmhubyWy0MYwWZCtttZuCv6ke5VKVzbVUA0cpAH0NyA-xXxSX2iVPz9e8cAZdzQn3409pTX_yLLThhk6Evyir2a7wVsYKA7T0Y8FCWKbHYaNPdMnmLQlUb-LX1Qj3cRjUg"
};

export const DEFAULT_WORD_FAZHAN: WordAnalysis = {
  hanzi: "發",
  simplified: "发",
  pinyin: "fā",
  hanViet: "Phát",
  boThu: "癶 (Bát)",
  hskLevel: "HSK 3.0 Band 5",
  wordType: "Động từ",
  memoryTip: "Tưởng tượng hai bàn chân (bộ Bát) đang đạp mạnh để giương cung (bộ Cung) bắn vũ khí (bộ Thù) về phía trước.",
  exampleSentence: {
    syntaxTags: [
      { label: "Danh từ", type: "N" },
      { label: "Trạng từ", type: "Adv" },
      { label: "Trạng từ", type: "Adv" },
      { label: "Động từ", type: "V" },
      { label: "Danh từ", type: "N" }
    ],
    words: [
      { hanzi: "国家", pinyin: "guójiā", role: "Danh từ (N)", type: "N" },
      { hanzi: "正在", pinyin: "zhèngzài", role: "Trạng từ (Adv)", type: "Adv" },
      { hanzi: "大力", pinyin: "dàlì", role: "Trạng từ (Adv)", type: "Adv" },
      { hanzi: "发展", pinyin: "fāzhǎn", role: "Động từ (V)", type: "V" },
      { hanzi: "高新技术产业", pinyin: "gāoxīnjìshù chǎnyè", role: "Danh từ (N)", type: "N" }
    ],
    fullPinyin: "guójiā zhèngzài dàlì fāzhǎn gāoxīnjìshù chǎnyè.",
    translation: "(Quốc gia đang nỗ lực phát triển các ngành công nghiệp công nghệ cao.)"
  },
  pronunciationWarning: ["Cảnh báo bật hơi", "Biến điệu thanh 3"],
  mispronunciationForecast: "Người học thường quên bật hơi âm 'fā' hoặc nhầm lẫn thanh 1 với thanh 4 khi đi kèm với các từ mang thanh trắc.",
  measureWords: [
    {
      character: "种 (zhǒng)",
      pinyin: "zhǒng",
      meaning: "Loại, thứ",
      note: "Lưu ý: Dùng cho các loại hình, chủng loại hoặc sự vật có tính phân loại rõ rệt.",
      exampleHanzi: "这种发展模式非常成功。",
      examplePinyin: "Zhè zhǒng fāzhǎn móshì fēicháng chénggōng.",
      exampleTranslation: "Mô hình phát triển này rất thành công."
    },
    {
      character: "个 (gè)",
      pinyin: "gè",
      meaning: "Cái, sự",
      note: "Lưu ý: Lượng từ phổ biến nhất, dùng cho các sự vật chung chung hoặc các giai đoạn phát triển cụ thể.",
      exampleHanzi: "这是一个巨大的发展。",
      examplePinyin: "Zhè shì yígè jùdà de fāzhǎn.",
      exampleTranslation: "Đây là một sự phát triển khổng lồ."
    }
  ],
  compounds: [
    {
      hanzi: "發展中国家",
      pinyin: "Fāzhǎn zhōngguó guójiā",
      meaning: "Nước đang phát triển",
      breakdown: [
        { hanzi: "發展", pinyin: "fāzhǎn", role: "Động từ" },
        { hanzi: "中国", pinyin: "zhōngguó", role: "Danh từ" },
        { hanzi: "国家", pinyin: "guójiā", role: "Danh từ" }
      ]
    },
    {
      hanzi: "全面發展",
      pinyin: "Quánmiàn fāzhǎn",
      meaning: "Phát triển toàn diện",
      breakdown: [
        { hanzi: "全面", pinyin: "quánmiàn", role: "Tính từ" },
        { hanzi: "發展", pinyin: "fāzhǎn", role: "Động từ" }
      ]
    }
  ],
  synonyms: [
    {
      hanzi: "進步 (Jìnbù)",
      pinyin: "Jìnbù",
      vietnamese: "Tiến bộ",
      explanation: "Nhấn mạnh vào sự cải thiện về chất lượng hoặc trình độ."
    }
  ],
  aiExercise: {
    promptText: "Dựa trên hình ảnh, hãy viết một đoạn văn ngắn (3-4 câu) miêu tả sự thay đổi của đô thị sử dụng từ \"發展\".",
    imageUrl: HOTLINK_IMAGES.cityAi,
    imageTopic: "Chủ đề: Đô thị hóa & Phát triển kinh tế",
    guidingQuestions: [
      "1. Thành phố nơi bạn sống hoặc địa phương trong ảnh đã thay đổi như thế nào trong 10 năm qua? (在过去的十年里，这座城市有什么变化？)",
      "2. Những yếu tố nào thể hiện sự phát triển thần tốc (mạng lưới giao thông, tòa nhà cao tầng, kinh tế)? (从哪些方面可以看出飞速发展？)",
      "3. Mức sống của người dân đã thay đổi ra sao nhờ sự phát triển đó? (人们的生活水平提高了吗？)"
    ],
    writingOutline: "• Mở đoạn: Nêu khoảng thời gian và bối cảnh thành phố phát triển thần tốc (在过去的十年里...)\n• Thân đoạn: Miêu tả sự xuất hiện của các tòa nhà cao tầng và mạng lưới giao thông (高楼大厦... 交通网络...)\n• Kết đoạn: Tóm tắt mức sống nâng cao và sức sống hiện đại (生活水平极大提高...)",
    keywordHints: [
      { hanzi: "在过去的十年里", pinyin: "Zài guòqù de shínián lǐ", meaning: "Trong 10 năm qua" },
      { hanzi: "飞速发展", pinyin: "fēisù fāzhǎn", meaning: "Phát triển thần tốc" },
      { hanzi: "高楼大厦", pinyin: "gāolóu dàshà", meaning: "Tòa nhà cao tầng" },
      { hanzi: "极大提高", pinyin: "jídà tígāo", meaning: "Nâng cao rất nhiều" }
    ],
    suggestedAnswer: "在过去的十年里，这座城市的经济飞速发展。高楼大厦如雨后春笋般涌现，交通网络更加便捷。人们的生活水平得到了极大提高，展现了现代化发展的蓬勃生机。",
    suggestedPinyin: "Zài guòqù de shínián lǐ, zhè zuò chéngshì de jīngjì fēisù fāzhǎn. Gāolóu dàshà rú yǔhòu chūnsǔn bān yǒngxiàn, jiāotōng wǎngluò gèngjiā biànjié. Rénmen de shēnghuó shuǐpíng dédào le jídà tígāo, zhǎnxiàn le xiàndàihuà fāzhǎn de péngbó shēngjī.",
    suggestedTranslation: "Trong 10 năm qua, nền kinh tế của thành phố này đã phát triển thần tốc. Các tòa nhà cao tầng mọc lên như nấm sau mưa, mạng lưới giao thông ngày càng tiện lợi. Mức sống của người dân được nâng cao rất nhiều, thể hiện sức sống dồi dào của sự phát triển hiện đại hóa."
  },
  commonMistakes: [
    "Dùng nhầm '发展' (động từ) thay cho '发达' (tính từ).",
    "Thiếu tân ngữ khi dùng trong cấu trúc vĩ mô."
  ],
  quiz: {
    id: "quiz-1",
    question: "Câu 1: Chọn từ đúng điền vào chỗ trống: \"中国是一个____中国家。\"",
    questionPinyin: "Cōu 1: Chǒng cí dòng dián rù chù zhòng: \"Zhōngguó shì yí gè ____ zhōng guó jiā.\"",
    options: [
      { key: "A", text: "A. 发达 (Fādá)", pinyin: "Fādá (Phát đạt / Phát triển)", isCorrect: false },
      { key: "B", text: "B. 发展 (Fāzhǎn)", pinyin: "Fāzhǎn (Phát triển)", isCorrect: true }
    ],
    explanation: "Giải thích: '发展中国家' là cụm từ cố định chỉ các nước đang phát triển (Developing countries)."
  },
  realWorldContext: {
    topic: "Tin Tức Báo Chí & Điểm Tin Mới Nhất",
    imageUrl: HOTLINK_IMAGES.financialContext,
    description: "Cập nhật các trích dẫn tin tức báo chí chính thống (Tân Hoa Xã, Báo Nhân Dân, CCTV) chứa từ vựng \"發展\" giúp bạn nắm bắt thời sự thực tế.",
    examples: [
      {
        hanzi: "中国将继续坚持高质量发展，不断扩大高水平对外开放。",
        pinyin: "Zhōngguó jiāng jìxù jiānchí gāo zhìliàng fāzhǎn, bùduàn kuòdà gāo shuǐpíng duìwài kāifàng.",
        translation: "Trung Quốc sẽ tiếp tục kiên trì phát triển chất lượng cao, không ngừng mở rộng mở cửa đối ngoại cấp độ cao.",
        highlighted: "发展",
        newsSource: "Tân Hoa Xã (Xinhua News)",
        newsCategory: "Kinh tế & Ngoại giao",
        publishedDate: "25/07/2026"
      },
      {
        hanzi: "人工智能技术的飞速发展，正在深刻改变全球科技创新格局。",
        pinyin: "Réngōng zhìnéng jìshù de fēisù fāzhǎn, zhèngzài shēnkè gǎibiàn quánqiú kējì chuàngxīn géjú.",
        translation: "Sự phát triển thần tốc của công nghệ Trí tuệ Nhân tạo đang làm thay đổi sâu sắc diện mạo đổi mới khoa học công nghệ toàn cầu.",
        highlighted: "发展",
        newsSource: "Nhân Dân Nhật Báo (People's Daily)",
        newsCategory: "Công nghệ AI & Đổi mới",
        publishedDate: "24/07/2026"
      },
      {
        hanzi: "绿色低碳发展成为推动区域经济转型升级的新引擎。",
        pinyin: "Lǜsè dītàn fāzhǎn chéngwéi tuīdòng qūyù jīngjì zhuǎnxíng shēngjí de xīn yǐnqíng.",
        translation: "Phát triển xanh phát thải thấp đã trở thành động cơ mới thúc đẩy chuyển dịch và nâng cấp kinh tế khu vực.",
        highlighted: "发展",
        newsSource: "CCTV Tài chính (CCTV Economy)",
        newsCategory: "Môi trường & Mới nổi",
        publishedDate: "22/07/2026"
      }
    ]
  }
};

export const SAMPLE_SAVED_WORDS: SavedWord[] = [
  { id: "1", hanzi: "發展", pinyin: "fāzhǎn", hanViet: "Phát triển", meaning: "Phát triển, mở rộng quy mô", hskLevel: "HSK 3.0 Band 5", savedAt: "2026-07-24" },
  { id: "2", hanzi: "學習", pinyin: "xuéxí", hanViet: "Học tập", meaning: "Học tập, trau dồi kiến thức", hskLevel: "HSK 3.0 Band 1", savedAt: "2026-07-23" },
  { id: "3", hanzi: "成功", pinyin: "chénggōng", hanViet: "Thành công", meaning: "Thành công, đạt được mục tiêu", hskLevel: "HSK 3.0 Band 4", savedAt: "2026-07-22" },
  { id: "4", hanzi: "經濟", pinyin: "jīngjì", hanViet: "Kinh tế", meaning: "Kinh tế, tài chính", hskLevel: "HSK 3.0 Band 5", savedAt: "2026-07-20" },
  { id: "5", hanzi: "網購", pinyin: "wǎnggòu", hanViet: "Mạng cấu", meaning: "Mua sắm trực tuyến", hskLevel: "HSK 3.0 Band 3", savedAt: "2026-07-19" },
  { id: "6", hanzi: "進步", pinyin: "jìnbù", hanViet: "Tiến bộ", meaning: "Tiến bộ, cải thiện trình độ", hskLevel: "HSK 3.0 Band 3", savedAt: "2026-07-18" }
];

export const INITIAL_FEEDBACK_WALL: CommunityFeedback[] = [
  {
    id: "f1",
    name: "Hoàng Minh",
    avatarInitial: "H",
    avatarBgColor: "bg-primary-container text-on-primary-container",
    hskLevel: "HSK 5 Learner",
    content: "Hệ thống phân tích chữ Hán rất sâu sắc. Giao diện sạch sẽ giúp mình tập trung hơn hẳn so với các app màu mè khác. Rất đáng để đầu tư thời gian.",
    date: "Vừa xong"
  },
  {
    id: "f2",
    name: "Thu Trang",
    avatarInitial: "T",
    avatarBgColor: "bg-tertiary-container text-on-tertiary-container",
    hskLevel: "HSK 6 Candidate",
    content: "Tuyệt vời! Chế độ Focus Mode thực sự cứu rỗi những buổi tối ôn thi căng thẳng của mình. Cảm ơn đội ngũ phát triển.",
    date: "1 giờ trước"
  },
  {
    id: "f3",
    name: "Kevin Nguyen",
    avatarInitial: "K",
    avatarBgColor: "bg-secondary-container text-on-secondary-container",
    hskLevel: "Academic Researcher",
    content: "Mình đánh giá cao font chữ Noto Serif SC được sử dụng. Rất chuẩn mực và dễ nhìn cho người nghiên cứu ngôn ngữ lâu năm.",
    date: "Hôm qua"
  },
  {
    id: "f4",
    name: "Lê Vân",
    avatarInitial: "L",
    avatarBgColor: "bg-error-container text-on-error-container",
    hskLevel: "HSK 5 Learner",
    content: "Giao diện web rất mượt mà. Mong sớm có thêm phần luyện viết tay trên tablet. Sẽ tiếp tục ủng hộ dự án dài dài.",
    date: "2 ngày trước"
  }
];

export const DICTIONARY_DATABASE: Record<string, WordAnalysis> = {
  "發": DEFAULT_WORD_FAZHAN,
  "發展": DEFAULT_WORD_FAZHAN,
  "发展": DEFAULT_WORD_FAZHAN,
  "學習": {
    ...DEFAULT_WORD_FAZHAN,
    hanzi: "學",
    simplified: "学",
    pinyin: "xuéxí",
    hanViet: "Học tập",
    boThu: "子 (Tử)",
    hskLevel: "HSK 1",
    wordType: "Động từ",
    memoryTip: "Tưởng tượng đứa trẻ (bộ Tử) đang chăm chỉ đọc sách dưới mái nhà (bộ Miên) có những tia tri thức tỏa sáng.",
    exampleSentence: {
      syntaxTags: [
        { label: "Danh từ", type: "N" },
        { label: "Trạng từ", type: "Adv" },
        { label: "Động từ", type: "V" },
        { label: "Danh từ", type: "N" }
      ],
      words: [
        { hanzi: "学生", pinyin: "xuésheng", role: "Danh từ (N)", type: "N" },
        { hanzi: "每天", pinyin: "měitiān", role: "Trạng từ (Adv)", type: "Adv" },
        { hanzi: "努力", pinyin: "nǔlì", role: "Trạng từ (Adv)", type: "Adv" },
        { hanzi: "学习", pinyin: "xuéxí", role: "Động từ (V)", type: "V" },
        { hanzi: "汉语", pinyin: "hànyǔ", role: "Danh từ (N)", type: "N" }
      ],
      fullPinyin: "xuésheng měitiān nǔlì xuéxí hànyǔ.",
      translation: "(Học sinh mỗi ngày đều nỗ lực học tiếng Trung.)"
    },
    commonMistakes: [
      "Nhầm lẫn giữa '学习' (động từ/danh từ học tập) và '复习' (ôn tập).",
      "Quên viết bộ Tử dưới chữ 学."
    ]
  },
  "成功": {
    ...DEFAULT_WORD_FAZHAN,
    hanzi: "成",
    simplified: "成",
    pinyin: "chénggōng",
    hanViet: "Thành công",
    boThu: "戈 (Qua)",
    hskLevel: "HSK 4",
    wordType: "Động từ / Tính từ",
    memoryTip: "Tay cầm binh khí (bộ Qua) chiến thắng vượt qua mọi thử thách để đạt tới thành công hoàn hảo.",
    exampleSentence: {
      syntaxTags: [
        { label: "Danh từ", type: "N" },
        { label: "Phó từ", type: "Adv" },
        { label: "Động từ", type: "V" }
      ],
      words: [
        { hanzi: "这个项目", pinyin: "zhège xiàngmù", role: "Danh từ (N)", type: "N" },
        { hanzi: "终于", pinyin: "zhōngyú", role: "Phó từ (Adv)", type: "Adv" },
        { hanzi: "成功", pinyin: "chénggōng", role: "Động từ (V)", type: "V" },
        { hanzi: "了", pinyin: "le", role: "Trợ từ", type: "Other" }
      ],
      fullPinyin: "zhège xiàngmù zhōngyú chénggōng le.",
      translation: "(Dự án này cuối cùng đã thành công rực rỡ.)"
    }
  }
};
