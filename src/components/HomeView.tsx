import React, { useState } from 'react';
import { AppView, HSKLevel } from '../types';
import { HOTLINK_IMAGES } from '../data/chineseData';
import { InteractiveChineseSentence } from './InteractiveChineseSentence';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  userHsk: HSKLevel;
  onOpenHskSelector: () => void;
  onSearchWord: (query: string) => void;
  showPinyin?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  userHsk,
  onOpenHskSelector,
  onSearchWord,
  showPinyin = true,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const dailyChallenge = {
    title: `[${userHsk === 'unknown' ? 'Mức HSK' : userHsk}] Thử Thách Hằng Ngày`,
    questionText: "现在很多人喜欢在网上____，因为既方便又便宜。",
    options: [
      { key: "A", hanzi: "網購", pinyin: "wǎnggòu", text: showPinyin ? "A. 網購 (wǎnggòu)" : "A. 網購", isCorrect: true },
      { key: "B", hanzi: "發展", pinyin: "fāzhǎn", text: showPinyin ? "B. 發展 (fāzhǎn)" : "B. 發展", isCorrect: false },
    ],
    explanation: showPinyin
      ? "Giải thích: 網購 (wǎnggòu) có nghĩa là mua sắm trực tuyến, rất phù hợp với ngữ cảnh 'trên mạng vừa tiện vừa rẻ'."
      : "Giải thích: 網購 có nghĩa là mua sắm trực tuyến, rất phù hợp với ngữ cảnh 'trên mạng vừa tiện vừa rẻ'.",
    targetWord: "網購"
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fadeIn">
      
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-container/30 via-surface-container-low to-secondary-container/30 border border-outline-variant/30 p-8 sm:p-12 card-level-2">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
              <span className="material-symbols-outlined text-[16px]">verified</span>
              <span>Nền Tảng Học Tiếng Trung Chuyên Sâu Cùng AI</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-title-md text-on-surface tracking-tight leading-tight">
              Làm Chủ Chữ Hán & <br className="hidden sm:inline" />
              <span className="text-primary">Từ Vựng HSK 1 - 6</span>
            </h1>

            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-xl">
              Phân tích cấu trúc chi tiết, nét vẽ stroke-by-stroke, ngữ pháp màu sắc, lượng từ đi kèm và bài tập nhận diện ngữ cảnh thực tế được hỗ trợ bởi Gemini AI.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-lookup-btn"
                onClick={() => onNavigate('lookup')}
                className="px-8 py-3.5 rounded-2xl bg-primary text-on-primary font-bold text-sm shadow-lg shadow-primary/25 hover:opacity-95 active:scale-98 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">search</span>
                <span>Bắt Đầu Tra Cứu Ngay</span>
              </button>

              <button
                id="hero-review-btn"
                onClick={() => onNavigate('review')}
                className="px-6 py-3.5 rounded-2xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-bold text-sm border border-outline-variant/40 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">auto_stories</span>
                <span>Ôn Tập Flashcard</span>
              </button>
            </div>
          </div>

          {/* Hero Hanzi Badge Illustration */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-surface-container-lowest border-2 border-primary/30 shadow-2xl flex flex-col items-center justify-center p-6 bg-grid transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="text-8xl font-hanzi-display font-black text-primary drop-shadow-md">
                学
              </div>
              <div className="mt-4 text-center">
                <p className="text-sm font-bold font-title-md text-on-surface">xué • Học tập</p>
                <p className="text-xs text-outline font-mono">Mastery & Precision</p>
              </div>
              <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-bold text-xs shadow-md">
                HSK Master
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Daily Challenge Card & HSK Customization */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Daily Challenge Interactive Card */}
        <div className="md:col-span-2 bg-surface-container-lowest p-6 sm:p-8 rounded-3xl card-level-1 space-y-6">
          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-[22px]">today</span>
              </div>
              <div>
                <h2 className="font-bold text-lg text-on-surface font-title-md">{dailyChallenge.title}</h2>
                <p className="text-xs text-on-surface-variant">Rèn luyện phản xạ đọc hiểu hằng ngày</p>
              </div>
            </div>

            <button
              id="change-hsk-home-btn"
              onClick={onOpenHskSelector}
              className="text-xs font-bold text-primary hover:underline"
            >
              Trình độ: HSK {userHsk === 'unknown' ? '?' : userHsk} (Thay đổi)
            </button>
          </div>

          <div className="text-sm font-medium text-on-surface leading-relaxed p-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-center gap-2 flex-wrap">
            <span className="font-bold text-primary">Chọn từ đúng:</span>
            <InteractiveChineseSentence
              text={dailyChallenge.questionText}
              showPinyin={showPinyin}
              onSearchWord={(q) => {
                onSearchWord(q);
                onNavigate('lookup');
              }}
              hanziSize="text-base"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dailyChallenge.options.map((opt) => (
              <button
                key={opt.key}
                id={`daily-opt-${opt.key}`}
                onClick={() => {
                  setSelectedAnswer(opt.key);
                  setShowAnswer(true);
                }}
                className={`p-4 rounded-2xl border text-left text-xs font-semibold transition-all flex items-center justify-between ${
                  selectedAnswer === opt.key
                    ? opt.isCorrect
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold'
                      : 'bg-red-100 border-red-500 text-red-900'
                    : 'bg-surface-container-low hover:bg-surface-container-high border-outline-variant/30 text-on-surface'
                }`}
              >
                <span>{opt.text}</span>
                {selectedAnswer === opt.key && (
                  <span className="material-symbols-outlined text-[18px]">
                    {opt.isCorrect ? 'check_circle' : 'cancel'}
                  </span>
                )}
              </button>
            ))}
          </div>

          {showAnswer && (
            <div className="p-4 rounded-2xl bg-surface-container-high border border-outline-variant/30 text-xs space-y-3 animate-fadeIn">
              <p className="text-on-surface leading-relaxed">{dailyChallenge.explanation}</p>
              <button
                id="lookup-daily-word-btn"
                onClick={() => {
                  onSearchWord(dailyChallenge.targetWord);
                  onNavigate('lookup');
                }}
                className="px-4 py-2 rounded-xl bg-primary text-on-primary font-bold text-xs shadow-xs hover:opacity-90 transition-opacity flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                <span>Tra cứu chi tiết từ "{dailyChallenge.targetWord}"</span>
              </button>
            </div>
          )}
        </div>

        {/* Feature Highlights Card */}
        <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-4">
          <h3 className="font-bold text-base text-on-surface font-title-md flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">stars</span>
            <span>Tính Năng Nổi Bật</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-0.5">draw</span>
              <div>
                <strong className="text-on-surface block">Luyện Viết Nét Tương Tác</strong>
                <span className="text-on-surface-variant">Vẽ lại theo thứ tự nét chuẩn với ô Mễ Tự Cách</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3">
              <span className="material-symbols-outlined text-tertiary text-[20px] shrink-0 mt-0.5">smart_toy</span>
              <div>
                <strong className="text-on-surface block">Chấm Ngữ Pháp AI Gemini 3.6</strong>
                <span className="text-on-surface-variant">Phân tích lỗi sai và đề xuất từ vựng cao cấp</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">style</span>
              <div>
                <strong className="text-on-surface block">Thẻ Flashcard Tự Động</strong>
                <span className="text-on-surface-variant">Ôn tập từ đã lưu với trò chơi nối chữ & nhập vai</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Community Banner */}
      <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-bold text-xl font-title-md text-on-surface">Cùng xây dựng cộng đồng Zhen Chinese</h3>
          <p className="text-xs text-on-surface-variant">Ứng dụng hoàn toàn miễn phí, được xây dựng vì cộng đồng học tiếng Trung tại Việt Nam.</p>
        </div>
        <button
          id="go-to-feedback-btn"
          onClick={() => onNavigate('feedback')}
          className="px-6 py-3 rounded-2xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center gap-2 shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">chat</span>
          <span>Gửi Góp Ý / Trải Nghiệm</span>
        </button>
      </div>

    </div>
  );
};
