import { ArrowLeft, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { YALDA_QUESTIONS } from '../game/questions';

interface CoverScreenProps {
  onStart: () => void;
}

const PREVIEW_INDICES = [2, 3, 5]; // Watermelon, trays, Hafez

export function CoverScreen({ onStart }: CoverScreenProps) {
  const heroArt = YALDA_QUESTIONS[0];
  const [heroError, setHeroError] = useState(false);

  return (
    <section
      aria-label="صفحه آغازین شب ریاضی یلدا"
      className="yalda-fade-in grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.02fr_1.1fr] lg:gap-10"
    >
      {/* Editorial text column (right side in RTL) */}
      <div className="flex flex-col text-right max-lg:text-center">
        <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-yalda-gold max-lg:justify-center">
          <span>پروژه‌ی هنری و ریاضی</span>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span>شب یلدا</span>
        </div>

        <h1 className="mb-4 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.35] font-extrabold text-balance text-yalda-ivory">
          شبِ ریاضیِ یلدا: از انار تا ستاره
        </h1>

        <p className="mb-6 text-[15.5px] leading-[1.95] text-yalda-muted">
          شش معمای کوتاه و یلدایی در کنارِ سفره‌ی شب چله؛ با تصویرسازی‌های اختصاصی، نمودارهای
          هندسی و محاسبه‌ی امتیاز و لقب نهایی.
        </p>

        <div className="mb-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-yalda-gold/15 py-3.5 text-[13.5px] text-yalda-cream max-lg:justify-center">
          <span className="tabular-nums">۶ معمای تعاملی</span>
          <span aria-hidden="true" className="text-yalda-gold/40">
            ·
          </span>
          <span className="tabular-nums">۱۲۰ امتیاز کامل</span>
          <span aria-hidden="true" className="text-yalda-gold/40">
            ·
          </span>
          <span>همراه با نمودار هندسی</span>
        </div>

        <button
          type="button"
          data-start="true"
          onClick={(e) => {
            e.currentTarget.blur();
            onStart();
          }}
          className="yalda-primary-btn inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[14px] px-7 py-4 text-[16.5px] font-bold text-white lg:w-auto lg:self-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
        >
          <span>شروع سفر یلدایی</span>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Curated artwork gallery column (left side in RTL) */}
      <div className="flex flex-col gap-3">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-yalda-gold/30 bg-[#1a0b18] shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
          {!heroError ? (
            <img
              src={heroArt.imageUrl}
              alt={heroArt.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2d1128] to-[#140715] text-yalda-gold">
              <Sparkles className="h-8 w-8 opacity-80" aria-hidden="true" />
              <span className="text-sm font-medium">شب یلدا</span>
            </div>
          )}
          <div className="yalda-art-scrim pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute right-4 bottom-3 text-[13px] font-medium text-yalda-ivory/90">
            شش تصویرسازی اختصاصی از سفره‌ی شب چله
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3" aria-hidden="true">
          {PREVIEW_INDICES.map((qIdx) => {
            const item = YALDA_QUESTIONS[qIdx];
            return (
              <div
                key={item.id}
                className="relative aspect-[16/9] overflow-hidden rounded-[12px] border border-yalda-gold/20 bg-[#1a0b18]"
              >
                <img
                  src={item.imageUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 hover:scale-105 hover:opacity-100"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
