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
    ctx.fillStyle = 'rgba(244,197,106,0.9)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#f4c56a';
  ctx.beginPath();
  ctx.arc(72, 74, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#240c1f';
  ctx.beginPath();
  ctx.arc(82, 68, 22, 0, Math.PI * 2);
  ctx.fill();

  const cx = 210;
  const cy = 48;
  const r = 74;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0.14 * Math.PI, 0.86 * Math.PI);
  ctx.closePath();
  ctx.fillStyle = '#1f6a40';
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

  ctx.fillStyle = '#c52a42';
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
  const w = 520;
  const h = 210;
  const ctx = prepareCanvas(canvas, w, h);
  if (!ctx) return;

  // Subtle dark velvet backdrop inside canvas for seamless dark glass integration
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, 'rgba(32, 13, 30, 0.96)');
  bg.addColorStop(1, 'rgba(18, 8, 22, 0.96)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.direction = 'rtl';

  if (index === 0) {
    // Night & day proportional bar
    ctx.fillStyle = '#381948';
    ctx.fillRect(42, 72, 252, 66);
    ctx.fillStyle = '#e8b34d';
    ctx.fillRect(294, 72, 184, 66);
    ctx.strokeStyle = 'rgba(255, 240, 206, 0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 72, 436, 66);

    ctx.font = `bold 18px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff8ef';
    ctx.fillText('شب: ۱۴ ساعت', 168, 105);
    ctx.fillStyle = '#231308';
    ctx.fillText('روز: ۱۰ ساعت', 386, 105);

    ctx.font = `500 13px ${CANVAS_FONT_FAMILY}`;
    ctx.fillStyle = 'rgba(244, 197, 106, 0.9)';
    ctx.fillText('مجموع شبانه‌روز: ۲۴ ساعت', 260, 46);
  } else if (index === 1) {
    // Longest night peak curve
    ctx.strokeStyle = 'rgba(244, 197, 106, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(46, 166);
    ctx.lineTo(474, 166);
    ctx.stroke();

    ctx.strokeStyle = '#f4c56a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(54, 158);
    ctx.quadraticCurveTo(260, 10, 466, 158);
    ctx.stroke();

    ctx.fillStyle = 'rgba(217, 56, 78, 0.32)';
    ctx.beginPath();
    ctx.arc(260, 84, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e63b57';
    ctx.beginPath();
    ctx.arc(260, 84, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff8ef';
    ctx.font = `bold 16px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('شب یلدا (قله‌ی طول شب)', 260, 44);
  } else if (index === 2) {
    // 8-slice watermelon diagram
    const cx = 260;
    const cy = 105;
    const r = 74;
    ctx.fillStyle = '#1f6a40';
    ctx.beginPath();
    ctx.arc(cx, cy, r + 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f5eee3';
    ctx.beginPath();
    ctx.arc(cx, cy, r + 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cf2e46';
    ctx.beginPath();
    ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 248, 239, 0.9)';
    ctx.lineWidth = 2.5;
    for (let k = 0; k < 8; k += 1) {
      const angle = (k * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
      ctx.stroke();
    }

    ctx.fillStyle = '#fff8ef';
    ctx.font = `bold 15px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('۴۵°', cx + 38, cy - 16);
  } else if (index === 3) {
    // Plate vs tray radius comparison (r vs 2r)
    ctx.fillStyle = 'rgba(244, 197, 106, 0.16)';
    ctx.strokeStyle = '#f4c56a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(155, 96, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(197, 42, 66, 0.24)';
    ctx.strokeStyle = '#f06177';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(348, 96, 64, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Radius lines
    ctx.strokeStyle = 'rgba(255, 248, 239, 0.7)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(155, 96);
    ctx.lineTo(187, 96);
    ctx.moveTo(348, 96);
    ctx.lineTo(412, 96);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#fff8ef';
    ctx.direction = 'ltr';
    ctx.font = `bold 16px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText('r', 155, 152);
    ctx.fillText('2r', 348, 184);
  } else if (index === 4) {
    // Mixed nuts ratio bar
    ctx.fillStyle = '#3d8b5c';
    ctx.fillRect(42, 72, 218, 66);
    ctx.fillStyle = '#c58b4e';
    ctx.fillRect(260, 72, 145, 66);
    ctx.fillStyle = '#7e4d30';
    ctx.fillRect(405, 72, 73, 66);
    ctx.strokeStyle = 'rgba(255, 240, 206, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 72, 436, 66);

    ctx.fillStyle = '#fff8ef';
    ctx.font = `bold 16px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('پسته ۱۵', 151, 105);
    ctx.fillText('بادام ۱۰', 332, 105);
    ctx.fillText('گردو ۵', 441, 105);

    ctx.font = `500 13px ${CANVAS_FONT_FAMILY}`;
    ctx.fillStyle = 'rgba(244, 197, 106, 0.9)';
    ctx.fillText('مجموع کل دانه‌ها: ۳۰ عدد', 260, 46);
  } else {
    // Hafez ghazal category bars
    const items = [
      { x: 46, w: 192, c: '#b82942', t: 'عاشقانه (۴)' },
      { x: 252, w: 146, c: '#c9922c', t: 'امیدبخش (۳)' },
      { x: 412, w: 66, c: '#21754c', t: 'پند (۱)' },
    ];
    ctx.font = `bold 15px ${CANVAS_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    items.forEach((item) => {
      ctx.fillStyle = item.c;
      ctx.fillRect(item.x, 70, item.w, 72);
      ctx.strokeStyle = 'rgba(255, 240, 206, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(item.x, 70, item.w, 72);
      ctx.fillStyle = '#fff8ef';
      ctx.fillText(item.t, item.x + item.w / 2, 106);
    });

    ctx.font = `500 13px ${CANVAS_FONT_FAMILY}`;
    ctx.fillStyle = 'rgba(244, 197, 106, 0.9)';
    ctx.fillText('مجموع غزل‌ها: ۸ غزل', 260, 44);
  }
}
