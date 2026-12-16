import { useState } from 'react';
import { Award, ExternalLink, Music, Pause, Sparkles, Sprout, Swords } from 'lucide-react';

const YOUTUBE_VIDEO_ID = 'jLDD0waujos';
const YOUTUBE_SHARE_URL = 'https://youtu.be/jLDD0waujos?si=5pMrVmXjo8wlPdLs';

export function BentoGridSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleAudio = () => {
    setIsPlaying((prev) => !prev);
  };

  const waveDelays = [0.05, 0.2, 0.35, 0.15, 0.45, 0.25, 0.55, 0.1, 0.4, 0.3];
  const waveColors = [
    'bg-day-coral dark:bg-night-gold',
    'bg-day-mint',
    'bg-day-coral dark:bg-night-gold',
    'bg-sky-400',
    'bg-day-coral dark:bg-night-gold',
    'bg-day-mint',
    'bg-sky-400',
    'bg-day-coral dark:bg-night-gold',
    'bg-day-mint',
    'bg-sky-400',
  ];

  return (
    <section id="bento" className="py-16 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto scroll-mt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-day-coral dark:text-night-gold">
            세계관과 핵심 매력
          </p>
          <h2 className="font-editorial text-2xl sm:text-4xl font-bold mt-1.5 text-day-ink dark:text-white text-balance">
            세계관과 핵심 매력 한눈에 보기
          </h2>
        </div>
        <p className="text-sm text-day-muted dark:text-night-muted max-w-md">
          캐릭터만 알고 있어도 괜찮습니다. 영화를 이해하는 데 꼭 필요한 핵심 설정 4가지를 간결하게 정리했습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Card 1 (7 cols): 30-second world guide */}
        <article className="md:col-span-7 rounded-3xl p-6 sm:p-8 bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-day-muted dark:text-night-muted mb-3">
              <span className="font-semibold text-day-coral dark:text-night-gold">
                01. 세계관 30초 안내
              </span>
              <span>입문자 필수 키워드</span>
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold mb-2.5 text-day-ink dark:text-white">
              귀여운 일상 뒤의 현실적인 규칙,
              <br />
              ‘노동 · 토벌 · 보수 100배’
            </h3>
            <p className="text-sm text-day-muted dark:text-night-muted leading-relaxed">
              치이카와 세계의 주민들은 풀뽑기나 위험한 괴물 ‘토벌’로 생계를 유지합니다. 어느 날
              우사기가 가져온 <strong className="text-day-ink dark:text-white">‘보수 100배 남쪽 섬 합숙’</strong> 전단지는, 고된 일상을 벗어나고 싶던 친구들을 미지의 섬으로 이끕니다.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-day-border dark:border-night-border grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-day-ink dark:text-white">
                <Sprout className="w-4 h-4 text-day-mint" aria-hidden="true" />
                <span>성실한 노동</span>
              </div>
              <p className="text-xs text-day-muted dark:text-night-muted leading-relaxed">
                풀뽑기와 자격증 시험으로 다져진 일상
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-day-ink dark:text-white">
                <Swords className="w-4 h-4 text-day-coral" aria-hidden="true" />
                <span>위험한 토벌</span>
              </div>
              <p className="text-xs text-day-muted dark:text-night-muted leading-relaxed">
                사스마타를 들고 맞서는 작은 용기
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-day-ink dark:text-white">
                <Award className="w-4 h-4 text-amber-600 dark:text-night-gold" aria-hidden="true" />
                <span>보수 100배</span>
              </div>
              <p className="text-xs text-day-muted dark:text-night-muted leading-relaxed">
                달콤한 조건 뒤에 숨겨진 섬의 대가
              </p>
            </div>
          </div>
        </article>

        {/* Card 2 (5 cols): Contrast between day and night */}
        <article className="md:col-span-5 rounded-3xl p-6 sm:p-8 bg-day-sky/55 dark:bg-night-indigo border border-day-border dark:border-night-border flex flex-col justify-between transition-colors">
          <div>
            <p className="text-xs font-semibold text-day-ink dark:text-night-gold mb-3">
              02. 낮과 밤의 온도 차
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold mb-2.5 text-day-ink dark:text-white">
              포근한 디저트 먹방과
              <br />
              서늘한 미스터리의 교차
            </h3>
            <p className="text-sm text-day-muted dark:text-night-muted leading-relaxed">
              한낮에는 파도 소리와 함께 특제 라면을 나누어 먹지만, 밤이 찾아오면 인어의 노랫소리와
              함께 섬의 분위기가 완전히 뒤바뀝니다. 이 온도 차가 극장판만의 깊은 몰입감을 만듭니다.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-day-border/80 dark:border-night-border flex items-center justify-between text-xs font-semibold">
            <span className="text-day-coral dark:text-night-gold">햇살 · 일상 힐링</span>
            <span className="text-day-muted dark:text-night-muted" aria-hidden="true">⇄</span>
            <span className="text-sky-800 dark:text-day-mint">달빛 · 서스펜스</span>
          </div>
        </article>

        {/* Card 3 (5 cols): Beginner friendly */}
        <article className="md:col-span-5 rounded-3xl p-6 sm:p-8 bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border flex flex-col justify-between transition-colors">
          <div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-day-mint mb-3">
              03. 원작 미시청 OK
            </p>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold mb-2.5 text-day-ink dark:text-white">
              이전 에피소드를 몰라도
              <br />
              완벽히 이해되는 독립 서사
            </h3>
            <p className="text-sm text-day-muted dark:text-night-muted leading-relaxed">
              ‘인어 섬 편’은 본편의 긴 흐름과 별개로 하나의 완결된 장편 에피소드 구조를 갖추고
              있습니다. 캐릭터들의 관계성과 개성이 자연스럽게 녹아 있어 첫 입문작으로 가장 알맞습니다.
            </p>
          </div>
          <p className="mt-6 pt-4 border-t border-day-border dark:border-night-border text-xs text-day-muted dark:text-night-muted flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-day-coral dark:text-night-gold" aria-hidden="true" />
            <span>단독 완결 스토리 · 삼인방 관계성 입문</span>
          </p>
        </article>

        {/* Card 4 (7 cols): Interactive Sound & OST Visualizer */}
        <article className="md:col-span-7 rounded-3xl p-6 sm:p-8 bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border flex flex-col justify-between transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-md">
              <p className="text-xs font-semibold text-day-coral dark:text-night-gold mb-3">
                04. 극장 사운드 &amp; OST
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold mb-2 text-day-ink dark:text-white">
                극장 공간감을 채우는
                <br />
                ‘세이렌과 인어-섬의 노래’
              </h3>
              <p className="text-sm text-day-muted dark:text-night-muted leading-relaxed">
                사운드 웨이브를 재생해 테마 무드를 미리 감상해 보세요.
              </p>
            </div>

            <div
              className={`sm:w-64 shrink-0 p-4 rounded-2xl bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border flex flex-col justify-between gap-3 ${
                isPlaying ? 'audio-playing' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="text-day-muted dark:text-night-muted truncate">
                  {isPlaying ? '재생 중 · 세이렌과 인어-섬의 노래' : '세이렌과 인어-섬의 노래'}
                </span>
                <a
                  href={YOUTUBE_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube에서 세이렌과 인어-섬의 노래 열기"
                  className="text-day-coral dark:text-night-gold hover:underline flex items-center gap-0.5 shrink-0"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              <div className="h-12 flex items-end justify-between gap-1.5 px-1" aria-hidden="true">
                {waveDelays.map((delay, idx) => (
                  <span
                    key={idx}
                    className={`audio-bar w-1.5 h-full rounded-full ${waveColors[idx]}`}
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </div>

              {isPlaying && (
                <iframe
                  src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&rel=0`}
                  title="세이렌과 인어-섬의 노래 오디오"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  className="fixed -left-[9999px] top-0 w-64 h-36 opacity-0 pointer-events-none border-0"
                  tabIndex={-1}
                  aria-hidden="true"
                />
              )}

              <button
                type="button"
                aria-pressed={isPlaying}
                onClick={handleToggleAudio}
                className="min-h-[40px] w-full py-2 px-3 rounded-xl text-xs font-semibold bg-day-ink dark:bg-night-gold text-white dark:text-night-bg hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>노래 정지하기</span>
                  </>
                ) : (
                  <>
                    <Music className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>노래 재생하기</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
