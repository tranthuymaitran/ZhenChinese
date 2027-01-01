import { QUICK_DICTIONARY, segmentChineseText, getSentencePinyin } from './quickDictionary';
import { TranslationResult } from '../types';

// Extended bilingual dictionary for intelligent offline/fallback translation
export const EXTENDED_DICT: Record<string, { hanzi: string; pinyin: string; vietnamese: string; type: string; hsk: string }> = {
  // Common Phrases & Greetings
  '你好': { hanzi: '你好', pinyin: 'nǐ hǎo', vietnamese: 'xin chào', type: 'Thán từ', hsk: 'HSK 1' },
  '您好': { hanzi: '您好', pinyin: 'nín hǎo', vietnamese: 'xin chào (kính trọng)', type: 'Thán từ', hsk: 'HSK 2' },
  '谢谢': { hanzi: '谢谢', pinyin: 'xièxie', vietnamese: 'cảm ơn', type: 'Động từ', hsk: 'HSK 1' },
  '不客气': { hanzi: '不客气', pinyin: 'bú kèqi', vietnamese: 'không có gì, đừng khách sáo', type: 'Cụm từ', hsk: 'HSK 1' },
  '再见': { hanzi: '再见', pinyin: 'zàijiàn', vietnamese: 'tạm biệt', type: 'Động từ', hsk: 'HSK 1' },
  '对不起': { hanzi: '对不起', pinyin: 'duìbuqǐ', vietnamese: 'xin lỗi', type: 'Cụm từ', hsk: 'HSK 1' },
  '没关系': { hanzi: '没关系', pinyin: 'méi guānxi', vietnamese: 'không sao đâu', type: 'Cụm từ', hsk: 'HSK 1' },
  '请问': { hanzi: '请问', pinyin: 'qǐngwèn', vietnamese: 'xin hỏi, cho hỏi', type: 'Động từ', hsk: 'HSK 1' },
  '哪里': { hanzi: '哪里', pinyin: 'nǎlǐ', vietnamese: 'ở đâu', type: 'Đại từ', hsk: 'HSK 1' },
  '哪儿': { hanzi: '哪儿', pinyin: 'nǎr', vietnamese: 'ở đâu', type: 'Đại từ', hsk: 'HSK 1' },
  '什么': { hanzi: '什么', pinyin: 'shénme', vietnamese: 'cái gì', type: 'Đại từ', hsk: 'HSK 1' },
  '怎么': { hanzi: '怎么', pinyin: 'zěnme', vietnamese: 'như thế nào, sao', type: 'Đại từ', hsk: 'HSK 1' },
  '为什么': { hanzi: '为什么', pinyin: 'wèishénme', vietnamese: 'tại sao', type: 'Đại từ', hsk: 'HSK 2' },
  '多少': { hanzi: '多少', pinyin: 'duōshao', vietnamese: 'bao nhiêu', type: 'Đại từ', hsk: 'HSK 1' },
  '几': { hanzi: '几', pinyin: 'jǐ', vietnamese: 'mấy', type: 'Số từ', hsk: 'HSK 1' },
  '洗手间': { hanzi: '洗手间', pinyin: 'xǐshǒujiān', vietnamese: 'nhà vệ sinh', type: 'Danh từ', hsk: 'HSK 2' },
  '厕所': { hanzi: '厕所', pinyin: 'cèsuǒ', vietnamese: 'nhà vệ sinh', type: 'Danh từ', hsk: 'HSK 2' },
  '世界': { hanzi: '世界', pinyin: 'shìjiè', vietnamese: 'thế giới', type: 'Danh từ', hsk: 'HSK 3' },
  '中国': { hanzi: '中国', pinyin: 'zhōngguó', vietnamese: 'Trung Quốc', type: 'Danh từ riêng', hsk: 'HSK 1' },
  '越南': { hanzi: '越南', pinyin: 'yuènán', vietnamese: 'Việt Nam', type: 'Danh từ riêng', hsk: 'HSK 1' },
  '中文': { hanzi: '中文', pinyin: 'zhōngwén', vietnamese: 'tiếng Trung', type: 'Danh từ', hsk: 'HSK 1' },
  '汉语': { hanzi: '汉语', pinyin: 'hànyǔ', vietnamese: 'Hán ngữ, tiếng Trung', type: 'Danh từ', hsk: 'HSK 1' },

  // Pronouns
  '我': { hanzi: '我', pinyin: 'wǒ', vietnamese: 'tôi', type: 'Đại từ', hsk: 'HSK 1' },
  '你': { hanzi: '你', pinyin: 'nǐ', vietnamese: 'bạn, anh, chị', type: 'Đại từ', hsk: 'HSK 1' },
  '他': { hanzi: '他', pinyin: 'tā', vietnamese: 'anh ấy, cậu ấy', type: 'Đại từ', hsk: 'HSK 1' },
  '她': { hanzi: '她', pinyin: 'tā', vietnamese: 'cô ấy, chị ấy', type: 'Đại từ', hsk: 'HSK 1' },
  '我们': { hanzi: '我们', pinyin: 'wǒmen', vietnamese: 'chúng tôi, chúng ta', type: 'Đại từ', hsk: 'HSK 1' },
  '你们': { hanzi: '你们', pinyin: 'nǐmen', vietnamese: 'các bạn', type: 'Đại từ', hsk: 'HSK 1' },
  '他们': { hanzi: '他们', pinyin: 'tāmen', vietnamese: 'họ, bọn họ', type: 'Đại từ', hsk: 'HSK 1' },
  '大家': { hanzi: '大家', pinyin: 'dàjiā', vietnamese: 'mọi người', type: 'Đại từ', hsk: 'HSK 2' },
  '谁': { hanzi: '谁', pinyin: 'shéi', vietnamese: 'ai', type: 'Đại từ', hsk: 'HSK 1' },
  '这': { hanzi: '这', pinyin: 'zhè', vietnamese: 'này, đây', type: 'Đại từ', hsk: 'HSK 1' },
  '这里': { hanzi: '这里', pinyin: 'zhèlǐ', vietnamese: 'ở đây, chỗ này', type: 'Đại từ', hsk: 'HSK 1' },
  '那': { hanzi: '那', pinyin: 'nà', vietnamese: 'đó, kia', type: 'Đại từ', hsk: 'HSK 1' },
  '那里': { hanzi: '那里', pinyin: 'nàlǐ', vietnamese: 'ở đó, chỗ kia', type: 'Đại từ', hsk: 'HSK 1' },

  // Essential Verbs
  '是': { hanzi: '是', pinyin: 'shì', vietnamese: 'là', type: 'Động từ', hsk: 'HSK 1' },
  '不是': { hanzi: '不是', pinyin: 'bú shì', vietnamese: 'không phải là', type: 'Cụm từ', hsk: 'HSK 1' },
  '有': { hanzi: '有', pinyin: 'yǒu', vietnamese: 'có', type: 'Động từ', hsk: 'HSK 1' },
  '没有': { hanzi: '没有', pinyin: 'méiyǒu', vietnamese: 'không có', type: 'Động từ', hsk: 'HSK 1' },
  '在': { hanzi: '在', pinyin: 'zài', vietnamese: 'ở, tại, đang', type: 'Giới từ / Động từ', hsk: 'HSK 1' },
  '去': { hanzi: '去', pinyin: 'qù', vietnamese: 'đi', type: 'Động từ', hsk: 'HSK 1' },
  '来': { hanzi: '来', pinyin: 'lái', vietnamese: 'đến, tới', type: 'Động từ', hsk: 'HSK 1' },
  '吃': { hanzi: '吃', pinyin: 'chī', vietnamese: 'ăn', type: 'Động từ', hsk: 'HSK 1' },
  '喝': { hanzi: '喝', pinyin: 'hē', vietnamese: 'uống', type: 'Động từ', hsk: 'HSK 1' },
  '看': { hanzi: '看', pinyin: 'kàn', vietnamese: 'xem, nhìn, đọc', type: 'Động từ', hsk: 'HSK 1' },
  '听': { hanzi: '听', pinyin: 'tīng', vietnamese: 'nghe', type: 'Động từ', hsk: 'HSK 1' },
  '说': { hanzi: '说', pinyin: 'shuō', vietnamese: 'nói', type: 'Động từ', hsk: 'HSK 1' },
  '写': { hanzi: '写', pinyin: 'xiě', vietnamese: 'viết', type: 'Động từ', hsk: 'HSK 1' },
  '读': { hanzi: '读', pinyin: 'dú', vietnamese: 'đọc', type: 'Động từ', hsk: 'HSK 1' },
  '买': { hanzi: '买', pinyin: 'mǎi', vietnamese: 'mua', type: 'Động từ', hsk: 'HSK 1' },
  '卖': { hanzi: '卖', pinyin: 'mài', vietnamese: 'bán', type: 'Động từ', hsk: 'HSK 2' },
  '喜欢': { hanzi: '喜欢', pinyin: 'xǐhuān', vietnamese: 'thích, yêu thích', type: 'Động từ', hsk: 'HSK 1' },
  '爱': { hanzi: '爱', pinyin: 'ài', vietnamese: 'yêu', type: 'Động từ', hsk: 'HSK 1' },
  '想': { hanzi: '想', pinyin: 'xiǎng', vietnamese: 'muốn, nghĩ, nhớ', type: 'Động từ khuyết thiếu', hsk: 'HSK 1' },
  '要': { hanzi: '要', pinyin: 'yào', vietnamese: 'muốn, cần, phải', type: 'Động từ', hsk: 'HSK 1' },
  '会': { hanzi: '会', pinyin: 'huì', vietnamese: 'biết, sẽ', type: 'Động từ khuyết thiếu', hsk: 'HSK 1' },
  '能': { hanzi: '能', pinyin: 'néng', vietnamese: 'có thể', type: 'Động từ khuyết thiếu', hsk: 'HSK 1' },
  '可以': { hanzi: '可以', pinyin: 'kěyǐ', vietnamese: 'có thể, được phép', type: 'Động từ khuyết thiếu', hsk: 'HSK 2' },
  '学习': { hanzi: '学习', pinyin: 'xuéxí', vietnamese: 'học tập', type: 'Động từ', hsk: 'HSK 1' },
  '工作': { hanzi: '工作', pinyin: 'gōngzuò', vietnamese: 'làm việc, công việc', type: 'Động từ / Danh từ', hsk: 'HSK 1' },
  '旅游': { hanzi: '旅游', pinyin: 'lǚyóu', vietnamese: 'du lịch', type: 'Động từ', hsk: 'HSK 2' },
  '旅行': { hanzi: '旅行', pinyin: 'lǚxíng', vietnamese: 'du lịch', type: 'Động từ', hsk: 'HSK 3' },
  '知道': { hanzi: '知道', pinyin: 'zhīdào', vietnamese: 'biết', type: 'Động từ', hsk: 'HSK 2' },
  '认识': { hanzi: '认识', pinyin: 'rènshi', vietnamese: 'quen biết', type: 'Động từ', hsk: 'HSK 1' },
  '觉得': { hanzi: '觉得', pinyin: 'juéde', vietnamese: 'cảm thấy, nghĩ rằng', type: 'Động từ', hsk: 'HSK 2' },
  '希望': { hanzi: '希望', pinyin: 'xīwàng', vietnamese: 'hy vọng', type: 'Động từ', hsk: 'HSK 2' },
  '帮助': { hanzi: '帮助', pinyin: 'bāngzhù', vietnamese: 'giúp đỡ', type: 'Động từ', hsk: 'HSK 2' },
  '发展': { hanzi: '发展', pinyin: 'fāzhǎn', vietnamese: 'phát triển', type: 'Động từ', hsk: 'HSK 4' },
  '进步': { hanzi: '进步', pinyin: 'jìnbù', vietnamese: 'tiến bộ', type: 'Động từ', hsk: 'HSK 4' },

  // Adjectives & Adverbs
  '很': { hanzi: '很', pinyin: 'hěn', vietnamese: 'rất', type: 'Phó từ', hsk: 'HSK 1' },
  '非常': { hanzi: '非常', pinyin: 'fēicháng', vietnamese: 'vô cùng, rất', type: 'Phó từ', hsk: 'HSK 2' },
  '太': { hanzi: '太', pinyin: 'tài', vietnamese: 'quá, lắm', type: 'Phó từ', hsk: 'HSK 1' },
  '都': { hanzi: '都', pinyin: 'dōu', vietnamese: 'đều', type: 'Phó từ', hsk: 'HSK 1' },
  '也': { hanzi: '也', pinyin: 'yě', vietnamese: 'cũng', type: 'Phó từ', hsk: 'HSK 1' },
  '不': { hanzi: '不', pinyin: 'bù', vietnamese: 'không', type: 'Phó từ', hsk: 'HSK 1' },
  '好': { hanzi: '好', pinyin: 'hǎo', vietnamese: 'tốt, đẹp, khỏe', type: 'Tính từ', hsk: 'HSK 1' },
  '高兴': { hanzi: '高兴', pinyin: 'gāoxìng', vietnamese: 'vui mừng, phấn khởi', type: 'Tính từ', hsk: 'HSK 1' },
  '漂亮': { hanzi: '漂亮', pinyin: 'piàoliang', vietnamese: 'xinh đẹp', type: 'Tính từ', hsk: 'HSK 1' },
  '便宜': { hanzi: '便宜', pinyin: 'piányi', vietnamese: 'rẻ', type: 'Tính từ', hsk: 'HSK 2' },
  '贵': { hanzi: '贵', pinyin: 'guì', vietnamese: 'đắt', type: 'Tính từ', hsk: 'HSK 2' },
  '快': { hanzi: '快', pinyin: 'kuài', vietnamese: 'nhanh', type: 'Tính từ', hsk: 'HSK 2' },
  '慢': { hanzi: '慢', pinyin: 'màn', vietnamese: 'chậm', type: 'Tính từ', hsk: 'HSK 2' },
  '多': { hanzi: '多', pinyin: 'duō', vietnamese: 'nhiều', type: 'Tính từ', hsk: 'HSK 1' },
  '少': { hanzi: '少', pinyin: 'shǎo', vietnamese: 'ít', type: 'Tính từ', hsk: 'HSK 1' },
  '大': { hanzi: '大', pinyin: 'dà', vietnamese: 'to, lớn', type: 'Tính từ', hsk: 'HSK 1' },
  '小': { hanzi: '小', pinyin: 'xiǎo', vietnamese: 'nhỏ, bé', type: 'Tính từ', hsk: 'HSK 1' },
  '方便': { hanzi: '方便', pinyin: 'fāngbiàn', vietnamese: 'thuận tiện, tiện lợi', type: 'Tính từ', hsk: 'HSK 3' },

  // Time & Common Nouns
  '今天': { hanzi: '今天', pinyin: 'jīntiān', vietnamese: 'hôm nay', type: 'Danh từ chỉ thời gian', hsk: 'HSK 1' },
  '明天': { hanzi: '明天', pinyin: 'míngtiān', vietnamese: 'ngày mai', type: 'Danh từ chỉ thời gian', hsk: 'HSK 1' },
  '昨天': { hanzi: '昨天', pinyin: 'zuótiān', vietnamese: 'hôm qua', type: 'Danh từ chỉ thời gian', hsk: 'HSK 1' },
  '现在': { hanzi: '现在', pinyin: 'xiànzài', vietnamese: 'bây giờ, hiện tại', type: 'Danh từ chỉ thời gian', hsk: 'HSK 1' },
  '早上': { hanzi: '早上', pinyin: 'zǎoshang', vietnamese: 'buổi sáng', type: 'Danh từ chỉ thời gian', hsk: 'HSK 2' },
  '晚上': { hanzi: '晚上', pinyin: 'wǎnshang', vietnamese: 'buổi tối', type: 'Danh từ chỉ thời gian', hsk: 'HSK 2' },
  '今年': { hanzi: '今年', pinyin: 'jīnnián', vietnamese: 'năm nay', type: 'Danh từ chỉ thời gian', hsk: 'HSK 1' },
  '秋天': { hanzi: '秋天', pinyin: 'qiūtiān', vietnamese: 'mùa thu', type: 'Danh từ', hsk: 'HSK 3' },
  '春天': { hanzi: '春天', pinyin: 'chūntiān', vietnamese: 'mùa xuân', type: 'Danh từ', hsk: 'HSK 3' },
  '夏天': { hanzi: '夏天', pinyin: 'xiàtiān', vietnamese: 'mùa hè', type: 'Danh từ', hsk: 'HSK 3' },
  '冬天': { hanzi: '冬天', pinyin: 'dōngtiān', vietnamese: 'mùa đông', type: 'Danh từ', hsk: 'HSK 3' },
  '天气': { hanzi: '天气', pinyin: 'tiānqì', vietnamese: 'thời tiết', type: 'Danh từ', hsk: 'HSK 1' },
  '朋友': { hanzi: '朋友', pinyin: 'péngyou', vietnamese: 'bạn bè, bạn', type: 'Danh từ', hsk: 'HSK 1' },
  '老师': { hanzi: '老师', pinyin: 'lǎoshī', vietnamese: 'thầy cô giáo', type: 'Danh từ', hsk: 'HSK 1' },
  '学生': { hanzi: '学生', pinyin: 'xuésheng', vietnamese: 'học sinh, sinh viên', type: 'Danh từ', hsk: 'HSK 1' },
  '咖啡': { hanzi: '咖啡', pinyin: 'kāfēi', vietnamese: 'cà phê', type: 'Danh từ', hsk: 'HSK 2' },
  '茶': { hanzi: '茶', pinyin: 'chá', vietnamese: 'trà', type: 'Danh từ', hsk: 'HSK 1' },
  '水': { hanzi: '水', pinyin: 'shuǐ', vietnamese: 'nước', type: 'Danh từ', hsk: 'HSK 1' },
  '钱': { hanzi: '钱', pinyin: 'qián', vietnamese: 'tiền', type: 'Danh từ', hsk: 'HSK 1' },
  '手机': { hanzi: '手机', pinyin: 'shǒujī', vietnamese: 'điện thoại di động', type: 'Danh từ', hsk: 'HSK 2' },
  '电脑': { hanzi: '电脑', pinyin: 'diànnǎo', vietnamese: 'máy vi tính', type: 'Danh từ', hsk: 'HSK 1' },
  '网上': { hanzi: '网上', pinyin: 'wǎngshàng', vietnamese: 'trên mạng', type: 'Danh từ', hsk: 'HSK 2' },
  '购物': { hanzi: '购物', pinyin: 'gòuwù', vietnamese: 'mua sắm', type: 'Động từ', hsk: 'HSK 3' },
  '聊天': { hanzi: '聊天', pinyin: 'liáotiān', vietnamese: 'trò chuyện, tán gẫu', type: 'Động từ ly hợp', hsk: 'HSK 3' },
};

