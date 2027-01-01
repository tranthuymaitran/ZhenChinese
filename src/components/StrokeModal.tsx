import React, { useRef, useState, useEffect } from 'react';

interface StrokeModalProps {
  isOpen: boolean;
  hanzi: string;
  pinyin: string;
  onClose: () => void;
}

export const StrokeModal: React.FC<StrokeModalProps> = ({
  isOpen,
  hanzi,
  pinyin,
  onClose,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [strokeCount, setStrokeCount] = useState(0);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      drawBackgroundGrid();
    }
  }, [isOpen, showGuide]);

  const drawBackgroundGrid = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);

    // Background Tianzige / Mizige grid lines
    ctx.strokeStyle = '#e6e0e9';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);

    // Outer border
    ctx.setLineDash([]);
    ctx.strokeStyle = '#cbc4d2';
    ctx.lineWidth = 2;
    ctx.strokeRect(2, 2, size - 4, size - 4);

    // Diagonal lines
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#cbc4d2';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size, size);
    ctx.moveTo(size, 0);
    ctx.lineTo(0, size);
    ctx.stroke();

    // Cross lines
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.stroke();

    ctx.setLineDash([]);

    // Watermark Hanzi Guide if enabled
    if (showGuide) {
      ctx.fillStyle = 'rgba(103, 80, 164, 0.12)';
      ctx.font = `${size * 0.7}px "Noto Serif SC", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(hanzi || '發', size / 2, size / 2 + 10);
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.strokeStyle = '#4f378a';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      setStrokeCount((prev) => prev + 1);
    }
  };

  const handleClear = () => {
    setStrokeCount(0);
    drawBackgroundGrid();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-surface-container-lowest text-on-surface w-full max-w-md rounded-3xl card-level-2 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-surface-container-low border-b border-outline-variant/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[24px]">draw</span>
            <div>
              <h3 className="font-bold text-lg text-on-surface font-title-md">Luyện Viết Nét Tương Tác</h3>
              <p className="text-xs text-on-surface-variant">
                Tập viết chữ <span className="font-bold text-primary font-hanzi-display">{hanzi}</span> ({pinyin}) đúng thứ tự
              </p>
            </div>
          </div>
          <button
            id="close-stroke-modal-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Canvas Area */}
        <div className="p-6 flex flex-col items-center justify-center bg-surface-container-lowest">
          <div className="relative rounded-2xl overflow-hidden border border-outline-variant/40 bg-white shadow-inner">
            <canvas
              ref={canvasRef}
              width={280}
              height={280}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="cursor-crosshair touch-none"
            />
          </div>

          {/* Stroke Info */}
          <div className="mt-4 flex items-center justify-between w-full max-w-[280px] text-xs text-on-surface-variant">
            <span>Số nét đã vẽ: <strong className="text-primary font-bold">{strokeCount}</strong></span>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showGuide}
                onChange={(e) => setShowGuide(e.target.checked)}
                className="rounded border-outline text-primary focus:ring-primary"
              />
              <span>Mẫu mờ chỉ dẫn</span>
            </label>
          </div>
        </div>

        {/* Action Controls */}
        <div className="p-4 bg-surface-container-low border-t border-outline-variant/30 flex items-center justify-between gap-2">
          <button
            id="stroke-clear-btn"
            onClick={handleClear}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors text-xs font-semibold"
          >
            <span className="material-symbols-outlined text-[16px]">delete</span>
            <span>Xóa vẽ lại</span>
          </button>
          
          <button
            id="stroke-done-btn"
            onClick={onClose}
            className="flex items-center gap-1.5 px-6 py-2 rounded-xl bg-primary text-on-primary font-semibold text-xs shadow-md hover:opacity-95 transition-all"
          >
            <span className="material-symbols-outlined text-[16px]">check</span>
            <span>Hoàn thành</span>
          </button>
        </div>

      </div>
    </div>
  );
};
