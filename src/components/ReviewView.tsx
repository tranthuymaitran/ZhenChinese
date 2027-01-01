import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { SavedWord, PracticeMode, HSKLevel } from '../types';
import { HOTLINK_IMAGES, SAMPLE_SAVED_WORDS } from '../data/chineseData';
import {
  HSK1_MAEJIN_500_WORDS,
  HSK_BAND_OPTIONS,
  MaejinWord,
  HskBandOption,
} from '../data/hsk1MaejinData';
import {
  playChineseAudio,
  stopChineseAudio,
  getStoredSpeechSpeed,
  setStoredSpeechSpeed,
  getStoredAudioEngine,
  setStoredAudioEngine,
  subscribeAudioState,
  AudioEngineType,
} from '../utils/chineseAudio';
import { ReadingComprehensionPractice } from './ReadingComprehensionPractice';

interface ReviewViewProps {
  savedWords: SavedWord[];
  userHsk: HSKLevel;
  showPinyin?: boolean;
}

export interface UnifiedWordItem {
  id: string;
  stt?: number;
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  hskLevel: string;
  wordType?: string;
  example?: string;
  examplePinyin?: string;
  exampleMeaning?: string;
}

export const ReviewView: React.FC<ReviewViewProps> = ({
  savedWords,
  userHsk: _userHsk,
  showPinyin = true,
}) => {
  // Source Selection: 'bookmarks' or 'hsk'
  const [selectedSource, setSelectedSource] = useState<'bookmarks' | 'hsk'>('hsk');
  const [selectedHskBand, setSelectedHskBand] = useState<string>('hsk1-all');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('flashcard');
  const [isSessionActive, setIsSessionActive] = useState(false);

  // Search/Filter in word preview table
  const [wordSearchTerm, setWordSearchTerm] = useState('');
  const [showWordListModal, setShowWordListModal] = useState(false);

  // Flashcard State
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz State
  const [quizQuestions, setQuizQuestions] = useState<
    {
      id: string;
      word: UnifiedWordItem;
      type: 'hanziToMeaning' | 'meaningToHanzi';
      question: string;
      options: string[];
      correctAnswer: string;
      userAnswer: string | null;
    }[]
  >([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Matching Game State
  const [gamePairs, setGamePairs] = useState<{ id: string; hanzi: string; pinyin: string; meaning: string }[]>([]);
  const [selectedHanziId, setSelectedHanziId] = useState<string | null>(null);
  const [selectedMeaningId, setSelectedMeaningId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [gameScore, setGameScore] = useState(0);
  const [gameAttempts, setGameAttempts] = useState(0);

  // AI Roleplay Chat State
  const [roleplayMessages, setRoleplayMessages] = useState<
    { sender: 'user' | 'ai'; text: string; pinyin?: string; translation?: string; feedback?: string }[]
  >([
    {
      sender: 'ai',
      text: '你好！我是你的中文AI导游。今天我们要在北京四合院见面，你想了解些什么呢？',
      pinyin:
        'Nǐ hǎo! Wǒ shì nǐ de Zhōngwén AI dǎoyóu. Jīntiān wǒmen yào zài Běijīng sìhéyuàn xiāngyuàn, nǐ xiǎng liǎojiě xiē shénme ne?',
      translation:
        'Xin chào! Tôi là hướng dẫn viên AI tiếng Trung của bạn. Hôm nay chúng ta gặp nhau ở Tứ Hợp Viện Bắc Kinh, bạn muốn tìm hiểu điều gì?',
    },
  ]);
  const [roleplayInput, setRoleplayInput] = useState('');
  const [isRoleplayLoading, setIsRoleplayLoading] = useState(false);

  // Filter words based on selected source & HSK Band
  const currentWordsList: UnifiedWordItem[] = useMemo(() => {
    if (selectedSource === 'bookmarks') {
      const sourceList = savedWords.length > 0 ? savedWords : SAMPLE_SAVED_WORDS;
      return sourceList.map((w, idx) => ({
        id: w.id || `bookmark-${idx}`,
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        hanViet: w.hanViet,
        meaning: w.meaning,
        hskLevel: w.hskLevel,
      }));
    }

    // Source is 'hsk'
    let filtered: MaejinWord[] = HSK1_MAEJIN_500_WORDS;
    const bandOption = HSK_BAND_OPTIONS.find((opt) => opt.id === selectedHskBand);

    if (bandOption?.range) {
      const [start, end] = bandOption.range;
      filtered = filtered.filter((w) => w.stt >= start && w.stt <= end);
    } else if (bandOption?.typeFilter) {
      const types = bandOption.typeFilter.split(',');
      filtered = filtered.filter((w) => types.some((t) => w.wordType.includes(t)));
    }

    return filtered.map((w) => ({
      id: `hsk1-${w.stt}`,
      stt: w.stt,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      hanViet: w.hanViet,
      meaning: w.meaning,
      hskLevel: `HSK 1 (STT #${w.stt})`,
      wordType: w.wordType,
      example: w.example,
      examplePinyin: w.examplePinyin,
      exampleMeaning: w.exampleMeaning,
    }));
  }, [selectedSource, selectedHskBand, savedWords]);

  const currentWord = currentWordsList[currentCardIndex % (currentWordsList.length || 1)] || currentWordsList[0];

  // Audio Playback State & Controls
  const [audioSpeed, setAudioSpeed] = useState<number>(() => getStoredSpeechSpeed());
  const [audioEngine, setAudioEngineState] = useState<AudioEngineType>(() => getStoredAudioEngine());
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentPlayingText, setCurrentPlayingText] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeAudioState((playing, text) => {
      setIsPlayingAudio(playing);
      setCurrentPlayingText(text);
    });
    return () => {
      unsub();
      stopChineseAudio();
    };
  }, []);

  const handleToggleSpeed = () => {
    const nextSpeed = audioSpeed === 1.0 ? 0.75 : 1.0;
    setAudioSpeed(nextSpeed);
    setStoredSpeechSpeed(nextSpeed);
  };

  const handleToggleEngine = () => {
    const nextEngine = audioEngine === 'studio' ? 'browser' : 'studio';
    setAudioEngineState(nextEngine);
    setStoredAudioEngine(nextEngine);
  };

  // Helper to play standard Mandarin audio
  const playAudio = useCallback((text: string, customSpeed?: number) => {
    playChineseAudio(text, {
      speed: customSpeed ?? audioSpeed,
      engine: audioEngine,
    });
  }, [audioSpeed, audioEngine]);

  // Initialize Quiz when switching to quiz mode
  const initQuiz = useCallback(() => {
    if (!currentWordsList || currentWordsList.length === 0) return;
    const pool = [...currentWordsList];
    // Shuffle pool
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const selected10 = pool.slice(0, Math.min(10, pool.length));

    const generated = selected10.map((targetWord, qIdx) => {
      const isHanziToMeaning = qIdx % 2 === 0;
      const correctAnswer = isHanziToMeaning ? targetWord.meaning : targetWord.hanzi;

      // Pick 3 random distractors from remaining words
      const distractors = currentWordsList
        .filter((w) => w.id !== targetWord.id)
        .map((w) => (isHanziToMeaning ? w.meaning : w.hanzi));
      // Shuffle distractors
      for (let i = distractors.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [distractors[i], distractors[j]] = [distractors[j], distractors[i]];
      }
      const choices = [correctAnswer, ...distractors.slice(0, 3)];
      // Shuffle choices
      for (let i = choices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [choices[i], choices[j]] = [choices[j], choices[i]];
      }

      return {
        id: `quiz-q-${qIdx}`,
        word: targetWord,
        type: isHanziToMeaning ? ('hanziToMeaning' as const) : ('meaningToHanzi' as const),
        question: isHanziToMeaning
          ? `Từ "${targetWord.hanzi}" (${targetWord.pinyin}) có nghĩa là gì?`
          : `Từ nào trong tiếng Trung có nghĩa là: "${targetWord.meaning}"?`,
        options: choices,
        correctAnswer,
        userAnswer: null,
      };
    });

    setQuizQuestions(generated);
    setCurrentQuizIndex(0);
    setQuizScore(0);
    setQuizSubmitted(false);
  }, [currentWordsList]);

  // Initialize Matching Game
  const initGame = useCallback(() => {
    if (!currentWordsList || currentWordsList.length === 0) return;
    const pool = [...currentWordsList];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const sample = pool.slice(0, Math.min(6, pool.length)).map((w) => ({
      id: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      meaning: w.meaning,
    }));
    setGamePairs(sample);
    setSelectedHanziId(null);
    setSelectedMeaningId(null);
    setMatchedIds([]);
    setGameScore(0);
    setGameAttempts(0);
  }, [currentWordsList]);

  // Handle Game Tile Match
  const handleHanziTileClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedHanziId(id);
    if (selectedMeaningId) {
      checkMatch(id, selectedMeaningId);
    }
  };

  const handleMeaningTileClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedMeaningId(id);
    if (selectedHanziId) {
      checkMatch(selectedHanziId, id);
    }
  };

  const checkMatch = (hanziId: string, meaningId: string) => {
    setGameAttempts((prev) => prev + 1);
    if (hanziId === meaningId) {
      // Correct match!
      setMatchedIds((prev) => [...prev, hanziId]);
      setGameScore((prev) => prev + 10);
      setSelectedHanziId(null);
      setSelectedMeaningId(null);
      // Play audio for matched word
      const target = gamePairs.find((p) => p.id === hanziId);
      if (target) {
        playAudio(target.hanzi);
      }
    } else {
      // Wrong match
      setTimeout(() => {
        setSelectedHanziId(null);
        setSelectedMeaningId(null);
      }, 500);
    }
  };

  // Re-initialize quiz or game when entering active session
  useEffect(() => {
    if (isSessionActive) {
      if (practiceMode === 'quiz') {
        initQuiz();
      } else if (practiceMode === 'game') {
        initGame();
      }
    }
  }, [isSessionActive, practiceMode, initQuiz, initGame]);

  // Flashcard controls
  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % currentWordsList.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + currentWordsList.length) % currentWordsList.length);
  };

  const handleShuffleCards = () => {
    setIsFlipped(false);
    const randomIndex = Math.floor(Math.random() * currentWordsList.length);
    setCurrentCardIndex(randomIndex);
  };

  // AI Roleplay Handlers
  const handleSendRoleplay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleplayInput.trim() || isRoleplayLoading) return;

    const userText = roleplayInput.trim();
    setRoleplayInput('');
    setRoleplayMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsRoleplayLoading(true);

    try {
      const res = await fetch('/api/ai/roleplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: userText }],
          topic: `Giao tiếp thực tế theo trình độ ${selectedSource === 'hsk' ? selectedHskBand : 'HSK 1'}`,
        }),
      });
      const data = await res.json();
      setRoleplayMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.replyHanzi,
          pinyin: data.pinyin,
          translation: data.vietnameseTranslation,
          feedback: data.grammarFeedback,
        },
      ]);
    } catch (err) {
      console.error(err);
      setRoleplayMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: '太棒了！你的表达非常清晰。',
          translation: 'Tuyệt vời! Cách diễn đạt của bạn rất rõ ràng.',
        },
      ]);
    } finally {
      setIsRoleplayLoading(false);
    }
  };

  const currentHskOption = HSK_BAND_OPTIONS.find((opt) => opt.id === selectedHskBand) || HSK_BAND_OPTIONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold font-title-md">
            TRUNG TÂM LUYỆN TẬP
          </span>
          <span className="text-xs text-on-surface-variant font-mono">
            HSK 1: 500 TỪ VỰNG CHUẨN MAEJIN
          </span>
        </div>
        <h1 className="text-3xl font-black font-title-md text-on-surface">Luyện Tập & Ghi Nhớ Từ Vựng</h1>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Chọn nguồn từ vựng từ bộ giáo trình 500 từ HSK 1 Maejin hoặc danh sách cá nhân đã lưu để bắt đầu ôn tập.
        </p>
      </div>

      {!isSessionActive ? (
        /* Setup Practice Session Options */
        <div className="space-y-8">
          {/* Step 1: Chọn Nguồn Từ Vựng */}
          <div className="space-y-4">
            <h2 className="text-base font-bold font-title-md text-on-surface flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs flex items-center justify-center font-bold">
                1
              </span>
              <span>Chọn nguồn từ vựng muốn ôn tập:</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Option A: Bookmark / Saved Words (Preserved exactly as requested) */}
              <div
                id="source-bookmarks-card"
                onClick={() => setSelectedSource('bookmarks')}
                className={`p-6 rounded-3xl border cursor-pointer transition-all relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  selectedSource === 'bookmarks'
                    ? 'bg-primary-container/20 border-primary ring-2 ring-primary shadow-md'
                    : 'bg-surface-container-lowest border-outline-variant/30 hover:border-primary/50'
                }`}
              >
                <div className="space-y-2 z-10 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold text-[10px]">
                      Cá Nhân Hóa
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-bold text-[10px]">
                      {savedWords.length > 0 ? `${savedWords.length} từ` : '32 từ mẫu'}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface font-title-md">Từ vựng đã Bookmark / Lưu</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {savedWords.length > 0
                      ? `Bộ sưu tập riêng gồm ${savedWords.length} từ vựng bạn đã đánh dấu khi tra cứu từ điển.`
                      : 'Các từ vựng bạn đã đánh dấu khi tra cứu từ điển để ghi nhớ và ôn lại bất cứ lúc nào.'}
                  </p>
                  <p className="text-[11px] text-on-surface-variant/80 italic pt-1">
                    Bấm lưu biểu tượng Bookmark ở bất kỳ từ nào để đưa vào danh sách này.
                  </p>
                </div>
                <img
                  src={HOTLINK_IMAGES.bookmarkIllustration}
                  alt="Bookmarks"
                  className="w-20 h-20 object-contain opacity-90 shrink-0 self-center sm:self-auto"
                />
              </div>

              {/* Option B: By HSK Band - UPDATED ACCORDING TO USER'S 500-WORD MAEJIN FILE */}
              <div
                id="source-hsk-card"
                onClick={() => setSelectedSource('hsk')}
                className={`p-6 rounded-3xl border cursor-pointer transition-all relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  selectedSource === 'hsk'
                    ? 'bg-primary-container/20 border-primary ring-2 ring-primary shadow-md'
                    : 'bg-surface-container-lowest border-outline-variant/30 hover:border-primary/50'
                }`}
              >
                <div className="space-y-2 z-10 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-bold text-[10px]">
                      Chuẩn 500 Từ Maejin
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-[10px]">
                      Đầy Đủ Cấp Độ Mới
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-on-surface font-title-md">Loại Từ vựng theo Band HSK</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Toàn bộ 500 từ vựng cốt lõi HSK 1 kèm phiên âm, dịch nghĩa và câu ví dụ thực tế được phân loại rõ ràng.
                  </p>
                  
                  {/* HSK Band Selector Dropdown */}
                  <div className="pt-2 flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold text-on-surface-variant flex items-center justify-between">
                      <span>Chọn cấp độ / chuyên đề ôn tập:</span>
                      <span className="text-primary font-mono">{currentHskOption.count} từ</span>
                    </label>
                    <select
                      id="hsk-band-select"
                      value={selectedHskBand}
                      onChange={(e) => {
                        setSelectedHskBand(e.target.value);
                        setCurrentCardIndex(0);
                        setIsFlipped(false);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full px-3 py-2 rounded-xl bg-surface-container-high border border-outline-variant text-xs font-bold text-primary outline-none focus:ring-2 focus:ring-primary"
                    >
                      <optgroup label="--- PHÂN THEO CẤP ĐỘ TIẾN ĐỘ (100 TỪ / CẤP) ---">
                        <option value="hsk1-all">⭐ HSK 1 - Toàn bộ 500 từ (Trọn bộ Maejin - 500 từ)</option>
                        <option value="hsk1-lv1">HSK 1 - Cấp độ 1 (Từ 1 - 100): Nhập môn & Nền tảng</option>
                        <option value="hsk1-lv2">HSK 1 - Cấp độ 2 (Từ 101 - 200): Sinh hoạt & Giao tiếp</option>
                        <option value="hsk1-lv3">HSK 1 - Cấp độ 3 (Từ 201 - 300): Mua sắm & Thời gian</option>
                        <option value="hsk1-lv4">HSK 1 - Cấp độ 4 (Từ 301 - 400): Trường học & Đời sống</option>
                        <option value="hsk1-lv5">HSK 1 - Cấp độ 5 (Từ 401 - 500): Cấu trúc & Nâng cao</option>
                      </optgroup>
                      <optgroup label="--- PHÂN THEO CHUYÊN ĐỀ TỪ LOẠI ---">
                        <option value="hsk1-dong-tu">📌 HSK 1 - Chuyên đề Động từ (Verbs - 168 từ)</option>
                        <option value="hsk1-danh-tu">📌 HSK 1 - Chuyên đề Danh từ (Nouns - 196 từ)</option>
                        <option value="hsk1-tinh-tu">📌 HSK 1 - Chuyên đề Tính từ (Adjectives - 42 từ)</option>
                        <option value="hsk1-ngu-phap">📌 HSK 1 - Phó từ, Trợ từ, Đại từ & Liên từ (94 từ)</option>
                      </optgroup>
                    </select>
                  </div>
                </div>
                <img
                  src={HOTLINK_IMAGES.hskIllustration}
                  alt="HSK Band"
                  className="w-20 h-20 object-contain opacity-90 shrink-0 self-center sm:self-auto"
                />
              </div>
            </div>

            {/* Quick Preview Information of Selected Level */}
            <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[22px]">library_books</span>
                <div>
                  <span className="font-bold text-on-surface">
                    Đang chọn: {selectedSource === 'bookmarks' ? 'Từ vựng đã lưu' : currentHskOption.label}
                  </span>
                  <p className="text-[11px] text-on-surface-variant">
                    {selectedSource === 'bookmarks'
                      ? 'Nguồn ôn tập dựa trên các từ vựng do bạn chủ động lưu lại khi học.'
                      : currentHskOption.desc}
                  </p>
                </div>
              </div>

              {selectedSource === 'hsk' && (
                <button
                  type="button"
                  onClick={() => setShowWordListModal(true)}
                  className="px-3.5 py-1.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-primary font-bold text-xs flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  <span>Xem danh sách ({currentWordsList.length} từ)</span>
                </button>
              )}
            </div>
          </div>

          {/* Step 2: Chọn Hình Thức Luyện Tập */}
          <div className="space-y-4">
            <h2 className="text-base font-bold font-title-md text-on-surface flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-primary text-on-primary text-xs flex items-center justify-center font-bold">
                2
              </span>
              <span>Chọn hình thức luyện tập:</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                {
                  id: 'flashcard',
                  title: 'Flashcard Lật Thẻ',
                  icon: 'style',
                  desc: 'Lật mặt xem nghĩa, âm Hán Việt và câu ví dụ thực tế',
                },
                {
                  id: 'quiz',
                  title: 'Làm Bài Kiểm Tra',
                  icon: 'quiz',
                  desc: 'Trắc nghiệm 10 câu chọn đáp án đúng theo cấp độ đã chọn',
                },
                {
                  id: 'game',
                  title: 'Trò Chơi Nối Chữ',
                  icon: 'extension',
                  desc: 'Ghép cặp chữ Hán với nghĩa tiếng Việt tương ứng',
                },
                {
                  id: 'ai',
                  title: 'Nhập Vai Với AI',
                  icon: 'smart_toy',
                  desc: 'Hội thoại tiếng Trung trực tiếp cùng trợ lý Gemini',
                },
                {
                  id: 'reading',
                  title: 'Luyện Đọc Hiểu',
                  icon: 'menu_book',
                  desc: 'Nghe từng câu, bấm hiện chữ & dịch phản xạ Trung ↔ Việt',
                },
              ].map((mode) => {
                const isSelected = practiceMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    id={`practice-mode-${mode.id}`}
                    onClick={() => setPracticeMode(mode.id as PracticeMode)}
                    className={`p-5 rounded-3xl border text-left transition-all flex flex-col justify-between h-40 ${
                      isSelected
                        ? 'bg-primary text-on-primary border-primary shadow-lg scale-102'
                        : 'bg-surface-container-lowest border-outline-variant/30 hover:border-primary/50 text-on-surface'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`material-symbols-outlined text-[28px] ${
                          isSelected ? 'text-on-primary' : 'text-primary'
                        }`}
                      >
                        {mode.icon}
                      </span>
                      {isSelected && (
                        <span className="material-symbols-outlined text-[20px]">check_circle</span>
                      )}
                    </div>
                    <div>
                      <strong className="font-bold text-sm block font-title-md">{mode.title}</strong>
                      <span
                        className={`text-[11px] leading-tight block mt-1 ${
                          isSelected ? 'text-on-primary/80' : 'text-on-surface-variant'
                        }`}
                      >
                        {mode.desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Launch Session CTA */}
          <div className="text-center pt-4">
            <button
              id="start-practice-btn"
              onClick={() => {
                setIsSessionActive(true);
                setCurrentCardIndex(0);
                setIsFlipped(false);
              }}
              className="px-10 py-4 rounded-2xl bg-primary text-on-primary font-black text-base shadow-xl shadow-primary/30 hover:opacity-95 active:scale-98 transition-all inline-flex items-center gap-3"
            >
              <span className="material-symbols-outlined text-[22px]">play_arrow</span>
              <span>Bắt Đầu Luyện Tập ngay ({currentWordsList.length} từ)</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Practice Session Interface */
        <div className={`space-y-6 mx-auto ${practiceMode === 'reading' ? 'max-w-6xl' : 'max-w-3xl'}`}>
          {/* Top Session Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/30">
            <button
              id="exit-practice-btn"
              onClick={() => setIsSessionActive(false)}
              className="text-xs font-bold text-on-surface-variant hover:text-primary flex items-center gap-1 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              <span>Đổi hình thức ôn tập</span>
            </button>
            <div className="flex flex-wrap items-center gap-2">
              {/* Audio Engine Selector */}
              <button
                type="button"
                onClick={handleToggleEngine}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors"
                title="Bấm để đổi bộ phát âm (Giọng chuẩn bản xứ hoặc Giọng máy)"
              >
                <span className="material-symbols-outlined text-[13px] text-primary">
                  {audioEngine === 'studio' ? 'verified' : 'tune'}
                </span>
                <span>{audioEngine === 'studio' ? 'Giọng chuẩn bản xứ' : 'Giọng máy thiết bị'}</span>
              </button>

              {/* Speed Selector */}
              <button
                type="button"
                onClick={handleToggleSpeed}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors ${
                  audioSpeed === 0.75
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400 font-mono'
                    : 'bg-surface-container-high text-on-surface-variant font-mono'
                }`}
                title="Tốc độ phát âm (Bấm để đổi 1.0x hoặc 0.75x)"
              >
                <span className="material-symbols-outlined text-[13px]">speed</span>
                <span>{audioSpeed}x</span>
              </button>

              <span className="text-xs font-bold text-primary max-w-[200px] truncate hidden sm:inline">
                {selectedSource === 'bookmarks' ? 'Từ đã Bookmark' : currentHskOption.label}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-surface-container-high text-on-surface-variant">
                {currentWordsList.length} từ
              </span>
            </div>
          </div>

          {/* Mode 1: Flashcard Lật Thẻ */}
          {practiceMode === 'flashcard' && currentWord && (
            <div className="space-y-6">
              {/* Flashcard Component */}
              <div
                id="flashcard-container"
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-full min-h-[360px] rounded-3xl bg-surface-container-lowest border-2 border-primary/20 shadow-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer relative select-none transition-all duration-300 card-level-2 bg-grid hover:border-primary/40"
              >
                <div className="absolute top-4 left-4 flex items-center gap-1.5">
                  {currentWord.stt && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-mono">
                      STT #{currentWord.stt}
                    </span>
                  )}
                  {currentWord.wordType && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {currentWord.wordType}
                    </span>
                  )}
                </div>

                <span className="absolute top-4 right-4 text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container">
                  {isFlipped ? 'Mặt sau (Nghĩa & Ví dụ)' : 'Mặt trước (Bấm để lật)'}
                </span>

                {!isFlipped ? (
                  /* Front of Card: Hanzi + Pinyin + Audio */
                  <div className="space-y-4 my-auto">
                    <div className="text-7xl font-hanzi-display font-black text-primary tracking-wide">
                      {currentWord.hanzi}
                    </div>
                    {showPinyin && (
                      <p className="text-2xl font-bold text-on-surface font-mono tracking-wider">
                        {currentWord.pinyin}
                      </p>
                    )}

                    {/* Dual Audio Controls: Standard 1.0x & Slow 0.75x */}
                    <div className="flex items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playAudio(currentWord.hanzi, 1.0);
                        }}
                        className={`px-4 py-2.5 rounded-full transition-all inline-flex items-center gap-1.5 text-xs font-bold shadow-sm ${
                          isPlayingAudio && currentPlayingText === currentWord.hanzi
                            ? 'bg-primary text-on-primary ring-2 ring-primary ring-offset-2 animate-pulse'
                            : 'bg-primary/10 text-primary hover:bg-primary/20'
                        }`}
                        title="Phát âm chuẩn tiếng Trung (1.0x)"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          {isPlayingAudio && currentPlayingText === currentWord.hanzi ? 'graphic_eq' : 'volume_up'}
                        </span>
                        <span>Phát âm (1.0x)</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playAudio(currentWord.hanzi, 0.75);
                        }}
                        className="px-3.5 py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant transition-all inline-flex items-center gap-1.5 text-xs font-bold"
                        title="Nghe chậm rõ 4 thanh điệu (0.75x)"
                      >
                        <span className="material-symbols-outlined text-[18px]">speed</span>
                        <span>Nghe chậm (0.75x)</span>
                      </button>
                    </div>

                    <p className="text-[11px] text-on-surface-variant/70 italic">
                      Bấm vào thẻ hoặc phím bất kỳ để lật xem dịch nghĩa và ví dụ
                    </p>
                  </div>
                ) : (
                  /* Back of Card: Meaning, Han Viet, and Real Example Sentence */
                  <div className="space-y-4 max-w-lg text-center my-auto w-full">
                    <div className="space-y-1">
                      <div className="text-2xl font-bold text-primary font-title-md">
                        {currentWord.hanViet}
                      </div>
                      <p className="text-lg font-bold text-on-surface">{currentWord.meaning}</p>
                    </div>

                    {/* Example Sentence from Official Maejin Document */}
                    {currentWord.example && (
                      <div className="mt-4 pt-3 border-t border-outline-variant/30 text-left bg-surface-container-low p-4 rounded-2xl space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] text-primary font-bold">
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">format_quote</span>
                            <span>Ví dụ câu thực tế:</span>
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              playAudio(currentWord.example!);
                            }}
                            className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg transition-all ${
                              isPlayingAudio && currentPlayingText === currentWord.example
                                ? 'bg-primary text-on-primary animate-pulse'
                                : 'hover:text-primary bg-primary/10 text-primary'
                            }`}
                            title="Nghe phát âm chuẩn câu ví dụ"
                          >
                            <span className="material-symbols-outlined text-[14px]">
                              {isPlayingAudio && currentPlayingText === currentWord.example ? 'graphic_eq' : 'volume_up'}
                            </span>
                            <span>{isPlayingAudio && currentPlayingText === currentWord.example ? 'Đang đọc...' : 'Nghe câu'}</span>
                          </button>
                        </div>
                        <p className="font-hanzi-display text-base font-bold text-on-surface leading-snug">
                          {currentWord.example}
                        </p>
                        {currentWord.examplePinyin && (
                          <p className="text-xs text-primary font-mono">{currentWord.examplePinyin}</p>
                        )}
                        {currentWord.exampleMeaning && (
                          <p className="text-xs text-on-surface-variant font-medium pt-1 border-t border-outline-variant/20">
                            {currentWord.exampleMeaning}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-2 pt-2">
                      <span className="text-[11px] text-on-surface-variant font-mono">
                        {currentWord.hskLevel}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Flashcard Navigation Controls */}
              <div className="flex items-center justify-between gap-4">
                <button
                  id="prev-flashcard-btn"
                  onClick={handlePrevCard}
                  className="px-5 py-3 rounded-2xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest font-bold text-xs flex items-center gap-1 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                  <span>Thẻ trước</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleShuffleCards}
                    className="p-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant transition-colors"
                    title="Xáo trộn ngẫu nhiên"
                  >
                    <span className="material-symbols-outlined text-[18px]">shuffle</span>
                  </button>
                  <span className="text-xs font-bold text-outline font-mono">
                    {currentCardIndex + 1} / {currentWordsList.length}
                  </span>
                </div>

                <button
                  id="next-flashcard-btn"
                  onClick={handleNextCard}
                  className="px-5 py-3 rounded-2xl bg-primary text-on-primary font-bold text-xs flex items-center gap-1 shadow-md hover:opacity-95 transition-all"
                >
                  <span>Thẻ tiếp theo</span>
                  <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                </button>
              </div>
            </div>
          )}

          {/* Mode 2: Interactive Quiz (Làm Bài Kiểm Tra) */}
          {practiceMode === 'quiz' && (
            <div className="space-y-6">
              {quizQuestions.length > 0 && !quizSubmitted ? (
                <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl card-level-2 border border-outline-variant/30 space-y-6">
                  {/* Quiz Header */}
                  <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs font-mono">
                        {currentQuizIndex + 1}
                      </span>
                      <span className="text-xs font-bold text-on-surface">
                        Câu hỏi {currentQuizIndex + 1} / {quizQuestions.length}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                        Điểm: {quizScore}
                      </span>
                    </div>
                  </div>

                  {/* Question */}
                  {quizQuestions[currentQuizIndex] && (
                    <div className="space-y-6">
                      <div className="p-5 rounded-2xl bg-surface-container-low text-center space-y-3">
                        <span className="text-[11px] font-bold text-primary uppercase tracking-wider font-mono">
                          {quizQuestions[currentQuizIndex].type === 'hanziToMeaning'
                            ? 'Chọn nghĩa tiếng Việt chính xác'
                            : 'Chọn chữ Hán tương ứng'}
                        </span>
                        <div className="text-3xl sm:text-4xl font-black font-hanzi-display text-on-surface">
                          {quizQuestions[currentQuizIndex].type === 'hanziToMeaning'
                            ? quizQuestions[currentQuizIndex].word.hanzi
                            : quizQuestions[currentQuizIndex].word.meaning}
                        </div>
                        {quizQuestions[currentQuizIndex].type === 'hanziToMeaning' && showPinyin && (
                          <p className="text-base font-bold text-primary font-mono">
                            {quizQuestions[currentQuizIndex].word.pinyin}
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() => playAudio(quizQuestions[currentQuizIndex].word.hanzi)}
                          className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold inline-flex items-center gap-1 hover:bg-primary/20"
                        >
                          <span className="material-symbols-outlined text-[16px]">volume_up</span>
                          <span>Phát âm</span>
                        </button>
                      </div>

                      {/* 4 Choices */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {quizQuestions[currentQuizIndex].options.map((option, optIdx) => {
                          const isAnswered = quizQuestions[currentQuizIndex].userAnswer !== null;
                          const isSelected = quizQuestions[currentQuizIndex].userAnswer === option;
                          const isCorrect = option === quizQuestions[currentQuizIndex].correctAnswer;

                          let btnClasses =
                            'p-4 rounded-2xl border text-left font-bold text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ';

                          if (!isAnswered) {
                            btnClasses +=
                              'bg-surface-container-low border-outline-variant/40 hover:border-primary hover:bg-surface-container-high text-on-surface';
                          } else if (isCorrect) {
                            btnClasses +=
                              'bg-emerald-100 border-emerald-500 text-emerald-900 dark:bg-emerald-950 dark:border-emerald-600 dark:text-emerald-200';
                          } else if (isSelected && !isCorrect) {
                            btnClasses +=
                              'bg-rose-100 border-rose-500 text-rose-900 dark:bg-rose-950 dark:border-rose-600 dark:text-rose-200';
                          } else {
                            btnClasses +=
                              'bg-surface-container-low border-outline-variant/20 opacity-50 text-on-surface';
                          }

                          return (
                            <button
                              key={optIdx}
                              disabled={isAnswered}
                              onClick={() => {
                                const q = quizQuestions[currentQuizIndex];
                                q.userAnswer = option;
                                if (option === q.correctAnswer) {
                                  setQuizScore((prev) => prev + 10);
                                }
                                setQuizQuestions([...quizQuestions]);
                              }}
                              className={btnClasses}
                            >
                              <span>{option}</span>
                              {isAnswered && isCorrect && (
                                <span className="material-symbols-outlined text-emerald-600 text-[20px]">
                                  check_circle
                                </span>
                              )}
                              {isAnswered && isSelected && !isCorrect && (
                                <span className="material-symbols-outlined text-rose-600 text-[20px]">
                                  cancel
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Explanation & Next */}
                      {quizQuestions[currentQuizIndex].userAnswer !== null && (
                        <div className="p-4 rounded-2xl bg-surface-container-high border border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
                          <div className="space-y-1 text-xs">
                            <p className="font-bold text-on-surface">
                              Đáp án đúng: {quizQuestions[currentQuizIndex].correctAnswer}
                            </p>
                            <p className="text-on-surface-variant">
                              Âm Hán Việt: {quizQuestions[currentQuizIndex].word.hanViet} | Pinyin:{' '}
                              {quizQuestions[currentQuizIndex].word.pinyin}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (currentQuizIndex < quizQuestions.length - 1) {
                                setCurrentQuizIndex((prev) => prev + 1);
                              } else {
                                setQuizSubmitted(true);
                              }
                            }}
                            className="px-6 py-2.5 rounded-xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95 transition-all shrink-0"
                          >
                            {currentQuizIndex < quizQuestions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                /* Quiz Summary / Completion */
                <div className="bg-surface-container-lowest p-8 rounded-3xl card-level-2 text-center space-y-6 border border-outline-variant/30">
                  <div className="w-20 h-20 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                    <span className="material-symbols-outlined text-5xl">military_tech</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-black text-2xl text-on-surface font-title-md">
                      Hoàn Thành Bài Kiểm Tra!
                    </h3>
                    <p className="text-base text-on-surface-variant font-mono">
                      Điểm số của bạn: <strong className="text-primary text-xl">{quizScore}</strong> /{' '}
                      {quizQuestions.length * 10} điểm
                    </p>
                    <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                      {quizScore >= 80
                        ? 'Xuất sắc! Bạn đã nắm rất vững từ vựng trong phần này.'
                        : 'Luyện tập thêm để ghi nhớ chính xác chữ Hán và phiên âm nhé!'}
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={initQuiz}
                      className="px-6 py-3 rounded-2xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[18px]">refresh</span>
                      <span>Làm đề khác (10 câu mới)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSessionActive(false)}
                      className="px-6 py-3 rounded-2xl bg-surface-container-high text-on-surface font-bold text-xs hover:bg-surface-container-highest transition-colors"
                    >
                      Quay lại thiết lập
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mode 3: Trò Chơi Nối Chữ (Matching Game) */}
          {practiceMode === 'game' && (
            <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl card-level-2 border border-outline-variant/30 space-y-6">
              {/* Game Top Bar */}
              <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                <div>
                  <h3 className="font-bold text-base text-on-surface font-title-md flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[22px]">extension</span>
                    <span>Nối Chữ Hán với Nghĩa Tương Ứng</span>
                  </h3>
                  <p className="text-[11px] text-on-surface-variant mt-0.5">
                    Chọn 1 ô chữ Hán ở bên trái và 1 ô dịch nghĩa ở bên phải để ghép cặp
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-primary font-mono">
                    Điểm: {gameScore} ({matchedIds.length}/{gamePairs.length} cặp)
                  </span>
                  <p className="text-[10px] text-on-surface-variant">Lượt thử: {gameAttempts}</p>
                </div>
              </div>

              {matchedIds.length < gamePairs.length ? (
                /* The Game Grid: Left Hanzi, Right Meaning */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Left Column: Hanzi Tiles */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider font-mono">
                      Cột Chữ Hán (Chọn 1 ô)
                    </span>
                    <div className="space-y-2">
                      {gamePairs.map((pair) => {
                        const isMatched = matchedIds.includes(pair.id);
                        const isSelected = selectedHanziId === pair.id;

                        let tileClasses =
                          'w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ';

                        if (isMatched) {
                          tileClasses +=
                            'bg-emerald-100 border-emerald-400 text-emerald-800 dark:bg-emerald-950 dark:border-emerald-600 dark:text-emerald-200 opacity-60 pointer-events-none';
                        } else if (isSelected) {
                          tileClasses +=
                            'bg-primary text-on-primary border-primary ring-2 ring-primary shadow-md scale-102';
                        } else {
                          tileClasses +=
                            'bg-surface-container-low border-outline-variant/40 hover:border-primary text-on-surface';
                        }

                        return (
                          <button
                            key={pair.id}
                            type="button"
                            disabled={isMatched}
                            onClick={() => handleHanziTileClick(pair.id)}
                            className={tileClasses}
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-2xl font-hanzi-display font-bold">{pair.hanzi}</span>
                              {showPinyin && (
                                <span className="text-xs font-mono opacity-85">({pair.pinyin})</span>
                              )}
                            </div>
                            {isMatched && (
                              <span className="material-symbols-outlined text-[18px]">check</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Column: Vietnamese Meaning Tiles */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider font-mono">
                      Cột Dịch Nghĩa (Chọn 1 ô)
                    </span>
                    <div className="space-y-2">
                      {[...gamePairs]
                        .reverse() // Display in different order
                        .map((pair) => {
                          const isMatched = matchedIds.includes(pair.id);
                          const isSelected = selectedMeaningId === pair.id;

                          let tileClasses =
                            'w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between text-xs sm:text-sm font-semibold ';

                          if (isMatched) {
                            tileClasses +=
                              'bg-emerald-100 border-emerald-400 text-emerald-800 dark:bg-emerald-950 dark:border-emerald-600 dark:text-emerald-200 opacity-60 pointer-events-none';
                          } else if (isSelected) {
                            tileClasses +=
                              'bg-primary text-on-primary border-primary ring-2 ring-primary shadow-md scale-102';
                          } else {
                            tileClasses +=
                              'bg-surface-container-low border-outline-variant/40 hover:border-primary text-on-surface';
                          }

                          return (
                            <button
                              key={pair.id}
                              type="button"
                              disabled={isMatched}
                              onClick={() => handleMeaningTileClick(pair.id)}
                              className={tileClasses}
                            >
                              <span>{pair.meaning}</span>
                              {isMatched && (
                                <span className="material-symbols-outlined text-[18px]">check</span>
                              )}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              ) : (
                /* Completion screen for Game */
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 mx-auto flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl">celebration</span>
                  </div>
                  <h4 className="font-bold text-xl text-on-surface font-title-md">
                    Tuyệt Vời! Đã Nối Đúng Tất Cả!
                  </h4>
                  <p className="text-xs text-on-surface-variant font-mono">
                    Điểm số: {gameScore} điểm sau {gameAttempts} lượt thử
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-3">
                    <button
                      type="button"
                      onClick={initGame}
                      className="px-6 py-2.5 rounded-2xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95"
                    >
                      Chơi màn tiếp (6 từ mới)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSessionActive(false)}
                      className="px-6 py-2.5 rounded-2xl bg-surface-container-high text-on-surface font-bold text-xs"
                    >
                      Quay lại
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mode 4: AI Roleplay Chat */}
          {practiceMode === 'ai' && (
            <div className="bg-surface-container-lowest p-6 rounded-3xl card-level-1 space-y-4 border border-outline-variant/30">
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant/30">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">smart_toy</span>
                  <h3 className="font-bold text-base text-on-surface font-title-md">
                    Nhập Vai Luyện Nói Với AI Gemini
                  </h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  LIVE AI CHAT
                </span>
              </div>

              {/* Chat Log */}
              <div className="h-80 overflow-y-auto space-y-3 p-3 bg-surface-container-low rounded-2xl border border-outline-variant/30">
                {roleplayMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col max-w-[85%] ${
                      msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
                    }`}
                  >
                    <div
                      className={`p-3.5 rounded-2xl text-xs space-y-1 ${
                        msg.sender === 'user'
                          ? 'bg-primary text-on-primary rounded-br-xs'
                          : 'bg-surface-container-lowest text-on-surface border border-outline-variant/40 rounded-bl-xs'
                      }`}
                    >
                      <p className="font-hanzi-display font-semibold text-sm">{msg.text}</p>
                      {showPinyin && msg.pinyin && (
                        <p className="text-[11px] opacity-80 font-mono">{msg.pinyin}</p>
                      )}
                      {msg.translation && (
                        <p className="text-[11px] opacity-90 italic pt-1 border-t border-current/10">
                          {msg.translation}
                        </p>
                      )}
                    </div>
                    {msg.feedback && (
                      <span className="text-[10px] text-emerald-700 dark:text-emerald-300 mt-1 font-medium px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-full border border-emerald-200/50">
                        💡 {msg.feedback}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Input Form */}
              <form onSubmit={handleSendRoleplay} className="flex gap-2">
                <input
                  type="text"
                  value={roleplayInput}
                  onChange={(e) => setRoleplayInput(e.target.value)}
                  placeholder="Trả lời bằng tiếng Trung (Ví dụ: 你好, 我想去故宫...)"
                  className="flex-1 px-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/40 focus:border-primary text-xs text-on-surface outline-none"
                />
                <button
                  type="submit"
                  disabled={isRoleplayLoading}
                  className="px-6 py-3 rounded-2xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                  <span>Gửi</span>
                </button>
              </form>
            </div>
          )}

          {/* Mode 5: Luyện Đọc Hiểu & Phản Xạ Dịch (2 Cột Trung ↔ Việt) */}
          {practiceMode === 'reading' && (
            <ReadingComprehensionPractice
              wordsList={currentWordsList}
              sourceLabel={selectedSource === 'bookmarks' ? 'Từ vựng đã Bookmark' : currentHskOption.label}
              showPinyin={showPinyin}
              playAudio={playAudio}
              isPlayingAudio={isPlayingAudio}
              currentPlayingText={currentPlayingText}
            />
          )}
        </div>
      )}

      {/* Word List Drawer / Modal */}
      {showWordListModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fadeIn">
          <div className="bg-surface-container-lowest rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] flex flex-col space-y-4 shadow-2xl border border-outline-variant/40">
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
              <div>
                <h3 className="font-bold text-base text-on-surface font-title-md">
                  {currentHskOption.label}
                </h3>
                <p className="text-xs text-on-surface-variant font-mono">
                  Tổng cộng: {currentWordsList.length} từ vựng
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowWordListModal(false)}
                className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Search within level */}
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-[18px] text-outline">
                search
              </span>
              <input
                type="text"
                value={wordSearchTerm}
                onChange={(e) => setWordSearchTerm(e.target.value)}
                placeholder="Tìm nhanh chữ Hán, Pinyin hoặc nghĩa..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface outline-none focus:border-primary"
              />
            </div>

            {/* Word List Table */}
            <div className="overflow-y-auto flex-1 space-y-2 pr-1 divide-y divide-outline-variant/20">
              {currentWordsList
                .filter(
                  (w) =>
                    !wordSearchTerm ||
                    w.hanzi.includes(wordSearchTerm) ||
                    w.pinyin.toLowerCase().includes(wordSearchTerm.toLowerCase()) ||
                    w.meaning.toLowerCase().includes(wordSearchTerm.toLowerCase())
                )
                .map((w, idx) => (
                  <div
                    key={w.id}
                    className="pt-2.5 pb-2 flex items-center justify-between gap-3 hover:bg-surface-container-low px-2 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {w.stt && (
                        <span className="text-[10px] font-mono text-outline w-7 shrink-0">
                          #{w.stt}
                        </span>
                      )}
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-hanzi-display font-bold text-primary">
                            {w.hanzi}
                          </span>
                          <span className="text-xs font-mono text-on-surface font-semibold">
                            {w.pinyin}
                          </span>
                          {w.hanViet && (
                            <span className="text-[11px] text-outline font-medium">({w.hanViet})</span>
                          )}
                        </div>
                        <p className="text-xs text-on-surface-variant mt-0.5">{w.meaning}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => playAudio(w.hanzi)}
                        className="p-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-primary"
                        title="Nghe phát âm"
                      >
                        <span className="material-symbols-outlined text-[16px]">volume_up</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowWordListModal(false);
                          setCurrentCardIndex(idx);
                          setIsSessionActive(true);
                          setPracticeMode('flashcard');
                        }}
                        className="px-2.5 py-1 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-bold"
                      >
                        Học từ này
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            <div className="pt-2 border-t border-outline-variant/30 flex justify-end">
              <button
                type="button"
                onClick={() => setShowWordListModal(false)}
                className="px-5 py-2 rounded-xl bg-primary text-on-primary font-bold text-xs"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
