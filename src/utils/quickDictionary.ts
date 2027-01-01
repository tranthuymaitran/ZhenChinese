export interface QuickWordInfo {
  hanzi: string;
  pinyin: string;
  vietnamese: string;
}

export const QUICK_DICTIONARY: Record<string, QuickWordInfo> = {
  // Common vocabulary from daily challenges & news
  '现在': { hanzi: '现在', pinyin: 'xiànzài', vietnamese: 'Hiện tại, bây giờ' },
  '很多': { hanzi: '很多', pinyin: 'hěnduō', vietnamese: 'Rất nhiều' },
  '人': { hanzi: '人', pinyin: 'rén', vietnamese: 'Người' },
  '喜欢': { hanzi: '喜欢', pinyin: 'xǐhuān', vietnamese: 'Thích, yêu thích' },
  '在': { hanzi: '在', pinyin: 'zài', vietnamese: 'Ở, tại, trên' },
  '网上': { hanzi: '网上', pinyin: 'wǎngshàng', vietnamese: 'Trên mạng, trực tuyến' },
  '購物': { hanzi: '購物', pinyin: 'gòuwù', vietnamese: 'Mua sắm' },
  '购物': { hanzi: '购物', pinyin: 'gòuwù', vietnamese: 'Mua sắm' },
  '网购': { hanzi: '网购', pinyin: 'wǎnggòu', vietnamese: 'Mua sắm qua mạng' },
  '網購': { hanzi: '網購', pinyin: 'wǎnggòu', vietnamese: 'Mua sắm qua mạng' },
  '因为': { hanzi: '因为', pinyin: 'yīnwèi', vietnamese: 'Bởi vì, do' },
  '因為': { hanzi: '因為', pinyin: 'yīnwèi', vietnamese: 'Bởi vì, do' },
  '既': { hanzi: '既', pinyin: 'jì', vietnamese: 'Vừa (trong "vừa... vừa...")' },
  '方便': { hanzi: '方便', pinyin: 'fāngbiàn', vietnamese: 'Thuận tiện, tiện lợi' },
  '又': { hanzi: '又', pinyin: 'yòu', vietnamese: 'Lại, vừa' },
  '便宜': { hanzi: '便宜', pinyin: 'piányi', vietnamese: 'Rẻ, giá rẻ' },
  '国家': { hanzi: '国家', pinyin: 'guójiā', vietnamese: 'Quốc gia, đất nước' },
  '國家': { hanzi: '國家', pinyin: 'guójiā', vietnamese: 'Quốc gia, đất nước' },
  '正在': { hanzi: '正在', pinyin: 'zhèngzài', vietnamese: 'Đang (tiến hành)' },
  '大力': { hanzi: '大力', pinyin: 'dàlì', vietnamese: 'Nỗ lực lớn, đẩy mạnh' },
  '发展': { hanzi: '发展', pinyin: 'fāzhǎn', vietnamese: 'Phát triển' },
  '發展': { hanzi: '發展', pinyin: 'fāzhǎn', vietnamese: 'Phát triển' },
  '高新技术产业': { hanzi: '高新技术产业', pinyin: 'gāoxīnjìshù chǎnyè', vietnamese: 'Ngành công nghiệp công nghệ cao' },
  '这种': { hanzi: '这种', pinyin: 'zhèzhǒng', vietnamese: 'Loại này' },
  '這種': { hanzi: '這種', pinyin: 'zhèzhǒng', vietnamese: 'Loại này' },
  '模式': { hanzi: '模式', pinyin: 'móshì', vietnamese: 'Mô hình, phương thức' },
  '非常': { hanzi: '非常', pinyin: 'fēicháng', vietnamese: 'Rất, đặc biệt' },
  '成功': { hanzi: '成功', pinyin: 'chénggōng', vietnamese: 'Thành công' },
  '这是': { hanzi: '这是', pinyin: 'zhèshì', vietnamese: 'Đây là' },
  '這字': { hanzi: '這字', pinyin: 'zhèzì', vietnamese: 'Chữ này' },
  '一个': { hanzi: '一个', pinyin: 'yígè', vietnamese: 'Một cái, một' },
  '一個': { hanzi: '一個', pinyin: 'yígè', vietnamese: 'Một cái, một' },
  '巨大': { hanzi: '巨大', pinyin: 'jùdà', vietnamese: 'To lớn, khổng lồ' },
  '全面': { hanzi: '全面', pinyin: 'quánmiàn', vietnamese: 'Toàn diện' },
  '中国': { hanzi: '中国', pinyin: 'zhōngguó', vietnamese: 'Trung Quốc' },
  '中國': { hanzi: '中國', pinyin: 'zhōngguó', vietnamese: 'Trung Quốc' },
  '进步': { hanzi: '进步', pinyin: 'jìnbù', vietnamese: 'Tiến bộ' },
  '進步': { hanzi: '進步', pinyin: 'jìnbù', vietnamese: 'Tiến bộ' },
  '过去': { hanzi: '过去', pinyin: 'guòqù', vietnamese: 'Quá khứ, đã qua' },
  '過去': { hanzi: '過去', pinyin: 'guòqù', vietnamese: 'Quá khứ, đã qua' },
  '十年': { hanzi: '十年', pinyin: 'shínián', vietnamese: 'Mười năm' },
  '城市': { hanzi: '城市', pinyin: 'chéngshì', vietnamese: 'Thành phố, đô thị' },
  '经济': { hanzi: '经济', pinyin: 'jīngjì', vietnamese: 'Kinh tế' },
  '經濟': { hanzi: '經濟', pinyin: 'jīngjì', vietnamese: 'Kinh tế' },
  '飞速': { hanzi: '飞速', pinyin: 'fēisù', vietnamese: 'Thần tốc, nhanh chóng' },
  '飛速': { hanzi: '飛速', pinyin: 'fēisù', vietnamese: 'Thần tốc, nhanh chóng' },
  '高楼大厦': { hanzi: '高楼大厦', pinyin: 'gāolóu dàshà', vietnamese: 'Tòa nhà cao tầng' },
  '交通': { hanzi: '交通', pinyin: 'jiāotōng', vietnamese: 'Giao thông' },
  '网络': { hanzi: '网络', pinyin: 'wǎngluò', vietnamese: 'Mạng lưới, mạng' },
  '網路': { hanzi: '網路', pinyin: 'wǎnglù', vietnamese: 'Mạng lưới, internet' },
  '更加': { hanzi: '更加', pinyin: 'gèngjiā', vietnamese: 'Càng thêm, hơn nữa' },
  '便捷': { hanzi: '便捷', pinyin: 'biànjié', vietnamese: 'Tiện lợi, nhanh gọn' },
  '人们': { hanzi: '人们', pinyin: 'rénmen', vietnamese: 'Mọi người, con người' },
  '生活': { hanzi: '生活', pinyin: 'shēnghuó', vietnamese: 'Cuộc sống, sinh hoạt' },
  '水平': { hanzi: '水平', pinyin: 'shuǐpíng', vietnamese: 'Trình độ, mức độ' },
  '得到': { hanzi: '得到', pinyin: 'dédào', vietnamese: 'Đạt được, nhận được' },
  '极大': { hanzi: '极大', pinyin: 'jídà', vietnamese: 'Rất lớn, cực đại' },
  '提高': { hanzi: '提高', pinyin: 'tígāo', vietnamese: 'Nâng cao, cải thiện' },
  '展现': { hanzi: '展现', pinyin: 'zhǎnxiàn', vietnamese: 'Thể hiện, bộc lộ' },
  '现代化': { hanzi: '现代化', pinyin: 'xiàndàihuà', vietnamese: 'Hiện đại hóa' },
  '生机': { hanzi: '生机', pinyin: 'shēngjī', vietnamese: 'Sức sống, sinh khí' },
  '新华社': { hanzi: '新华社', pinyin: 'xīnhuáshè', vietnamese: 'Hãng thông tấn Tân Hoa Xã' },
  '北京': { hanzi: '北京', pinyin: 'běijīng', vietnamese: 'Bắc Kinh' },
  '报道': { hanzi: '报道', pinyin: 'bàodào', vietnamese: 'Đưa tin, báo cáo' },
  '報導': { hanzi: '報導', pinyin: 'bàodào', vietnamese: 'Đưa tin, báo cáo' },
  '推动': { hanzi: '推动', pinyin: 'tuīdòng', vietnamese: 'Thúc đẩy, đẩy mạnh' },
  '推動': { hanzi: '推動', pinyin: 'tuīdòng', vietnamese: 'Thúc đẩy, đẩy mạnh' },
  '绿色': { hanzi: '绿色', pinyin: 'lǜsè', vietnamese: 'Xanh, sinh thái' },
  '綠色': { hanzi: '綠色', pinyin: 'lǜsè', vietnamese: 'Xanh, sinh thái' },
  '低碳': { hanzi: '低碳', pinyin: 'dītàn', vietnamese: 'Carbon thấp' },
  '转型': { hanzi: '转型', pinyin: 'zhuǎnxíng', vietnamese: 'Chuyển đổi mô hình' },
  '轉型': { hanzi: '轉型', pinyin: 'zhuǎnxíng', vietnamese: 'Chuyển đổi mô hình' },
  '科技': { hanzi: '科技', pinyin: 'kējì', vietnamese: 'Khoa học công nghệ' },
  '创新': { hanzi: '创新', pinyin: 'chuàngxīn', vietnamese: 'Đổi mới sáng tạo' },
  '創新': { hanzi: '創新', pinyin: 'chuàngxīn', vietnamese: 'Đổi mới sáng tạo' },
  '合作': { hanzi: '合作', pinyin: 'hézuò', vietnamese: 'Hợp tác' },
  '智库': { hanzi: '智库', pinyin: 'zhìkù', vietnamese: 'Ngân hàng bộ não (Think tank)' },
  '论坛': { hanzi: '论坛', pinyin: 'lúntán', vietnamese: 'Diễn đàn' },
  '論壇': { hanzi: '論壇', pinyin: 'lúntán', vietnamese: 'Diễn đàn' },
  '全球': { hanzi: '全球', pinyin: 'quánqiú', vietnamese: 'Toàn cầu' },
  '治理': { hanzi: '治理', pinyin: 'zhìlǐ', vietnamese: 'Quản trị, điều hành' },
  '坚持': { hanzi: '坚持', pinyin: 'jiānchí', vietnamese: 'Kiên trì, kiên định' },
  '堅持': { hanzi: '堅持', pinyin: 'jiānchí', vietnamese: 'Kiên trì, kiên định' },
  '高质量': { hanzi: '高质量', pinyin: 'gāozhìliàng', vietnamese: 'Chất lượng cao' },
  '高品質': { hanzi: '高品質', pinyin: 'gāopǐnzhì', vietnamese: 'Chất lượng cao' },
  '不断': { hanzi: '不断', pinyin: 'búduàn', vietnamese: 'Không ngừng' },
  '不斷': { hanzi: '不斷', pinyin: 'búduàn', vietnamese: 'Không ngừng' },
  '扩大': { hanzi: '扩大', pinyin: 'kuòdà', vietnamese: 'Mở rộng, gia tăng' },
  '擴大': { hanzi: '擴大', pinyin: 'kuòdà', vietnamese: 'Mở rộng, gia tăng' },
  '高水平': { hanzi: '高水平', pinyin: 'gāoshuǐpíng', vietnamese: 'Trình độ cao, cấp cao' },
  '对外': { hanzi: '对外', pinyin: 'duìwài', vietnamese: 'Đối ngoại, ra bên ngoài' },
  '對外': { hanzi: '對外', pinyin: 'duìwài', vietnamese: 'Đối ngoại, ra bên ngoài' },
  '开放': { hanzi: '开放', pinyin: 'kāifàng', vietnamese: 'Mở cửa, cởi mở' },
  '開放': { hanzi: '開放', pinyin: 'kāifàng', vietnamese: 'Mở cửa, cởi mở' },
  '人工智能': { hanzi: '人工智能', pinyin: 'réngōng zhìnéng', vietnamese: 'Trí tuệ nhân tạo (AI)' },
  '深刻': { hanzi: '深刻', pinyin: 'shēnkè', vietnamese: 'Sâu sắc' },
  '改变': { hanzi: '改变', pinyin: 'gǎibiàn', vietnamese: 'Thay đổi, biến đổi' },
  '改變': { hanzi: '改變', pinyin: 'gǎibiàn', vietnamese: 'Thay đổi, biến đổi' },
  '区域': { hanzi: '区域', pinyin: 'qūyù', vietnamese: 'Khu vực, vùng' },
  '區域': { hanzi: '區域', pinyin: 'qūyù', vietnamese: 'Khu vực, vùng' },
  '升级': { hanzi: '升级', pinyin: 'shēngjí', vietnamese: 'Nâng cấp' },
  '升級': { hanzi: '升級', pinyin: 'shēngjí', vietnamese: 'Nâng cấp' },
  '引擎': { hanzi: '引擎', pinyin: 'yǐnqíng', vietnamese: 'Động cơ, đầu tàu' },
  '學習': { hanzi: '學習', pinyin: 'xuéxí', vietnamese: 'Học tập' },
  '学习': { hanzi: '学习', pinyin: 'xuéxí', vietnamese: 'Học tập' },
  '学': { hanzi: '学', pinyin: 'xué', vietnamese: 'Học' },
  '學': { hanzi: '學', pinyin: 'xué', vietnamese: 'Học' },
  '商務': { hanzi: '商務', pinyin: 'shāngwù', vietnamese: 'Thương vụ, kinh doanh' },
  '商务': { hanzi: '商务', pinyin: 'shāngwù', vietnamese: 'Thương vụ, kinh doanh' },
  '蘋果': { hanzi: '蘋果', pinyin: 'píngguǒ', vietnamese: 'Táo, quả táo' },
  '苹果': { hanzi: '苹果', pinyin: 'píngguǒ', vietnamese: 'Táo, quả táo' },
  '旅行': { hanzi: '旅行', pinyin: 'lǚxíng', vietnamese: 'Du lịch, đi chơi' },
  '咖啡': { hanzi: '咖啡', pinyin: 'kāfēi', vietnamese: 'Cà phê' },
  '聊天': { hanzi: '聊天', pinyin: 'liáotiān', vietnamese: 'Trò chuyện, tán gẫu' },
  '今天': { hanzi: '今天', pinyin: 'jīntiān', vietnamese: 'Hôm nay' },
  '天气': { hanzi: '天气', pinyin: 'tiānqì', vietnamese: 'Thời tiết' },
  '天氣': { hanzi: '天氣', pinyin: 'tiānqì', vietnamese: 'Thời tiết' },
};

