import {
  ArrowLeft,
  CheckCircle2,
  Image as ImageIcon,
  Shapes,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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
  muted: boolean;
  onToggleMute: () => void;
  onPick: (optionIndex: number) => void;
  onNext: () => void;
}

export function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  score,
  selectedOption,
  muted,
  onToggleMute,
  onPick,
  onNext,
}: QuizScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [viewMode, setViewMode] = useState<'art' | 'diagram'>('art');
  const [imgError, setImgError] = useState(false);

  const isAnswered = selectedOption !== null;
  const progressPercent = calculateProgressPercent('playing', questionIndex, totalQuestions);
  const feedback =
    selectedOption !== null ? buildFeedbackMessage(question, selectedOption) : null;
  const isLastQuestion = questionIndex === totalQuestions - 1;

  // Reset to the custom illustration whenever a new question appears
  useEffect(() => {
    setViewMode('art');
    setImgError(false);
  }, [questionIndex]);

  useEffect(() => {
    if (viewMode !== 'diagram' && !imgError) return;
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
  }, [questionIndex, viewMode, imgError]);

  const showDiagram = viewMode === 'diagram' || imgError;

  return (
    <section
      key={questionIndex}
      aria-label={question.tag}
      className="yalda-fade-in text-right"
    >
      {/* Clean unboxed top HUD */}
      <div className="mb-3 flex items-center justify-between gap-4 text-[13.5px] font-medium text-yalda-cream">
        <div className="flex items-center gap-3">
          <span data-testid="question-counter" className="tabular-nums">
            معمای {toPersianDigits(questionIndex + 1)} از {toPersianDigits(totalQuestions)}
          </span>
          <span aria-hidden="true" className="text-yalda-gold/40">
            ·
          </span>
          <span data-testid="live-score" className="text-yalda-gold tabular-nums">
            امتیاز: {toPersianDigits(score)}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'روشن کردن صدا' : 'بی‌صدا کردن'}
          title={muted ? 'روشن کردن صدا' : 'بی‌صدا کردن'}
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-yalda-gold/25 bg-white/5 text-yalda-cream transition hover:border-yalda-gold/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
        >
          {muted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Slim luminous progress bar */}
      <div
        className="mb-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progressPercent)}
        aria-label="پیشرفت مراحل معما"
      >
        <div
          className="yalda-progress-fill h-full rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Question kicker & headline */}
      <div className="mb-1.5 text-[13px] font-medium text-yalda-gold">{question.tag}</div>

      <h2 className="mb-3.5 text-[clamp(1.05rem,1.9vw,1.25rem)] leading-[1.7] font-bold text-balance text-yalda-ivory">
        {question.question}
      </h2>

      {/* Bespoke artwork frame with seamless toggle to geometric diagram */}
      <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-yalda-gold/25 bg-[#160816] shadow-[0_18px_42px_rgba(0,0,0,0.42)] sm:max-h-[290px]">
        {!showDiagram ? (
          <>
            <img
              src={question.imageUrl}
              alt={question.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="yalda-fade-in h-full w-full object-cover object-center"
            />
            <div className="yalda-art-scrim pointer-events-none absolute inset-0" />
          </>
        ) : (
          <div className="yalda-fade-in flex h-full w-full items-center justify-center bg-[#180a19] p-2">
            <canvas
              ref={canvasRef}
              data-testid="question-canvas"
              className="block h-full w-full rounded-[14px] object-contain"
              role="img"
              aria-label={`نمودار کمکی برای ${question.tag}`}
            />
          </div>
        )}

        {!imgError && (
          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'art' ? 'diagram' : 'art'))}
            className="absolute bottom-3 left-3 inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-yalda-gold/40 bg-[#140714]/78 px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap text-yalda-ivory backdrop-blur-md transition hover:border-yalda-gold/80 hover:bg-[#1f0c1f]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
          >
            {viewMode === 'art' ? (
              <>
                <Shapes className="h-3.5 w-3.5 text-yalda-gold" aria-hidden="true" />
                <span>نمودار هندسی</span>
              </>
            ) : (
              <>
                <ImageIcon className="h-3.5 w-3.5 text-yalda-gold" aria-hidden="true" />
                <span>تصویر هنری</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Glassmorphic 2x2 answer options */}
      <div
        className="grid grid-cols-2 gap-3 max-[540px]:grid-cols-1"
        role="group"
        aria-label="گزینه‌های پاسخ"
      >
        {question.options.map((optionText, optionIndex) => {
          const isSelected = selectedOption === optionIndex;
          const isCorrectOption = optionIndex === question.correctIndex;

          let stateClass = 'yalda-glass-option text-yalda-ivory';
          let icon = null;

          if (isAnswered) {
            if (isCorrectOption) {
              stateClass = 'yalda-glass-ok text-[#e7fff2] font-bold';
              icon = (
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#5ce8a2]"
                  aria-hidden="true"
                />
              );
            } else if (isSelected) {
              stateClass = 'yalda-glass-bad text-[#ffe8ec]';
              icon = (
                <XCircle
                  className="h-5 w-5 shrink-0 text-[#fb7185]"
                  aria-hidden="true"
                />
              );
            } else {
              stateClass = 'yalda-glass-option text-yalda-muted opacity-55';
            }
          }

          return (
            <button
              key={optionIndex}
              type="button"
              disabled={isAnswered}
              onClick={() => onPick(optionIndex)}
              aria-pressed={isSelected}
              className={`flex min-h-[54px] cursor-pointer items-center justify-between gap-3 rounded-[14px] px-4 py-3.5 text-right text-[15px] leading-[1.55] disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold ${stateClass}`}
            >
              <span>{optionText}</span>
              {icon}
            </button>
          );
        })}
      </div>

      {/* Frosted glass feedback callout (clean hairline border, no thick side bar) */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          data-testid="feedback-box"
          className="yalda-glass-feedback yalda-fade-in mt-4 rounded-[14px] px-4 py-3.5 text-[14px] leading-[1.85] text-yalda-ivory/95"
        >
          {feedback.message}
        </div>
      )}

      {isAnswered && (
        <button
          type="button"
          onClick={onNext}
          className="yalda-primary-btn yalda-fade-in mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] px-6 py-4 text-[16px] font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
        >
          <span>{isLastQuestion ? 'مشاهده‌ی نتیجه‌ی یلدایی' : 'معمای بعدی'}</span>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </section>
  );
}