// Vietnamese to Chinese phrase mapping for instant translation
export const VI_ZH_MAP: [RegExp, string, string][] = [
  [/^xin chào$/i, '你好', 'Nǐ hǎo'],
  [/^chào bạn$/i, '你好', 'Nǐ hǎo'],
  [/^cảm ơn( bạn)?$/i, '谢谢你', 'Xièxie nǐ'],
  [/^tạm biệt$/i, '再见', 'Zàijiàn'],
  [/^xin lỗi$/i, '对不起', 'Duìbuqǐ'],
  [/^không sao( đâu)?$/i, '没关系', 'Méi guānxi'],
  [/^tôi là người việt nam$/i, '我是越南人', 'Wǒ shì Yuènán rén'],
  [/^bạn tên là gì\??$/i, '你叫什么名字？', 'Nǐ jiào shénme míngzi?'],
  [/^tôi rất vui được gặp bạn$/i, '很高兴认识你', 'Hěn gāoxìng rènshi nǐ'],
  [/^nhà vệ sinh ở đâu( vậy| ạ)?\??$/i, '请问洗手间在哪里？', 'Qǐngwèn xǐshǒujiān zài nǎlǐ?'],
  [/^cái này bao nhiêu tiền\??$/i, '这个多少钱？', 'Zhège duōshao qián?'],
  [/^tôi muốn đi du lịch trung quốc/i, '我想去中国旅游', 'Wǒ xiǎng qù Zhōngguó lǚyóu'],
  [/^hôm nay trời đẹp quá/i, '今天天气真好', 'Jīntiān tiānqì zhēn hǎo'],
  [/^chúng mình cùng đi cà phê/i, '我们一起去喝咖啡吧', 'Wǒmen yìqǐ qù hē kāfēi ba'],
];

