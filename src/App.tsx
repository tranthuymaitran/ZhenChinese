import React, { useState, useEffect } from 'react';
import { AppView, HSKLevel, WordAnalysis, SavedWord } from './types';
import { DEFAULT_WORD_FAZHAN, DICTIONARY_DATABASE, SAMPLE_SAVED_WORDS } from './data/chineseData';
import { lookupQuickWord } from './utils/quickDictionary';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LookupDashboard } from './components/LookupDashboard';
import { TranslateView } from './components/TranslateView';
import { ReviewView } from './components/ReviewView';
import { FeedbackView } from './components/FeedbackView';
import { OnboardingModal } from './components/OnboardingModal';
import { StickyNoteFab } from './components/StickyNoteFab';

export function App() {
  const [currentView, setCurrentView] = useState<AppView>('lookup');
  const [userHsk, setUserHsk] = useState<HSKLevel>('HSK 3.0 Band 5');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [wordData, setWordData] = useState<WordAnalysis>(DEFAULT_WORD_FAZHAN);
  const [savedWords, setSavedWords] = useState<SavedWord[]>(SAMPLE_SAVED_WORDS);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [palette, setPalette] = useState<'default' | 'ocean'>('default');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);

  // Apply dark mode class to html
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Apply palette attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
  }, [palette]);

  const handleSearch = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    // Check local dataset first for instant response
    if (DICTIONARY_DATABASE[trimmed]) {
      setWordData(DICTIONARY_DATABASE[trimmed]);
      return;
    }

    // Call server Gemini API for custom analysis
    setIsAiLoading(true);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: trimmed }),
      });
      if (res.ok) {
        const data = await res.json();
        setWordData(data);
      } else {
        // Fallback structure with accurate pinyin & meaning
        const quick = lookupQuickWord(trimmed);
        setWordData({
          ...DEFAULT_WORD_FAZHAN,
          hanzi: trimmed,
          simplified: trimmed,
          pinyin: quick.pinyin && quick.pinyin !== 'zh-CN' ? quick.pinyin : 'pīnyīn',
          hanViet: quick.vietnamese || 'Từ vựng tiếng Trung',
          exampleSentence: {
            ...DEFAULT_WORD_FAZHAN.exampleSentence,
            translation: `(Tra cứu từ vựng "${trimmed}")`,
          },
        });
      }
    } catch (err) {
      console.error('Search error:', err);
      const quick = lookupQuickWord(trimmed);
      setWordData({
        ...DEFAULT_WORD_FAZHAN,
        hanzi: trimmed,
        simplified: trimmed,
        pinyin: quick.pinyin && quick.pinyin !== 'zh-CN' ? quick.pinyin : 'pīnyīn',
        hanViet: quick.vietnamese || 'Từ vựng tiếng Trung',
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleToggleBookmark = (word: WordAnalysis) => {
    const exists = savedWords.some((w) => w.hanzi === word.hanzi || w.hanzi === word.simplified);
    if (exists) {
      setSavedWords(savedWords.filter((w) => w.hanzi !== word.hanzi && w.hanzi !== word.simplified));
    } else {
      const newSaved: SavedWord = {
        id: `s-${Date.now()}`,
        hanzi: word.hanzi,
        pinyin: word.pinyin,
        hanViet: word.hanViet,
        meaning: word.exampleSentence?.translation || 'Từ vựng đã lưu',
        hskLevel: word.hskLevel,
        savedAt: new Date().toISOString().split('T')[0],
      };
      setSavedWords([newSaved, ...savedWords]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface transition-colors duration-300">
      
      {/* Header */}
      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
        userHsk={userHsk}
        onChangeHsk={() => setIsOnboardingOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        palette={palette}
        onTogglePalette={() => setPalette(palette === 'default' ? 'ocean' : 'default')}
        showPinyin={showPinyin}
        onTogglePinyin={() => setShowPinyin(!showPinyin)}
      />

      {/* Main Content View Container */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={setCurrentView}
            userHsk={userHsk}
            onOpenHskSelector={() => setIsOnboardingOpen(true)}
            onSearchWord={(q) => {
              handleSearch(q);
              setCurrentView('lookup');
            }}
            showPinyin={showPinyin}
          />
        )}

        {currentView === 'lookup' && (
          <LookupDashboard
            wordData={wordData}
            onSearch={handleSearch}
            savedWords={savedWords}
            onToggleBookmark={handleToggleBookmark}
            isAiLoading={isAiLoading}
            showPinyin={showPinyin}
          />
        )}

        {currentView === 'translate' && (
          <TranslateView
            onNavigate={setCurrentView}
            onSearchWord={handleSearch}
            showPinyin={showPinyin}
          />
        )}

        {currentView === 'review' && (
          <ReviewView
            savedWords={savedWords}
            userHsk={userHsk}
            showPinyin={showPinyin}
          />
        )}

        {currentView === 'feedback' && (
          <FeedbackView
            userHsk={userHsk}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-outline-variant/30 bg-surface-container-low py-8 text-center text-xs text-on-surface-variant">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-bold text-on-surface font-title-md">Zhen Chinese 真 — Nền tảng Học & Tra Cứu Tiếng Trung Chuyên Sâu</p>
          <p>© 2026 Zhen Chinese.</p>
        </div>
      </footer>

      {/* Modals & Quick Note FAB */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        currentLevel={userHsk}
        onSelectLevel={(lvl) => setUserHsk(lvl)}
        onClose={() => setIsOnboardingOpen(false)}
      />

      <StickyNoteFab
        onDeepSearch={(q) => {
          handleSearch(q);
          setCurrentView('lookup');
        }}
      />

    </div>
  );
}

export default App;
