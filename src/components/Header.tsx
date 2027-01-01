import React, { useState, useEffect } from 'react';
import { AppView, HSKLevel } from '../types';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  userHsk: HSKLevel;
  onChangeHsk: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  palette: 'default' | 'ocean';
  onTogglePalette: () => void;
  showPinyin: boolean;
  onTogglePinyin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  userHsk,
  onChangeHsk,
  isDarkMode,
  onToggleDarkMode,
  palette,
  onTogglePalette,
  showPinyin,
  onTogglePinyin,
}) => {
  // Live Timer State
  const [seconds, setSeconds] = useState(765); // starts at 12:45
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const navItems: { id: AppView; label: string; icon: string }[] = [
    { id: 'home', label: 'Trang chủ', icon: 'home' },
    { id: 'lookup', label: 'Tra cứu', icon: 'search' },
    { id: 'translate', label: 'Dịch', icon: 'g_translate' },
    { id: 'review', label: 'Ôn tập', icon: 'auto_stories' },
    { id: 'feedback', label: 'Góp ý', icon: 'chat' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-outline-variant/30 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo"
        >
          <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center font-hanzi-display text-2xl font-bold shadow-md shadow-primary/20 group-hover:scale-105 transition-transform">
            真
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-on-surface">Zhen Chinese</span>
              <span className="text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-primary-container text-on-primary-container uppercase">
                PRO
              </span>
            </div>
            <p className="text-xs text-on-surface-variant/80 hidden sm:block">Tra cứu & Phân tích Chữ Hán Chuyên Sâu</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 bg-surface-container-low p-1.5 rounded-2xl border border-outline-variant/30" id="main-navigation">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Tools & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Learning Timer Widget */}
          <div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-full border border-outline-variant/40 text-xs font-mono font-medium text-on-surface shadow-xs">
            <span className="material-symbols-outlined text-primary text-[16px]">timer</span>
            <span>{formatTime(seconds)}</span>
            <span className="text-outline-variant">/</span>
            <span className="text-on-surface-variant">45:12</span>
            <button
              id="timer-toggle-btn"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="ml-1 text-on-surface-variant hover:text-primary transition-colors flex items-center"
              title={isTimerRunning ? 'Tạm dừng đếm giờ' : 'Bắt đầu đếm giờ'}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isTimerRunning ? 'pause_circle' : 'play_circle'}
              </span>
            </button>
          </div>

          {/* HSK Level Badge */}
          <button
            id="hsk-level-badge-btn"
            onClick={onChangeHsk}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold hover:opacity-90 transition-opacity border border-outline-variant/30"
            title="Đổi trình độ HSK"
          >
            <span className="material-symbols-outlined text-[16px]">school</span>
            <span>{userHsk === 'unknown' ? 'Chưa chọn HSK' : userHsk.startsWith('HSK') ? userHsk : `HSK ${userHsk}`}</span>
          </button>

          {/* Pinyin Toggle */}
          <button
            id="pinyin-toggle-btn"
            onClick={onTogglePinyin}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
              showPinyin
                ? 'bg-primary-container text-on-primary-container border-primary/30 shadow-2xs'
                : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface border-outline-variant/30 opacity-80'
            }`}
            title={showPinyin ? 'Đang BẬT Pinyin (Bấm để TẮT)' : 'Đang TẮT Pinyin (Bấm để BẬT)'}
          >
            <span className="material-symbols-outlined text-[18px]">spellcheck</span>
            <span className="hidden sm:inline">{showPinyin ? 'Pinyin: Bật' : 'Pinyin: Tắt'}</span>
          </button>

          {/* Palette Switcher */}
          <button
            id="palette-toggle-btn"
            onClick={onTogglePalette}
            className="p-2 rounded-xl bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high border border-outline-variant/30 transition-all"
            title={`Chuyển phối màu: Current ${palette === 'default' ? 'Oải hương (Lavender)' : 'Đại dương (Ocean)'}`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {palette === 'default' ? 'palette' : 'water_drop'}
            </span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            id="darkmode-toggle-btn"
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high border border-outline-variant/30 transition-all"
            title={isDarkMode ? 'Chế độ Sáng' : 'Chế độ Tối'}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden flex items-center justify-around bg-surface-container-lowest border-t border-outline-variant/30 px-2 py-1.5">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-xs transition-colors ${
                isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
