import { Moon, Play, Sun } from 'lucide-react';

interface HeaderProps {
  isNightMode: boolean;
  onToggleMood: () => void;
  onOpenTrailer: () => void;
}

export function Header({ isNightMode, onToggleMood, onOpenTrailer }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FDFBF7]/90 dark:bg-[#0E1726]/90 border-b border-day-border dark:border-night-border transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#hero"
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-day-sky dark:bg-night-indigo border border-day-border dark:border-night-border flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <svg
              className="w-4 h-4 text-day-coral dark:text-night-gold"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                d="M12 3C7.5 3 4 6.5 4 11c0 3.5 2.5 6.5 5 8h6c2.5-1.5 5-4.5 5-8 0-4.5-3.5-8-8-8z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="2.2" fill="currentColor" />
            </svg>
          </span>
          <span className="font-editorial text-base sm:text-lg font-bold tracking-tight text-day-ink dark:text-white">
            인어 섬의 비밀
          </span>
        </a>

        <nav
          aria-label="주요 섹션 이동"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-day-muted dark:text-night-muted"
        >
          <a
            href="#bento"
            className="hover:text-day-ink dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            세계관 한눈에
          </a>
          <a
            href="#details"
            className="hover:text-day-ink dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            작품 안내
          </a>
          <a
            href="#gallery"
            className="hover:text-day-ink dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            장면 스틸컷
          </a>
          <a
            href="#ticket-planner"
            className="hover:text-day-ink dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            티켓 &amp; 특전
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={isNightMode}
            aria-label={isNightMode ? '낮의 섬 무드로 전환' : '밤의 섬 무드로 전환'}
            onClick={onToggleMood}
            className="min-h-[40px] flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-day-border dark:border-night-border bg-white dark:bg-night-indigo text-day-ink dark:text-night-gold hover:border-day-coral dark:hover:border-night-gold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold"
          >
            {isNightMode ? (
              <Sun className="w-3.5 h-3.5 text-night-gold" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-day-coral" aria-hidden="true" />
            )}
            <span>{isNightMode ? '낮의 섬 무드' : '밤의 섬 무드'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenTrailer}
            className="min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-day-ink dark:bg-night-gold text-white dark:text-night-bg hover:opacity-90 active:scale-[0.98] transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold"
          >
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>예고편 열기</span>
          </button>
        </div>
      </div>
    </header>
  );
}
