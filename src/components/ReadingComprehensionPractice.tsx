import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ReadingPassage,
  ReadingSentenceItem,
  SentenceTranslationEval,
} from '../types';
import {
  READING_PASSAGES,
  cleanVietnameseMeaning,
  evaluateSentenceTranslationFallback,
} from '../utils/readingComprehensionData';
import { UnifiedWordItem } from './ReviewView';

interface ReadingComprehensionPracticeProps {
  wordsList: UnifiedWordItem[];
  sourceLabel: string;
  showPinyin?: boolean;
  playAudio: (text: string, customSpeed?: number) => void;
  isPlayingAudio: boolean;
  currentPlayingText: string | null;
}

export const ReadingComprehensionPractice: React.FC<ReadingComprehensionPracticeProps> = ({
  wordsList,
  sourceLabel,
  showPinyin = true,
  playAudio,
  isPlayingAudio,
  currentPlayingText,
}) => {
  // Direction: 'zh-vi' (Nghe/Đọc Tiếng Trung -> Dịch sang Tiếng Việt) or 'vi-zh' (Tiếng Việt -> Dịch sang Tiếng Trung)
  const [direction, setDirection] = useState<'zh-vi' | 'vi-zh'>('zh-vi');

  // Content Source: 'passages' (Bài đọc hiểu theo đoạn văn) or 'vocab_sentences' (Câu thực tế từ bộ từ vựng đã chọn)
  const [contentMode, setContentMode] = useState<'passages' | 'vocab_sentences'>('passages');

  // Passages state
  const [passages, setPassages] = useState<ReadingPassage[]>(READING_PASSAGES);
  const [selectedPassageId, setSelectedPassageId] = useState<string>(READING_PASSAGES[0].id);
  const [customTopicInput, setCustomTopicInput] = useState('');
  const [isGeneratingPassage, setIsGeneratingPassage] = useState(false);

  // Random offset for vocab sentences batch
  const [vocabBatchSeed, setVocabBatchSeed] = useState(0);

  // Track which sentences have their Chinese text revealed ("nếu nghe không rõ thì tôi sẽ bấm hiện chữ")
  // By default in Listening-Reflex mode, Hanzi is hidden until the user clicks "Hiện chữ"
  const [revealedHanziMap, setRevealedHanziMap] = useState<Record<string, boolean>>({});
  const [revealedPinyinMap, setRevealedPinyinMap] = useState<Record<string, boolean>>({});

  // User translations input per sentence ID
  const [userTranslations, setUserTranslations] = useState<Record<string, string>>({});

  // Evaluation results per sentence ID
  const [evaluations, setEvaluations] = useState<Record<string, SentenceTranslationEval>>({});
  const [evaluatingIds, setEvaluatingIds] = useState<Record<string, boolean>>({});
  const [isEvaluatingAll, setIsEvaluatingAll] = useState(false);

  // Build sentences from the user's selected vocabulary list (500 HSK 1 Maejin words or Bookmarks)
  const vocabSentencesList: ReadingSentenceItem[] = useMemo(() => {
    const validWords = wordsList.filter(
      (w) => w.example && w.example.trim().length > 1 && (w.exampleMeaning || w.examplePinyin)
    );

    if (validWords.length === 0) {
      return READING_PASSAGES[0].sentences;
    }

    // Pick 5 sentences starting from a deterministic/shuffled seed
    const total = validWords.length;
    const count = Math.min(5, total);
    const items: ReadingSentenceItem[] = [];

    for (let i = 0; i < count; i++) {
      const idx = (vocabBatchSeed * 5 + i * 7) % total;
      const w = validWords[idx];
      const { vietnamese, cleanPinyin } = cleanVietnameseMeaning(
        w.exampleMeaning || w.meaning,
        w.examplePinyin || w.pinyin
      );

      items.push({
        id: `vocab-sent-${w.id}-${vocabBatchSeed}-${i}`,
        hanzi: w.example!,
        pinyin: cleanPinyin || w.pinyin,
        vietnamese: vietnamese || w.meaning,
        keyWords: [
          {
            hanzi: w.hanzi,
            pinyin: w.pinyin,
            meaning: cleanVietnameseMeaning(w.meaning).vietnamese,
          },
        ],
        grammarTip: w.wordType ? `Từ trọng tâm: ${w.hanzi} (${w.pinyin}) - ${w.wordType}` : undefined,
      });
    }

    return items;
  }, [wordsList, vocabBatchSeed]);

  const currentPassage = useMemo(
    () => passages.find((p) => p.id === selectedPassageId) || passages[0],
    [passages, selectedPassageId]
  );

  const activeSentences: ReadingSentenceItem[] = useMemo(() => {
    return contentMode === 'passages' ? currentPassage.sentences : vocabSentencesList;
  }, [contentMode, currentPassage, vocabSentencesList]);

  // Reset reveals when changing passage, batch, or direction
  useEffect(() => {
    setRevealedHanziMap({});
    setRevealedPinyinMap({});
  }, [selectedPassageId, contentMode, vocabBatchSeed, direction]);

  // Toggle reveal for a single sentence
  const toggleRevealHanzi = (id: string) => {
    setRevealedHanziMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRevealPinyin = (id: string) => {
    setRevealedPinyinMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Reveal or hide all sentences at once
  const allHanziRevealed = useMemo(
    () => activeSentences.length > 0 && activeSentences.every((s) => revealedHanziMap[s.id]),
    [activeSentences, revealedHanziMap]
  );

  const handleToggleRevealAll = () => {
    if (allHanziRevealed) {
      setRevealedHanziMap({});
      setRevealedPinyinMap({});
    } else {
      const nextHanzi: Record<string, boolean> = {};
      const nextPinyin: Record<string, boolean> = {};
      activeSentences.forEach((s) => {
        nextHanzi[s.id] = true;
        if (showPinyin) nextPinyin[s.id] = true;
      });
      setRevealedHanziMap(nextHanzi);
      setRevealedPinyinMap(nextPinyin);
    }
  };

  // Evaluate a single sentence translation via AI endpoint with smart local fallback
  const handleEvaluateSentence = useCallback(
    async (sentence: ReadingSentenceItem) => {
      const userText = (userTranslations[sentence.id] || '').trim();
      if (!userText) return;

      setEvaluatingIds((prev) => ({ ...prev, [sentence.id]: true }));

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const res = await fetch('/api/ai/evaluate-translation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sourceHanzi: sentence.hanzi,
            sourcePinyin: sentence.pinyin,
            referenceVietnamese: sentence.vietnamese,
            userTranslation: userText,
            direction,
            keyWords: sentence.keyWords || [],
          }),
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!res.ok) {
          throw new Error('Server evaluation error');
        }

        const data: SentenceTranslationEval = await res.json();
        setEvaluations((prev) => ({ ...prev, [sentence.id]: data }));
        // Also reveal the original sentence after checking so the user can compare
        setRevealedHanziMap((prev) => ({ ...prev, [sentence.id]: true }));
        setRevealedPinyinMap((prev) => ({ ...prev, [sentence.id]: true }));
      } catch (err) {
        console.warn('Fallback translation evaluation used:', err);
        const fallbackEval = evaluateSentenceTranslationFallback({
          sourceHanzi: sentence.hanzi,
          sourcePinyin: sentence.pinyin,
          referenceVietnamese: sentence.vietnamese,
          userTranslation: userText,
          direction,
          keyWords: sentence.keyWords,
        });
        setEvaluations((prev) => ({ ...prev, [sentence.id]: fallbackEval }));
        setRevealedHanziMap((prev) => ({ ...prev, [sentence.id]: true }));
        setRevealedPinyinMap((prev) => ({ ...prev, [sentence.id]: true }));
      } finally {
        setEvaluatingIds((prev) => ({ ...prev, [sentence.id]: false }));
      }
    },
    [userTranslations, direction]
  );

  // Evaluate all sentences that have user input
  const handleEvaluateAll = async () => {
    const filledSentences = activeSentences.filter((s) => (userTranslations[s.id] || '').trim().length > 0);
    if (filledSentences.length === 0) return;

    setIsEvaluatingAll(true);
    await Promise.all(filledSentences.map((s) => handleEvaluateSentence(s)));
    setIsEvaluatingAll(false);
  };

  // Generate a new AI passage
  const handleGenerateNewPassage = async () => {
    setIsGeneratingPassage(true);
    try {
      const sampleWords = wordsList
        .slice(0, 20)
        .map((w) => w.hanzi)
        .filter(Boolean);

      const res = await fetch('/api/ai/generate-reading-passage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: customTopicInput.trim() || 'Giao tiếp đời sống & Học tập thường ngày',
          sampleWords,
          levelLabel: sourceLabel,
        }),
      });

      if (res.ok) {
        const newPassage: ReadingPassage = await res.json();
        if (newPassage && Array.isArray(newPassage.sentences) && newPassage.sentences.length > 0) {
          setPassages((prev) => [newPassage, ...prev]);
          setSelectedPassageId(newPassage.id);
          setCustomTopicInput('');
        }
      }
    } catch (err) {
      console.warn('Could not generate AI passage:', err);
    } finally {
      setIsGeneratingPassage(false);
    }
  };

  // Calculate overall statistics for currently graded sentences in this active set
  const stats = useMemo(() => {
    const graded = activeSentences
      .map((s) => evaluations[s.id])
      .filter((ev): ev is SentenceTranslationEval => !!ev);

    if (graded.length === 0) return { count: 0, avgScore: 0 };
    const total = graded.reduce((acc, cur) => acc + cur.score, 0);
    return {
      count: graded.length,
      avgScore: Math.round(total / graded.length),
    };
  }, [activeSentences, evaluations]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Reflex Direction Switcher */}
      <div className="bg-surface-container-lowest p-5 sm:p-6 rounded-3xl border border-outline-variant/30 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-primary/10 text-primary material-symbols-outlined text-[22px]">
                menu_book
              </span>
              <h3 className="font-black text-lg sm:text-xl text-on-surface font-title-md">
                Luyện Đọc Hiểu & Phản Xạ Dịch Song Ngữ
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                AI Chấm Độ Chuẩn Xác
              </span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {direction === 'zh-vi'
                ? 'Cột trái: Nghe từng câu tiếng Trung (nếu nghe chưa rõ hãy bấm "Hiện chữ") • Cột phải: Dịch phản xạ sang tiếng Việt để AI chấm điểm.'
                : 'Cột trái: Đọc câu tiếng Việt (có thể nghe gợi ý hoặc bấm "Hiện chữ Hán") • Cột phải: Phản xạ dịch sang tiếng Trung.'}
            </p>
          </div>

          {/* Direction Switcher: Trung -> Việt or Việt -> Trung */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 self-start lg:self-auto shrink-0">
            <button
              type="button"
              id="reading-dir-zh-vi"
              onClick={() => setDirection('zh-vi')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                direction === 'zh-vi'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>🇨🇳 Trung</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              <span>🇻🇳 Việt</span>
            </button>

            <button
              type="button"
              id="reading-dir-vi-zh"
              onClick={() => setDirection('vi-zh')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                direction === 'vi-zh'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>🇻🇳 Việt</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              <span>🇨🇳 Trung</span>
            </button>
          </div>
        </div>

        {/* Source Mode Selector & Passage Picker */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Choose between Coherent Passages vs Vocabulary Sentences */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setContentMode('passages')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                contentMode === 'passages'
                  ? 'bg-primary-container text-on-primary-container border-primary/40 shadow-xs'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant/30 hover:border-primary/40'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">article</span>
              <span>Bài đọc theo đoạn văn ({passages.length} bài)</span>
            </button>

            <button
              type="button"
              onClick={() => setContentMode('vocab_sentences')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                contentMode === 'vocab_sentences'
                  ? 'bg-primary-container text-on-primary-container border-primary/40 shadow-xs'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant/30 hover:border-primary/40'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">bolt</span>
              <span>Câu thực tế từ cấp độ đang chọn ({wordsList.length} từ)</span>
            </button>
          </div>

          {/* Global Reveal / Hide Hanzi Toggle & Score Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleRevealAll}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                allHanziRevealed
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
                  : 'bg-surface-container-high text-on-surface border-outline-variant/30 hover:border-primary'
              }`}
              title="Bấm để ẩn/hiện toàn bộ chữ Hán ở cột bên trái"
            >
              <span className="material-symbols-outlined text-[16px]">
                {allHanziRevealed ? 'visibility_off' : 'visibility'}
              </span>
              <span>{allHanziRevealed ? 'Ẩn tất cả chữ Hán (Luyện nghe)' : 'Hiện tất cả chữ Hán'}</span>
            </button>

            {stats.count > 0 && (
              <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">workspace_premium</span>
                <span>
                  Điểm chuẩn xác: {stats.avgScore}% ({stats.count}/{activeSentences.length} câu)
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Sub-bar: Passage Dropdown OR Vocab Batch Refresh */}
        {contentMode === 'passages' ? (
          <div className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
              <label className="text-xs font-bold text-on-surface shrink-0 flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-[18px]">library_books</span>
                <span>Chọn bài đọc:</span>
              </label>
              <select
                value={selectedPassageId}
                onChange={(e) => setSelectedPassageId(e.target.value)}
                className="px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-xs font-bold text-primary outline-none focus:ring-2 focus:ring-primary flex-1"
              >
                {passages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.level} • {p.sentences.length} câu)
                  </option>
                ))}
              </select>
            </div>

            {/* AI Custom Passage Generator */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={customTopicInput}
                onChange={(e) => setCustomTopicInput(e.target.value)}
                placeholder="Nhập chủ đề muốn tạo bài đọc mới..."
                className="px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-xs text-on-surface outline-none focus:border-primary w-full sm:w-56"
              />
              <button
                type="button"
                onClick={handleGenerateNewPassage}
                disabled={isGeneratingPassage}
                className="px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-all flex items-center gap-1 shrink-0 disabled:opacity-50"
              >
                <span
                  className={`material-symbols-outlined text-[16px] ${
                    isGeneratingPassage ? 'animate-spin' : ''
                  }`}
                >
                  {isGeneratingPassage ? 'refresh' : 'auto_awesome'}
                </span>
                <span>{isGeneratingPassage ? 'Đang tạo...' : 'Tạo bài đọc AI'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-3.5 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="text-xs space-y-0.5">
              <span className="font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">style</span>
                <span>Nguồn câu ví dụ: {sourceLabel}</span>
              </span>
              <p className="text-[11px] text-on-surface-variant">
                Trích xuất trực tiếp 5 câu giao tiếp thực tế từ bộ từ vựng bạn đang chọn để luyện phản xạ nghe & dịch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setVocabBatchSeed((prev) => prev + 1);
                setUserTranslations({});
                setEvaluations({});
              }}
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shadow-xs hover:opacity-95 transition-all flex items-center gap-1.5 shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]">shuffle</span>
              <span>Đổi 5 câu mới</span>
            </button>
          </div>
        )}
      </div>

      {/* Column Headers on Desktop */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-5 px-4 text-xs font-black uppercase tracking-wider text-outline font-mono">
        <div className="lg:col-span-6 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
          <span>
            {direction === 'zh-vi'
              ? 'CỘT 1: TIẾNG TRUNG (NGHE TỪNG CÂU & BẤM HIỆN CHỮ NẾU NGHE KHÔNG RÕ)'
              : 'CỘT 1: ĐỀ BÀI TIẾNG VIỆT (CÓ THỂ NGHE MẪU & BẤM HIỆN CHỮ HÁN)'}
          </span>
        </div>
        <div className="lg:col-span-6 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>
            {direction === 'zh-vi'
              ? 'CỘT 2: BẢN DỊCH TIẾNG VIỆT CỦA BẠN (CHẤM ĐỘ CHUẨN XÁC)'
              : 'CỘT 2: BẢN DỊCH TIẾNG TRUNG CỦA BẠN (CHẤM PHẢN XẠ)'}
          </span>
        </div>
      </div>

      {/* Two-Column Sentence Rows */}
      <div className="space-y-4">
        {activeSentences.map((sentence, idx) => {
          const isHanziVisible = !!revealedHanziMap[sentence.id];
          const isPinyinVisible = !!revealedPinyinMap[sentence.id];
          const userVal = userTranslations[sentence.id] || '';
          const evalResult = evaluations[sentence.id];
          const isChecking = !!evaluatingIds[sentence.id];
          const isThisSentencePlaying = isPlayingAudio && currentPlayingText === sentence.hanzi;

          return (
            <div
              key={sentence.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 p-4 sm:p-5 rounded-3xl bg-surface-container-lowest border border-outline-variant/30 shadow-xs hover:border-primary/30 transition-all"
            >
              {/* COLUMN 1: SOURCE / AUDIO / REVEAL TEXT */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-3.5 bg-surface-container-low/70 p-4 rounded-2xl border border-outline-variant/20">
                {/* Top Action Row: Sentence Index + Audio Buttons + Reveal Button */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-mono font-black text-xs">
                    Câu #{idx + 1}
                  </span>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {/* Play Normal 1.0x */}
                    <button
                      type="button"
                      onClick={() => playAudio(sentence.hanzi, 1.0)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-2xs ${
                        isThisSentencePlaying
                          ? 'bg-primary text-on-primary ring-2 ring-primary ring-offset-1 animate-pulse'
                          : 'bg-primary text-on-primary hover:opacity-90'
                      }`}
                      title="Nghe câu tiếng Trung tốc độ chuẩn (1.0x)"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {isThisSentencePlaying ? 'graphic_eq' : 'volume_up'}
                      </span>
                      <span>{isThisSentencePlaying ? 'Đang phát...' : 'Nghe câu (1.0x)'}</span>
                    </button>

                    {/* Play Slow 0.75x */}
                    <button
                      type="button"
                      onClick={() => playAudio(sentence.hanzi, 0.75)}
                      className="px-2.5 py-1.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant text-xs font-bold transition-all flex items-center gap-1"
                      title="Nghe chậm từng chữ rõ thanh điệu (0.75x)"
                    >
                      <span className="material-symbols-outlined text-[15px]">speed</span>
                      <span>Chậm 0.75x</span>
                    </button>

                    {/* Toggle Reveal Hanzi Button ("nếu nghe không rõ thì tôi sẽ bấm hiện chữ") */}
                    <button
                      type="button"
                      onClick={() => toggleRevealHanzi(sentence.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 border ${
                        isHanziVisible
                          ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
                          : 'bg-surface-container-lowest text-primary border-primary/30 hover:bg-primary/10'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {isHanziVisible ? 'visibility_off' : 'visibility'}
                      </span>
                      <span>{isHanziVisible ? 'Ẩn chữ' : 'Hiện chữ'}</span>
                    </button>
                  </div>
                </div>

                {/* Sentence Content Display based on Direction */}
                {direction === 'zh-vi' ? (
                  /* TRUNG -> VIỆT MODE: Listen first, click to reveal Hanzi if unclear */
                  <div className="space-y-2.5 my-auto py-1">
                    {isHanziVisible ? (
                      <div className="space-y-2 animate-fadeIn">
                        <p className="text-xl sm:text-2xl font-hanzi-display font-bold text-on-surface leading-relaxed tracking-wide">
                          {sentence.hanzi}
                        </p>

                        {/* Pinyin line: show if showPinyin or user toggled pinyin */}
                        {(showPinyin || isPinyinVisible) ? (
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs sm:text-sm font-mono font-semibold text-primary">
                              {sentence.pinyin}
                            </p>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleRevealPinyin(sentence.id)}
                            className="text-[11px] font-bold text-primary hover:underline flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-[14px]">translate</span>
                            <span>Hiện phiên âm Pinyin</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      /* Hidden State for Listening Reflex Practice */
                      <div
                        onClick={() => toggleRevealHanzi(sentence.id)}
                        className="p-4 rounded-2xl border-2 border-dashed border-primary/30 bg-surface-container-lowest/80 hover:bg-primary/5 hover:border-primary/60 cursor-pointer transition-all flex flex-col items-center justify-center text-center gap-2 min-h-[96px]"
                      >
                        <div className="flex items-center gap-2 text-primary font-bold text-xs">
                          <span className="material-symbols-outlined text-[20px]">hearing</span>
                          <span>Đang ẩn chữ Hán để luyện phản xạ nghe</span>
                        </div>
                        <p className="text-[11px] text-on-surface-variant">
                          Hãy bấm <strong>"Nghe câu"</strong> ở trên để dịch. Nếu nghe chưa rõ,{' '}
                          <span className="text-primary font-bold underline">
                            bấm vào đây để hiện chữ Hán
                          </span>
                          .
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  /* VIỆT -> TRUNG MODE: Show Vietnamese sentence clearly, allow listening/revealing Chinese hint */
                  <div className="space-y-3 my-auto py-1">
                    <div className="p-3.5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-outline block">
                        Câu tiếng Việt cần dịch sang tiếng Trung:
                      </span>
                      <p className="text-base sm:text-lg font-bold text-on-surface leading-snug">
                        {sentence.vietnamese}
                      </p>
                    </div>

                    {isHanziVisible && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-1 animate-fadeIn">
                        <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase">
                          Chữ Hán gợi ý / Đáp án gốc:
                        </span>
                        <p className="text-lg font-hanzi-display font-bold text-on-surface">
                          {sentence.hanzi}
                        </p>
                        <p className="text-xs font-mono text-primary font-semibold">{sentence.pinyin}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Key Vocabulary Hints Footer */}
                {sentence.keyWords && sentence.keyWords.length > 0 && isHanziVisible && (
                  <div className="pt-2 border-t border-outline-variant/20 flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold text-outline">Từ vựng trong câu:</span>
                    {sentence.keyWords.map((kw, kIdx) => (
                      <button
                        key={kIdx}
                        type="button"
                        onClick={() => playAudio(kw.hanzi)}
                        className="px-2 py-0.5 rounded-lg bg-surface-container-lowest border border-outline-variant/40 hover:border-primary text-[11px] font-medium text-on-surface-variant flex items-center gap-1 transition-colors"
                        title="Bấm để nghe phát âm từ này"
                      >
                        <span className="font-hanzi-display font-bold text-primary">{kw.hanzi}</span>
                        <span className="font-mono text-[10px]">({kw.pinyin})</span>
                        <span>: {kw.meaning}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* COLUMN 2: USER TRANSLATION INPUT & AI ACCURACY GRADING */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-on-surface flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-primary text-[16px]">edit_square</span>
                      <span>
                        {direction === 'zh-vi'
                          ? 'Bản dịch Tiếng Việt của bạn:'
                          : 'Bản dịch Tiếng Trung của bạn (Chữ Hán hoặc Pinyin):'}
                      </span>
                    </label>
                    {userVal && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserTranslations((prev) => ({ ...prev, [sentence.id]: '' }));
                          setEvaluations((prev) => {
                            const next = { ...prev };
                            delete next[sentence.id];
                            return next;
                          });
                        }}
                        className="text-[11px] text-outline hover:text-rose-600 font-semibold"
                      >
                        Xóa làm lại
                      </button>
                    )}
                  </div>

                  {/* Translation Input Box */}
                  <div className="relative">
                    <textarea
                      rows={2}
                      value={userVal}
                      onChange={(e) =>
                        setUserTranslations((prev) => ({ ...prev, [sentence.id]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          if (userVal.trim() && !isChecking) {
                            handleEvaluateSentence(sentence);
                          }
                        }
                      }}
                      placeholder={
                        direction === 'zh-vi'
                          ? 'Nhập nghĩa tiếng Việt bạn nghe/đọc được tại đây... (Nhấn Enter để kiểm tra)'
                          : 'Nhập câu tiếng Trung (chữ Hán hoặc Pinyin)... (Nhấn Enter để kiểm tra)'
                      }
                      className="w-full p-3 rounded-2xl bg-surface-container-low border border-outline-variant/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium text-on-surface resize-none leading-relaxed"
                    />
                  </div>

                  {/* Submit / Check Button */}
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="text-[10px] text-outline">
                      Nhấn <kbd className="px-1.5 py-0.5 rounded bg-surface-container-high font-mono">Enter</kbd> để chấm nhanh từng câu
                    </span>

                    <button
                      type="button"
                      onClick={() => handleEvaluateSentence(sentence)}
                      disabled={isChecking || !userVal.trim()}
                      className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shadow-xs hover:opacity-95 disabled:opacity-40 transition-all flex items-center gap-1.5"
                    >
                      {isChecking ? (
                        <>
                          <span className="material-symbols-outlined animate-spin text-[16px]">refresh</span>
                          <span>Đang chấm...</span>
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-[16px]">fact_check</span>
                          <span>Kiểm tra độ chuẩn xác</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* AI Evaluation Feedback Card */}
                {evalResult && (
                  <div
                    className={`p-3.5 rounded-2xl border text-xs space-y-2.5 animate-fadeIn ${
                      evalResult.score >= 85
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : evalResult.score >= 60
                        ? 'bg-amber-500/10 border-amber-500/30'
                        : 'bg-rose-500/10 border-rose-500/30'
                    }`}
                  >
                    {/* Score & Verdict Header */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-black">
                        <span
                          className={`material-symbols-outlined text-[18px] ${
                            evalResult.score >= 85
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : evalResult.score >= 60
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {evalResult.score >= 85
                            ? 'check_circle'
                            : evalResult.score >= 60
                            ? 'tips_and_updates'
                            : 'error'}
                        </span>
                        <span
                          className={
                            evalResult.score >= 85
                              ? 'text-emerald-800 dark:text-emerald-300'
                              : evalResult.score >= 60
                              ? 'text-amber-800 dark:text-amber-300'
                              : 'text-rose-800 dark:text-rose-300'
                          }
                        >
                          {evalResult.verdictLabel}
                        </span>
                      </div>

                      <span className="px-2.5 py-0.5 rounded-full font-mono font-black text-[11px] bg-surface-container-lowest border border-outline-variant/30 text-on-surface">
                        {evalResult.score}/100 điểm
                      </span>
                    </div>

                    {/* Detailed Feedback */}
                    <p className="text-on-surface leading-relaxed font-medium">{evalResult.feedback}</p>

                    {/* Standard Translation Comparison */}
                    <div className="p-2.5 rounded-xl bg-surface-container-lowest/90 border border-outline-variant/25 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-outline">
                          Đáp án chuẩn tham chiếu:
                        </span>
                        <button
                          type="button"
                          onClick={() => playAudio(sentence.hanzi)}
                          className="text-[11px] font-bold text-primary hover:underline flex items-center gap-0.5"
                        >
                          <span className="material-symbols-outlined text-[14px]">volume_up</span>
                          <span>Nghe lại câu</span>
                        </button>
                      </div>
                      <p className="font-bold text-on-surface text-xs sm:text-sm">
                        {direction === 'zh-vi' ? sentence.vietnamese : sentence.hanzi}
                      </p>
                      <p className="text-[11px] font-mono text-primary">
                        {sentence.hanzi} ({sentence.pinyin})
                      </p>
                    </div>

                    {/* Missed Keywords if any */}
                    {evalResult.missedKeywords && evalResult.missedKeywords.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300">
                          Từ cần lưu ý:
                        </span>
                        {evalResult.missedKeywords.map((mk, mIdx) => (
                          <span
                            key={mIdx}
                            className="px-2 py-0.5 rounded-md bg-surface-container-lowest border border-rose-500/30 text-[11px] font-semibold text-on-surface"
                          >
                            {mk.word} {mk.pinyin ? `(${mk.pinyin})` : ''}: {mk.meaning}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Summary & Batch Check Bar */}
      <div className="p-4 sm:p-5 rounded-3xl bg-surface-container-low border border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-on-surface-variant flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">psychology</span>
          <span>
            Mẹo luyện phản xạ: Hãy nghe câu tiếng Trung 2 lần ở tốc độ 1.0x trước khi bấm <strong>Hiện chữ</strong>.
          </span>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={() => {
              setUserTranslations({});
              setEvaluations({});
              setRevealedHanziMap({});
              setRevealedPinyinMap({});
            }}
            className="px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-bold transition-colors"
          >
            Làm lại bài này
          </button>

          <button
            type="button"
            onClick={handleEvaluateAll}
            disabled={isEvaluatingAll}
            className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-black shadow-md hover:opacity-95 disabled:opacity-50 transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">
              {isEvaluatingAll ? 'refresh' : 'done_all'}
            </span>
            <span>{isEvaluatingAll ? 'Đang chấm toàn bộ...' : 'Chấm điểm tất cả các câu'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
