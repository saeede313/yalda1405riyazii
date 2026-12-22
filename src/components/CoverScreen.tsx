import { useEffect, useRef } from 'react';
import { drawCoverArt } from '../game/canvasArt';

interface CoverScreenProps {
  onStart: () => void;
}

export function CoverScreen({ onStart }: CoverScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawCoverArt(canvas);
  }, []);

  return (
    <section aria-label="صفحه آغازین شب ریاضی یلدا" className="text-center">
      <div className="mb-2.5 flex justify-center gap-2" aria-hidden="true">
        <span className="h-[7px] w-[7px] rounded-full bg-yalda-ruby opacity-80" />
        <span className="h-[7px] w-[7px] rounded-full bg-yalda-gold opacity-80" />
        <span className="h-[7px] w-[7px] rounded-full bg-yalda-pine opacity-80" />
      </div>

      <div className="yalda-cover-vis mb-3 flex items-center justify-center rounded-[20px] p-2.5">
        <canvas
          ref={canvasRef}
          data-testid="cover-canvas"
          className="block h-auto w-full max-w-[420px] rounded-[12px]"
          role="img"
          aria-label="تصویرسازی شب یلدا شامل ماه طلایی، ستاره‌ها، قاچ هندوانه و انار"
        />
      </div>

      <div className="my-3 inline-block rounded-full border border-yalda-gold/45 bg-yalda-gold-soft px-4 py-1.5 text-[12.5px] font-bold text-yalda-gold-ink">
        پروژه‌ی هنری و ریاضی • شب یلدا
      </div>

      <h1 className="mb-2.5 text-[25px] leading-[1.5] font-extrabold text-yalda-ruby-dark max-[520px]:text-[22px]">
        شبِ ریاضیِ یلدا: از انار تا ستاره
      </h1>

      <p className="mb-5 text-[14.5px] leading-[1.9] text-yalda-muted">
        شش معمای کوتاه و یلدایی در کنارِ سفره‌ی شب چله؛ از تقسیمِ هندوانه و نسبتِ شب و روز تا شانسِ
        پیدا کردنِ دانه‌های یاقوتیِ انار و فال حافظ.
      </p>

      <button
        type="button"
        data-start="true"
        onClick={(e) => {
          e.currentTarget.blur();
          onStart();
        }}
        className="yalda-primary-btn mt-2 w-full cursor-pointer rounded-[13px] border-0 px-5 py-[15px] text-center text-[16px] font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yalda-gold"
      >
        شروع سفر یلدایی
      </button>
    </section>
  );
}
