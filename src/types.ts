/**
 * Zhen Chinese - Shared Type Definitions
 */

export type AppView = 'home' | 'lookup' | 'translate' | 'review' | 'feedback' | 'onboarding';

export interface TranslationBreakdownWord {
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  type?: string;
  hskLevel?: string;
}

export interface TranslationAlternative {
  style: string;
  text: string;
  pinyin?: string;
}

export interface ExerciseSolver {
  questionType: string;
  suggestedAnswer: string;
  explanation: string;
  grammarPoint?: string;
}

export interface TranslationResult {
  detectedDirection: 'zh-vi' | 'vi-zh';
  sourceText: string;
  primaryTranslation: string;
  pinyin?: string;
  styleUsed: 'casual' | 'business' | 'genz' | 'academic';
  alternativeTranslations?: TranslationAlternative[];
  wordsBreakdown?: TranslationBreakdownWord[];
  grammarNotes?: string[];
  isExercise?: boolean;
  exerciseSolver?: ExerciseSolver;
}

export type HSKProgramStandard = 'HSK 2.0' | 'HSK 3.0';

export type HSKLevel =
  // HSK 2.0 Standards
  | 'HSK 2.0 - Cấp 1'
  | 'HSK 2.0 - Cấp 2'
  | 'HSK 2.0 - Cấp 3'
  | 'HSK 2.0 - Cấp 4'
  | 'HSK 2.0 - Cấp 5'
  | 'HSK 2.0 - Cấp 6'
  // HSK 3.0 Standards
  | 'HSK 3.0 - Band 1'
  | 'HSK 3.0 - Band 2'
  | 'HSK 3.0 - Band 3'
  | 'HSK 3.0 - Band 4'
  | 'HSK 3.0 - Band 5'
  | 'HSK 3.0 - Band 6'
  | 'HSK 3.0 - Band 7'
  | 'HSK 3.0 - Band 8'
  | 'HSK 3.0 - Band 9'
  // Legacy aliases for compatibility
  | 'HSK 3.0 Band 1'
  | 'HSK 3.0 Band 2'
  | 'HSK 3.0 Band 3'
  | 'HSK 3.0 Band 4'
  | 'HSK 3.0 Band 5'
  | 'HSK 3.0 Band 6'
  | 'HSK 3.0 Band 7-9'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | 'unknown';

export interface GrammarTag {
  text: string;
  pinyin: string;
  meaning: string;
  type: 'N' | 'Adv' | 'V' | 'Adj' | 'Prep' | 'Conj' | 'Punc' | 'Other';
  label: string; // e.g., 'Danh từ', 'Trạng từ', 'Động từ'
}

export interface MeasureWord {
  character: string;
  pinyin: string;
  meaning: string;
  note: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleTranslation: string;
}

export interface CompoundWord {
  hanzi: string;
  pinyin: string;
  meaning: string;
  breakdown?: { hanzi: string; pinyin: string; role: string }[];
}

export interface SynonymWord {
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionPinyin?: string;
  pinyin?: string;
  options: { key: string; text: string; pinyin?: string; isCorrect: boolean }[];
  explanation: string;
}

export interface VietnameseWordTranslation {
  vietnamese: string;
  chinese: string;
  pinyin: string;
  hskLevel?: string;
  explanation?: string;
}

export interface GrammarCorrectionItem {
  original: string;
  improved: string;
  explanation: string;
}

export interface GrammarCheckResult {
  score: string;
  feedback: string;
  vietnameseWordsFound?: VietnameseWordTranslation[];
  corrections?: GrammarCorrectionItem[];
  improvedVersion?: {
    hanzi: string;
    pinyin: string;
    translation: string;
  };
  vocabSuggestions?: string[];
}

export interface RealWorldExample {
  hanzi: string;
  pinyin: string;
  translation: string;
  highlighted: string;
  newsSource?: string; // e.g. "Tân Hoa Xã (Xinhua)", "Báo Nhân Dân (People's Daily)", "CCTV News"
  newsCategory?: string; // e.g. "Kinh tế", "Công nghệ", "Thời sự Quốc tế", "Xã hội"
  publishedDate?: string; // e.g. "25/07/2026" hoặc "Cập nhật mới"
}

export interface RealWorldContext {
  topic: string;
  imageUrl: string;
  description: string;
  examples: RealWorldExample[];
}

export interface ToneSyllableEval {
  syllable: string;
  expectedTone: string;
  userTone: string;
  isCorrect: boolean;
}

export interface PronunciationEvalResult {
  overallScore: number;
  toneScore: number;
  pinyinScore: number;
  fluencyScore: number;
  recognizedText: string;
  toneBreakdown: ToneSyllableEval[];
  vietnameseFeedback: string;
  actionableTip: string;
}

export interface WordAnalysis {
  hanzi: string; // e.g., "發" or "發展"
  simplified?: string;
  pinyin: string; // e.g., "fā" or "fāzhǎn"
  hanViet: string; // e.g., "Phát" or "Phát triển"
  boThu: string; // e.g., "癶 (Bát)"
  hskLevel: string; // e.g., "HSK 3.0 Band 5"
  wordType: string; // e.g., "Động từ"
  memoryTip: string;
  exampleSentence: {
    syntaxTags: { label: string; type: 'N' | 'Adv' | 'V' | 'Adj' | 'Other' }[];
    words: { hanzi: string; pinyin: string; role: string; type: 'N' | 'Adv' | 'V' | 'Adj' | 'Other' }[];
    fullPinyin: string;
    translation: string;
  };
  pronunciationWarning?: string[];
  mispronunciationForecast?: string;
  measureWords: MeasureWord[];
  compounds: CompoundWord[];
  synonyms: SynonymWord[];
  aiExercise: {
    promptText: string;
    imageUrl: string;
    imageTopic: string;
    guidingQuestions?: string[];
    writingOutline?: string;
    keywordHints?: { hanzi: string; pinyin: string; meaning: string }[];
    suggestedAnswer: string;
    suggestedPinyin?: string;
    suggestedTranslation?: string;
  };
  commonMistakes: string[];
  quiz: QuizQuestion;
  realWorldContext: RealWorldContext;
}

export interface SavedWord {
  id: string;
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  hskLevel: string;
  savedAt: string;
}

export interface CommunityFeedback {
  id: string;
  name: string;
  avatarInitial: string;
  avatarBgColor: string;
  hskLevel: string;
  content: string;
  date: string;
}

export type PracticeMode = 'flashcard' | 'quiz' | 'ai' | 'game' | 'reading';

export interface ReadingSentenceItem {
  id: string;
  hanzi: string;
  pinyin: string;
  vietnamese: string;
  keyWords?: { hanzi: string; pinyin: string; meaning: string }[];
  grammarTip?: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  level: string;
  topic: string;
  description: string;
  sentences: ReadingSentenceItem[];
}

export interface SentenceTranslationEval {
  score: number; // 0 - 100
  verdict: 'excellent' | 'good' | 'partial' | 'needs_work';
  verdictLabel: string;
  feedback: string;
  standardTranslation: string;
  standardPinyin?: string;
  betterAlternative?: string;
  matchedKeywords?: string[];
  missedKeywords?: { word: string; pinyin?: string; meaning: string }[];
}

