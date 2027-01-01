import { ReadingPassage, ReadingSentenceItem, SentenceTranslationEval } from '../types';

/**
 * Curated Reading Comprehension Passages for HSK 1 & Reflex Practice
 */
export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'passage-family-day',
    title: 'Bài 1: Gia đình và Một ngày của tôi',
    level: 'HSK 1 - Cấp độ 1',
    topic: 'Gia đình & Đời sống',
    description: 'Đoạn văn ngắn giới thiệu về các thành viên trong gia đình và thói quen đọc sách, uống trà mỗi ngày.',
    sentences: [
      {
        id: 'p1-s1',
        hanzi: '我家有四口人：爸爸、妈妈、哥哥和我。',
        pinyin: 'Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.',
        vietnamese: 'Nhà tôi có bốn người: bố, mẹ, anh trai và tôi.',
        keyWords: [
          { hanzi: '家', pinyin: 'jiā', meaning: 'nhà, gia đình' },
          { hanzi: '口', pinyin: 'kǒu', meaning: 'nhân khẩu (lượng từ chỉ người trong nhà)' },
          { hanzi: '哥哥', pinyin: 'gēge', meaning: 'anh trai' },
        ],
        grammarTip: 'Lượng từ "口 (kǒu)" thường dùng để đếm số thành viên trong gia đình.',
      },
      {
        id: 'p1-s2',
        hanzi: '我爸爸是医生，他在医院工作。',
        pinyin: 'Wǒ bàba shì yīshēng, tā zài yīyuàn gōngzuò.',
        vietnamese: 'Bố tôi là bác sĩ, ông ấy làm việc ở bệnh viện.',
        keyWords: [
          { hanzi: '医生', pinyin: 'yīshēng', meaning: 'bác sĩ' },
          { hanzi: '医院', pinyin: 'yīyuàn', meaning: 'bệnh viện' },
          { hanzi: '工作', pinyin: 'gōngzuò', meaning: 'làm việc' },
        ],
        grammarTip: 'Cấu trúc "在 + Địa điểm + Động từ" diễn tả làm việc gì ở đâu.',
      },
      {
        id: 'p1-s3',
        hanzi: '妈妈是老师，她很喜欢看书和喝茶。',
        pinyin: 'Māma shì lǎoshī, tā hěn xǐhuān kàn shū hé hē chá.',
        vietnamese: 'Mẹ là giáo viên, bà ấy rất thích đọc sách và uống trà.',
        keyWords: [
          { hanzi: '老师', pinyin: 'lǎoshī', meaning: 'giáo viên' },
          { hanzi: '喜欢', pinyin: 'xǐhuān', meaning: 'thích' },
          { hanzi: '看书', pinyin: 'kàn shū', meaning: 'đọc sách' },
          { hanzi: '喝茶', pinyin: 'hē chá', meaning: 'uống trà' },
        ],
      },
      {
        id: 'p1-s4',
        hanzi: '白天我们都很忙，晚上大家一起在家吃晚饭。',
        pinyin: 'Báitiān wǒmen dōu hěn máng, wǎnshang dàjiā yìqǐ zài jiā chī wǎnfàn.',
        vietnamese: 'Ban ngày chúng tôi đều rất bận, buổi tối mọi người cùng nhau ăn tối ở nhà.',
        keyWords: [
          { hanzi: '白天', pinyin: 'báitiān', meaning: 'ban ngày' },
          { hanzi: '忙', pinyin: 'máng', meaning: 'bận rộn' },
          { hanzi: '一起', pinyin: 'yìqǐ', meaning: 'cùng nhau' },
          { hanzi: '晚饭', pinyin: 'wǎnfàn', meaning: 'bữa tối' },
        ],
      },
      {
        id: 'p1-s5',
        hanzi: '我很爱我的家人，我们每天都很快乐。',
        pinyin: 'Wǒ hěn ài wǒ de jiārén, wǒmen měitiān dōu hěn kuàilè.',
        vietnamese: 'Tôi rất yêu người nhà của tôi, mỗi ngày chúng tôi đều rất vui vẻ.',
        keyWords: [
          { hanzi: '家人', pinyin: 'jiārén', meaning: 'người nhà, gia đình' },
          { hanzi: '每天', pinyin: 'měitiān', meaning: 'mỗi ngày' },
          { hanzi: '快乐', pinyin: 'kuàilè', meaning: 'vui vẻ, hạnh phúc' },
        ],
      },
    ],
  },
  {
    id: 'passage-school-learning',
    title: 'Bài 2: Học tiếng Trung ở trường',
    level: 'HSK 1 - Cấp độ 2',
    topic: 'Trường học & Ngôn ngữ',
    description: 'Luyện nghe và dịch đoạn văn kể về việc học chữ Hán, luyện nghe nói tiếng Trung cùng bạn bè.',
    sentences: [
      {
        id: 'p2-s1',
        hanzi: '我是越南学生，现在我在大学学习汉语。',
        pinyin: 'Wǒ shì Yuènán xuésheng, xiànzài wǒ zài dàxué xuéxí Hànyǔ.',
        vietnamese: 'Tôi là sinh viên Việt Nam, hiện tại tôi đang học tiếng Trung ở trường đại học.',
        keyWords: [
          { hanzi: '学生', pinyin: 'xuésheng', meaning: 'học sinh, sinh viên' },
          { hanzi: '现在', pinyin: 'xiànzài', meaning: 'bây giờ, hiện tại' },
          { hanzi: '大学', pinyin: 'dàxué', meaning: 'đại học' },
          { hanzi: '学习', pinyin: 'xuéxí', meaning: 'học tập' },
        ],
      },
      {
        id: 'p2-s2',
        hanzi: '我觉得说汉语不太难，但是写汉字有一点儿难。',
        pinyin: 'Wǒ juéde shuō Hànyǔ bú tài nán, dànshì xiě Hànzì yǒu yìdiǎnr nán.',
        vietnamese: 'Tôi cảm thấy nói tiếng Trung không khó lắm, nhưng viết chữ Hán thì hơi khó một chút.',
        keyWords: [
          { hanzi: '觉得', pinyin: 'juéde', meaning: 'cảm thấy' },
          { hanzi: '难', pinyin: 'nán', meaning: 'khó' },
          { hanzi: '但是', pinyin: 'dànshì', meaning: 'nhưng' },
          { hanzi: '有一点儿', pinyin: 'yǒu yìdiǎnr', meaning: 'hơi, một chút' },
        ],
        grammarTip: '"有一点儿 + Tính từ" biểu thị mức độ "hơi... một chút".',
      },
      {
        id: 'p2-s3',
        hanzi: '我们的汉语老师非常好，她常常帮助我们。',
        pinyin: 'Wǒmen de Hànyǔ lǎoshī fēicháng hǎo, tā chángcháng bāngzhù wǒmen.',
        vietnamese: 'Cô giáo tiếng Trung của chúng tôi vô cùng tốt, cô ấy thường xuyên giúp đỡ chúng tôi.',
        keyWords: [
          { hanzi: '非常', pinyin: 'fēicháng', meaning: 'vô cùng, rất' },
          { hanzi: '常常', pinyin: 'chángcháng', meaning: 'thường xuyên' },
          { hanzi: '帮助', pinyin: 'bāngzhù', meaning: 'giúp đỡ' },
        ],
      },
      {
        id: 'p2-s4',
        hanzi: '下课以后，我喜欢和朋友一起去图书馆看中文书。',
        pinyin: 'Xiàkè yǐhòu, wǒ xǐhuān hé péngyou yìqǐ qù túshūguǎn kàn Zhōngwén shū.',
        vietnamese: 'Sau khi tan học, tôi thích cùng bạn bè đi thư viện đọc sách tiếng Trung.',
        keyWords: [
          { hanzi: '下课', pinyin: 'xiàkè', meaning: 'tan học' },
          { hanzi: '以后', pinyin: 'yǐhòu', meaning: 'sau khi, về sau' },
          { hanzi: '图书馆', pinyin: 'túshūguǎn', meaning: 'thư viện' },
        ],
      },
      {
        id: 'p2-s5',
        hanzi: '明年我想去中国留学，所以我要好好儿学习。',
        pinyin: 'Míngnián wǒ xiǎng qù Zhōngguó liúxué, suǒyǐ wǒ yào hǎohāor xuéxí.',
        vietnamese: 'Năm sau tôi muốn đi Trung Quốc du học, cho nên tôi phải học tập thật tốt.',
        keyWords: [
          { hanzi: '明年', pinyin: 'míngnián', meaning: 'năm sau' },
          { hanzi: '所以', pinyin: 'suǒyǐ', meaning: 'cho nên, vì vậy' },
          { hanzi: '好好儿', pinyin: 'hǎohāor', meaning: 'tử tế, đàng hoàng, thật tốt' },
        ],
      },
    ],
  },
  {
    id: 'passage-shopping-food',
    title: 'Bài 3: Đi siêu thị và Ăn uống cuối tuần',
    level: 'HSK 1 - Cấp độ 3',
    topic: 'Mua sắm & Ẩm thực',
    description: 'Luyện phản xạ nghe - dịch các câu giao tiếp khi đi mua trái cây, quần áo và ăn nhà hàng.',
    sentences: [
      {
        id: 'p3-s1',
        hanzi: '今天是星期天，我和好朋友一起去商店买东西。',
        pinyin: 'Jīntiān shì xīngqītiān, wǒ hé hǎo péngyou yìqǐ qù shāngdiàn mǎi dōngxi.',
        vietnamese: 'Hôm nay là Chủ nhật, tôi và người bạn thân cùng nhau đi cửa hàng mua đồ.',
        keyWords: [
          { hanzi: '星期天', pinyin: 'xīngqītiān', meaning: 'Chủ nhật' },
          { hanzi: '商店', pinyin: 'shāngdiàn', meaning: 'cửa hàng' },
          { hanzi: '买东西', pinyin: 'mǎi dōngxi', meaning: 'mua đồ' },
        ],
      },
      {
        id: 'p3-s2',
        hanzi: '那家商店的水果很新鲜，而且不太贵。',
        pinyin: 'Nà jiā shāngdiàn de shuǐguǒ hěn xīnxiān, érqiě bú tài guì.',
        vietnamese: 'Hoa quả của cửa hàng đó rất tươi, hơn nữa không đắt lắm.',
        keyWords: [
          { hanzi: '水果', pinyin: 'shuǐguǒ', meaning: 'trái cây, hoa quả' },
          { hanzi: '便宜 / 贵', pinyin: 'guì', meaning: 'đắt' },
        ],
      },
      {
        id: 'p3-s3',
        hanzi: '我买了两斤苹果，她买了一件漂亮的白色衣服。',
        pinyin: 'Wǒ mǎi le liǎng jīn píngguǒ, tā mǎi le yí jiàn piàoliang de báisè yīfu.',
        vietnamese: 'Tôi đã mua hai cân táo, cô ấy đã mua một bộ quần áo màu trắng xinh đẹp.',
        keyWords: [
          { hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'quả táo' },
          { hanzi: '件', pinyin: 'jiàn', meaning: 'chiếc, bộ (lượng từ quần áo)' },
          { hanzi: '漂亮', pinyin: 'piàoliang', meaning: 'xinh đẹp' },
        ],
      },
      {
        id: 'p3-s4',
        hanzi: '中午我们在饭店吃饭，那里的菜非常好吃。',
        pinyin: 'Zhōngwǔ wǒmen zài fàndiàn chīfàn, nàlǐ de cài fēicháng hǎochī.',
        vietnamese: 'Buổi trưa chúng tôi ăn cơm ở nhà hàng, món ăn ở đó vô cùng ngon.',
        keyWords: [
          { hanzi: '中午', pinyin: 'zhōngwǔ', meaning: 'buổi trưa' },
          { hanzi: '饭店', pinyin: 'fàndiàn', meaning: 'nhà hàng, quán ăn' },
          { hanzi: '好吃', pinyin: 'hǎochī', meaning: 'ngon' },
        ],
      },
      {
        id: 'p3-s5',
        hanzi: '下午五点半，我们坐出租车回家了。',
        pinyin: 'Xiàwǔ wǔ diǎn bàn, wǒmen zuò chūzūchē huí jiā le.',
        vietnamese: 'Năm giờ rưỡi chiều, chúng tôi đi taxi về nhà.',
        keyWords: [
          { hanzi: '半', pinyin: 'bàn', meaning: 'rưỡi, một nửa' },
          { hanzi: '出租车', pinyin: 'chūzūchē', meaning: 'xe taxi' },
          { hanzi: '回家', pinyin: 'huí jiā', meaning: 'về nhà' },
        ],
      },
    ],
  },
  {
    id: 'passage-weather-travel',
    title: 'Bài 4: Thời tiết Bắc Kinh và Kế hoạch du lịch',
    level: 'HSK 1 - Cấp độ 4-5',
    topic: 'Thời tiết & Đi lại',
    description: 'Thực hành nghe hiểu và dịch chuẩn xác đoạn văn về thời tiết các mùa và chuyến đi chơi.',
    sentences: [
      {
        id: 'p4-s1',
        hanzi: '北京的秋天天气很好，不冷也不热。',
        pinyin: 'Běijīng de qiūtiān tiānqì hěn hǎo, bù lěng yě bú rè.',
        vietnamese: 'Thời tiết mùa thu ở Bắc Kinh rất đẹp, không lạnh cũng không nóng.',
        keyWords: [
          { hanzi: '天气', pinyin: 'tiānqì', meaning: 'thời tiết' },
          { hanzi: '冷', pinyin: 'lěng', meaning: 'lạnh' },
          { hanzi: '热', pinyin: 'rè', meaning: 'nóng' },
        ],
      },
      {
        id: 'p4-s2',
        hanzi: '昨天早上下了一点儿雨，今天天气晴朗。',
        pinyin: 'Zuótiān zǎoshang xià le yìdiǎnr yǔ, jīntiān tiānqì qínglǎng.',
        vietnamese: 'Sáng hôm qua có mưa một chút, hôm nay thời tiết nắng ráo.',
        keyWords: [
          { hanzi: '昨天', pinyin: 'zuótiān', meaning: 'hôm qua' },
          { hanzi: '下雨', pinyin: 'xià yǔ', meaning: 'mưa' },
        ],
      },
      {
        id: 'p4-s3',
        hanzi: '请问，从学校去火车站怎么走最快？',
        pinyin: 'Qǐngwèn, cóng xuéxiào qù huǒchēzhàn zěnme zǒu zuì kuài?',
        vietnamese: 'Xin hỏi, từ trường học đi đến ga tàu hỏa đi thế nào là nhanh nhất?',
        keyWords: [
          { hanzi: '请问', pinyin: 'qǐngwèn', meaning: 'xin hỏi' },
          { hanzi: '火车站', pinyin: 'huǒchēzhàn', meaning: 'ga tàu hỏa' },
          { hanzi: '怎么走', pinyin: 'zěnme zǒu', meaning: 'đi như thế nào' },
        ],
      },
      {
        id: 'p4-s4',
        hanzi: '你可以坐地铁，只要二十分钟就能到。',
        pinyin: 'Nǐ kěyǐ zuò dìtiě, zhǐyào èrshí fēnzhōng jiù néng dào.',
        vietnamese: 'Bạn có thể đi tàu điện ngầm, chỉ mất hai mươi phút là có thể tới nơi.',
        keyWords: [
          { hanzi: '可以', pinyin: 'kěyǐ', meaning: 'có thể' },
          { hanzi: '分钟', pinyin: 'fēnzhōng', meaning: 'phút' },
          { hanzi: '到', pinyin: 'dào', meaning: 'đến, tới nơi' },
        ],
      },
      {
        id: 'p4-s5',
        hanzi: '太好了，谢谢你的帮助，我们现在出发吧！',
        pinyin: 'Tài hǎo le, xièxie nǐ de bāngzhù, wǒmen xiànzài chūfā ba!',
        vietnamese: 'Tuyệt quá, cảm ơn sự giúp đỡ của bạn, bây giờ chúng ta xuất phát thôi!',
        keyWords: [
          { hanzi: '太好了', pinyin: 'tài hǎo le', meaning: 'tốt quá, tuyệt quá' },
          { hanzi: '帮助', pinyin: 'bāngzhù', meaning: 'giúp đỡ' },
        ],
      },
    ],
  },
];

