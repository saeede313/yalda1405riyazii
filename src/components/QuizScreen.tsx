import { useEffect, useRef } from 'react';
import { drawQuestionShape } from '../game/canvasArt';
import type { YaldaQuestion } from '../game/questions';
import {
  buildFeedbackMessage,
  calculateProgressPercent,
  toPersianDigits,
} from '../game/rules';

interface QuizScreenProps {
  question: YaldaQuestion;
  questionIndex: number;
  totalQuestions: number;
  score: number;
  selectedOption: number | null;
  onPick: (optionIndex: number) => void;
  onNext: () => void;
}

export function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  score,
  selectedOption,
  onPick,
  onNext,
}: QuizScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isAnswered = selectedOption !== null;
  const progressPercent = calculateProgressPercent('playing', questionIndex, totalQuestions);
  const feedback =
    selectedOption !== null ? buildFeedbackMessage(question, selectedOption) : null;
  const isLastQuestion = questionIndex === totalQuestions - 1;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawQuestionShape(canvas, questionIndex);

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled && canvasRef.current) {
          drawQuestionShape(canvasRef.current, questionIndex);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [questionIndex]);

  return (
    <section aria-label={question.tag} className="text-right">
      <div className="mb-2.5 flex items-center justify-between text-[13.5px] font-bold text-yalda-muted">
        <span data-testid="question-counter" className="tabular-nums">
          معمای {toPersianDigits(questionIndex + 1)} از {toPersianDigits(totalQuestions)}
        </span>
        <span data-testid="live-score" className="tabular-nums">
          امتیاز: {toPersianDigits(score)}
        </span>
      </div>

      <div
        className="mb-4 h-2 w-full overflow-hidden rounded-full bg-[#eadfd3]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progressPercent)}
        aria-label="پیشرفت مراحل معما"
      >
        <div
          className="yalda-progress-fill h-full transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mb-2 inline-block rounded-full bg-[#fae8ea] px-3 py-1 text-[12px] font-bold text-yalda-ruby">
        {question.tag}
      </div>

      <h2 className="mb-3 text-[18px] leading-[1.7] font-bold text-yalda-ink max-[520px]:text-[16.5px]">
        {question.question}
      </h2>

      <div className="yalda-diagram-vis my-3 mb-4 flex items-center justify-center rounded-[18px] px-3 py-2">
        <canvas
          ref={canvasRef}
          data-testid="question-canvas"
          className="block h-auto w-full max-w-[480px] rounded-[12px]"
          role="img"
          aria-label={`نمودار کمکی برای ${question.tag}`}
        />
      </div>

      <div
        key={questionIndex}
        className="grid grid-cols-2 gap-2.5 max-[520px]:grid-cols-1"
        role="group"
        aria-label="گزینه‌های پاسخ"
      >
        {question.options.map((optionText, optionIndex) => {
          const isSelected = selectedOption === optionIndex;
          const isCorrectOption = optionIndex === question.correctIndex;

          let stateClasses =
            'border-[#e2d5c7] bg-[#fcf9f5] text-yalda-ink hover:-translate-y-0.5 hover:border-yalda-gold hover:bg-[#fff4df]';
          if (isAnswered) {
            if (isCorrectOption) {
              stateClasses =
                'border-yalda-ok-bd bg-yalda-ok-bg text-yalda-ok-tx font-bold';
            } else if (isSelected) {
              stateClasses = 'border-yalda-bad-bd bg-yalda-bad-bg text-yalda-bad-tx';
            } else {
              stateClasses = 'border-[#e2d5c7] bg-[#fcf9f5] text-yalda-ink opacity-80';
            }
          }

          return (
            <button
              key={optionIndex}
              type="button"
              disabled={isAnswered}
              onClick={() => onPick(optionIndex)}
              aria-pressed={isSelected}
              className={`cursor-pointer rounded-[13px] border-[1.5px] px-4 py-3 text-right text-[14.5px] leading-[1.55] transition duration-150 disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold ${stateClasses}`}
            >
              {optionText}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          data-testid="feedback-box"
          className="mt-3.5 rounded-[13px] border-r-4 border-yalda-gold bg-[#faf3e8] px-4 py-3 text-[13.5px] leading-[1.8] text-[#3c2e28]"
        >
          {feedback.message}
        </div>
      )}

      {isAnswered && (
        <button
          type="button"
          onClick={onNext}
          className="yalda-primary-btn mt-3.5 w-full cursor-pointer rounded-[13px] border-0 px-5 py-[15px] text-center text-[16px] font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
        >
          {isLastQuestion ? 'مشاهده‌ی نتیجه‌ی یلدایی' : 'معمای بعدی'}
        </button>
      )}
    </section>
  );
}
