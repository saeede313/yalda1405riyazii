const CANVAS_FONT_FAMILY = '"Vazirmatn", Tahoma, "Segoe UI", sans-serif';

function prepareCanvas(canvas: HTMLCanvasElement, logicalWidth: number, logicalHeight: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
  canvas.width = Math.round(logicalWidth * dpr);
  canvas.height = Math.round(logicalHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, logicalWidth, logicalHeight);
  return ctx;
}

export function drawCoverArt(canvas: HTMLCanvasElement): void {
  const w = 420;
  const h = 150;
  const ctx = prepareCanvas(canvas, w, h);
  if (!ctx) return;

  // Golden night stars
  const stars: [number, number, number][] = [
    [36, 28, 2.2],
    [78, 54, 1.6],
    [118, 22, 2],
    [300, 26, 2.3],
    [352, 48, 1.7],
    [384, 22, 2.1],
    [60, 115, 1.5],
    [360, 118, 1.8],
    [255, 18, 1.4],
  ];
  stars.forEach(([x, y, r]) => {
    ctx.fillStyle = 'rgba(243,196,107,0.85)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Golden crescent moon on the left
  ctx.fillStyle = '#f3c46b';
  ctx.beginPath();
  ctx.arc(72, 74, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b1121';
  ctx.beginPath();
  ctx.arc(82, 68, 22, 0, Math.PI * 2);
  ctx.fill();

  // Artistic watermelon slice in the center
  const cx = 210;
  const cy = 48;
  const r = 74;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0.14 * Math.PI, 0.86 * Math.PI);
  ctx.closePath();
  ctx.fillStyle = '#1f5a36';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 8, 0.16 * Math.PI, 0.84 * Math.PI);
  ctx.closePath();
  ctx.fillStyle = '#f7f3eb';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r - 15, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.closePath();
  ctx.fillStyle = '#d93848';
  ctx.fill();

  ctx.fillStyle = '#1c1215';
  const seeds: [number, number][] = [
    [182, 82],
    [210, 90],
    [238, 82],
    [196, 100],
    [224, 100],
    [210, 74],
  ];
  seeds.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, 2.8, 4.6, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Small pomegranate on the right
  ctx.fillStyle = '#b51e34';
  ctx.beginPath();
  ctx.arc(342, 84, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(333, 64);
  ctx.lineTo(337, 54);
  ctx.lineTo(342, 61);
  ctx.lineTo(347, 54);
  ctx.lineTo(351, 64);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,220,220,0.35)';
  ctx.beginPath();
  ctx.arc(334, 77, 5, 0, Math.PI * 2);
  ctx.fill();
}

export function drawQuestionShape(canvas: HTMLCanvasElement, index: number): void {
  const w = 400;
  const h = 136;
  const ctx = prepareCanvas(canvas, w, h);
  if (!ctx) return;

  ctx.direction = 'rtl';

  if (index === 0) {
    // Night & day proportional bar
    ctx.fillStyle = '#2b1536';
    ctx.fillRect(22, 42, 208, 52);
    ctx.fillStyle = '#eab34d';
    ctx.fillRect(230, 42, 148, 52);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 42, 356, 52);
    ctx.fillStyle = '#fff';
    ctx.font = `bold 15px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('شب: ۱۴ ساعت', 126, 68);
    ctx.fillStyle = '#261710';
    ctx.fillText('روز: ۱۰ ساعت', 304, 68);
  } else if (index === 1) {
    // Longest night peak curve
    ctx.strokeStyle = '#cbb79e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(28, 108);
    ctx.lineTo(372, 108);
    ctx.stroke();

    ctx.strokeStyle = '#8f1d2c';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(36, 102);
    ctx.quadraticCurveTo(200, 4, 364, 102);
    ctx.stroke();

    ctx.fillStyle = 'rgba(217,56,72,0.22)';
    ctx.beginPath();
    ctx.arc(200, 53, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d93848';
    ctx.beginPath();
    ctx.arc(200, 53, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#5c1420';
    ctx.font = `bold 13.5px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('شب یلدا (اوج)', 200, 29);
  } else if (index === 2) {
    // 8-slice watermelon diagram
    const cx = 200;
    const cy = 68;
    const r = 52;
    ctx.fillStyle = '#1f5a36';
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d93848';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff4df';
    ctx.lineWidth = 2;
    for (let k = 0; k < 8; k += 1) {
      const angle = (k * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.stroke();
    }
    ctx.fillStyle = '#fff';
    ctx.font = `bold 12px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('۴۵°', cx + 27, cy - 11);
  } else if (index === 3) {
    // Plate vs tray radius comparison (r vs 2r)
    ctx.fillStyle = 'rgba(201,146,44,0.18)';
    ctx.strokeStyle = '#b37c19';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(118, 66, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(143,29,44,0.15)';
    ctx.strokeStyle = '#8f1d2c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(270, 66, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3a2923';
    ctx.direction = 'ltr';
    ctx.font = `bold 13px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('r', 118, 110);
    ctx.fillText('2r', 270, 126);
  } else if (index === 4) {
    // Mixed nuts ratio bar
    ctx.fillStyle = '#5b8a47';
    ctx.fillRect(26, 42, 174, 52);
    ctx.fillStyle = '#a67549';
    ctx.fillRect(200, 42, 116, 52);
    ctx.fillStyle = '#6e472c';
    ctx.fillRect(316, 42, 58, 52);

    ctx.fillStyle = '#fff';
    ctx.font = `bold 13px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('پسته ۱۵', 113, 68);
    ctx.fillText('بادام ۱۰', 258, 68);
    ctx.fillText('گردو ۵', 345, 68);
  } else {
    // Hafez ghazal category bars
    const items = [
      { x: 34, w: 138, c: '#8f1d2c', t: 'عاشقانه (۴)' },
      { x: 182, w: 108, c: '#c9922c', t: 'امیدبخش (۳)' },
      { x: 300, w: 66, c: '#1e5638', t: 'پند (۱)' },
    ];
    ctx.font = `bold 12px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    items.forEach((item) => {
      ctx.fillStyle = item.c;
      ctx.fillRect(item.x, 40, item.w, 56);
      ctx.fillStyle = '#fff';
      ctx.fillText(item.t, item.x + item.w / 2, 68);
    });
  }
}
