import React, { useState } from 'react';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDetectText: (text: string) => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({
  isOpen,
  onClose,
  onDetectText,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScanImage = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      // Sample OCR detected word
      onDetectText("發展");
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-surface-container-lowest text-on-surface w-full max-w-lg rounded-3xl card-level-2 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-surface-container-low border-b border-outline-variant/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[24px]">photo_camera</span>
            <div>
              <h3 className="font-bold text-lg text-on-surface font-title-md">Tra cứu bằng Hình Ảnh / Camera</h3>
              <p className="text-xs text-on-surface-variant">Tải ảnh hoặc chụp hình văn bản chữ Hán để AI nhận diện</p>
            </div>
          </div>
          <button
            id="close-camera-modal-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container-high text-on-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 flex flex-col items-center justify-center text-center">
          {selectedImage ? (
            <div className="relative w-full max-h-64 rounded-2xl overflow-hidden border border-outline-variant/40 mb-4 bg-black">
              <img src={selectedImage} alt="Uploaded sample" className="w-full h-full object-contain" />
              {isProcessing && (
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-xs flex flex-col items-center justify-center text-on-primary font-bold">
                  <span className="material-symbols-outlined text-4xl animate-spin mb-2">sync</span>
                  <span>AI đang quét chữ Hán...</span>
                </div>
              )}
            </div>
          ) : (
            <label className="w-full h-48 border-2 border-dashed border-outline-variant hover:border-primary rounded-2xl flex flex-col items-center justify-center p-6 cursor-pointer bg-surface-container-low hover:bg-surface-container-high transition-all mb-4">
              <span className="material-symbols-outlined text-primary text-4xl mb-2">add_a_photo</span>
              <span className="font-semibold text-sm text-on-surface">Bấm để tải ảnh lên hoặc chụp hình</span>
              <span className="text-xs text-on-surface-variant mt-1">Hỗ trợ JPG, PNG, WEBP (Tối đa 10MB)</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          )}

          <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">info</span>
            <span>Hình ảnh rõ nét giúp AI đọc chính xác Pinyin & Hán Việt hơn</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-surface-container-low border-t border-outline-variant/30 flex items-center justify-end gap-3">
          <button
            id="camera-cancel-btn"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-on-surface-variant hover:bg-surface-container-high transition-colors text-xs font-semibold"
          >
            Hủy
          </button>
          
          <button
            id="camera-scan-btn"
            disabled={!selectedImage || isProcessing}
            onClick={handleScanImage}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all ${
              selectedImage && !isProcessing
                ? 'bg-primary text-on-primary hover:opacity-95'
                : 'bg-surface-container-high text-outline cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">search</span>
            <span>Nhận diện & Tra cứu</span>
          </button>
        </div>

      </div>
    </div>
  );
};