// Common character-by-character Pinyin and Sino-Vietnamese map for fallback
const CHAR_MAP: Record<string, { pinyin: string; hanViet: string }> = {
  '中': { pinyin: 'zhōng', hanViet: 'Trung' },
  '国': { pinyin: 'guó', hanViet: 'Quốc' },
  '國': { pinyin: 'guó', hanViet: 'Quốc' },
  '人': { pinyin: 'rén', hanViet: 'Nhân' },
  '大': { pinyin: 'dà', hanViet: 'Đại' },
  '小': { pinyin: 'xiǎo', hanViet: 'Tiểu' },
  '好': { pinyin: 'hǎo', hanViet: 'Hảo' },
  '学': { pinyin: 'xué', hanViet: 'Học' },
  '學': { pinyin: 'xué', hanViet: 'Học' },
  '生': { pinyin: 'shēng', hanViet: 'Sinh' },
  '日': { pinyin: 'rì', hanViet: 'Nhật' },
  '月': { pinyin: 'yuè', hanViet: 'Nguyệt' },
  '年': { pinyin: 'nián', hanViet: 'Niên' },
  '天': { pinyin: 'tiān', hanViet: 'Thiên' },
  '地': { pinyin: 'dì', hanViet: 'Địa' },
  '时': { pinyin: 'shí', hanViet: 'Thời' },
  '時': { pinyin: 'shí', hanViet: 'Thời' },
  '间': { pinyin: 'jiān', hanViet: 'Gian' },
  '間': { pinyin: 'jiān', hanViet: 'Gian' },
  '会': { pinyin: 'huì', hanViet: 'Hội' },
  '會': { pinyin: 'huì', hanViet: 'Hội' },
  '能': { pinyin: 'néng', hanViet: 'Năng' },
  '想': { pinyin: 'xiǎng', hanViet: 'Tưởng' },
  '要': { pinyin: 'yào', hanViet: 'Yếu' },
  '说': { pinyin: 'shuō', hanViet: 'Thuyết' },
  '說': { pinyin: 'shuō', hanViet: 'Thuyết' },
  '看': { pinyin: 'kàn', hanViet: 'Khán' },
  '听': { pinyin: 'tīng', hanViet: 'Thính' },
  '聽': { pinyin: 'tīng', hanViet: 'Thính' },
  '写': { pinyin: 'xiě', hanViet: 'Tả' },
  '寫': { pinyin: 'xiě', hanViet: 'Tả' },
  '读': { pinyin: 'dú', hanViet: 'Độc' },
  '讀': { pinyin: 'dú', hanViet: 'Độc' },
  '做': { pinyin: 'zuò', hanViet: 'Tố' },
  '作': { pinyin: 'zuò', hanViet: 'Tác' },
  '买': { pinyin: 'mǎi', hanViet: 'Mãi' },
  '買': { pinyin: 'mǎi', hanViet: 'Mãi' },
  '卖': { pinyin: 'mài', hanViet: 'Mại' },
  '賣': { pinyin: 'mài', hanViet: 'Mại' },
  '吃': { pinyin: 'chī', hanViet: 'Cật' },
  '喝': { pinyin: 'hē', hanViet: 'Hát' },
  '走': { pinyin: 'zǒu', hanViet: 'Tẩu' },
  '去': { pinyin: 'qù', hanViet: 'Khứ' },
  '来': { pinyin: 'lái', hanViet: 'Lai' },
  '來': { pinyin: 'lái', hanViet: 'Lai' },
  '回': { pinyin: 'huí', hanViet: 'Hồi' },
  '见': { pinyin: 'jiàn', hanViet: 'Kiến' },
  '見': { pinyin: 'jiàn', hanViet: 'Kiến' },
  '同': { pinyin: 'tóng', hanViet: 'Đồng' },
  '自': { pinyin: 'zì', hanViet: 'Tự' },
  '己': { pinyin: 'jǐ', hanViet: 'Kỷ' },
  '和': { pinyin: 'hé', hanViet: 'Hòa' },
  '与': { pinyin: 'yǔ', hanViet: 'Dữ' },
  '與': { pinyin: 'yǔ', hanViet: 'Dữ' },
  '发': { pinyin: 'fā', hanViet: 'Phát' },
  '發': { pinyin: 'fā', hanViet: 'Phát' },
  '展': { pinyin: 'zhǎn', hanViet: 'Triển' },
  '高': { pinyin: 'gāo', hanViet: 'Cao' },
  '新': { pinyin: 'xīn', hanViet: 'Tân' },
  '技': { pinyin: 'jì', hanViet: 'Kỹ' },
  '术': { pinyin: 'shù', hanViet: 'Thuật' },
  '術': { pinyin: 'shù', hanViet: 'Thuật' },
  '产': { pinyin: 'chǎn', hanViet: 'Sản' },
  '產': { pinyin: 'chǎn', hanViet: 'Sản' },
  '业': { pinyin: 'yè', hanViet: 'Nghiệp' },
  '業': { pinyin: 'yè', hanViet: 'Nghiệp' },
  '成': { pinyin: 'chéng', hanViet: 'Thành' },
  '功': { pinyin: 'gōng', hanViet: 'Công' },
  '现': { pinyin: 'xiàn', hanViet: 'Hiện' },
  '現': { pinyin: 'xiàn', hanViet: 'Hiện' },
  '代': { pinyin: 'dài', hanViet: 'Đại' },
  '化': { pinyin: 'huà', hanViet: 'Hóa' },
  '机': { pinyin: 'jī', hanViet: 'Cơ' },
  '機': { pinyin: 'jī', hanViet: 'Cơ' },
  '通': { pinyin: 'tōng', hanViet: 'Thông' },
  '商': { pinyin: 'shāng', hanViet: 'Thương' },
  '务': { pinyin: 'wù', hanViet: 'Vụ' },
  '務': { pinyin: 'wù', hanViet: 'Vụ' },
  '交': { pinyin: 'jiāo', hanViet: 'Giao' },
  '流': { pinyin: 'liú', hanViet: 'Lưu' },
  '试': { pinyin: 'shì', hanViet: 'Thí' },
  '試': { pinyin: 'shì', hanViet: 'Thí' },
  '题': { pinyin: 'tí', hanViet: 'Đề' },
  '題': { pinyin: 'tí', hanViet: 'Đề' },
  '答': { pinyin: 'dá', hanViet: 'Đáp' },
  '案': { pinyin: 'àn', hanViet: 'Án' },
  '家': { pinyin: 'jiā', hanViet: 'Gia' },
  '公': { pinyin: 'gōng', hanViet: 'Công' },
  '司': { pinyin: 'sī', hanViet: 'Tư' },
  '网': { pinyin: 'wǎng', hanViet: 'Võng' },
  '網': { pinyin: 'wǎng', hanViet: 'Võng' },
  '购': { pinyin: 'gòu', hanViet: 'Cấu' },
  '購': { pinyin: 'gòu', hanViet: 'Cấu' },
  '物': { pinyin: 'wù', hanViet: 'Vật' },
  '便': { pinyin: 'biàn', hanViet: 'Tiện' },
  '宜': { pinyin: 'yi', hanViet: 'Nghi' },
  '格': { pinyin: 'gé', hanViet: 'Cách' },
  '金': { pinyin: 'jīn', hanViet: 'Kim' },
  '钱': { pinyin: 'qián', hanViet: 'Tiền' },
  '錢': { pinyin: 'qián', hanViet: 'Tiền' },
};

