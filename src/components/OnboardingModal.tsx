import React, { useState } from 'react';
import { HSKLevel, HSKProgramStandard } from '../types';

interface OnboardingModalProps {
  isOpen: boolean;
  currentLevel: HSKLevel;
  onSelectLevel: (level: HSKLevel) => void;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  currentLevel,
  onSelectLevel,
  onClose,
}) => {
  if (!isOpen) return null;

  // Determine active standard tab based on current level string
  const initialStandard: HSKProgramStandard = currentLevel.includes('2.0') || ['1', '2', '3', '4', '5', '6'].includes(currentLevel)
    ? 'HSK 2.0'
    : 'HSK 3.0';

  const [activeStandard, setActiveStandard] = useState<HSKProgramStandard>(initialStandard);

  const hsk2Options: { level: HSKLevel; hanzi: string; label: string; desc: string; color: string }[] = [
    { level: 'HSK 2.0 - Cấp 1', hanzi: '一', label: 'HSK 2.0 - Cấp 1', desc: 'Sơ cấp (150 từ vựng căn bản)', color: 'border-blue-200 bg-blue-50/50 dark:bg-blue-950/20' },
    { level: 'HSK 2.0 - Cấp 2', hanzi: '二', label: 'HSK 2.0 - Cấp 2', desc: 'Sơ cấp (300 từ vựng giao tiếp)', color: 'border-cyan-200 bg-cyan-50/50 dark:bg-cyan-950/20' },
    { level: 'HSK 2.0 - Cấp 3', hanzi: '三', label: 'HSK 2.0 - Cấp 3', desc: 'Trung cấp (600 từ vựng đời sống)', color: 'border-emerald-200 bg-emerald-50/50 dark:bg-emerald-950/20' },
    { level: 'HSK 2.0 - Cấp 4', hanzi: '四', label: 'HSK 2.0 - Cấp 4', desc: 'Trung cấp (1200 từ vựng trao đổi thảo luận)', color: 'border-amber-200 bg-amber-50/50 dark:bg-amber-950/20' },
    { level: 'HSK 2.0 - Cấp 5', hanzi: '五', label: 'HSK 2.0 - Cấp 5', desc: 'Cao cấp (2500 từ vựng đọc báo & tin tức)', color: 'border-purple-200 bg-purple-50/50 dark:bg-purple-950/20' },
    { level: 'HSK 2.0 - Cấp 6', hanzi: '六', label: 'HSK 2.0 - Cấp 6', desc: 'Thành thạo (5000+ từ vựng dịch thuật chuyên sâu)', color: 'border-rose-200 bg-rose-50/50 dark:bg-rose-950/20' },
  ];

  const hsk3Options: { level: HSKLevel; hanzi: string; label: string; desc: string; color: string }[] = [
    { level: 'HSK 3.0 - Band 1', hanzi: '一', label: 'HSK 3.0 - Band 1', desc: 'Sơ cấp 1 (500 từ vựng tích lũy)', color: 'border-blue-200 bg-blue-50/50 dark:bg-blue-950/20' },
    { level: 'HSK 3.0 - Band 2', hanzi: '二', label: 'HSK 3.0 - Band 2', desc: 'Sơ cấp 2 (1272 từ vựng giao tiếp thực tế)', color: 'border-cyan-200 bg-cyan-50/50 dark:bg-cyan-950/20' },
    { level: 'HSK 3.0 - Band 3', hanzi: '三', label: 'HSK 3.0 - Band 3', desc: 'Sơ cấp 3 (2245 từ vựng ứng dụng mở rộng)', color: 'border-emerald-200 bg-emerald-50/50 dark:bg-emerald-950/20' },
    { level: 'HSK 3.0 - Band 4', hanzi: '四', label: 'HSK 3.0 - Band 4', desc: 'Trung cấp 1 (3245 từ vựng học thuật cơ bản)', color: 'border-amber-200 bg-amber-50/50 dark:bg-amber-950/20' },
    { level: 'HSK 3.0 - Band 5', hanzi: '五', label: 'HSK 3.0 - Band 5', desc: 'Trung cấp 2 (4316 từ vựng báo chí & chuyên ngành)', color: 'border-purple-200 bg-purple-50/50 dark:bg-purple-950/20' },
    { level: 'HSK 3.0 - Band 6', hanzi: '六', label: 'HSK 3.0 - Band 6', desc: 'Trung cấp 3 (5456 từ vựng luận văn & tài liệu)', color: 'border-indigo-200 bg-indigo-50/50 dark:bg-indigo-950/20' },
    { level: 'HSK 3.0 - Band 7', hanzi: '七', label: 'HSK 3.0 - Band 7', desc: 'Cao cấp (7000+ từ vựng dịch thuật chuyên sâu)', color: 'border-rose-200 bg-rose-50/50 dark:bg-rose-950/20' },
    { level: 'HSK 3.0 - Band 8', hanzi: '八', label: 'HSK 3.0 - Band 8', desc: 'Cao cấp (9000+ từ vựng nghiên cứu & ngoại giao)', color: 'border-fuchsia-200 bg-fuchsia-50/50 dark:bg-fuchsia-950/20' },
    { level: 'HSK 3.0 - Band 9', hanzi: '九', label: 'HSK 3.0 - Band 9', desc: 'Chuyên gia (11000+ từ vựng phiên dịch cabin & bác học)', color: 'border-red-200 bg-red-50/50 dark:bg-red-950/20' },
  ];

  const currentOptions = activeStandard === 'HSK 2.0' ? hsk2Options : hsk3Options;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-surface-container-lowest text-on-surface w-full max-w-2xl rounded-3xl card-level-2 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 bg-surface-container-low border-b border-outline-variant/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-bold text-xl shadow-md">
              <span className="material-symbols-outlined text-[22px]">school</span>
            </div>
            <div>
              <h2 className="text-lg font-bold font-title-md text-on-surface">Lựa Chọn Chương Trình HSK</h2>
              <p className="text-xs text-on-surface-variant">Chọn chuẩn chương trình HSK 2.0 (Khung 6 Cấp) hoặc HSK 3.0 (Mới - 9 Cấp)</p>
            </div>
          </div>
          <button
            id="close-onboarding-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Program Standard Selector Tabs */}
        <div className="p-3 bg-surface-container-lowest border-b border-outline-variant/20 flex gap-2 justify-center">
          <button
            type="button"
            id="tab-hsk-2"
            onClick={() => setActiveStandard('HSK 2.0')}
            className={`flex-1 max-w-xs py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeStandard === 'HSK 2.0'
                ? 'bg-primary text-on-primary shadow-md'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">history_edu</span>
            <span>Chương Trình HSK 2.0 (1 - 6)</span>
          </button>

          <button
            type="button"
            id="tab-hsk-3"
            onClick={() => setActiveStandard('HSK 3.0')}
            className={`flex-1 max-w-xs py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeStandard === 'HSK 3.0'
                ? 'bg-primary text-on-primary shadow-md'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span>Chương Trình HSK 3.0 Mới (1 - 9)</span>
          </button>
        </div>

        {/* Options Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentOptions.map((opt) => {
            const isSelected = currentLevel === opt.level || currentLevel === opt.level.replace('HSK 3.0 - ', 'HSK 3.0 ');
            return (
              <button
                key={opt.level}
                id={`hsk-option-${opt.level}`}
                onClick={() => {
                  onSelectLevel(opt.level);
                  onClose();
                }}
                className={`flex items-start gap-3.5 p-3.5 rounded-2xl border text-left transition-all ${opt.color} ${
                  isSelected
                    ? 'ring-2 ring-primary border-primary shadow-md'
                    : 'hover:border-primary/50 hover:shadow-sm'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-surface-container-lowest text-primary border border-outline-variant/30 flex items-center justify-center font-hanzi-display text-xl font-bold shrink-0">
                  {opt.hanzi}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-on-surface">{opt.label}</span>
                    {isSelected && (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary text-on-primary">
                        Đang chọn
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 leading-snug">{opt.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-surface-container-low border-t border-outline-variant/30 flex items-center justify-between">
          <button
            id="hsk-unknown-btn"
            onClick={() => {
              onSelectLevel('unknown');
              onClose();
            }}
            className="text-xs text-on-surface-variant hover:text-primary underline font-medium"
          >
            Tôi chưa xác định (Học từ nhập môn)
          </button>
          <button
            id="confirm-hsk-btn"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-primary text-on-primary font-semibold text-xs shadow-md hover:opacity-95 transition-all"
          >
            Lưu lựa chọn
          </button>
        </div>

      </div>
    </div>
  );
};
