import React, { useState } from 'react';

interface QuickAiLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDeepSearch?: (query: string) => void;
}

export const QuickAiLookupModal: React.FC<QuickAiLookupModalProps> = ({
  isOpen,
  onClose,
  onDeepSearch,
}) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<{ answerText: string; relatedWords?: string[] } | null>(null);

  if (!isOpen) return null;

  const quickPrompts = [
    'Phân biệt 常常 và 往往?',
    'Cấu trúc 越来越... là gì?',
    'Lượng từ đi với 发展?',
    'Dịch: Càng học càng thấy thú vị',
  ];

  const handleSearch = async (queryText: string) => {
    if (!queryText.trim()) return;
    setIsSearching(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/quick-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({
        answerText: `**Tra cứu cho "${queryText}":**\n\n- **Ý nghĩa:** Cấu trúc hoặc từ vựng phổ biến trong HSK 3.0.\n- **Ví dụ:** 这是一个非常实用的表达。(Đây là biểu đạt rất thực tế.)`,
        relatedWords: ['学习', '进步'],
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-surface-container-lowest text-on-surface w-full max-w-xl rounded-3xl card-level-2 overflow-hidden flex flex-col max-h-[85vh] shadow-2xl border border-outline-variant/30">
        
        {/* Header */}
        <div className="p-5 bg-surface-container-low border-b border-outline-variant/30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-tertiary text-on-primary flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
            </div>
            <div>
              <h2 className="text-base font-bold font-title-md text-on-surface">Tra Cứu Nhanh Với Gemini AI</h2>
              <p className="text-[11px] text-on-surface-variant">Hỏi đáp từ vựng, ngữ pháp, dịch thuật ngay mà không cần chuyển tab</p>
            </div>
          </div>
          <button
            id="close-quick-ai-btn"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Input & Quick Chips */}
        <div className="p-5 space-y-3 bg-surface-container-lowest border-b border-outline-variant/20">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch(query);
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nhập chữ Hán, Bính âm, ngữ pháp hoặc câu cần giải thích..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 focus:border-primary focus:outline-none text-xs font-medium text-on-surface"
              />
              <span className="material-symbols-outlined text-outline text-[18px] absolute left-3 top-3">
                search
              </span>
            </div>
            <button
              type="submit"
              disabled={isSearching || !query.trim()}
              className="px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold hover:opacity-95 disabled:opacity-50 transition-all flex items-center gap-1.5 shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]">sparkles</span>
              <span>Hỏi AI</span>
            </button>
          </form>

          {/* Preset Quick Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="text-[10px] font-bold text-outline self-center mr-1">Gợi ý nhanh:</span>
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuery(p);
                  handleSearch(p);
                }}
                className="px-2.5 py-1 rounded-full bg-surface-container-low hover:bg-primary/10 hover:text-primary border border-outline-variant/30 text-[11px] font-medium transition-all"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Response Area */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {isSearching && (
            <div className="py-12 flex flex-col items-center justify-center space-y-3 text-center">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs font-medium text-primary animate-pulse">Gemini AI đang phân tích dữ liệu HSK 3.0...</p>
            </div>
          )}

          {!isSearching && result && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-primary border-b border-outline-variant/20 pb-2">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">psychology</span>
                    <span>Phản Hồi AI Chuẩn HSK 3.0</span>
                  </span>
                  {onDeepSearch && (
                    <button
                      onClick={() => {
                        onDeepSearch(query);
                        onClose();
                      }}
                      className="text-[11px] hover:underline flex items-center gap-1 text-tertiary font-semibold"
                    >
                      <span>Tra cứu chuyên sâu &rarr;</span>
                    </button>
                  )}
                </div>

                <div className="text-xs text-on-surface leading-relaxed whitespace-pre-wrap font-sans">
                  {result.answerText}
                </div>

                {result.relatedWords && result.relatedWords.length > 0 && (
                  <div className="pt-2 border-t border-outline-variant/20 flex items-center gap-2 text-xs">
                    <span className="text-[10px] font-bold text-outline">Từ liên quan:</span>
                    <div className="flex gap-1.5">
                      {result.relatedWords.map((rw, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setQuery(rw);
                            handleSearch(rw);
                          }}
                          className="px-2 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/30 text-[11px] font-hanzi-display font-bold text-primary hover:bg-primary/10"
                        >
                          {rw}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {!isSearching && !result && (
            <div className="py-10 text-center space-y-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[40px] text-outline opacity-60">search_check</span>
              <p className="text-xs font-medium">Nhập bất kỳ câu hỏi hoặc từ vựng tiếng Trung để nhận giải đáp tức thì</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
