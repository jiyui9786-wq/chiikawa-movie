import { ArrowDown, ArrowLeftRight, Play } from 'lucide-react';

interface HeroSectionProps {
  isNightMode: boolean;
  onToggleMood: () => void;
  onOpenTrailer: () => void;
}

export function HeroSection({ isNightMode, onToggleMood, onOpenTrailer }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="min-h-[calc(100vh-4rem)] flex items-center py-10 sm:py-16 px-4 sm:px-8 border-b border-day-border dark:border-night-border"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-day-muted dark:text-night-gold flex items-center gap-2">
            <span>극장판 치이카와: 인어 섬의 비밀</span>
            <span aria-hidden="true">·</span>
            <span>시리즈 첫 장편</span>
            <span aria-hidden="true">·</span>
            <span>원작·각본 나가노</span>
          </p>

          <h1
            className="font-editorial font-bold leading-[1.25] tracking-tight text-day-ink dark:text-white text-balance"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            귀여운 모습 너머에 숨겨진 이야기,
            <br />
            <span className="text-day-coral dark:text-night-gold">
              인어 섬에서 마주한 뜻밖의 비밀
            </span>
          </h1>

          <p className="text-sm sm:text-base text-day-muted dark:text-night-muted leading-relaxed max-w-lg">
            이모티콘과 굿즈로 친숙했던 작은 친구들이 처음으로 스크린 너머의 긴 여정을 떠납니다.
            “보수 100배의 남쪽 섬 합숙”이라는 달콤한 초대장 뒤에 숨겨진 조용한 비밀을 극장에서 만나보세요.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenTrailer}
              className="min-h-[44px] px-6 py-3 rounded-2xl text-sm sm:text-base font-semibold bg-day-coral dark:bg-night-gold text-white dark:text-night-bg shadow-sm hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>예고편 열기</span>
            </button>

            <a
              href="#bento"
              className="min-h-[44px] px-5 py-3 rounded-2xl text-sm sm:text-base font-semibold bg-white dark:bg-night-card text-day-ink dark:text-night-ink border border-day-border dark:border-night-border hover:border-day-coral dark:hover:border-night-gold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold"
            >
              <span>세계관 30초 안내</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="pt-5 grid grid-cols-3 gap-4 border-t border-day-border dark:border-night-border max-w-md text-xs">
            <div>
              <dt className="text-day-muted dark:text-night-muted mb-1">관람 추천</dt>
              <dd className="font-semibold text-sm text-day-ink dark:text-white">원작 입문자 OK</dd>
            </div>
            <div>
              <dt className="text-day-muted dark:text-night-muted mb-1">장르 무드</dt>
              <dd className="font-semibold text-sm text-day-ink dark:text-white">힐링 · 미스터리</dd>
            </div>
            <div>
              <dt className="text-day-muted dark:text-night-muted mb-1">상영 포맷</dt>
              <dd className="font-semibold text-sm text-day-ink dark:text-white">2D · Dolby · IMAX</dd>
            </div>
          </dl>
        </div>

        {/* Right: Official Poster Frame */}
        <div className="lg:col-span-6">
          <div className="max-w-[420px] mx-auto rounded-[26px] border border-day-border dark:border-night-border bg-white/90 dark:bg-night-card/90 backdrop-blur-sm p-3 sm:p-4 shadow-sm transition-colors">
            <div className="relative aspect-[2/3] w-full rounded-[18px] overflow-hidden bg-[#0A1629]">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/____73c63da8.webp`}
                alt="극장판 치이카와: 인어 섬의 비밀 공식 포스터"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />

              {/* Top-left caption */}
              <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-night-bg/90 backdrop-blur-md border border-day-border dark:border-night-border text-[11px] font-semibold text-day-ink dark:text-night-ink">
                {isNightMode
                  ? '밤의 섬 · 보름달 아래 깨어나는 인어 섬의 비밀'
                  : '낮의 섬 · 햇살 가득한 남쪽 섬의 초대'}
              </div>
            </div>

            <div className="pt-3.5 px-1.5 flex items-center justify-between gap-2 text-xs text-day-muted dark:text-night-muted">
              <span>공식 포스터 · 인어 섬의 비밀</span>
              <button
                type="button"
                onClick={onToggleMood}
                className="font-semibold text-day-coral dark:text-night-gold hover:underline flex items-center gap-1 whitespace-nowrap shrink-0 py-1"
              >
                <span>{isNightMode ? '낮의 섬 분위기로 전환' : '밤의 섬 분위기로 전환'}</span>
                <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
