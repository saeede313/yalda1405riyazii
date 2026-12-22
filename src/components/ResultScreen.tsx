import { getRankResult, getTotalMaxScore, toPersianDigits } from '../game/rules';

interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  onReplay: () => void;
}

export function ResultScreen({ score, totalQuestions, onReplay }: ResultScreenProps) {
  const maxScore = getTotalMaxScore(totalQuestions);
  const rank = getRankResult(score);

  return (
    <section aria-label="نتیجه نهایی بازی شب ریاضی یلدا" className="text-center">
      <div className="mb-2.5 flex justify-center gap-2" aria-hidden="true">
        <span className="h-[7px] w-[7px] rounded-full bg-yalda-pine opacity-80" />
        <span className="h-[7px] w-[7px] rounded-full bg-yalda-gold opacity-80" />
        <span className="h-[7px] w-[7px] rounded-full bg-yalda-ruby opacity-80" />
      </div>

      <div className="my-3 inline-block rounded-full border border-yalda-gold/45 bg-yalda-gold-soft px-4 py-1.5 text-[12.5px] font-bold text-yalda-gold-ink">
        پایانِ سفرِ یلدایی
      </div>

      <h1 className="mb-2.5 text-[25px] leading-[1.5] font-extrabold text-yalda-ruby-dark max-[520px]:text-[22px]">
        یلداتان مبارک!
      </h1>

      <div className="yalda-score-box my-4 rounded-[18px] p-5 text-[#fff7ee]">
        <div className="text-[13px] opacity-85">امتیاز نهایی شما</div>
        <div
          data-testid="final-score"
          className="my-1.5 text-[40px] font-extrabold tracking-tight text-[#f3c46b]"
        >
          {toPersianDigits(score)} از {toPersianDigits(maxScore)}
        </div>
        <div data-testid="rank-title" className="text-[13.5px] text-[#f5dfc0]">
          {rank.title}
        </div>
      </div>

      <p className="mx-auto mb-5 max-w-[40ch] text-[14.5px] leading-[1.9] text-balance text-yalda-muted">
        {rank.note}
      </p>

      <button
        type="button"
        data-start="true"
        onClick={(e) => {
          e.currentTarget.blur();
          onReplay();
        }}
        className="yalda-primary-btn mt-2 w-full cursor-pointer rounded-[13px] border-0 px-5 py-[15px] text-center text-[16px] font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
      >
        یک دورِ دیگر در شب یلدا
      </button>
    </section>
  );
}
