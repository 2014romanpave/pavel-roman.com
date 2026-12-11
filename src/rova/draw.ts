import type { RovaSprites } from './assets';
import { CATCH_Y, CUP_H, type Game, type Kind, type Particle } from './game';

export type Dust = { x: number; y: number; r: number; a: number; vy: number; vx: number; tw: number };

export function makeDust(n = 32): Dust[] {
  const out: Dust[] = [];
  for (let i = 0; i < n; i++) {
    out.push({
      x: Math.random(),
      y: Math.random(),
      r: 0.004 + Math.random() * 0.012,
      a: 0.12 + Math.random() * 0.38,
      vy: 0.012 + Math.random() * 0.03,
      vx: (Math.random() - 0.5) * 0.01,
      tw: Math.random() * Math.PI * 2,
    });
  }
  return out;
}

const KIND_IMG: Record<Kind, keyof RovaSprites> = {
  bean: 'bean',
  milk: 'milk',
  ice: 'ice',
  star: 'star',
  burnt: 'burnt',
};

function cover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number) {
  const ir = img.width / img.height;
  const cr = w / h;
  let dw: number;
  let dh: number;
  let dx: number;
  let dy: number;
  if (ir > cr) {
    dh = h;
    dw = h * ir;
    dx = (w - dw) / 2;
    dy = 0;
  } else {
    dw = w;
    dh = w / ir;
    dx = 0;
    dy = (h - dh) / 2;
  }
  ctx.drawImage(img, dx, dy, dw, dh);
}

function fallbackBlob(ctx: CanvasRenderingContext2D, kind: Kind, r: number) {
  const fill = kind === 'star' ? '#E2B15A' : kind === 'burnt' ? '#3A1814' : kind === 'milk' ? '#F7F1E6' : kind === 'ice' ? '#E7F4F8' : '#6B3E28';
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.72, r, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSprite(ctx: CanvasRenderingContext2D, img: HTMLImageElement | undefined, hPx: number, kind: Kind) {
  if (!img) {
    fallbackBlob(ctx, kind, hPx * 0.45);
    return;
  }
  const wPx = hPx * (img.width / img.height);
  ctx.drawImage(img, -wPx / 2, -hPx / 2, wPx, hPx);
}

function sparkle(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.22, -r * 0.22);
  ctx.lineTo(r, 0);
  ctx.lineTo(r * 0.22, r * 0.22);
  ctx.lineTo(0, r);
  ctx.lineTo(-r * 0.22, r * 0.22);
  ctx.lineTo(-r, 0);
  ctx.lineTo(-r * 0.22, -r * 0.22);
  ctx.closePath();
  ctx.fill();
}

