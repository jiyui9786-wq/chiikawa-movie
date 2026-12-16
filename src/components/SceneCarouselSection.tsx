import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SCENE_SLIDES } from '../data/movieData';

export function SceneCarouselSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);
  const totalScenes = SCENE_SLIDES.length;

  const goToScene = (idx: number) => {
    setCurrentIdx((idx + totalScenes) % totalScenes);
  };

  return (
    <section id="gallery" className="py-12 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto scroll-mt-16">
      <div className="flex items-end justify-between mb-8 gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-day-coral dark:text-night-gold">
            장면 스틸컷
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold mt-1.5 text-day-ink dark:text-white">
            주요 장면 스틸컷
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToScene(currentIdx - 1)}
            aria-label="이전 장면 보기"
            className="w-11 h-11 rounded-full bg-white dark:bg-night-card border border-day-border dark:border-night-border flex items-center justify-center text-day-ink dark:text-white hover:border-day-coral dark:hover:border-night-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToScene(currentIdx + 1)}
            aria-label="다음 장면 보기"
            className="w-11 h-11 rounded-full bg-white dark:bg-night-card border border-day-border dark:border-night-border flex items-center justify-center text-day-ink dark:text-white hover:border-day-coral dark:hover:border-night-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        tabIndex={0}
        aria-label="장면 스틸컷 슬라이더 (좌우 방향키 조작 가능)"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') goToScene(currentIdx - 1);
          if (e.key === 'ArrowRight') goToScene(currentIdx + 1);
        }}
        onTouchStart={(e) => {
          touchStartXRef.current = e.changedTouches[0].screenX;
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const diffX = touchStartXRef.current - e.changedTouches[0].screenX;
          if (Math.abs(diffX) > 40) {
            goToScene(diffX > 0 ? currentIdx + 1 : currentIdx - 1);
          }
          touchStartXRef.current = null;
        }}
        className="relative overflow-hidden rounded-3xl border border-day-border dark:border-night-border bg-white dark:bg-night-card shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold"
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIdx * 100}%)` }}
        >
          {SCENE_SLIDES.map((scene) => {
            const hasFailed = failedImages[scene.id];
            return (
              <div key={scene.id} className="w-full flex-shrink-0 relative">
                <div className="aspect-video w-full relative overflow-hidden bg-day-sky/30 dark:bg-night-bg">
                  {!hasFailed ? (
                    <img
                      src={scene.imageUrl}
                      alt={scene.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [scene.id]: true }))
                      }
                      className="w-full h-full object-cover object-center select-none"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-day-sky to-day-sand dark:from-night-card dark:to-night-bg text-sm text-day-muted dark:text-night-muted">
                      {scene.title}
                    </div>
                  )}
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                  <span className="text-xs font-bold tracking-wide text-amber-300">
                    {scene.kicker}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-3xl font-bold mt-1">
                    {scene.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1.5 max-w-xl">
                    {scene.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 sm:px-6 bg-[#FDFBF7] dark:bg-night-bg border-t border-day-border dark:border-night-border flex flex-wrap items-center justify-between gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-1 max-w-2xl">
            {SCENE_SLIDES.map((scene, idx) => {
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => goToScene(idx)}
                  className={`text-left p-2 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral ${
                    isCurrent
                      ? 'border-2 border-day-coral dark:border-night-gold bg-white dark:bg-night-card shadow-xs'
                      : 'border border-day-border dark:border-night-border bg-white/60 dark:bg-night-card/60 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-video w-full rounded-lg overflow-hidden mb-1.5 bg-day-sky/20 dark:bg-night-card">
                    <img
                      src={scene.imageUrl}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] font-bold tabular-nums shrink-0 ${
                        isCurrent
                          ? 'text-day-coral dark:text-night-gold'
                          : 'text-day-muted dark:text-night-muted'
                      }`}
                    >
                      {scene.code}
                    </span>
                    <span className="block text-xs font-semibold truncate text-day-ink dark:text-white">
                      {scene.shortLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <span className="text-xs font-mono font-semibold tabular-nums text-day-muted dark:text-night-muted">
            0{currentIdx + 1} / 0{totalScenes}
          </span>
        </div>
      </div>
    </section>
  );
}