/**
 * Clean bilingual example meaning from Maejin dataset (strip trailing English translation if present)
 */
export function cleanVietnameseMeaning(rawMeaning: string, rawPinyin?: string): { vietnamese: string; cleanPinyin: string } {
  let vi = (rawMeaning || '').trim();
  let py = (rawPinyin || '').trim();

  // Some entries in Maejin dataset put meaning inside examplePinyin when exampleMeaning is empty
  if (!vi && py) {
    // e.g. "Bā gè rén 8 người 8 people"
    const match = py.match(/^([A-Za-zÀ-ỹ\u0100-\u017F\s'.,!?]+?)\s+([0-9A-Za-zÀ-ỹ\s,]+)$/);
    if (match) {
      py = match[1].trim();
      vi = match[2].trim();
    }
  }

  // Strip English part at the end of Vietnamese sentence (e.g. "Bố yêu mẹ. Dad loves Mom.")
  if (vi.includes('. ')) {
    const parts = vi.split('. ');
    // Keep parts that have Vietnamese diacritics or are clearly the first Vietnamese sentence
    const firstPart = parts[0].trim();
    if (firstPart) {
      vi = firstPart.endsWith('.') ? firstPart : `${firstPart}.`;
    }
  } else if (vi.includes('! ')) {
    const parts = vi.split('! ');
    vi = `${parts[0].trim()}!`;
  } else if (vi.includes('? ')) {
    const parts = vi.split('? ');
    vi = `${parts[0].trim()}?`;
  } else {
    // Strip trailing pure-English words if preceded by Vietnamese words with diacritics
    const tokens = vi.split(/\s+/);
    if (tokens.length > 2) {
      const englishTailStart = tokens.findIndex(
        (t, idx) =>
          idx >= Math.ceil(tokens.length / 2) &&
          /^[A-Za-z'.,!?]+$/.test(t) &&
          !/^(ti vi|cà phê|taxi|internet|email|sofa|bus)$/i.test(t)
      );
      if (englishTailStart > 0) {
        vi = tokens.slice(0, englishTailStart).join(' ');
      }
    }
  }

  return { vietnamese: vi || rawMeaning, cleanPinyin: py };
}

/**
 * Normalize Vietnamese or Chinese text for comparison
 */
function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .replace(/[.,!?，。！？、；：“”‘’"'\-()（）]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize Pinyin by removing tone marks for loose comparison
 */
function stripPinyinTones(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Synonym groups in Vietnamese so natural translations are scored accurately
 */
const VIETNAMESE_SYNONYM_GROUPS: string[][] = [
  ['tôi', 'mình', 'tớ', 'em', 'con', 'ta'],
  ['bạn', 'cậu', 'anh', 'chị', 'ông', 'bà'],
  ['bố', 'ba', 'cha', 'tía'],
  ['mẹ', 'má', 'u'],
  ['anh ấy', 'cậu ấy', 'ông ấy', 'hắn', 'ảnh'],
  ['cô ấy', 'chị ấy', 'bà ấy', 'cổ'],
  ['chúng tôi', 'chúng ta', 'chúng mình', 'tụi mình', 'bọn mình'],
  ['rất', 'vô cùng', 'lắm', 'cực kỳ', 'quá'],
  ['thích', 'yêu thích', 'ưa', 'mê'],
  ['yêu', 'thương'],
  ['đọc sách', 'xem sách'],
  ['bác sĩ', 'thầy thuốc'],
  ['giáo viên', 'thầy giáo', 'cô giáo'],
  ['học sinh', 'sinh viên'],
  ['tiếng trung', 'hán ngữ', 'tiếng hoa', 'tiếng hán'],
  ['bây giờ', 'hiện tại', 'hiện nay', 'lúc này'],
  ['vui vẻ', 'hạnh phúc', 'vui'],
  ['xinh đẹp', 'đẹp', 'xinh'],
  ['cửa hàng', 'tiệm', 'shop'],
  ['nhà hàng', 'quán ăn', 'tiệm ăn'],
  ['hoa quả', 'trái cây'],
  ['ngon', 'ngon miệng'],
  ['không', 'chẳng', 'chưa'],
  ['nhưng', 'nhưng mà', 'tuy nhiên', 'song'],
  ['vì vậy', 'cho nên', 'nên', 'do đó'],
  ['thường xuyên', 'hay', 'thường'],
  ['giúp đỡ', 'giúp', 'hỗ trợ'],
];

function expandWithSynonyms(word: string): string[] {
  const group = VIETNAMESE_SYNONYM_GROUPS.find((g) => g.includes(word));
  return group ? group : [word];
}

/**
 * Intelligent Offline/Instant Fallback Evaluator for User's Reflex Translation
 */
export function evaluateSentenceTranslationFallback(params: {
  sourceHanzi: string;
  sourcePinyin: string;
  referenceVietnamese: string;
  userTranslation: string;
  direction: 'zh-vi' | 'vi-zh';
  keyWords?: { hanzi: string; pinyin: string; meaning: string }[];
}): SentenceTranslationEval {
  const {
    sourceHanzi,
    sourcePinyin,
    referenceVietnamese,
    userTranslation,
    direction,
    keyWords = [],
  } = params;

  const trimmedUser = userTranslation.trim();
  if (!trimmedUser) {
    return {
      score: 0,
      verdict: 'needs_work',
      verdictLabel: 'Chưa nhập bản dịch',
      feedback: 'Bạn hãy nhập bản dịch của mình vào ô bên phải để hệ thống chấm điểm phản xạ nhé.',
      standardTranslation: direction === 'zh-vi' ? referenceVietnamese : sourceHanzi,
      standardPinyin: sourcePinyin,
    };
  }

  if (direction === 'zh-vi') {
    // Evaluate User's Vietnamese translation against referenceVietnamese
    const normRef = normalizeText(referenceVietnamese);
    const normUser = normalizeText(trimmedUser);

    if (normRef === normUser) {
      return {
        score: 100,
        verdict: 'excellent',
        verdictLabel: 'Chuẩn xác tuyệt đối (100%)',
        feedback: 'Xuất sắc! Bạn đã dịch hoàn toàn chính xác cả về ý nghĩa lẫn văn phong tiếng Việt.',
        standardTranslation: referenceVietnamese,
        standardPinyin: sourcePinyin,
        betterAlternative: referenceVietnamese,
        matchedKeywords: keyWords.map((k) => `${k.hanzi} (${k.meaning})`),
        missedKeywords: [],
      };
    }

    const refTokens = normRef.split(' ').filter((t) => t.length > 0);
    const userTokens = normUser.split(' ').filter((t) => t.length > 0);

    let matchedTokenCount = 0;
    for (const rToken of refTokens) {
      const synonyms = expandWithSynonyms(rToken);
      if (
        userTokens.includes(rToken) ||
        synonyms.some((syn) => normUser.includes(syn))
      ) {
        matchedTokenCount++;
      }
    }

    // Also check keyword meanings
    const matchedKw: string[] = [];
    const missedKw: { word: string; pinyin?: string; meaning: string }[] = [];

    for (const kw of keyWords) {
      const possibleMeanings = kw.meaning
        .toLowerCase()
        .split(/[,/()]/)
        .map((m) => m.trim())
        .filter((m) => m.length > 0);

      const isHit = possibleMeanings.some((m) => {
        const syns = expandWithSynonyms(m);
        return normUser.includes(m) || syns.some((s) => normUser.includes(s));
      });

      if (isHit) {
        matchedKw.push(`${kw.hanzi} (${kw.meaning})`);
      } else {
        missedKw.push({ word: kw.hanzi, pinyin: kw.pinyin, meaning: kw.meaning });
      }
    }

    const tokenRatio = refTokens.length > 0 ? matchedTokenCount / refTokens.length : 0;
    const kwRatio = keyWords.length > 0 ? matchedKw.length / keyWords.length : tokenRatio;
    const rawScore = Math.round((tokenRatio * 0.65 + kwRatio * 0.35) * 100);
    const score = Math.min(98, Math.max(15, rawScore));

    if (score >= 85) {
      return {
        score,
        verdict: 'excellent',
        verdictLabel: `Rất chuẩn xác (${score}%)`,
        feedback: 'Bản dịch của bạn nắm bắt đầy đủ ý nghĩa câu gốc và diễn đạt tiếng Việt rất tự nhiên!',
        standardTranslation: referenceVietnamese,
        standardPinyin: sourcePinyin,
        betterAlternative: referenceVietnamese,
        matchedKeywords: matchedKw,
        missedKeywords: missedKw,
      };
    } else if (score >= 65) {
      return {
        score,
        verdict: 'good',
        verdictLabel: `Khá chuẩn - Đúng ý chính (${score}%)`,
        feedback:
          missedKw.length > 0
            ? `Bạn đã hiểu đúng ý chính của câu! Chú ý bổ sung hoặc dịch sát hơn từ: ${missedKw
                .map((m) => `${m.word} (${m.meaning})`)
                .join(', ')}.`
            : 'Bạn đã nắm được ý chính của câu. Có thể trau chuốt lại trật tự từ để câu tiếng Việt mượt hơn.',
        standardTranslation: referenceVietnamese,
        standardPinyin: sourcePinyin,
        betterAlternative: referenceVietnamese,
        matchedKeywords: matchedKw,
        missedKeywords: missedKw,
      };
    } else if (score >= 40) {
      return {
        score,
        verdict: 'partial',
        verdictLabel: `Đúng một phần (${score}%)`,
        feedback: `Bạn đã dịch đúng một số từ trong câu, nhưng còn thiếu một vài thành phần quan trọng. Hãy đối chiếu với đáp án chuẩn bên dưới nhé!`,
        standardTranslation: referenceVietnamese,
        standardPinyin: sourcePinyin,
        betterAlternative: referenceVietnamese,
        matchedKeywords: matchedKw,
        missedKeywords: missedKw,
      };
    } else {
      return {
        score,
        verdict: 'needs_work',
        verdictLabel: `Cần xem lại (${score}%)`,
        feedback: 'Bản dịch của bạn chưa khớp với nghĩa của câu tiếng Trung gốc. Hãy bấm nghe lại hoặc xem từ vựng gợi ý để thử lại nhé!',
        standardTranslation: referenceVietnamese,
        standardPinyin: sourcePinyin,
        betterAlternative: referenceVietnamese,
        matchedKeywords: matchedKw,
        missedKeywords: missedKw,
      };
    }
  } else {
    // Evaluate User's Chinese translation (vi-zh) against sourceHanzi & sourcePinyin
    const cleanTargetHanzi = sourceHanzi.replace(/[.,!?，。！？、；：“”‘’"'\s]/g, '');
    const cleanUserHanzi = trimmedUser.replace(/[.,!?，。！？、；：“”‘’"'\s]/g, '');

    if (cleanTargetHanzi === cleanUserHanzi) {
      return {
        score: 100,
        verdict: 'excellent',
        verdictLabel: 'Chuẩn xác tuyệt đối (100%)',
        feedback: 'Tuyệt vời! Bạn đã dịch sang chữ Hán chính xác 100% như người bản xứ!',
        standardTranslation: sourceHanzi,
        standardPinyin: sourcePinyin,
        betterAlternative: sourceHanzi,
        matchedKeywords: keyWords.map((k) => `${k.hanzi} (${k.pinyin})`),
        missedKeywords: [],
      };
    }

    // Check if user typed Pinyin instead of Hanzi
    const hasHanzi = /[\u4e00-\u9fa5]/.test(trimmedUser);
    let score = 0;

    if (hasHanzi) {
      let charMatches = 0;
      for (const ch of cleanTargetHanzi) {
        if (cleanUserHanzi.includes(ch)) {
          charMatches++;
        }
      }
      score = cleanTargetHanzi.length > 0 ? Math.round((charMatches / cleanTargetHanzi.length) * 100) : 0;
    } else {
      // Compare stripped Pinyin
      const targetPy = stripPinyinTones(sourcePinyin).split(' ');
      const userPy = stripPinyinTones(trimmedUser).split(' ');
      let pyMatches = 0;
      for (const t of targetPy) {
        if (t && userPy.includes(t)) pyMatches++;
      }
      score = targetPy.length > 0 ? Math.round((pyMatches / targetPy.length) * 90) : 0;
    }

    score = Math.min(96, Math.max(15, score));

    const matchedKw: string[] = [];
    const missedKw: { word: string; pinyin?: string; meaning: string }[] = [];
    for (const kw of keyWords) {
      if (
        cleanUserHanzi.includes(kw.hanzi) ||
        stripPinyinTones(trimmedUser).includes(stripPinyinTones(kw.pinyin))
      ) {
        matchedKw.push(`${kw.hanzi} (${kw.pinyin})`);
      } else {
        missedKw.push({ word: kw.hanzi, pinyin: kw.pinyin, meaning: kw.meaning });
      }
    }

    if (score >= 82) {
      return {
        score,
        verdict: 'excellent',
        verdictLabel: `Phản xạ rất tốt (${score}%)`,
        feedback: hasHanzi
          ? 'Câu tiếng Trung của bạn rất chuẩn xác và đúng cấu trúc ngữ pháp!'
          : 'Phiên âm Pinyin của bạn rất chuẩn! Hãy tập gõ chữ Hán tương ứng để nhớ mặt chữ tốt hơn nhé.',
        standardTranslation: sourceHanzi,
        standardPinyin: sourcePinyin,
        betterAlternative: sourceHanzi,
        matchedKeywords: matchedKw,
        missedKeywords: missedKw,
      };
    } else if (score >= 55) {
      return {
        score,
        verdict: 'good',
        verdictLabel: `Khá chuẩn (${score}%)`,
        feedback:
          missedKw.length > 0
            ? `Bạn đã dùng đúng nhiều từ vựng, hãy chú ý thêm các từ: ${missedKw
                .map((m) => `${m.word} (${m.pinyin} - ${m.meaning})`)
                .join(', ')}.`
            : 'Bạn đã diễn đạt được ý chính bằng tiếng Trung. Hãy xem câu mẫu để hoàn thiện trật tự từ nhé!',
        standardTranslation: sourceHanzi,
        standardPinyin: sourcePinyin,
        betterAlternative: sourceHanzi,
        matchedKeywords: matchedKw,
        missedKeywords: missedKw,
      };
    } else {
      return {
        score,
        verdict: 'partial',
        verdictLabel: `Cần luyện thêm (${score}%)`,
        feedback: 'Hãy tham khảo đáp án chữ Hán và Pinyin chuẩn bên dưới, nghe lại phát âm và thử gõ lại câu này nhé!',
        standardTranslation: sourceHanzi,
        standardPinyin: sourcePinyin,
        betterAlternative: sourceHanzi,
        matchedKeywords: matchedKw,
        missedKeywords: missedKw,
      };
    }
  }
}
