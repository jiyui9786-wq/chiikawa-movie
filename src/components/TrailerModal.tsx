import { useEffect, useState } from 'react';
import { ExternalLink, Film, X } from 'lucide-react';
import { TRAILER_CHAPTERS } from '../data/movieData';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TrailerModal({ isOpen, onClose }: TrailerModalProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const chapter = TRAILER_CHAPTERS[activeChapterIdx];

  const canvasToneClass = chapter.isNightTone
    ? 'from-[#162238] via-[#1B2840] to-[#0E1726] text-white'
    : activeChapterIdx === 1
      ? 'from-[#FCEBD5] via-[#FDF6E3] to-[#E6F2F8] dark:from-[#162238] dark:to-[#1E3352] text-day-ink dark:text-white'
      : 'from-[#D7EEF9] via-[#E6F2F8] to-[#FDF5DC] dark:from-[#0E1726] dark:to-[#1B2840] text-day-ink dark:text-white';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailerModalHeading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-3xl rounded-3xl bg-white dark:bg-night-card border border-day-border dark:border-night-border shadow-2xl overflow-hidden tab-animate">
        <div className="px-6 py-4 flex items-center justify-between border-b border-day-border dark:border-night-border">
          <div className="flex items-center gap-2.5">
            <Film className="w-4 h-4 text-day-coral dark:text-night-gold" aria-hidden="true" />
            <h3 id="trailerModalHeading" className="font-editorial text-lg font-bold text-day-ink dark:text-white">
              공식 예고편 챕터 프리뷰
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="예고편 모달 닫기"
            className="w-10 h-10 rounded-full bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border flex items-center justify-center text-day-ink dark:text-white hover:border-day-coral dark:hover:border-night-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div
            className={`relative aspect-video w-full rounded-2xl overflow-hidden bg-gradient-to-br ${canvasToneClass} border border-day-border dark:border-night-border flex flex-col items-center justify-center p-6 text-center transition-colors duration-300`}
          >
            <span
              className={`text-xs font-bold tracking-wide mb-3 ${
                chapter.isNightTone ? 'text-night-gold' : 'text-day-coral dark:text-night-gold'
              }`}
            >
              {chapter.tag}
            </span>
            <h4 className="font-editorial text-xl sm:text-3xl font-bold max-w-lg leading-snug">
              {chapter.title}
            </h4>
            <p
              className={`text-xs sm:text-sm mt-2.5 max-w-md leading-relaxed ${
                chapter.isNightTone ? 'text-slate-300' : 'text-day-muted dark:text-night-muted'
              }`}
            >
              {chapter.description}
            </p>

            <div className="absolute bottom-0 inset-x-0 px-5 py-3 bg-black/60 backdrop-blur-md text-white flex items-center justify-between gap-2 text-xs">
              <span className="tabular-nums">{chapter.timestamp}</span>
              <a
                href="https://www.youtube.com/results?search_query=치이카와+극장판+인어+섬의+비밀+예고편"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-300 hover:underline flex items-center gap-1 whitespace-nowrap"
              >
                <span>공식 YouTube 채널에서 보기</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {TRAILER_CHAPTERS.map((item, idx) => {
                const isSelected = idx === activeChapterIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-day-ink dark:bg-night-gold text-white dark:text-night-bg'
                        : 'bg-[#FDFBF7] dark:bg-night-bg text-day-ink dark:text-night-ink border border-day-border dark:border-night-border hover:border-day-coral dark:hover:border-night-gold'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-day-muted dark:text-night-muted">ESC 키로 닫기</span>
          </div>
        </div>
      </div>
    </div>
  );
}
