import { useState } from 'react';
import { Check, Minus, Plus, Ticket } from 'lucide-react';
import { SPECIAL_GOODS, TICKET_FORMATS, TICKET_TIERS } from '../data/movieData';

interface TicketPlannerSectionProps {
  onShowToast: (message: string) => void;
}

function formatKRW(amount: number) {
  return `${amount.toLocaleString('ko-KR')}원`;
}

export function TicketPlannerSection({ onShowToast }: TicketPlannerSectionProps) {
  const [selectedFormatId, setSelectedFormatId] = useState(TICKET_FORMATS[0].id);
  const [selectedTierId, setSelectedTierId] = useState(TICKET_TIERS[0].id);
  const [guestCount, setGuestCount] = useState(1);
  const [selectedGoodsIds, setSelectedGoodsIds] = useState<string[]>([]);
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const selectedFormat =
    TICKET_FORMATS.find((f) => f.id === selectedFormatId) ?? TICKET_FORMATS[0];
  const selectedTier = TICKET_TIERS.find((t) => t.id === selectedTierId) ?? TICKET_TIERS[0];

  const unitTicketPrice = Math.max(0, selectedFormat.basePrice + selectedTier.priceDiff);
  const ticketSubtotal = unitTicketPrice * guestCount;

  const chosenGoods = SPECIAL_GOODS.filter((item) => selectedGoodsIds.includes(item.id));
  const goodsSubtotal = chosenGoods.reduce((sum, item) => sum + item.price, 0);
  const totalPrice = ticketSubtotal + goodsSubtotal;

  const toggleGoods = (id: string) => {
    setSelectedGoodsIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSimulateBooking = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setBookingCode(`CKW-2026-${randomNum}`);
    onShowToast('가상 예매 티켓 발급이 완료되었습니다.');
  };

  return (
    <section
      id="ticket-planner"
      className="py-14 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto scroll-mt-16 border-t border-day-border dark:border-night-border"
    >
      <div className="mb-10">
        <p className="text-xs font-semibold tracking-wide text-day-coral dark:text-night-gold">
          티켓 &amp; 특전 플래너
        </p>
        <h2 className="font-editorial text-2xl sm:text-4xl font-bold mt-1.5 text-day-ink dark:text-white">
          관람 티켓 &amp; 특전 패키지 계산기
        </h2>
        <p className="text-sm text-day-muted dark:text-night-muted mt-1.5">
          관람 인원, 상영관 포맷, 극장 한정 특전 굿즈를 조합해 예상 관람 금액과 티켓 프리뷰를 확인해
          보세요.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Configurator */}
        <div className="lg:col-span-7 space-y-6 rounded-3xl bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border p-6 sm:p-8">
          {/* Step 1: Format */}
          <div className="space-y-3">
            <span className="block text-sm font-bold text-day-ink dark:text-white">
              1. 상영관 포맷 선택
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TICKET_FORMATS.map((format) => {
                const isSelected = format.id === selectedFormatId;
                return (
                  <button
                    key={format.id}
                    type="button"
                    onClick={() => setSelectedFormatId(format.id)}
                    className={`text-left p-4 rounded-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral ${
                      isSelected
                        ? 'border-2 border-day-coral dark:border-night-gold bg-day-coral/5 dark:bg-night-gold/10'
                        : 'border border-day-border dark:border-night-border bg-[#FDFBF7] dark:bg-night-bg hover:border-day-coral dark:hover:border-night-gold'
                    }`}
                  >
                    <div className="text-xs font-semibold text-day-coral dark:text-night-gold">
                      {format.tag}
                    </div>
                    <div className="font-bold text-sm mt-0.5 text-day-ink dark:text-white">
                      {format.name}
                    </div>
                    <div className="text-xs text-day-muted dark:text-night-muted mt-1 tabular-nums">
                      기본 {formatKRW(format.basePrice)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Time Tier */}
          <div className="space-y-3">
            <span className="block text-sm font-bold text-day-ink dark:text-white">
              2. 상영 시간대 유형
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TICKET_TIERS.map((tier) => {
                const isSelected = tier.id === selectedTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`min-h-[42px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-colors tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-day-coral ${
                      isSelected
                        ? 'border-2 border-day-coral dark:border-night-gold bg-day-coral/5 dark:bg-night-gold/10 text-day-ink dark:text-white'
                        : 'border border-day-border dark:border-night-border bg-[#FDFBF7] dark:bg-night-bg text-day-muted dark:text-night-muted hover:text-day-ink dark:hover:text-white'
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Guest Count */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FDFBF7] dark:bg-night-bg border border-day-border dark:border-night-border">
            <div>
              <div className="text-sm font-bold text-day-ink dark:text-white">3. 관람 인원</div>
              <div className="text-xs text-day-muted dark:text-night-muted">
                최대 8명까지 한 번에 계산 가능
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="인원 감소"
                disabled={guestCount <= 1}
                onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                className="w-10 h-10 rounded-xl bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border flex items-center justify-center text-day-ink dark:text-white hover:border-day-coral disabled:opacity-40 transition-colors"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-6 text-center font-bold text-base tabular-nums text-day-ink dark:text-white">
                {guestCount}
              </span>
              <button
                type="button"
                aria-label="인원 증가"
                disabled={guestCount >= 8}
                onClick={() => setGuestCount((prev) => Math.min(8, prev + 1))}
                className="w-10 h-10 rounded-xl bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border flex items-center justify-center text-day-ink dark:text-white hover:border-day-coral disabled:opacity-40 transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Step 4: Special Goods */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-day-ink dark:text-white">
                4. 극장 한정 특전 굿즈 콤보 (선택)
              </span>
              <span className="text-xs text-day-muted dark:text-night-muted">중복 선택 가능</span>
            </div>
            <div className="space-y-2.5">
              {SPECIAL_GOODS.map((goods) => {
                const checked = selectedGoodsIds.includes(goods.id);
                return (
                  <label
                    key={goods.id}
                    className={`flex items-center justify-between gap-3 p-4 rounded-2xl border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-day-coral/5 dark:bg-night-gold/10 border-day-coral dark:border-night-gold'
                        : 'bg-[#FDFBF7] dark:bg-night-bg border-day-border dark:border-night-border hover:border-day-coral dark:hover:border-night-gold'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleGoods(goods.id)}
                        className="w-4 h-4 accent-[#F28B82] dark:accent-[#F5D076]"
                      />
                      <div>
                        <div className="text-sm font-semibold text-day-ink dark:text-white">
                          {goods.name}
                        </div>
                        <div className="text-xs text-day-muted dark:text-night-muted">
                          {goods.detail}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-day-coral dark:text-night-gold tabular-nums whitespace-nowrap shrink-0">
                      +{formatKRW(goods.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Ticket Preview */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-3xl bg-white/90 dark:bg-night-card/90 backdrop-blur-sm border border-day-border dark:border-night-border shadow-sm overflow-hidden">
            <div className="p-6 bg-day-sky/75 dark:bg-night-indigo border-b border-day-border dark:border-night-border">
              <div className="flex items-center justify-between text-xs font-semibold text-day-muted dark:text-night-gold">
                <span className="flex items-center gap-1.5">
                  <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>관람 패스 미리보기</span>
                </span>
                <span className="tabular-nums">인원 {String(guestCount).padStart(2, '0')}명</span>
              </div>
              <h3 className="font-editorial text-xl font-bold mt-1.5 text-day-ink dark:text-white">
                극장판 치이카와: 인어 섬의 비밀
              </h3>
              <p className="text-xs text-day-muted dark:text-night-muted mt-1 tabular-nums">
                {selectedFormat.name} · {selectedTier.label} · 관람 {guestCount}매
              </p>
            </div>

            <div className="p-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-day-muted dark:text-night-muted">티켓 기본 금액</span>
                <span className="font-semibold tabular-nums text-day-ink dark:text-white">
                  {formatKRW(ticketSubtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-day-muted dark:text-night-muted">선택 특전 굿즈</span>
                <span className="font-semibold tabular-nums text-day-ink dark:text-white">
                  {formatKRW(goodsSubtotal)}
                </span>
              </div>
              <div className="text-xs text-day-muted dark:text-night-muted bg-[#FDFBF7] dark:bg-night-bg rounded-xl p-3.5 border border-day-border dark:border-night-border space-y-1">
                {chosenGoods.length > 0 ? (
                  chosenGoods.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2 tabular-nums">
                      <span>• {item.name}</span>
                      <span className="shrink-0">+{formatKRW(item.price)}</span>
                    </div>
                  ))
                ) : (
                  <p>선택된 추가 굿즈가 없습니다. (입장객 전원 오리지널 엽서 증정)</p>
                )}
              </div>
            </div>

            <div className="ticket-notch border-t border-dashed border-day-border dark:border-night-border mx-2" />

            <div className="p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-bold text-day-ink dark:text-white">
                  총 예상 결제 금액
                </span>
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-day-coral dark:text-night-gold tabular-nums">
                  {formatKRW(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSimulateBooking}
                className="min-h-[44px] w-full py-3.5 px-5 rounded-2xl text-sm sm:text-base font-bold bg-day-ink dark:bg-night-gold text-white dark:text-night-bg hover:opacity-95 active:scale-[0.99] transition-all"
              >
                예매 시뮬레이션 완료하기
              </button>

              {bookingCode && (
                <div className="p-4 rounded-2xl bg-day-mint/15 border border-day-mint/40 text-xs space-y-1.5 tab-animate">
                  <div className="font-bold text-emerald-800 dark:text-day-mint flex items-center gap-1.5">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>가상 예매 티켓이 발급되었습니다!</span>
                  </div>
                  <p className="text-day-muted dark:text-night-muted leading-relaxed">
                    예매번호{' '}
                    <strong className="font-mono tabular-nums text-day-ink dark:text-white">
                      {bookingCode}
                    </strong>{' '}
                    · 상영 당일 매표소에서 특전 굿즈를 함께 수령하실 수 있습니다.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
