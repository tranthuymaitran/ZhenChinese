import React, { useState, useRef, useEffect } from 'react';
import { segmentChineseText, lookupQuickWord, QuickWordInfo } from '../utils/quickDictionary';
import { playChineseAudio } from '../utils/chineseAudio';

interface InteractiveChineseSentenceProps {
  text: string;
  onSearchWord: (word: string) => void;
  showPinyin?: boolean;
  className?: string;
  hanziSize?: string;
}

export const InteractiveChineseSentence: React.FC<InteractiveChineseSentenceProps> = ({
  text,
  onSearchWord,
  showPinyin = true,
  className = '',
  hanziSize = 'text-base',
}) => {
  const [activeWord, setActiveWord] = useState<{ word: string; info: QuickWordInfo } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveWord(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const segments = segmentChineseText(text);

  const playAudio = (textToSpeech: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playChineseAudio(textToSpeech);
  };

  const handleWordClick = (word: string) => {
    if (activeWord && activeWord.word === word) {
      // Toggle off if clicking the active word again
      setActiveWord(null);
    } else {
      // First click -> show quick translation popover card
      const info = lookupQuickWord(word);
      setActiveWord({ word, info });
    }
  };

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <span className="leading-relaxed">
        {segments.map((seg, idx) => {
          if (!seg.isChinese) {
            return <span key={idx}>{seg.text}</span>;
          }

          const isSelected = activeWord?.word === seg.text;

          return (
            <span
              key={idx}
              onClick={() => handleWordClick(seg.text)}
              title="Bấm để xem Pinyin và Dịch nghĩa nhanh"
              className={`font-hanzi-display font-semibold cursor-pointer px-0.5 rounded transition-all duration-150 relative inline-block ${hanziSize} ${
                isSelected
                  ? 'bg-primary text-on-primary ring-2 ring-primary/40 shadow-xs'
                  : 'hover:bg-primary/20 hover:text-primary underline decoration-dotted underline-offset-4'
              }`}
            >
              {seg.text}
            </span>
          );
        })}
      </span>

      {/* Quick Translation Floating Popover Card */}
      {activeWord && (
        <div className="absolute left-0 bottom-full mb-2 z-50 w-72 p-3.5 bg-surface-container-lowest rounded-2xl shadow-xl border border-primary/40 text-xs space-y-2.5 animate-fadeIn backdrop-blur-md">
          <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-hanzi-display font-black text-2xl text-primary">
                {activeWord.info.hanzi}
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-primary-container text-on-primary-container font-mono text-xs font-bold border border-primary/20">
                {activeWord.info.pinyin && activeWord.info.pinyin !== 'zh-CN' ? activeWord.info.pinyin : 'pīnyīn'}
              </span>
              <button
                type="button"
                onClick={(e) => playAudio(activeWord.info.hanzi, e)}
                className="p-1 rounded-lg bg-surface-container-high hover:bg-primary/20 text-primary transition-all flex items-center justify-center"
                title="Nghe phát âm"
              >
                <span className="material-symbols-outlined text-[16px]">volume_up</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActiveWord(null)}
              className="p-1 rounded-lg hover:bg-surface-container-high text-outline text-[14px]"
            >
              ✕
            </button>
          </div>

          <div className="space-y-1 bg-surface-container-low p-2.5 rounded-xl border border-outline-variant/20">
            <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
              <span className="material-symbols-outlined text-[16px]">translate</span>
              <span>Dịch nghĩa tiếng Việt:</span>
            </div>
            <p className="font-bold text-on-surface text-sm leading-snug pl-5 text-primary">
              {activeWord.info.vietnamese}
            </p>
          </div>

          <div className="pt-2 border-t border-outline-variant/20 flex items-center justify-between gap-2">
            <span className="text-[10px] text-outline font-semibold italic">
              *Ấn nút "Tra Cứu" để xem phân tích chi tiết
            </span>

            <button
              type="button"
              onClick={() => {
                const target = activeWord.word;
                setActiveWord(null);
                onSearchWord(target);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-primary text-on-primary font-bold text-xs shadow-xs hover:opacity-90 transition-all flex items-center gap-1 shrink-0"
            >
              <span>Tra Cứu</span>
              <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
