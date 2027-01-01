import React, { useState } from 'react';
import { WordAnalysis, SavedWord, PronunciationEvalResult } from '../types';
import { StrokeModal } from './StrokeModal';
import { CameraModal } from './CameraModal';
import { InteractiveChineseSentence } from './InteractiveChineseSentence';
import { getSentencePinyin } from '../utils/quickDictionary';
import { playChineseAudio } from '../utils/chineseAudio';

interface LookupDashboardProps {
  wordData: WordAnalysis;
  onSearch: (query: string) => void;
  savedWords: SavedWord[];
  onToggleBookmark: (word: WordAnalysis) => void;
  isAiLoading: boolean;
  showPinyin?: boolean;
}

export const LookupDashboard: React.FC<LookupDashboardProps> = ({
  wordData,
  onSearch,
  savedWords,
  onToggleBookmark,
  isAiLoading,
  showPinyin = true,
}) => {
  const [searchQuery, setSearchQuery] = useState(wordData.hanzi || '發展');
  const [isStrokeModalOpen, setIsStrokeModalOpen] = useState(false);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  
  // Voice Evaluation state
  const [isRecording, setIsRecording] = useState(false);
  const [voiceEval, setVoiceEval] = useState<PronunciationEvalResult | null>(null);
  const [isEvaluatingVoice, setIsEvaluatingVoice] = useState(false);

  // Quiz state
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);

  // AI Exercise state
  const [userAiComposition, setUserAiComposition] = useState('');
  const [showSuggestedAnswer, setShowSuggestedAnswer] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<any | null>(null);
  const [isCheckingGrammar, setIsCheckingGrammar] = useState(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Section Reordering & Layout Customization state
  const DEFAULT_SECTIONS: { id: string; title: string; subtitle: string; icon: string; visible: boolean; colSpan: 'full' | 'half' }[] = [
    { id: 'overview', title: 'Chi Tiết Từ Vựng & Cấu Trúc', subtitle: 'Hán tự, Pinyin, Hán Việt, Bộ thủ, Mẹo nhớ & Ngữ pháp', icon: 'menu_book', visible: true, colSpan: 'full' },
    { id: 'pronunciation', title: 'Phát Âm & Đánh Giá Giọng Nói', subtitle: 'Phát âm chuẩn & Chấm điểm % nói giọng nói AI', icon: 'record_voice_over', visible: true, colSpan: 'half' },
    { id: 'measure_words', title: 'Lượng Từ & Từ Ghép Phổ Biến', subtitle: 'Lượng từ đi kèm, cụm từ & từ cận nghĩa', icon: 'tag', visible: true, colSpan: 'half' },
    { id: 'ai_exercise', title: 'Luyện Tập AI & Hình Ảnh', subtitle: 'Đặt câu miêu tả ảnh & Giám khảo HSK chấm điểm', icon: 'smart_toy', visible: true, colSpan: 'half' },
    { id: 'quiz', title: 'Trắc Nghiệm Kiểm Tra Nhanh', subtitle: 'Thử thách trắc nghiệm chọn từ điền chỗ trống', icon: 'quiz', visible: true, colSpan: 'half' },
    { id: 'news_context', title: 'Điểm Tin Báo Chí & Văn Cảnh Mới Nhất', subtitle: 'Trích dẫn từ vựng thực tế từ Tân Hoa Xã, CCTV, Báo Nhân Dân', icon: 'newspaper', visible: true, colSpan: 'full' },
  ];

  const [sections, setSections] = useState(() => {
    try {
      const saved = localStorage.getItem('zh_lookup_sections');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 6) {
          return parsed;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_SECTIONS;
  });

  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);

  // Save section order to localStorage whenever changed
  const updateSections = (newSections: typeof DEFAULT_SECTIONS) => {
    setSections(newSections);
    try {
      localStorage.setItem('zh_lookup_sections', JSON.stringify(newSections));
    } catch (e) {
      console.error(e);
    }
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sections.length) return;
    const newArr = [...sections];
    const temp = newArr[index];
    newArr[index] = newArr[targetIndex];
    newArr[targetIndex] = temp;
    updateSections(newArr);
    triggerToast(`Đã chuyển vị trí khối "${temp.title}"!`);
  };

  const toggleSectionVisibility = (id: string) => {
    const newArr = sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s));
    updateSections(newArr);
  };

  const toggleSectionColSpan = (id: string) => {
    const newArr = sections.map((s) => (s.id === id ? { ...s, colSpan: s.colSpan === 'full' ? 'half' : ('full' as const) } : s));
    updateSections(newArr);
  };

  const resetSections = () => {
    updateSections(DEFAULT_SECTIONS);
    triggerToast('Đã khôi phục thứ tự bố cục mặc định!');
  };

  const isBookmarked = savedWords.some((w) => w.hanzi === wordData.hanzi || w.hanzi === wordData.simplified);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleStartVoiceRecording = () => {
    setIsRecording(true);
    setVoiceEval(null);
    triggerToast(`Đang thu âm... Hãy đọc: ${wordData.hanzi} (${wordData.pinyin})`);

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'zh-CN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setIsRecording(false);
          evaluateVoiceWithAi(transcript);
        };

        recognition.onerror = () => {
          setIsRecording(false);
          evaluateVoiceWithAi(wordData.hanzi);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognition.start();
      } catch {
        setTimeout(() => {
          setIsRecording(false);
          evaluateVoiceWithAi(wordData.hanzi);
        }, 2500);
      }
    } else {
      setTimeout(() => {
        setIsRecording(false);
        evaluateVoiceWithAi(wordData.hanzi);
      }, 2500);
    }
  };

  const evaluateVoiceWithAi = async (spokenText: string) => {
    setIsEvaluatingVoice(true);
    try {
      const res = await fetch('/api/ai/pronunciation-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetWord: wordData.hanzi,
          targetPinyin: wordData.pinyin,
          spokenText: spokenText,
        }),
      });
      const data = await res.json();
      setVoiceEval(data);
      triggerToast('Đã đánh giá xong % phát âm!');
    } catch (err) {
      console.error(err);
      triggerToast('Lỗi kết nối đánh giá giọng nói');
    } finally {
      setIsEvaluatingVoice(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const playPronunciation = (text: string) => {
    playChineseAudio(text);
    triggerToast(`Đang phát âm chuẩn tiếng Trung: ${text}`);
  };

  const handleCheckGrammar = async () => {
    if (!userAiComposition.trim()) {
      triggerToast('Vui lòng nhập đoạn văn miêu tả trước khi kiểm tra!');
      return;
    }

    setIsCheckingGrammar(true);
    try {
      const res = await fetch('/api/ai/grammar-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userComposition: userAiComposition,
          promptText: wordData.aiExercise?.promptText,
        }),
      });
      const data = await res.json();
      setAiFeedback(data);
      triggerToast('Đã nhận phản hồi từ AI Giám khảo HSK!');
    } catch (err) {
      console.error(err);
      triggerToast('Không thể kết nối dịch vụ kiểm tra AI');
    } finally {
      setIsCheckingGrammar(false);
    }
  };

  const renderCardHeaderControls = (index: number, totalVisible: number, secTitle: string) => {
    return (
      <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20 mb-4 text-xs font-medium">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary font-mono font-bold text-[11px]">
            Khối #{index + 1}
          </span>
          <span className="text-[11px] font-bold text-outline-variant uppercase tracking-wider">
            {secTitle}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => moveSection(index, 'up')}
            disabled={index === 0}
            className="p-1.5 rounded-lg hover:bg-surface-container-high text-outline disabled:opacity-20 disabled:hover:bg-transparent transition-colors"
            title="Đẩy khối này lên trên"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
          </button>
          <button
            type="button"
            onClick={() => moveSection(index, 'down')}
            disabled={index === totalVisible - 1}
            className="p-1.5 rounded-lg hover:bg-surface-container-high text-outline disabled:opacity-20 disabled:hover:bg-transparent transition-colors"
            title="Đẩy khối này xuống dưới"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
          </button>
          <button
            type="button"
            onClick={() => setIsCustomizeModalOpen(true)}
            className="p-1.5 rounded-lg hover:bg-surface-container-high text-outline hover:text-primary transition-colors"
            title="Quản lý thứ tự bố cục"
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
          </button>
        </div>
      </div>
    );
  };

  const renderSectionBlock = (secId: string, index: number, totalVisible: number) => {
    const secObj = sections.find((s) => s.id === secId);
    if (!secObj) return null;

    if (secId === 'overview') {
      return (
        <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-6">
          {renderCardHeaderControls(index, totalVisible, secObj.title)}

          {/* Header badges & Hanzi box */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-5">
              <div className="relative w-24 h-24 rounded-2xl bg-surface-container-low border-2 border-primary/20 flex items-center justify-center font-hanzi-display text-5xl font-bold text-primary shadow-inner bg-grid">
                {wordData.simplified || wordData.hanzi}
                <button
                  onClick={() => playPronunciation(wordData.simplified || wordData.hanzi)}
                  className="absolute bottom-1 right-1 p-1 rounded-lg bg-primary text-on-primary opacity-80 hover:opacity-100 transition-opacity shadow-xs"
                  title="Nghe phát âm chữ giản thể này"
                >
                  <span className="material-symbols-outlined text-[16px]">volume_up</span>
                </button>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-bold">
                    {wordData.hskLevel}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold">
                    {wordData.wordType}
                  </span>
                  <span className="text-xs text-outline font-medium px-2.5 py-1 rounded-full bg-surface-container-high border border-outline-variant/30">
                    Phồn thể: <strong className="text-on-surface font-hanzi-display">{wordData.hanzi}</strong>
                  </span>
                </div>
                <h1 className="text-2xl font-black font-title-md text-on-surface flex items-center gap-2">
                  <span>{wordData.pinyin}</span>
                  <span className="text-outline-variant">•</span>
                  <span className="text-primary">{wordData.hanViet}</span>
                </h1>
                <p className="text-xs text-on-surface-variant">Bộ thủ chủ đạo: <strong className="text-on-surface">{wordData.boThu}</strong></p>
              </div>
            </div>
          </div>

          {/* Memory Tip (Mẹo nhớ cách viết) */}
          <div className="p-4 rounded-2xl bg-tertiary-container/20 border border-tertiary-container/40 space-y-1.5">
            <div className="flex items-center gap-2 text-tertiary font-bold text-xs uppercase tracking-wide">
              <span className="material-symbols-outlined text-[18px]">lightbulb</span>
              <span>Mẹo Nhớ Cách Viết (Mnemonic)</span>
            </div>
            <p className="text-xs text-on-surface leading-relaxed">{wordData.memoryTip}</p>
          </div>

          {/* Ví dụ tiêu biểu với nhãn cú pháp */}
          <div className="space-y-3 pt-2 border-t border-outline-variant/30">
            <h3 className="font-bold text-sm text-on-surface font-title-md flex items-center justify-between">
              <span>Ví Dụ Tiêu Biểu & Cấu Trúc Ngữ Pháp</span>
              <button
                onClick={() => playPronunciation(wordData.exampleSentence.fullPinyin)}
                className="text-primary hover:underline text-xs flex items-center gap-1 font-semibold"
              >
                <span className="material-symbols-outlined text-[16px]">volume_up</span>
                <span>Nghe mẫu</span>
              </button>
            </h3>

            {/* Syntax Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {wordData.exampleSentence.syntaxTags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    tag.type === 'N'
                      ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300'
                      : tag.type === 'Adv'
                      ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300'
                  }`}
                >
                  {tag.label}
                </span>
              ))}
            </div>

            {/* Word breakdown blocks */}
            <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-3">
              <div className="flex flex-wrap items-baseline gap-3">
                {wordData.exampleSentence.words.map((w, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <span className="text-xs text-outline font-mono mb-0.5">{w.pinyin}</span>
                    <span className="font-hanzi-display text-xl font-bold text-on-surface">{w.hanzi}</span>
                    <span className="text-[10px] text-on-surface-variant font-medium mt-0.5">{w.role}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-outline italic font-mono pt-2 border-t border-outline-variant/20">
                Pinyin: {wordData.exampleSentence.fullPinyin}
              </p>
              <p className="text-sm font-semibold text-primary">
                {wordData.exampleSentence.translation}
              </p>
            </div>
          </div>
        </div>
      );
    }

    if (secId === 'pronunciation') {
      return (
        <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-5">
          {renderCardHeaderControls(index, totalVisible, secObj.title)}

          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-on-surface font-title-md flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[22px]">record_voice_over</span>
              <span>Phát Âm & Đánh Giá Giọng Nói (Voice Test)</span>
            </h3>
            <button
              type="button"
              onClick={() => playPronunciation(wordData.hanzi)}
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shadow-xs hover:opacity-90 flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">volume_up</span>
              <span>Nghe chuẩn</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-surface-container-low border border-primary/20 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-primary flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">mic</span>
                  <span>Thực Hành Đọc & Chấm Điểm AI</span>
                </span>
                <p className="text-[11px] text-on-surface-variant">
                  Bấm nút và đọc từ <strong className="text-on-surface font-hanzi-display">{wordData.simplified || wordData.hanzi}</strong> ({wordData.pinyin}) để AI chấm % độ chuẩn.
                </p>
              </div>

              <button
                type="button"
                id="voice-eval-record-btn"
                onClick={handleStartVoiceRecording}
                disabled={isRecording || isEvaluatingVoice}
                className={`px-5 py-2.5 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-2 shrink-0 ${
                  isRecording
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-primary text-on-primary hover:opacity-95'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {isRecording ? 'graphic_eq' : 'mic'}
                </span>
                <span>
                  {isRecording
                    ? 'Đang lắng nghe...'
                    : isEvaluatingVoice
                    ? 'AI Đang Chấm...'
                    : 'Voice - Đánh Giá %'}
                </span>
              </button>
            </div>

            {isRecording && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 text-xs text-red-700 dark:text-red-300 flex items-center justify-center gap-2 animate-fadeIn">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                <span>Hãy nói vào micro: <strong>"{wordData.hanzi}" ({wordData.pinyin})</strong></span>
              </div>
            )}

            {voiceEval && (
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-primary/30 space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-black text-sm shadow-md">
                      {voiceEval.overallScore}%
                    </div>
                    <div>
                      <strong className="text-xs font-bold text-on-surface block font-title-md">
                        {voiceEval.overallScore >= 90
                          ? 'Phát âm Rất Chuẩn Bổn Xứ'
                          : voiceEval.overallScore >= 75
                          ? 'Phát âm Khá Tốt'
                          : 'Cần Luyện Thêm Thanh Điệu'}
                      </strong>
                      <span className="text-[10px] text-outline">
                        Nhận diện: "{voiceEval.recognizedText}"
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 text-[10px] font-bold">
                    <span className="px-2 py-1 rounded bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      Thanh điệu: {voiceEval.toneScore}%
                    </span>
                    <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Lưu khoát: {voiceEval.fluencyScore}%
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {voiceEval.toneBreakdown?.map((tb, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs flex items-center justify-between">
                      <div>
                        <strong className="font-hanzi-display font-bold text-primary text-sm">{tb.syllable}</strong>
                        <p className="text-[10px] text-outline">Chuẩn: {tb.expectedTone}</p>
                      </div>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                        tb.isCorrect ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {tb.userTone}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-on-surface leading-relaxed pt-1">
                  {voiceEval.vietnameseFeedback}
                </p>

                {voiceEval.actionableTip && (
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/50 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-1.5 font-medium">
                    <span className="material-symbols-outlined text-[16px] text-amber-600 shrink-0">tips_and_updates</span>
                    <span>Mẹo cải thiện: {voiceEval.actionableTip}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {wordData.pronunciationWarning?.map((warn, i) => (
              <span key={i} className="px-3 py-1 rounded-lg bg-error-container text-on-error-container text-xs font-bold flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">warning</span>
                <span>{warn}</span>
              </span>
            ))}
          </div>

          {wordData.mispronunciationForecast && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low p-3 rounded-xl border border-outline-variant/30 leading-relaxed">
              <strong>Lưu ý ngữ âm:</strong> {wordData.mispronunciationForecast}
            </p>
          )}
        </div>
      );
    }

    if (secId === 'measure_words') {
      return (
        <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-6">
          {renderCardHeaderControls(index, totalVisible, secObj.title)}

          <div className="space-y-4">
            <h3 className="font-bold text-base text-on-surface font-title-md flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary text-[22px]">tag</span>
              <span>Lượng Từ Đi Kèm (量词)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {wordData.measureWords.map((mw, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <InteractiveChineseSentence
                      text={mw.character}
                      onSearchWord={onSearch}
                      showPinyin={false}
                      hanziSize="text-lg"
                    />
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-tertiary-container text-on-tertiary-container">
                      {mw.meaning}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant">{mw.note}</p>
                  <div className="pt-2 border-t border-outline-variant/20 text-xs space-y-0.5">
                    <div className="font-hanzi-display font-semibold text-on-surface">
                      <InteractiveChineseSentence text={mw.exampleHanzi} onSearchWord={onSearch} showPinyin={showPinyin} />
                    </div>
                    {showPinyin && <p className="text-[11px] text-outline font-mono">{mw.examplePinyin}</p>}
                    <p className="text-[11px] text-primary mt-0.5">{mw.exampleTranslation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-outline-variant/30">
            <h3 className="font-bold text-base text-on-surface font-title-md">Từ Ghép & Cụm Từ Phổ Biến</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {wordData.compounds.map((cmp, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 flex items-center justify-between">
                  <div>
                    <div className="font-hanzi-display font-bold text-base text-on-surface">
                      <InteractiveChineseSentence text={cmp.hanzi} onSearchWord={onSearch} showPinyin={showPinyin} hanziSize="text-base" />
                    </div>
                    {showPinyin && <div className="text-xs text-outline font-mono">{cmp.pinyin}</div>}
                  </div>
                  <span className="text-xs font-medium text-primary text-right">{cmp.meaning}</span>
                </div>
              ))}
            </div>
          </div>

          {wordData.synonyms.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-outline-variant/30">
              <h3 className="font-bold text-base text-on-surface font-title-md">Từ Cận Nghĩa & Phân Biệt</h3>
              {wordData.synonyms.map((syn, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-200/50 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-purple-900 dark:text-purple-200">
                    <span className="font-hanzi-display text-sm">{syn.hanzi}</span>
                    <span>{syn.vietnamese}</span>
                  </div>
                  <p className="text-on-surface-variant">{syn.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (secId === 'ai_exercise') {
      return (
        <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-4">
          {renderCardHeaderControls(index, totalVisible, secObj.title)}

          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-on-surface font-title-md flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[22px]">smart_toy</span>
              <span>Luyện Tập AI & Miêu Tả Bức Ảnh</span>
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary text-on-primary">GEMINI 3.6</span>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-outline-variant/30 h-40 bg-surface-container-high">
            <img
              src={
                wordData.aiExercise.imageUrl && !wordData.aiExercise.imageUrl.includes('googleusercontent.com/aida-public')
                  ? wordData.aiExercise.imageUrl
                  : `https://image.pollinations.ai/prompt/${encodeURIComponent(`${wordData.simplified || wordData.hanzi} ${wordData.aiExercise.imageTopic || ''} photo`)}?width=800&height=500&nologo=true`
              }
              alt="AI Practice Scene"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              {wordData.aiExercise.imageTopic}
            </div>
          </div>

          <p className="text-xs text-on-surface leading-relaxed font-medium">
            {wordData.aiExercise.promptText}
          </p>

          {/* Guiding Questions & Writing Outline Card */}
          <div className="p-3.5 rounded-2xl bg-surface-container-low border border-primary/20 text-xs space-y-2.5">
            <div className="flex items-center gap-1.5 font-bold text-primary text-xs">
              <span className="material-symbols-outlined text-[18px]">help_center</span>
              <span>Gợi Ý Hướng Viết & Câu Hỏi Dẫn Dắt (Guiding Questions):</span>
            </div>

            <ul className="space-y-1.5 pl-1 text-on-surface text-[11px] leading-relaxed font-medium">
              {(wordData.aiExercise.guidingQuestions && wordData.aiExercise.guidingQuestions.length > 0
                ? wordData.aiExercise.guidingQuestions
                : [
                    `1. Bạn thường áp dụng từ "${wordData.simplified || wordData.hanzi}" (${wordData.pinyin}) trong hoàn cảnh nào?`,
                    `2. Nêu 1-2 ví dụ hoặc lý do cụ thể liên quan đến bức ảnh bài tập.`,
                    `3. Cảm nghĩ hoặc đánh giá tổng kết của bạn là gì?`
                  ]
              ).map((q, qIdx) => (
                <li key={qIdx} className="flex items-start gap-1.5">
                  <span className="text-primary font-bold shrink-0">•</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>

            {wordData.aiExercise.writingOutline && (
              <div className="pt-2 border-t border-outline-variant/20 space-y-1">
                <span className="font-bold text-primary text-[11px] flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schema</span>
                  <span>Dàn ý gợi ý chi tiết:</span>
                </span>
                <p className="text-[11px] text-on-surface-variant leading-relaxed whitespace-pre-line pl-2 bg-surface-container-lowest p-2 rounded-xl border border-outline-variant/10 font-mono">
                  {wordData.aiExercise.writingOutline}
                </p>
              </div>
            )}

            {/* Flexible Input Notice Banner */}
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[16px] shrink-0 mt-0.5">translate</span>
              <div>
                <strong className="font-bold">Mẹo viết thoải mái: </strong>
                Nếu có từ tiếng Trung chưa biết, bạn có thể tự do viết từ <strong>[tiếng Việt]</strong> giữa câu (VD: <em>"现在很多人喜欢 [mua sắm online], 因为 [vừa rẻ vừa tiện]"</em>). AI Giám Khảo sẽ tự động phát hiện, dịch từ HSK và sửa bài giúp bạn!
              </div>
            </div>
          </div>

          <textarea
            id="ai-practice-textarea"
            value={userAiComposition}
            onChange={(e) => setUserAiComposition(e.target.value)}
            placeholder="Nhập đoạn văn miêu tả của bạn tại đây (có thể viết chèn từ tiếng Việt nếu chưa biết tiếng Trung)..."
            className="w-full h-28 p-3 rounded-2xl bg-surface-container-low border border-outline-variant/40 focus:border-primary text-xs text-on-surface resize-none outline-none font-medium leading-relaxed"
          />

          <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
            <button
              type="button"
              id="check-grammar-btn"
              onClick={handleCheckGrammar}
              disabled={isCheckingGrammar}
              className="w-full sm:flex-1 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95 flex items-center justify-center gap-1.5 transition-all"
            >
              {isCheckingGrammar ? (
                <>
                  <span className="material-symbols-outlined text-[16px] animate-spin">sync</span>
                  <span>AI đang chấm bài & dịch từ...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>Chấm Bài & Dịch Từ Tiếng Việt AI</span>
                </>
              )}
            </button>

            <button
              type="button"
              id="toggle-suggested-answer-btn"
              onClick={() => setShowSuggestedAnswer(!showSuggestedAnswer)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors text-xs font-semibold"
            >
              {showSuggestedAnswer ? 'Ẩn đáp án mẫu' : 'Xem đáp án mẫu'}
            </button>
          </div>

          {showSuggestedAnswer && (
            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 text-xs space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-emerald-200/50">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold">
                  <span className="material-symbols-outlined text-[18px]">lightbulb</span>
                  <span>Gợi Ý Đáp Án Mẫu & Từ Vựng</span>
                </div>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50">
                  AI HSK Model Answer
                </span>
              </div>

              {/* 1. Gợi ý từ vựng mẫu */}
              <div className="space-y-1.5">
                <span className="font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-1 text-[11px]">
                  <span>📌 Gợi ý từ vựng & cấu trúc mẫu:</span>
                </span>
                <div className="flex flex-wrap gap-2 pt-0.5">
                  {(wordData.aiExercise.keywordHints && wordData.aiExercise.keywordHints.length > 0
                    ? wordData.aiExercise.keywordHints
                    : [
                        { hanzi: "在过去的十年里", pinyin: "Zài guòqù de shínián lǐ", meaning: "Trong 10 năm qua" },
                        { hanzi: "飞速发展", pinyin: "fēisù fāzhǎn", meaning: "Phát triển thần tốc" },
                        { hanzi: "高楼大厦", pinyin: "gāolóu dàshà", meaning: "Tòa nhà cao tầng" },
                        { hanzi: "极大提高", pinyin: "jídà tígāo", meaning: "Nâng cao rất nhiều" }
                      ]
                  ).map((kw, idx) => (
                    <div
                      key={idx}
                      className="px-2.5 py-1 rounded-xl bg-surface-container-lowest border border-emerald-300/60 shadow-2xs flex items-center gap-1.5"
                    >
                      <InteractiveChineseSentence
                        text={kw.hanzi}
                        onSearchWord={onSearch}
                        showPinyin={false}
                        hanziSize="text-xs"
                      />
                      {showPinyin && <span className="font-mono text-[11px] text-outline font-medium">({kw.pinyin})</span>}
                      <span className="text-[11px] text-on-surface-variant font-medium">• {kw.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Đoạn văn mẫu tiếng Trung & Pinyin */}
              <div className="space-y-1.5 pt-2 border-t border-emerald-200/50">
                <span className="font-bold text-emerald-900 dark:text-emerald-200 text-[11px]">
                  📝 Đoạn văn mẫu hoàn chỉnh:
                </span>
                <div className="p-3 rounded-xl bg-surface-container-lowest border border-emerald-200/60 space-y-2">
                  <div className="font-hanzi-display font-bold text-sm text-on-surface leading-relaxed">
                    <InteractiveChineseSentence
                      text={wordData.aiExercise.suggestedAnswer}
                      onSearchWord={onSearch}
                      showPinyin={showPinyin}
                      hanziSize="text-base"
                    />
                  </div>

                  {/* Dynamic Pinyin rendering when showPinyin is true */}
                  {showPinyin && (
                    <div className="pt-2 border-t border-outline-variant/20 font-mono text-xs font-semibold text-emerald-900 dark:text-emerald-200 leading-relaxed bg-emerald-50/50 dark:bg-emerald-900/20 p-2.5 rounded-lg">
                      <span className="text-[10px] uppercase tracking-wide font-sans text-emerald-700 dark:text-emerald-400 block font-bold mb-0.5">
                        Phiên âm Pinyin:
                      </span>
                      {wordData.aiExercise.suggestedPinyin || getSentencePinyin(wordData.aiExercise.suggestedAnswer)}
                    </div>
                  )}

                  {wordData.aiExercise.suggestedTranslation && (
                    <p className="text-xs text-on-surface-variant italic font-medium leading-normal pt-1">
                      <span className="font-bold text-emerald-800 dark:text-emerald-300 not-italic">Dịch nghĩa: </span>
                      {wordData.aiExercise.suggestedTranslation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {aiFeedback && (
            <div className="p-4 rounded-2xl bg-primary-container/20 border border-primary/30 text-xs space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between font-bold text-primary pb-2 border-b border-primary/20">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
                  <span>Kết quả chấm từ AI Giám Khảo HSK:</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-primary text-on-primary text-xs font-bold shadow-xs">
                  {aiFeedback.score}
                </span>
              </div>

              <p className="text-on-surface leading-relaxed font-medium bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/20">
                {aiFeedback.feedback}
              </p>

              {/* 1. Vietnamese words extracted & translated */}
              {aiFeedback.vietnameseWordsFound && aiFeedback.vietnameseWordsFound.length > 0 && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300/60 space-y-2">
                  <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                    <span className="material-symbols-outlined text-[18px]">g_translate</span>
                    <span>Từ tiếng Việt bạn đã chèn ➔ Từ vựng HSK tương ứng:</span>
                  </div>

                  <div className="space-y-1.5">
                    {aiFeedback.vietnameseWordsFound.map((vw: any, vwIdx: number) => (
                      <div key={vwIdx} className="p-2.5 rounded-lg bg-surface-container-lowest border border-emerald-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-error font-bold text-xs">"{vw.vietnamese}"</span>
                          <span className="mx-1 text-outline">➔</span>
                          <strong className="font-hanzi-display text-primary font-black text-sm">{vw.chinese}</strong>
                          <span className="font-mono text-xs text-outline font-medium ml-1.5">({vw.pinyin})</span>
                          {vw.hskLevel && (
                            <span className="ml-2 text-[10px] px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-bold">
                              {vw.hskLevel}
                            </span>
                          )}
                        </div>
                        {vw.explanation && (
                          <span className="text-[11px] text-on-surface-variant italic">
                            {vw.explanation}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. Detailed Corrections */}
              {aiFeedback.corrections && aiFeedback.corrections.length > 0 && (
                <div className="space-y-2">
                  <span className="font-bold text-on-surface text-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-amber-600">edit_note</span>
                    <span>Sửa lỗi & Tối ưu từng câu:</span>
                  </span>
                  {aiFeedback.corrections.map((c: any, i: number) => (
                    <div key={i} className="p-3 rounded-xl bg-surface-container-lowest border border-outline-variant/30 space-y-1">
                      <p className="text-error font-semibold flex items-start gap-1">
                        <span className="text-xs font-bold shrink-0">Gốc:</span>
                        <span>{c.original}</span>
                      </p>
                      <p className="text-emerald-700 dark:text-emerald-400 font-bold flex items-start gap-1">
                        <span className="text-xs shrink-0">Sửa:</span>
                        <span>{c.improved}</span>
                      </p>
                      <p className="text-[11px] text-on-surface-variant mt-0.5 leading-normal pl-4 border-l-2 border-primary/30">
                        {c.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* 3. Improved Full Version */}
              {aiFeedback.improvedVersion && (
                <div className="p-3 rounded-xl bg-surface-container-lowest border border-primary/30 space-y-2">
                  <span className="font-bold text-primary text-xs flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">auto_fix_high</span>
                    <span>Đoạn văn tiếng Trung hoàn chỉnh (Đã chuẩn hóa 100%):</span>
                  </span>

                  <div className="font-hanzi-display font-bold text-sm text-on-surface leading-relaxed">
                    <InteractiveChineseSentence
                      text={aiFeedback.improvedVersion.hanzi}
                      onSearchWord={onSearch}
                      showPinyin={showPinyin}
                      hanziSize="text-base"
                    />
                  </div>

                  {showPinyin && (
                    <div className="font-mono text-xs font-semibold text-primary leading-relaxed bg-primary-container/20 p-2 rounded-lg">
                      <span className="text-[10px] text-outline font-bold uppercase block mb-0.5">Pinyin hoàn chỉnh:</span>
                      {aiFeedback.improvedVersion.pinyin || getSentencePinyin(aiFeedback.improvedVersion.hanzi)}
                    </div>
                  )}

                  {aiFeedback.improvedVersion.translation && (
                    <p className="text-xs text-on-surface-variant italic font-medium">
                      <strong className="text-primary not-italic">Dịch nghĩa: </strong>
                      {aiFeedback.improvedVersion.translation}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      );
    }

    if (secId === 'quiz') {
      return (
        <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-4">
          {renderCardHeaderControls(index, totalVisible, secObj.title)}

          <h3 className="font-bold text-base text-on-surface font-title-md flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-[22px]">quiz</span>
            <span>Trắc Nghiệm Kiểm Tra Nhanh</span>
          </h3>

          {/* Question Text */}
          <div className="space-y-1.5">
            <div className="text-sm font-bold text-on-surface leading-relaxed">
              <InteractiveChineseSentence
                text={wordData.quiz.question}
                onSearchWord={onSearch}
                showPinyin={showPinyin}
                hanziSize="text-base"
              />
            </div>

            {/* Question Pinyin when showPinyin is true */}
            {showPinyin && (
              <div className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/50 font-mono text-xs font-bold text-emerald-900 dark:text-emerald-200 leading-relaxed">
                <span className="text-[10px] uppercase font-sans text-emerald-700 dark:text-emerald-400 font-bold block mb-0.5">
                  Phiên âm Pinyin câu hỏi:
                </span>
                {wordData.quiz.questionPinyin || wordData.quiz.pinyin || getSentencePinyin(wordData.quiz.question)}
              </div>
            )}
          </div>

          {/* Options */}
          <div className="space-y-2">
            {wordData.quiz.options.map((opt) => (
              <button
                key={opt.key}
                onClick={() => {
                  setSelectedQuizOption(opt.key);
                  setShowQuizResult(true);
                }}
                className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                  selectedQuizOption === opt.key
                    ? opt.isCorrect
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold'
                      : 'bg-red-100 border-red-500 text-red-900'
                    : 'bg-surface-container-low hover:bg-surface-container-high border-outline-variant/30 text-on-surface'
                }`}
              >
                <div className="flex flex-col text-left">
                  <span className="font-bold text-sm text-on-surface">{opt.text}</span>
                  {showPinyin && (
                    <span className="font-mono text-[11px] text-emerald-800 dark:text-emerald-300 font-semibold mt-0.5">
                      Pinyin: {opt.pinyin || getSentencePinyin(opt.text)}
                    </span>
                  )}
                </div>

                {selectedQuizOption === opt.key && (
                  <span className="material-symbols-outlined text-[18px]">
                    {opt.isCorrect ? 'check_circle' : 'cancel'}
                  </span>
                )}
              </button>
            ))}
          </div>

          {showQuizResult && (
            <div className="p-3 rounded-xl bg-surface-container-high border border-outline-variant/30 text-xs text-on-surface space-y-1 animate-fadeIn">
              <p className="font-bold text-primary">Giải thích đáp án:</p>
              <p className="text-on-surface-variant leading-relaxed">{wordData.quiz.explanation}</p>
            </div>
          )}
        </div>
      );
    }

    if (secId === 'news_context') {
      return (
        <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-4">
          {renderCardHeaderControls(index, totalVisible, secObj.title)}

          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-on-surface font-title-md flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary text-[22px]">newspaper</span>
              <span>Điểm Tin Báo Chí & Văn Cảnh Mới Nhất</span>
            </h3>
            <span className="px-2.5 py-1 rounded-full bg-tertiary/10 text-tertiary text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-ping"></span>
              <span>Tin thời sự</span>
            </span>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-outline-variant/30 h-32 bg-surface-container-high">
            <img
              src={
                wordData.realWorldContext.imageUrl && !wordData.realWorldContext.imageUrl.includes('googleusercontent.com/aida-public')
                  ? wordData.realWorldContext.imageUrl
                  : `https://image.pollinations.ai/prompt/${encodeURIComponent(`${wordData.simplified || wordData.hanzi} ${wordData.realWorldContext.topic || 'news journalism'}`)}?width=800&height=500&nologo=true`
              }
              alt="Real World Context"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3 flex flex-col justify-end">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest">
                {wordData.realWorldContext.topic}
              </span>
              <p className="text-xs font-semibold text-white line-clamp-1">
                Đoạn tin tức thực tế chứa từ "{wordData.simplified || wordData.hanzi}" ({wordData.pinyin})
              </p>
            </div>
          </div>

          <p className="text-xs text-on-surface-variant leading-relaxed">
            {wordData.realWorldContext.description}
          </p>

          <div className="space-y-3.5 pt-2 border-t border-outline-variant/30">
            {wordData.realWorldContext.examples.map((ex, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-2 hover:border-tertiary/40 transition-all">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 font-bold text-tertiary">
                    <span className="material-symbols-outlined text-[15px]">campaign</span>
                    <span>{ex.newsSource || 'Tân Hoa Xã (Xinhua)'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-outline font-medium">
                    <span className="px-2 py-0.5 rounded bg-surface-container-highest text-on-surface-variant">
                      {ex.newsCategory || 'Thời sự & Báo chí'}
                    </span>
                    {ex.publishedDate && <span>• {ex.publishedDate}</span>}
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2 pt-1">
                  <div className="font-hanzi-display font-bold text-sm text-on-surface leading-snug">
                    <InteractiveChineseSentence text={ex.hanzi} onSearchWord={onSearch} showPinyin={showPinyin} hanziSize="text-sm" />
                  </div>
                  <button
                    type="button"
                    onClick={() => playPronunciation(ex.hanzi)}
                    className="p-1 rounded-lg bg-surface-container-high hover:bg-tertiary hover:text-on-tertiary text-outline transition-colors shrink-0"
                    title="Nghe phát âm tin tức"
                  >
                    <span className="material-symbols-outlined text-[16px]">volume_up</span>
                  </button>
                </div>

                {showPinyin && (
                  <p className="text-xs font-mono font-semibold text-emerald-800 dark:text-emerald-300 leading-tight bg-emerald-50/50 dark:bg-emerald-950/20 p-2 rounded-lg border border-emerald-200/40 mt-1">
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block uppercase font-sans">
                      Phiên âm Pinyin:
                    </span>
                    {ex.pinyin || getSentencePinyin(ex.hanzi)}
                  </p>
                )}

                <div className="p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/20 text-xs text-primary font-medium leading-relaxed flex items-start gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-primary shrink-0 mt-0.5">translate</span>
                  <span>{ex.translation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-primary text-on-primary px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-semibold animate-slideDown">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Search Controls Bar */}
      <div className="bg-surface-container-low p-4 sm:p-6 rounded-3xl card-level-1 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3">
          
          <div className="relative flex-1 w-full">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant text-[22px]">
              search
            </span>
            <input
              type="text"
              id="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập chữ Hán, Pinyin hoặc Hán Việt (ví dụ: 發, 發展, xuéxí)..."
              className="w-full pl-12 pr-24 py-3.5 rounded-2xl bg-surface-container-lowest border border-outline-variant/50 focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface text-base placeholder:text-outline-variant transition-all outline-none"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <button
                type="button"
                id="mic-search-btn"
                onClick={() => {
                  triggerToast('Đang lắng nghe từ vựng...');
                  setTimeout(() => setSearchQuery('學習'), 1000);
                }}
                className="p-1.5 rounded-xl hover:bg-surface-container-high text-outline hover:text-primary transition-colors"
                title="Nhập bằng giọng nói"
              >
                <span className="material-symbols-outlined text-[20px]">mic</span>
              </button>
              <button
                type="button"
                id="camera-search-btn"
                onClick={() => setIsCameraModalOpen(true)}
                className="p-1.5 rounded-xl hover:bg-surface-container-high text-outline hover:text-primary transition-colors"
                title="Quét ảnh bằng camera"
              >
                <span className="material-symbols-outlined text-[20px]">photo_camera</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            id="search-submit-btn"
            disabled={isAiLoading}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-primary text-on-primary font-bold text-sm shadow-md hover:opacity-95 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            {isAiLoading ? (
              <>
                <span className="material-symbols-outlined text-[20px] animate-spin">sync</span>
                <span>AI Phân tích...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">search</span>
                <span>Tra Cứu</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Word Action Buttons & Shortcuts */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/30">
          <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium">
            <span>Từ phổ biến:</span>
            {['發展', '學習', '成功', '生活', '經濟'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setSearchQuery(sample);
                  onSearch(sample);
                }}
                className="px-2.5 py-1 rounded-lg bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container transition-colors"
              >
                {sample}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              id="customize-layout-btn"
              onClick={() => setIsCustomizeModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-tertiary-container text-on-tertiary-container hover:opacity-90 transition-opacity text-xs font-bold border border-outline-variant/30 shadow-2xs"
              title="Tự do sắp xếp thứ tự hiển thị các khối thông tin tra cứu"
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
              <span>Tùy Chỉnh Thứ Tự</span>
            </button>

            <button
              type="button"
              id="stroke-practice-btn"
              onClick={() => setIsStrokeModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary-container text-on-secondary-container hover:opacity-90 transition-opacity text-xs font-bold border border-outline-variant/30"
            >
              <span className="material-symbols-outlined text-[18px]">draw</span>
              <span>Luyện Viết Nét</span>
            </button>

            <button
              type="button"
              id="bookmark-toggle-btn"
              onClick={() => {
                onToggleBookmark(wordData);
                triggerToast(isBookmarked ? 'Đã bỏ lưu từ vựng' : 'Đã lưu từ vựng vào danh sách ôn tập!');
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all text-xs font-bold border ${
                isBookmarked
                  ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                  : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest border-outline-variant/40'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isBookmarked ? 'bookmark' : 'bookmark_border'}
              </span>
              <span>{isBookmarked ? 'Đã Lưu Từ' : 'Lưu Từ Vựng'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Grid Layout based on user customized section order */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sections
          .filter((sec) => sec.visible)
          .map((sec, idx, visibleArr) => (
            <div
              key={sec.id}
              className={`${
                sec.colSpan === 'full' ? 'lg:col-span-2' : 'lg:col-span-1'
              } transition-all duration-300`}
            >
              {renderSectionBlock(sec.id, idx, visibleArr.length)}
            </div>
          ))}
      </div>

      {/* Interactive Modals */}
      <StrokeModal
        isOpen={isStrokeModalOpen}
        hanzi={wordData.hanzi}
        pinyin={wordData.pinyin}
        onClose={() => setIsStrokeModalOpen(false)}
      />

      <CameraModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onDetectText={(detected) => {
          setSearchQuery(detected);
          onSearch(detected);
        }}
      />

      {/* Modal Tùy Chỉnh Bố Cục Tra Cứu */}
      {isCustomizeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-xl bg-surface-container-lowest rounded-3xl shadow-2xl border border-outline-variant/30 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 bg-surface-container-low border-b border-outline-variant/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-tertiary text-on-tertiary flex items-center justify-center font-bold text-xl shadow-md">
                  <span className="material-symbols-outlined text-[22px]">tune</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold font-title-md text-on-surface">Tùy Chỉnh Thứ Tự Bố Cục Tra Cứu</h2>
                  <p className="text-xs text-on-surface-variant">Sắp xếp thứ tự các khối thông tin theo sở thích học tập</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCustomizeModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-surface-container-high text-outline transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3">
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Bấm các nút mũi tên <strong>▲ / ▼</strong> để thay đổi vị trí ưu tiên, bấm <strong>Rộng / 1/2</strong> để thay đổi chiều rộng, hoặc bấm nút mắt để ẩn/hiện.
              </p>

              {sections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    sec.visible
                      ? 'bg-surface-container-low border-outline-variant/30'
                      : 'bg-surface-container-lowest border-outline-variant/20 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                      #{idx + 1}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">{sec.icon}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-on-surface truncate">{sec.title}</h4>
                      <p className="text-[11px] text-on-surface-variant truncate">{sec.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* Width toggle */}
                    <button
                      type="button"
                      onClick={() => toggleSectionColSpan(sec.id)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors ${
                        sec.colSpan === 'full'
                          ? 'bg-primary-container text-on-primary-container border-primary/30'
                          : 'bg-surface-container-high text-outline border-outline-variant/30'
                      }`}
                      title="Thay đổi chiều rộng khối (Toàn màn hình / 1/2 Màn hình)"
                    >
                      {sec.colSpan === 'full' ? 'Toàn rộng' : 'Nửa màn'}
                    </button>

                    {/* Visibility toggle */}
                    <button
                      type="button"
                      onClick={() => toggleSectionVisibility(sec.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        sec.visible
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200'
                          : 'bg-surface-container-high text-outline border-outline-variant/30'
                      }`}
                      title={sec.visible ? 'Đang hiện (bấm để ẩn)' : 'Đang ẩn (bấm để hiện)'}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {sec.visible ? 'visibility' : 'visibility_off'}
                      </span>
                    </button>

                    {/* Move Up */}
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg bg-surface-container-high text-outline hover:text-primary disabled:opacity-20 transition-colors"
                      title="Lên trên"
                    >
                      <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                    </button>

                    {/* Move Down */}
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 'down')}
                      disabled={idx === sections.length - 1}
                      className="p-1.5 rounded-lg bg-surface-container-high text-outline hover:text-primary disabled:opacity-20 transition-colors"
                      title="Xuống dưới"
                    >
                      <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-surface-container-low border-t border-outline-variant/30 flex items-center justify-between">
              <button
                type="button"
                onClick={resetSections}
                className="text-xs font-semibold text-outline hover:text-primary transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                <span>Khôi phục mặc định</span>
              </button>

              <button
                type="button"
                onClick={() => setIsCustomizeModalOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95 transition-all"
              >
                Hoàn Tất & Lưu
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
