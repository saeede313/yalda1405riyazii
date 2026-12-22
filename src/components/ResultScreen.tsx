import { RotateCcw } from 'lucide-react';
import { YALDA_QUESTIONS } from '../game/questions';
import { getRankResult, getTotalMaxScore, toPersianDigits } from '../game/rules';

interface ResultScreenProps {
  score: number;
  correctCount: number;
  totalQuestions: number;
  onReplay: () => void;
}

export function ResultScreen({
  score,
  correctCount,
  totalQuestions,
  onReplay,
}: ResultScreenProps) {
  const maxScore = getTotalMaxScore(totalQuestions);
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const rank = getRankResult(score);
  const finaleArt = YALDA_QUESTIONS[5];

  return (
    <section
      aria-label="نتیجه نهایی بازی شب ریاضی یلدا"
      className="yalda-fade-in text-center"
    >
      {/* Poetic candlelit header visual */}
      <div className="relative mb-5 aspect-[21/9] w-full overflow-hidden rounded-[20px] border border-yalda-gold/30 bg-[#180a18]">
        <img
          src={finaleArt.imageUrl}
          alt={finaleArt.imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110612]/92 via-[#110612]/58 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-3.5 px-4 text-center">
          <div className="mb-0.5 text-[13px] font-bold text-yalda-gold drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            پایانِ سفرِ یلدایی
          </div>
          <h1 className="text-[clamp(1.6rem,3vw,2.15rem)] leading-[1.35] font-extrabold text-yalda-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            یلداتان مبارک!
          </h1>
        </div>
      </div>

      {/* Main luminous glass score readout */}
      <div className="yalda-glass-subpanel mb-5 rounded-[18px] px-6 py-5">
        <div className="text-[13px] text-yalda-muted">امتیاز نهایی شما</div>
        <div
          data-testid="final-score"
          className="my-1.5 text-[clamp(2.2rem,5vw,3rem)] font-extrabold tracking-tight text-yalda-gold"
        >
          {toPersianDigits(score)} از {toPersianDigits(maxScore)}
        </div>
        <div data-testid="rank-title" className="text-[14.5px] font-medium text-yalda-cream">
          {rank.title}
        </div>
      </div>

      {/* Compact unboxed run breakdown */}
      <div className="mb-5 grid grid-cols-3 divide-x divide-x-reverse divide-yalda-gold/15 border-y border-yalda-gold/15 py-3 text-center">
        <div>
          <div className="text-[18px] font-bold text-yalda-ivory tabular-nums">
            {toPersianDigits(correctCount)} از {toPersianDigits(totalQuestions)}
          </div>
          <div className="text-[12px] text-yalda-muted">پاسخ درست</div>
        </div>
        <div>
          <div className="text-[18px] font-bold text-yalda-ivory tabular-nums">
            {toPersianDigits(accuracy)}٪
          </div>
          <div className="text-[12px] text-yalda-muted">دقت</div>
        </div>
        <div>
          <div className="text-[18px] font-bold text-yalda-gold tabular-nums">
            {toPersianDigits(score)}
          </div>
          <div className="text-[12px] text-yalda-muted">مجموع امتیاز</div>
        </div>
      </div>

      <p className="mx-auto mb-6 max-w-[44ch] text-[14.5px] leading-[1.9] text-balance text-yalda-muted">
        {rank.note}
      </p>

      <button
        type="button"
        data-start="true"
        onClick={(e) => {
          e.currentTarget.blur();
          onReplay();
        }}
        className="yalda-primary-btn inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] px-6 py-4 text-[16px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
      >
        <RotateCcw className="h-4.5 w-4.5" aria-hidden="true" />
        <span>یک دورِ دیگر در شب یلدا</span>
      </button>
    </section>
  );
}
