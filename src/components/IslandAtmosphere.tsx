import { useState } from 'react';

const DAY_BACKDROP_SRC = `${import.meta.env.BASE_URL}src/assets/images/chiikawa_day_island_bg_1797338852494.jpg`;
const NIGHT_BACKDROP_SRC = `${import.meta.env.BASE_URL}src/assets/images/chiikawa_night_island_bg_1797338853172.jpg`;

export function IslandAtmosphere({ isNightMode }: { isNightMode: boolean }) {
  const [dayImgFailed, setDayImgFailed] = useState(false);
  const [nightImgFailed, setNightImgFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Daytime Anime Ocean Wave & Tropical Meadow Backdrop */}
      {!dayImgFailed && (
        <img
          src={DAY_BACKDROP_SRC}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setDayImgFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
            isNightMode ? 'opacity-0' : 'opacity-80'
          }`}
        />
      )}

      {/* Nighttime Anime Starry Sky, Palms & Campfire Backdrop */}
      {!nightImgFailed && (
        <img
          src={NIGHT_BACKDROP_SRC}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setNightImgFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
            isNightMode ? 'opacity-85' : 'opacity-0'
          }`}
        />
      )}

      {/* Editorial readability scrim calibrated for both vibrant anime waves & starry night sky */}
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isNightMode
            ? 'bg-gradient-to-r from-[#0E1726]/74 via-[#0E1726]/52 to-[#0E1726]/38'
            : 'bg-gradient-to-r from-[#FDFBF7]/86 via-[#FDFBF7]/72 to-[#FDFBF7]/48'
        }`}
      />
      <div
        className={`absolute inset-0 transition-colors duration-700 ${
          isNightMode
            ? 'bg-gradient-to-b from-[#0E1726]/35 via-transparent to-[#0E1726]/65'
            : 'bg-gradient-to-b from-[#FDFBF7]/50 via-[#FDFBF7]/20 to-[#FDFBF7]/55'
        }`}
      />

      {/* Subtle twinkling starlight motes in night mode */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isNightMode ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="island-twinkle absolute top-[14%] left-[22%] w-1.5 h-1.5 rounded-full bg-night-gold/80" />
        <span
          className="island-twinkle absolute top-[22%] right-[20%] w-1 h-1 rounded-full bg-white/85"
          style={{ animationDelay: '0.9s' }}
        />
        <span
          className="island-twinkle absolute bottom-[26%] left-[18%] w-1.5 h-1.5 rounded-full bg-day-mint/75"
          style={{ animationDelay: '1.7s' }}
        />
        <span
          className="island-twinkle absolute bottom-[18%] right-[24%] w-1.5 h-1.5 rounded-full bg-night-gold/70"
          style={{ animationDelay: '2.3s' }}
        />
      </div>
    </div>
  );
}