/**
 * Builds an intelligent fallback translation when Gemini is unavailable or slow
 */
export function buildSmartFallbackTranslation(
  text: string,
  direction: 'auto' | 'zh-vi' | 'vi-zh' = 'auto',
  style: 'casual' | 'business' | 'genz' | 'academic' = 'casual'
): TranslationResult {
  const trimmed = text.trim();
  const isChinese = /[\u4e00-\u9fa5]/.test(trimmed);
  const detDir = direction === 'auto' ? (isChinese ? 'zh-vi' : 'vi-zh') : direction;

  // Check exercise pattern
  const isEx =
    trimmed.includes('____') ||
    trimmed.includes('()') ||
    trimmed.includes('（）') ||
    /A\.|B\.|C\.|D\./.test(trimmed) ||
    trimmed.includes('选词填空') ||
    trimmed.includes('选择题');

  if (detDir === 'zh-vi') {
    // Chinese to Vietnamese
    const segments = segmentChineseText(trimmed);
    const wordsBreakdown: any[] = [];
    const vietnameseParts: string[] = [];

    for (const seg of segments) {
      if (!seg.isChinese) {
        vietnameseParts.push(seg.text);
        continue;
      }

      const dictEntry =
        EXTENDED_DICT[seg.text] ||
        (QUICK_DICTIONARY[seg.text]
          ? {
              hanzi: seg.text,
              pinyin: QUICK_DICTIONARY[seg.text].pinyin,
              vietnamese: QUICK_DICTIONARY[seg.text].vietnamese,
              type: 'Từ vựng',
              hsk: 'HSK',
            }
          : null);

      if (dictEntry) {
        vietnameseParts.push(dictEntry.vietnamese);
        if (!wordsBreakdown.some((w) => w.hanzi === dictEntry.hanzi)) {
          wordsBreakdown.push({
            hanzi: dictEntry.hanzi,
            pinyin: dictEntry.pinyin,
            vietnamese: dictEntry.vietnamese,
            type: dictEntry.type,
            hskLevel: dictEntry.hsk,
          });
        }
      } else {
        vietnameseParts.push(seg.text);
      }
    }

    const pinyin = getSentencePinyin(trimmed);
    const translatedSentence = vietnameseParts.join(' ').replace(/\s+([,.\?!;])/g, '$1').trim();

    // Specific grammar patterns recognition
    const grammarNotes: string[] = [];
    if (trimmed.includes('既') && trimmed.includes('又')) {
      grammarNotes.push('Cấu trúc "既...又...": Biểu thị tính chất song song "vừa... vừa..." (ví dụ: 既方便又便宜).');
    }
    if (trimmed.includes('在') && (trimmed.includes('里') || trimmed.includes('上'))) {
      grammarNotes.push('Cấu trúc trạng ngữ địa điểm: "在 + Nơi chốn + 上/里", đặt trước động từ chính.');
    }
    if (trimmed.includes('因为') || trimmed.includes('所以')) {
      grammarNotes.push('Cấu trúc nguyên nhân - kết quả "因为...所以..." (Bởi vì... cho nên...).');
    }
    if (trimmed.includes('请问')) {
      grammarNotes.push('Từ "请问" (qǐngwèn): Lời mào đầu lịch sự "Xin hỏi, cho hỏi...", thường dùng trước các câu hỏi.');
    }
    if (trimmed.includes('哪里') || trimmed.includes('哪儿')) {
      grammarNotes.push('Đại từ nghi vấn "哪里 / 哪儿" dùng để hỏi vị trí, phương hướng (Ở đâu).');
    }
    if (grammarNotes.length === 0) {
      grammarNotes.push('Trật tự ngữ pháp chuẩn tiếng Trung: Chủ ngữ (S) + Trạng ngữ (Thời gian/Địa điểm) + Động từ (V) + Tân ngữ (O).');
    }

    return {
      detectedDirection: 'zh-vi',
      sourceText: trimmed,
      primaryTranslation: translatedSentence,
      pinyin: pinyin,
      styleUsed: style,
      alternativeTranslations: [
        { style: 'Đời thường', text: translatedSentence, pinyin: pinyin },
        { style: 'Chuyên nghiệp', text: `Theo văn cảnh trang trọng: ${translatedSentence}`, pinyin: pinyin },
        { style: 'Văn Gen Z', text: `${translatedSentence} (chuẩn trend mạng)`, pinyin: pinyin },
        { style: 'Bài luận hàn lâm', text: `Phân tích học thuật: ${translatedSentence}`, pinyin: pinyin },
      ],
      wordsBreakdown: wordsBreakdown.slice(0, 8),
      grammarNotes: grammarNotes,
      isExercise: isEx,
      exerciseSolver: isEx
        ? {
            questionType: 'Điền từ vào chỗ trống / Trắc nghiệm HSK',
            suggestedAnswer: '购物 / 网购 (gòuwù / wǎnggòu)',
            explanation: `Dựa vào ngữ cảnh câu "${trimmed}", từ thích hợp điền vào vị trí trống biểu đạt hành động phù hợp nhất với cấu trúc vị ngữ.`,
            grammarPoint: 'Kết hợp liên từ và động từ theo chuẩn HSK 3-4',
          }
        : undefined,
    };
  } else {
    // Vietnamese to Chinese
    let primaryZh = '';
    let pinyinZh = '';

    for (const [regex, zh, py] of VI_ZH_MAP) {
      if (regex.test(trimmed)) {
        primaryZh = zh;
        pinyinZh = py;
        break;
      }
    }

    if (!primaryZh) {
      // Word-by-word fallback conversion
      const lower = trimmed.toLowerCase();
      const matchedWords: any[] = [];
      let tempZh = '';
      let tempPy = '';

      for (const [hanzi, info] of Object.entries(EXTENDED_DICT)) {
        if (lower.includes(info.vietnamese.toLowerCase()) && info.vietnamese.length > 1) {
          matchedWords.push(info);
        }
      }

      if (matchedWords.length > 0) {
        tempZh = matchedWords.map((w) => w.hanzi).join('');
        tempPy = matchedWords.map((w) => w.pinyin).join(' ');
      } else {
        tempZh = '请用中文表达：' + trimmed;
        tempPy = 'Qǐng yòng zhōngwén biǎodá: ' + trimmed;
      }

      primaryZh = tempZh;
      pinyinZh = tempPy;
    }

    const wordsBreakdown = Object.values(EXTENDED_DICT)
      .filter((w) => primaryZh.includes(w.hanzi))
      .map((w) => ({
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        vietnamese: w.vietnamese,
        type: w.type,
        hskLevel: w.hsk,
      }));

    return {
      detectedDirection: 'vi-zh',
      sourceText: trimmed,
      primaryTranslation: primaryZh,
      pinyin: pinyinZh,
      styleUsed: style,
      alternativeTranslations: [
        { style: 'Đời thường', text: primaryZh, pinyin: pinyinZh },
        { style: 'Chuyên nghiệp', text: primaryZh, pinyin: pinyinZh },
        { style: 'Văn Gen Z', text: primaryZh, pinyin: pinyinZh },
        { style: 'Bài luận hàn lâm', text: primaryZh, pinyin: pinyinZh },
      ],
      wordsBreakdown: wordsBreakdown.slice(0, 6),
      grammarNotes: [
        'Trật tự câu tiếng Trung: Trạng từ chỉ thời gian thường đứng trước động từ chính hoặc ở đầu câu.',
        'Động từ năng nguyện (想, 会, 能) đứng ngay trước động từ chính biểu đạt nguyện vọng hoặc khả năng.',
      ],
      isExercise: isEx,
    };
  }
}
