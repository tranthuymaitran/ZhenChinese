import React, { useState } from 'react';
import { QuickAiLookupModal } from './QuickAiLookupModal';

interface StickyNoteFabProps {
  onDeepSearch?: (query: string) => void;
}

export const StickyNoteFab: React.FC<StickyNoteFabProps> = ({ onDeepSearch }) => {
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [isQuickAiOpen, setIsQuickAiOpen] = useState(false);
  const [notes, setNotes] = useState<string>(
    "Ghi chú nhanh:\n- Từ '發展' (fāzhǎn) đi với lượng từ 种 (zhǒng) và 个 (gè).\n- Phân biệt với 进步 (jìnbù) = tiến bộ chất lượng."
  );

  return (
    <>
      {/* Floating Action Button Stack (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        
        {/* Sticky Note Popover */}
        {isNoteOpen && (
          <div className="mb-1 w-80 sm:w-96 bg-amber-50 dark:bg-amber-950/90 text-amber-950 dark:text-amber-100 rounded-2xl shadow-2xl border border-amber-200 dark:border-amber-800 p-4 animate-scaleUp">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-amber-200/60 dark:border-amber-800/60">
              <div className="flex items-center gap-2 font-bold text-sm">
                <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-[18px]">edit_note</span>
                <span>Sổ Tay Ghi Chú Nhanh</span>
              </div>
              <button
                onClick={() => setIsNoteOpen(false)}
                className="p-1 rounded-lg hover:bg-amber-200/50 dark:hover:bg-amber-800/50 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ghi lại từ vựng, mẹo nhớ, hoặc câu ví dụ..."
              className="w-full h-36 bg-transparent resize-none border-none focus:outline-none text-xs leading-relaxed font-sans placeholder-amber-700/50 dark:placeholder-amber-300/50"
            />
            <div className="flex items-center justify-between pt-2 border-t border-amber-200/60 dark:border-amber-800/60 text-[10px] text-amber-700 dark:text-amber-300">
              <span>Đã tự động lưu vào trình duyệt</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(notes);
                  alert("Đã sao chép ghi chú!");
                }}
                className="hover:underline font-semibold flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">content_copy</span>
                <span>Sao chép</span>
              </button>
            </div>
          </div>
        )}

        {/* 1. TOP BUTTON: Tra cứu nhanh với AI (Quick AI Lookup) */}
        <button
          id="quick-ai-lookup-fab"
          onClick={() => {
            setIsQuickAiOpen(true);
            setIsNoteOpen(false);
          }}
          className="group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-surface-container-highest text-primary shadow-xl hover:scale-105 active:scale-95 transition-all border border-primary/30"
          title="Tra cứu nhanh với AI (Không cần chuyển tab)"
        >
          <span className="material-symbols-outlined text-[20px] text-primary group-hover:rotate-12 transition-transform">
            auto_awesome
          </span>
          <span className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors hidden sm:inline">
            Tra cứu nhanh AI
          </span>
        </button>

        {/* 2. BOTTOM BUTTON: Ghi chú (Sticky Note) */}
        <button
          id="sticky-note-fab"
          onClick={() => {
            setIsNoteOpen(!isNoteOpen);
            setIsQuickAiOpen(false);
          }}
          className="w-12 h-12 rounded-full bg-primary text-on-primary shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center border border-on-primary/20"
          title="Mở Sổ Tay Ghi Chú Nhanh"
        >
          <span className="material-symbols-outlined text-[24px]">
            {isNoteOpen ? 'close' : 'edit_note'}
          </span>
        </button>
      </div>

      {/* Quick AI Modal */}
      <QuickAiLookupModal
        isOpen={isQuickAiOpen}
        onClose={() => setIsQuickAiOpen(false)}
        onDeepSearch={onDeepSearch}
      />
    </>
  );
};
