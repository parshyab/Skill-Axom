import { REF_H, REF_W, type StoryShot } from "./config";

export function handheldShake(tSec: number): { x: number; y: number } {
  return {
    x: 2.2 * Math.sin(1.3 * tSec),
    y: 1.6 * Math.sin(1.7 * tSec),
  };
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function drawImageShot(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
  shot: StoryShot,
  progress: number,
  tSec: number,
  reducedMotion: boolean,
) {
  const zoom = reducedMotion
    ? lerp(shot.zoom[0], shot.zoom[1], 0.5)
    : lerp(shot.zoom[0], shot.zoom[1], easeInOut(progress));
  const driftX = shot.drift[0] * progress;
  const driftY = shot.drift[1] * progress;
  const shake = reducedMotion ? { x: 0, y: 0 } : handheldShake(tSec);

  const fx = (shot.phone.x / REF_W) * cw;
  const fy = (shot.phone.y / REF_H) * ch;
  const scale = Math.max(cw / img.width, ch / img.height) * zoom;

  ctx.save();
  ctx.fillStyle = "#07080b";
  ctx.fillRect(0, 0, cw, ch);
  ctx.translate(cw / 2 + driftX + shake.x, ch / 2 + driftY + shake.y);
  ctx.scale(scale, scale);
  ctx.translate(-fx / zoom, -fy / zoom);
  ctx.drawImage(img, -img.width / 2, -img.height / 2);
  ctx.restore();
}

export function drawHalftoneDots(ctx: CanvasRenderingContext2D, cw: number, ch: number) {
  const spacing = 13;
  ctx.save();
  for (let y = 0; y < ch + spacing; y += spacing) {
    for (let x = 0; x < cw * 0.45; x += spacing) {
      const dist = Math.hypot(x, y);
      const fade = Math.max(0, 1 - dist / (cw * 0.55));
      const r = 1.1 * fade;
      if (r < 0.15) continue;
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${0.45 * fade})`;
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawBottomGradient(ctx: CanvasRenderingContext2D, cw: number, ch: number) {
  const g = ctx.createLinearGradient(0, ch * 0.62, 0, ch);
  g.addColorStop(0, "rgba(7,8,11,0)");
  g.addColorStop(1, "rgba(7,8,11,0.82)");
  ctx.fillStyle = g;
  ctx.fillRect(0, ch * 0.62, cw, ch * 0.38);
}

export function drawFilmGrain(ctx: CanvasRenderingContext2D, cw: number, ch: number, seed: number) {
  ctx.save();
  ctx.globalAlpha = 0.06;
  const step = 4;
  for (let y = 0; y < ch; y += step) {
    for (let x = 0; x < cw; x += step) {
      const n = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
      const v = n - Math.floor(n);
      ctx.fillStyle = v > 0.5 ? "#fff" : "#000";
      ctx.fillRect(x, y, step, step);
    }
  }
  ctx.restore();
}

/** Radial dissolve from outgoing phone point (simplified spec transition) */
export function drawTransition(
  ctx: CanvasRenderingContext2D,
  fromImg: HTMLImageElement,
  toImg: HTMLImageElement,
  cw: number,
  ch: number,
  fromShot: StoryShot,
  toShot: StoryShot,
  t: number,
  tSec: number,
  reducedMotion: boolean,
) {
  if (reducedMotion) {
    drawImageShot(ctx, fromImg, cw, ch, fromShot, 1, tSec, true);
    ctx.save();
    ctx.globalAlpha = t;
    drawImageShot(ctx, toImg, cw, ch, toShot, 0, tSec, true);
    ctx.restore();
    return;
  }

  const px = (fromShot.phone.x / REF_W) * cw;
  const py = (fromShot.phone.y / REF_H) * ch;
  const maxR = Math.hypot(cw, ch) * 0.72;

  drawImageShot(ctx, fromImg, cw, ch, fromShot, 1, tSec, false);

  const r = maxR * easeInOut(t) * 1.12;
  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, Math.max(r, 8), 0, Math.PI * 2);
  ctx.clip();
  drawImageShot(ctx, toImg, cw, ch, toShot, 0, tSec, false);
  ctx.restore();

  if (t > 0.18 && t < 0.5) {
    ctx.save();
    ctx.globalAlpha = 0.28 * (1 - Math.abs(t - 0.34) / 0.16);
    drawHalftoneDots(ctx, cw, ch);
    ctx.restore();
  }
}

export function drawFinaleCurve(
  ctx: CanvasRenderingContext2D,
  cw: number,
  ch: number,
  localMs: number,
): { ctaSlide: number } {
  const sx = (x: number) => (x / REF_W) * cw;
  const sy = (y: number) => (y / REF_H) * ch;
  const curveStart = 800;
  const curveDraw = 2200;
  const markerStart = 1400;
  const markerDur = 2000;
  const ctaStart = 4600;

  if (localMs < curveStart) return { ctaSlide: 0 };

  const curveT = Math.min(1, (localMs - curveStart) / curveDraw);
  const markerT = Math.min(1, Math.max(0, (localMs - markerStart) / markerDur));

  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 2;
  ctx.shadowColor = "rgba(255,255,255,0.5)";
  ctx.shadowBlur = 12;

  ctx.beginPath();
  for (let x = 0; x <= 1500 * curveT; x += 8) {
    const y = 700 - 600 * Math.pow(x / 1500, 2.4);
    const px = sx(x);
    const py = sy(y);
    if (x === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  const markerX = lerp(200, 980, markerT);
  const baseY = sy(760);
  ctx.beginPath();
  ctx.moveTo(sx(80), baseY);
  ctx.lineTo(sx(1450), baseY);
  ctx.stroke();

  const mpx = sx(markerX);
  ctx.beginPath();
  ctx.moveTo(mpx, baseY);
  ctx.lineTo(mpx, sy(520));
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(mpx, sy(520), 6, 0, Math.PI * 2);
  ctx.fillStyle = "#fff";
  ctx.fill();

  const grad = ctx.createLinearGradient(mpx, sy(520), mpx, baseY);
  grad.addColorStop(0, "rgba(255,255,255,0.32)");
  grad.addColorStop(1, "rgba(255,255,255,0.04)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  for (let x = 80; x <= markerX; x += 4) {
    const y = 700 - 600 * Math.pow(x / 1500, 2.4);
    if (x === 80) ctx.moveTo(sx(x), sy(y));
    else ctx.lineTo(sx(x), sy(y));
  }
  ctx.lineTo(mpx, baseY);
  ctx.lineTo(sx(80), baseY);
  ctx.closePath();
  ctx.fill();

  if (localMs >= markerStart) {
    const day = Math.max(1, Math.min(30, Math.floor(markerT * 30)));
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = `300 ${Math.round(cw * 0.014)}px var(--font-poppins), sans-serif`;
    ctx.fillText("Your learning curve", sx(120), sy(200));
    ctx.fillText(`Day ${day}`, sx(120), sy(240));
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = `500 ${Math.round(cw * 0.012)}px var(--font-poppins), sans-serif`;
    ctx.fillText("15 minutes a day", mpx - 60, sy(480));
  }

  if (localMs >= 3000) {
    const rise = Math.min(1, (localMs - 3000) / 600);
    ctx.globalAlpha = rise;
    ctx.fillStyle = "#fff";
    ctx.font = `300 ${Math.round(cw * 0.031)}px var(--font-poppins), sans-serif`;
    ctx.fillText("This is where", cw * 0.55, ch * 0.72 - (1 - rise) * 40);
    ctx.fillText("it all begins.", cw * 0.55, ch * 0.78 - (1 - rise) * 40);
    ctx.globalAlpha = 1;
  }

  ctx.restore();

  if (localMs >= ctaStart) {
    const slide = Math.min(1, (localMs - ctaStart) / 500);
    return { ctaSlide: slide };
  }
  return { ctaSlide: 0 };
}