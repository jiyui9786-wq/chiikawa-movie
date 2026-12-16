import { useState } from 'react';
import { ArrowUpRight, Copy, Eye, EyeOff } from 'lucide-react';
import {
  CREDITS,
  MAIN_CHARACTERS,
  MOVIE_FEATURES,
  OFFICIAL_LINKS,
  VIEWING_POINTS,
  type CharacterProfile,
} from '../data/movieData';

function CharacterArtworkSlot({ character }: { character: CharacterProfile }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-gradient-to-br ${character.frameBgClass} border border-day-border dark:border-night-border flex items-center justify-center`}
    >
      {!imgFailed ? (
        <img
          src={character.imageUrl}
          alt={`${character.name} 캐릭터 이미지`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain p-3"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-1 text-xs text-day-muted dark:text-night-muted">
          <span className="font-editorial font-bold text-sm text-day-ink dark:text-white">
            {character.name}
          </span>
          <span>이미지를 불러오는 중입니다</span>
        </div>
      )}
    </div>
  );
}

type TabKey = 'synopsis' | 'features' | 'points' | 'links';

interface EditorialTabsSectionProps {
  onShowToast: (message: string) => void;
}

const TABS: { key: TabKey; label: string }[] = [
  { key: 'synopsis', label: '작품 소개' },
  { key: 'features', label: '주요 특징' },
  { key: 'points', label: '감상 포인트' },
  { key: 'links', label: '공식 링크' },
];

export function EditorialTabsSection({ onShowToast }: EditorialTabsSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('synopsis');
  const [spoilerRevealed, setSpoilerRevealed] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      onShowToast('소개 페이지 주소가 클립보드에 복사되었습니다.');
    } catch {
      onShowToast('브라우저 주소창의 URL을 복사해 주세요.');
    }
  };

  return (
    <section id="details" className="py-12 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto scroll-mt-16">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-wide text-day-coral dark:text-night-gold">
          작품 안내서
        </p>
        <h2 className="font-editorial text-2xl sm:text-4xl font-bold mt-1.5 text-day-ink dark:text-white">
          작품 상세 안내
        </h2>
      </div>

      <div
        role="tablist"
        aria-label="작품 상세 탭"
        className="flex overflow-x-auto no-scrollbar gap-2 p-1.5 rounded-2xl bg-day-sky/50 dark:bg-night-indigo border border-day-border dark:border-night-border mb-6"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`min-h-[42px] flex-1 min-w-[100px] py-2.5 px-4 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral dark:focus-visible:ring-night-gold ${
                isActive
                  ? 'bg-white dark:bg-night-gold text-day-ink dark:text-night-bg shadow-sm'
                  : 'text-day-muted dark:text-night-muted hover:text-day-ink dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border p-6 sm:p-10 transition-colors">
        {activeTab === 'synopsis' && (
          <div role="tabpanel" className="tab-animate space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold text-day-coral dark:text-night-gold">시놉시스</p>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug text-day-ink dark:text-white">
                  “간단한 토벌만으로 보수 100배, 섬 한정 디저트까지 무료!”
                </h3>
                <p className="text-sm sm:text-base text-day-muted dark:text-night-muted leading-relaxed">
                  어느 날 우사기가 가져온 의문의 전단지 한 장을 계기로, 치이카와와 하치와레는 배를 타고
                  멀리 떨어진 남쪽 섬으로 합숙을 떠납니다. 눈부신 백사장과 달콤한 먹거리, 친절한 섬
                  주민들의 환대 속에서 꿈같은 시간이 흐릅니다.
                </p>
                <p className="text-sm sm:text-base text-day-muted dark:text-night-muted leading-relaxed">
                  하지만 보름달이 떠오르는 밤, 바다 너머에서 들려오는 신비로운 노랫소리와 함께 섬의
                  또 다른 얼굴이 서서히 드러나기 시작합니다. 소중한 친구들과 함께 무사히 집으로 돌아가기
                  위한 가장 긴 여정이 펼쳐집니다.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border p-6 space-y-4 text-sm">
                <h4 className="font-editorial text-base font-bold pb-3 border-b border-day-border dark:border-night-border text-day-ink dark:text-white">
                  제작진 &amp; 성우진 크레딧
                </h4>
                <dl className="space-y-3">
                  {CREDITS.map((credit) => (
                    <div key={credit.role} className="flex justify-between gap-4">
                      <dt className="text-day-muted dark:text-night-muted">{credit.role}</dt>
                      <dd className="font-semibold text-right text-day-ink dark:text-white">
                        {credit.name}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* 주요 등장인물 카드 그리드 */}
            <div className="pt-8 border-t border-day-border dark:border-night-border space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-day-coral dark:text-night-gold">
                    주요 등장인물
                  </p>
                  <h4 className="font-editorial text-lg sm:text-xl font-bold mt-1 text-day-ink dark:text-white">
                    함께 남쪽 섬으로 떠나는 친구들
                  </h4>
                </div>
                <p className="text-xs text-day-muted dark:text-night-muted">
                  이모티콘으로만 보던 친구들의 성격과 역할을 가볍게 살펴보세요.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {MAIN_CHARACTERS.map((character) => (
                  <article
                    key={character.id}
                    className="rounded-2xl bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border p-4 flex flex-col gap-3.5 transition-colors"
                  >
                    <CharacterArtworkSlot character={character} />
                    <div className="space-y-1.5">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <h5 className="font-editorial text-base font-bold text-day-ink dark:text-white">
                          {character.name}
                        </h5>
                        <span className="text-xs text-day-coral dark:text-night-gold font-medium">
                          {character.roleLabel}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-day-muted dark:text-night-muted leading-relaxed">
                        {character.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'features' && (
          <div role="tabpanel" className="tab-animate space-y-6">
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-day-ink dark:text-white">
                극장판만의 4가지 연출 특징
              </h3>
              <p className="text-sm text-day-muted dark:text-night-muted mt-1">
                스크린 규모로 확장된 작화와 서사의 디테일을 확인해 보세요.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOVIE_FEATURES.map((feature) => (
                <div
                  key={feature.index}
                  className="p-5 rounded-2xl bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border"
                >
                  <span className={`text-xs font-bold tabular-nums ${feature.accentClass}`}>
                    특징 {feature.index}
                  </span>
                  <h4 className="font-bold text-base mt-1 mb-1.5 text-day-ink dark:text-white">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-day-muted dark:text-night-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'points' && (
          <div role="tabpanel" className="tab-animate space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-day-border dark:border-night-border">
              <div>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-day-ink dark:text-white">
                  관람 전 시선 가이드
                </h3>
                <p className="text-sm text-day-muted dark:text-night-muted mt-1">
                  스포일러 없는 관람 팁과 핵심 반전 메모를 선택해 볼 수 있습니다.
                </p>
              </div>
              <button
                type="button"
                aria-pressed={spoilerRevealed}
                onClick={() => setSpoilerRevealed((prev) => !prev)}
                className="min-h-[40px] self-start sm:self-auto px-4 py-2 rounded-xl text-xs font-semibold bg-day-ink dark:bg-night-gold text-white dark:text-night-bg hover:opacity-90 transition-opacity flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral"
              >
                {spoilerRevealed ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>스포일러 메모 다시 숨기기</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>스포일러 메모 잠금 해제</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4">
              {VIEWING_POINTS.map((point) => (
                <div
                  key={point.id}
                  className={`p-5 rounded-2xl border ${
                    point.isSpoiler
                      ? 'bg-day-coral/5 dark:bg-night-indigo/80 border-day-coral/30 dark:border-night-gold/30'
                      : 'bg-[#FDFBF7] dark:bg-night-bg border-day-border dark:border-night-border'
                  }`}
                >
                  <span
                    className={`block text-xs font-bold mb-1.5 ${
                      point.isSpoiler
                        ? 'text-day-coral dark:text-night-gold'
                        : 'text-emerald-700 dark:text-day-mint'
                    }`}
                  >
                    {point.label}
                  </span>
                  <h4 className="font-bold text-base mb-1.5 text-day-ink dark:text-white">
                    {point.title}
                  </h4>
                  <p
                    className={`text-sm leading-relaxed ${
                      point.isSpoiler
                        ? spoilerRevealed
                          ? 'spoiler-unmasked text-day-ink dark:text-night-ink'
                          : 'spoiler-masked text-day-ink dark:text-night-ink'
                        : 'text-day-muted dark:text-night-muted'
                    }`}
                  >
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'links' && (
          <div role="tabpanel" className="tab-animate space-y-6">
            <div>
              <h3 className="font-editorial text-xl sm:text-2xl font-bold text-day-ink dark:text-white">
                공식 채널 &amp; 예매 안내
              </h3>
              <p className="text-sm text-day-muted dark:text-night-muted mt-1">
                상영관 시간표, 주차별 특전 굿즈 공지, 공식 SNS를 바로 방문할 수 있습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {OFFICIAL_LINKS.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-2xl bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border hover:border-day-coral dark:hover:border-night-gold transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-xs font-semibold text-day-coral dark:text-night-gold">
                      {link.label}
                    </span>
                    <h4 className="font-bold text-base mt-0.5 text-day-ink dark:text-white">
                      {link.title}
                    </h4>
                    <p className="text-xs text-day-muted dark:text-night-muted mt-1">
                      {link.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-day-muted dark:text-night-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-day-coral dark:group-hover:text-night-gold transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}

              <button
                type="button"
                onClick={handleCopyLink}
                className="text-left group p-5 rounded-2xl bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border hover:border-day-coral dark:hover:border-night-gold transition-colors flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral"
              >
                <div>
                  <span className="text-xs font-semibold text-day-muted dark:text-night-gold">
                    링크 공유
                  </span>
                  <h4 className="font-bold text-base mt-0.5 text-day-ink dark:text-white">
                    소개 페이지 주소 복사하기
                  </h4>
                  <p className="text-xs text-day-muted dark:text-night-muted mt-1">
                    함께 관람할 친구에게 링크 공유
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-day-sky dark:bg-night-indigo text-day-ink dark:text-white flex items-center gap-1.5 whitespace-nowrap shrink-0">
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>복사</span>
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