/**
 * Get quick translation & pinyin for any Chinese word/phrase
 */
export function lookupQuickWord(word: string): QuickWordInfo {
  const trimmed = word.trim();
  if (QUICK_DICTIONARY[trimmed]) {
    return QUICK_DICTIONARY[trimmed];
  }

  // Fallback: character-by-character build for pinyin and Sino-Vietnamese
  let pinyinParts: string[] = [];
  let hanVietParts: string[] = [];

  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];
    if (CHAR_MAP[char]) {
      pinyinParts.push(CHAR_MAP[char].pinyin);
      hanVietParts.push(CHAR_MAP[char].hanViet);
    } else if (QUICK_DICTIONARY[char]) {
      pinyinParts.push(QUICK_DICTIONARY[char].pinyin);
      hanVietParts.push(QUICK_DICTIONARY[char].vietnamese);
    } else {
      pinyinParts.push(char);
    }
  }

  const generatedPinyin = pinyinParts.join(' ');
  const generatedHanViet = hanVietParts.length > 0 ? `Âm Hán Việt: ${hanVietParts.join(' ')}` : `Từ vựng HSK: ${trimmed}`;

  return {
    hanzi: trimmed,
    pinyin: generatedPinyin || 'zh-CN',
    vietnamese: generatedHanViet,
  };
}

