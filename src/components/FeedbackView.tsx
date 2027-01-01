import React, { useState } from 'react';
import { CommunityFeedback, HSKLevel } from '../types';
import { INITIAL_FEEDBACK_WALL } from '../data/chineseData';

interface FeedbackViewProps {
  userHsk: HSKLevel;
}

export const FeedbackView: React.FC<FeedbackViewProps> = ({ userHsk }) => {
  const [feedbackList, setFeedbackList] = useState<CommunityFeedback[]>(INITIAL_FEEDBACK_WALL);
  const [authorName, setAuthorName] = useState('');
  const [feedbackText, setFeedbackText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;

    const newFeedback: CommunityFeedback = {
      id: `f-${Date.now()}`,
      name: authorName.trim() || 'Học viên Ẩn Danh',
      avatarInitial: (authorName.trim() || 'H')[0].toUpperCase(),
      avatarBgColor: 'bg-primary-container text-on-primary-container',
      hskLevel: userHsk === 'unknown' ? 'HSK Learner' : `HSK ${userHsk} Learner`,
      content: feedbackText.trim(),
      date: 'Vừa xong',
    };

    setFeedbackList([newFeedback, ...feedbackList]);
    setFeedbackText('');
    setAuthorName('');
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 animate-fadeIn">
      
      {/* Header Section */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary-container text-xs font-bold uppercase tracking-wider">
          <span className="material-symbols-outlined text-[16px]">chat</span>
          <span>Ý Kiến Đóng Góp</span>
        </div>
        <h1 className="text-3xl font-black font-title-md text-on-surface">Cảm Nhận Về Zhen Chinese</h1>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Đóng góp của bạn giúp ứng dụng ngày càng hoàn thiện và nâng cao trải nghiệm học tập tiếng Trung cho người Việt.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Column */}
        <div className="lg:col-span-5 bg-surface-container-lowest p-6 sm:p-8 rounded-3xl card-level-1 space-y-6">
          <h2 className="font-bold text-lg text-on-surface font-title-md flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[22px]">edit</span>
            <span>Gửi Cảm Nhận Hoặc Góp Ý</span>
          </h2>

          {isSubmitted && (
            <div className="p-4 rounded-2xl bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
              <span className="material-symbols-outlined text-[20px]">check_circle</span>
              <span>Cảm ơn bạn! Ý kiến đóng góp đã được hiển thị trên tường cộng đồng.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface">Tên / Biệt danh của bạn:</label>
              <input
                type="text"
                id="feedback-name-input"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ví dụ: Hoàng Minh, Thu Trang..."
                className="w-full px-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/40 focus:border-primary text-xs text-on-surface outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface">Cảm nhận hoặc ý kiến đóng góp (*):</label>
              <textarea
                id="feedback-text-input"
                required
                rows={5}
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Nêu trải nghiệm của bạn về tính năng tra cứu, nét vẽ, chấm ngữ pháp AI..."
                className="w-full p-4 rounded-2xl bg-surface-container-low border border-outline-variant/40 focus:border-primary text-xs text-on-surface resize-none outline-none"
              />
            </div>

            <button
              type="submit"
              id="submit-feedback-btn"
              className="w-full py-3.5 rounded-2xl bg-primary text-on-primary font-bold text-xs shadow-md hover:opacity-95 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
              <span>Gửi Đóng Góp Ngay</span>
            </button>
          </form>
        </div>

        {/* Community Wall Column */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-bold text-lg text-on-surface font-title-md flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary text-[22px]">forum</span>
            <span>Cộng Đồng Chia Sẻ (Feedbacks)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {feedbackList.map((item) => (
              <div
                key={item.id}
                className="bg-surface-container-lowest p-5 rounded-3xl card-level-1 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${item.avatarBgColor}`}>
                        {item.avatarInitial}
                      </div>
                      <div>
                        <strong className="font-bold text-xs text-on-surface block">{item.name}</strong>
                        <span className="text-[10px] text-outline font-medium">{item.hskLevel}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-outline font-mono">{item.date}</span>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed italic pt-1">
                    "{item.content}"
                  </p>
                </div>

                <div className="flex items-center gap-1 text-tertiary text-[14px]">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
