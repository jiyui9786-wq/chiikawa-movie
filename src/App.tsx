/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { BentoGridSection } from './components/BentoGridSection';
import { EditorialTabsSection } from './components/EditorialTabsSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IslandAtmosphere } from './components/IslandAtmosphere';
import { SceneCarouselSection } from './components/SceneCarouselSection';
import { TicketPlannerSection } from './components/TicketPlannerSection';
import { TrailerModal } from './components/TrailerModal';

export default function App() {
  const [isNightMode, setIsNightMode] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isNightMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isNightMode]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleToggleMood = useCallback(() => {
    setIsNightMode((prev) => !prev);
  }, []);

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  return (
    <div className="editorial-surface relative min-h-screen text-day-ink dark:text-night-ink selection:bg-day-coral/25 dark:selection:bg-night-gold/25">
      <IslandAtmosphere isNightMode={isNightMode} />

      <Header
        isNightMode={isNightMode}
        onToggleMood={handleToggleMood}
        onOpenTrailer={() => setIsTrailerOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection
          isNightMode={isNightMode}
          onToggleMood={handleToggleMood}
          onOpenTrailer={() => setIsTrailerOpen(true)}
        />
        <BentoGridSection />
        <EditorialTabsSection onShowToast={handleShowToast} />
        <SceneCarouselSection />
        <TicketPlannerSection onShowToast={handleShowToast} />
      </main>

      <footer className="relative z-10 border-t border-day-border/80 dark:border-night-border/80 bg-[#FDFBF7]/65 dark:bg-[#0E1726]/65 backdrop-blur-sm py-10 px-4 sm:px-8 text-xs text-day-muted dark:text-night-muted">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-editorial text-sm font-bold text-day-ink dark:text-night-ink">
            극장판 치이카와: 인어 섬의 비밀
          </div>
          <p>© nagano / chiikawa committee · 작품 소개 웹페이지</p>
        </div>
      </footer>

      <TrailerModal isOpen={isTrailerOpen} onClose={() => setIsTrailerOpen(false)} />

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-day-ink dark:bg-night-gold text-white dark:text-night-bg text-xs sm:text-sm font-semibold shadow-xl pointer-events-none transition-opacity duration-300 ${
          toastMessage ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toastMessage ?? ''}
      </div>
    </div>
  );
}