/**
 * Helper to segment a sentence into Chinese word/phrase tokens and non-Chinese delimiters
 */
export function segmentChineseText(text: string): { text: string; isChinese: boolean }[] {
  // Regex for CJK Unified Ideographs
  const cjkRegex = /([\u4e00-\u9fa5\u3400-\u4dbf]+)/g;
  const result: { text: string; isChinese: boolean }[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = cjkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push({ text: text.slice(lastIndex, match.index), isChinese: false });
    }
    const cjkChunk = match[1];
    
    // Greedy word match in QUICK_DICTIONARY or break into 2-char / 1-char tokens
    let i = 0;
    while (i < cjkChunk.length) {
      let matchedWord = false;
      // Try 4-character, 3-character, 2-character words down to 1
      for (let len = Math.min(6, cjkChunk.length - i); len >= 2; len--) {
        const sub = cjkChunk.substr(i, len);
        if (QUICK_DICTIONARY[sub]) {
          result.push({ text: sub, isChinese: true });
          i += len;
          matchedWord = true;
          break;
        }
      }
      if (!matchedWord) {
        // Fallback 1 character
        result.push({ text: cjkChunk[i], isChinese: true });
        i += 1;
      }
    }

    lastIndex = cjkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    result.push({ text: text.slice(lastIndex), isChinese: false });
  }

  return result;
}

/**
 * Helper to convert a sentence into pinyin string using segmented tokens
 */
export function getSentencePinyin(text: string): string {
  const segments = segmentChineseText(text);
  return segments
    .map((seg) => {
      if (!seg.isChinese) return seg.text;
      const info = lookupQuickWord(seg.text);
      return info.pinyin && info.pinyin !== 'zh-CN' ? info.pinyin : seg.text;
    })
    .join(' ');
}
