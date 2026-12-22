import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  tint: string;
}

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = Math.min(90, Math.max(40, Math.round((width * height) / 18000)));
    const stars: Star[] = Array.from({ length: starCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.65 + Math.random() * 1.65,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.6,
      tint: idx % 5 === 0 ? '255, 214, 130' : idx % 7 === 0 ? '248, 178, 188' : '255, 245, 224',
    }));

    const emberCount = 22;
    const embers: Ember[] = Array.from({ length: emberCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 14,
      vy: -(10 + Math.random() * 20),
      r: 1.4 + Math.random() * 2.6,
      alpha: 0.16 + Math.random() * 0.32,
      color: idx % 3 === 0 ? '217, 56, 78' : '244, 197, 106',
    }));

    let shootingTimer = 3.5;
    let shooting: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number } | null =
      null;

    const renderFrame = (timeSec: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      // Twinkling stars
      for (const star of stars) {
        const twinkle = prefersReduced
          ? 0.65
          : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(timeSec * star.speed + star.phase));
        ctx.fillStyle = `rgba(${star.tint}, ${(twinkle * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        // Gentle rising golden & ruby Yalda embers
        for (const e of embers) {
          e.x += e.vx * dt + Math.sin(timeSec * 0.8 + e.y * 0.01) * 6 * dt;
          e.y += e.vy * dt;
          if (e.y < -20) {
            e.y = height + 20;
            e.x = Math.random() * width;
          }
          if (e.x < -20) e.x = width + 20;
          if (e.x > width + 20) e.x = -20;

          const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.4);
          grad.addColorStop(0, `rgba(${e.color}, ${e.alpha})`);
          grad.addColorStop(1, `rgba(${e.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Occasional subtle shooting star
        shootingTimer -= dt;
        if (!shooting && shootingTimer <= 0) {
          shooting = {
            x: width * (0.15 + Math.random() * 0.6),
            y: height * (0.05 + Math.random() * 0.28),
            vx: -260 - Math.random() * 140,
            vy: 90 + Math.random() * 70,
            life: 0,
            maxLife: 0.9,
          };
          shootingTimer = 6 + Math.random() * 7;
        }

        if (shooting) {
          shooting.life += dt;
          shooting.x += shooting.vx * dt;
          shooting.y += shooting.vy * dt;
          const t = shooting.life / shooting.maxLife;
          const opacity = Math.sin(t * Math.PI) * 0.7;
          const tailGrad = ctx.createLinearGradient(
            shooting.x,
            shooting.y,
            shooting.x - shooting.vx * 0.28,
            shooting.y - shooting.vy * 0.28,
          );
          tailGrad.addColorStop(0, `rgba(255, 228, 166, ${opacity.toFixed(3)})`);
          tailGrad.addColorStop(1, 'rgba(255, 228, 166, 0)');
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - shooting.vx * 0.28, shooting.y - shooting.vy * 0.28);
          ctx.stroke();

          if (shooting.life >= shooting.maxLife) {
            shooting = null;
          }
        }
      }
    };

    if (prefersReduced) {
      renderFrame(0, 0);
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      renderFrame(now / 1000, dt);
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting rich atmospheric aurora orbs */}
      <div className="yalda-orb yalda-orb-gold" />
      <div className="yalda-orb yalda-orb-ruby" />
      <div className="yalda-orb yalda-orb-emerald" />
      <div className="yalda-orb yalda-orb-plum" />

      {/* Subtle twinkling starfield + drifting ember canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />

      {/* Soft cinematic vignette for depth */}
      <div className="yalda-vignette absolute inset-0" />
    </div>
  );
}