function drawParticle(ctx: CanvasRenderingContext2D, part: Particle, w: number, h: number) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, part.life * 2.2));
  ctx.translate(part.x * w, part.y * h);
  ctx.fillStyle = part.color;
  const rad = part.r * w;
  if (part.spark) sparkle(ctx, rad * 2.2);
  else {
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function renderFrame(
  ctx: CanvasRenderingContext2D,
  g: Game,
  w: number,
  h: number,
  sprites: RovaSprites,
  dust: Dust[],
  reduce: boolean,
  dt: number,
) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.clearRect(0, 0, w, h);
  if (sprites.bg) cover(ctx, sprites.bg, w, h);
  else {
    ctx.fillStyle = '#16110F';
    ctx.fillRect(0, 0, w, h);
  }

  const step = Math.min(dt, 0.05);
  for (const mote of dust) {
    mote.y -= mote.vy * step;
    mote.x += mote.vx * step;
    mote.tw += step;
    if (mote.y < -0.02) mote.y = 1.02;
    if (mote.x < -0.02) mote.x = 1.02;
    if (mote.x > 1.02) mote.x = -0.02;
    const alpha = mote.a * (0.65 + 0.35 * Math.sin(mote.tw * 1.6));
    const rad = mote.r * w;
    const grd = ctx.createRadialGradient(mote.x * w, mote.y * h, 0, mote.x * w, mote.y * h, rad);
    grd.addColorStop(0, `rgba(242, 196, 120, ${alpha})`);
    grd.addColorStop(1, 'rgba(242, 196, 120, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(mote.x * w, mote.y * h, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  if (!reduce && g.shake > 0) {
    const m = g.shake * w * 0.018;
    ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
  }

  const itemH = h * 0.078;
  for (const it of g.items) {
    const ih = itemH * (it.kind === 'star' ? 1.22 : it.kind === 'burnt' ? 1.05 : 1) * (it.caught ? Math.max(0.25, it.life) : 1);
    if (it.y * h + ih * 0.55 > h - 10) continue;
    if (it.x * w + ih * 0.55 > w - 6 || it.x * w - ih * 0.55 < 6) continue;
    ctx.save();
    ctx.translate(it.x * w, it.y * h);
    ctx.rotate(it.rot);
    ctx.globalAlpha = it.caught ? Math.max(0, it.life) : 1;
    if (it.kind === 'star') {
      const glow = ctx.createRadialGradient(0, 0, ih * 0.1, 0, 0, ih * 0.85);
      glow.addColorStop(0, 'rgba(246, 214, 130, 0.7)');
      glow.addColorStop(1, 'rgba(246, 214, 130, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, ih * 0.85, 0, Math.PI * 2);
      ctx.fill();
    } else if (it.kind === 'burnt') {
      const pulse = 0.35 + 0.3 * Math.sin(g.time * 9);
      ctx.strokeStyle = `rgba(224, 72, 36, ${pulse})`;
      ctx.lineWidth = Math.max(2, ih * 0.06);
      ctx.beginPath();
      ctx.arc(0, 0, ih * 0.48, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    drawSprite(ctx, sprites[KIND_IMG[it.kind]], ih, it.kind);
    ctx.restore();
  }

  const cupImg = sprites.cupOpen ?? sprites.cup;
  const cupRatio = cupImg && cupImg.height > 0 ? cupImg.width / cupImg.height : 332 / 473;
  const cupH = h * CUP_H * (1 - (reduce ? 0 : g.squash * 0.06));
  const cupW = cupH * cupRatio * (1 + (reduce ? 0 : g.squash * 0.08));
  const cupX = g.cup * w;
  const cupTop = CATCH_Y * h - cupH * 0.08;
  ctx.save();
  ctx.translate(cupX, cupTop + cupH);
  if (!reduce) ctx.rotate(g.lean);
  const ped = ctx.createRadialGradient(0, 0, cupW * 0.05, 0, 0, cupW * 0.7);
  ped.addColorStop(0, 'rgba(217, 138, 60, 0.75)');
  ped.addColorStop(0.45, 'rgba(217, 138, 60, 0.22)');
  ped.addColorStop(1, 'rgba(217, 138, 60, 0)');
  ctx.fillStyle = ped;
  ctx.beginPath();
  ctx.ellipse(0, cupH * 0.02, cupW * 0.72, cupW * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  if (cupImg) ctx.drawImage(cupImg, -cupW / 2, -cupH, cupW, cupH);
  else {
    ctx.fillStyle = '#F5EFE6';
    ctx.fillRect(-cupW * 0.32, -cupH * 0.85, cupW * 0.64, cupH * 0.8);
  }
  if (g.flash > 0.05) {
    ctx.globalAlpha = g.flash * 0.85;
    ctx.strokeStyle = '#F6D98A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -cupH * 0.55, cupW * 0.42, cupH * 0.46, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  for (const part of g.parts) drawParticle(ctx, part, w, h);

  if (g.flash < -0.04) {
    const a = Math.min(0.5, -g.flash * 0.55);
    const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h * 0.55, w * 0.85);
    vig.addColorStop(0, 'rgba(120, 24, 12, 0)');
    vig.addColorStop(1, `rgba(140, 28, 14, ${a})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const f of g.floaters) {
    ctx.globalAlpha = Math.max(0, Math.min(1, f.life * 1.6));
    const size = f.text.startsWith('COMBO') ? w * 0.048 : w * 0.055;
    ctx.font = `700 ${Math.max(14, size)}px Inter, sans-serif`;
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x * w, f.y * h);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}
