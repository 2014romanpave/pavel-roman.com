import type { Game, Item } from './game';

const CREAM = '#F5EFE6';

function bean(ctx: CanvasRenderingContext2D, r: number, fill: string, crease: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.72, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.18)';
  ctx.lineWidth = r * 0.08;
  ctx.beginPath();
  ctx.ellipse(-r * 0.18, -r * 0.2, r * 0.22, r * 0.36, -0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = crease;
  ctx.lineWidth = r * 0.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.72);
  ctx.quadraticCurveTo(r * 0.28, 0, 0, r * 0.72);
  ctx.stroke();
}

function drawItem(ctx: CanvasRenderingContext2D, it: Item, w: number, h: number) {
  const x = it.x * w;
  const y = it.y * h;
  const base = w * (it.kind === 'star' ? 0.052 : it.kind === 'burnt' ? 0.046 : 0.042);
  const r = base * (it.caught ? Math.max(0.2, it.life) : 1);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(it.rot);
  ctx.globalAlpha = it.caught ? Math.max(0, it.life) : 1;
  if (it.kind === 'bean') bean(ctx, r, '#6B3E28', 'rgba(30,16,10,.55)');
  else if (it.kind === 'star') {
    bean(ctx, r, '#E2B15A', 'rgba(90,50,10,.45)');
    ctx.strokeStyle = '#F8E2A8';
    ctx.lineWidth = Math.max(1, r * 0.08);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(r * 1.15, 0);
      ctx.lineTo(r * 1.55, 0);
      ctx.stroke();
    }
  } else if (it.kind === 'burnt') {
    ctx.strokeStyle = 'rgba(224,90,50,.9)';
    ctx.lineWidth = Math.max(2, r * 0.16);
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2);
    ctx.stroke();
    bean(ctx, r * 1.05, '#241410', 'rgba(0,0,0,.5)');
    ctx.strokeStyle = '#FF8A4A';
    ctx.lineWidth = Math.max(1.5, r * 0.16);
    ctx.beginPath();
    ctx.moveTo(-r * 0.15, -r * 0.55);
    ctx.lineTo(r * 0.22, 0);
    ctx.lineTo(-r * 0.05, r * 0.6);
    ctx.stroke();
  } else if (it.kind === 'milk') {
    ctx.fillStyle = '#F7F1E6';
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.15);
    ctx.bezierCurveTo(r * 0.95, -r * 0.2, r * 0.85, r * 0.7, 0, r);
    ctx.bezierCurveTo(-r * 0.85, r * 0.7, -r * 0.95, -r * 0.2, 0, -r * 1.15);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.65)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.22, -r * 0.05, r * 0.18, r * 0.32, -0.4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const s = r * 1.15;
    ctx.fillStyle = '#E7F4F8';
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.lineWidth = Math.max(1, r * 0.1);
    round(ctx, -s, -s * 0.82, s * 2, s * 1.64, s * 0.28);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(150,190,200,.7)';
    ctx.beginPath();
    ctx.moveTo(-s * 0.45, -s * 0.2);
    ctx.lineTo(s * 0.5, -s * 0.2);
    ctx.moveTo(-s * 0.1, -s * 0.55);
    ctx.lineTo(-s * 0.1, s * 0.45);
    ctx.stroke();
  }
  ctx.restore();
}

function round(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rad: number) {
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawCup(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  const h = s * 1.18;
  const top = y - h * 0.62;
  const bot = y + h * 0.38;
  const topW = s * 0.96;
  const botW = s * 0.74;
  const lidY = top + h * 0.14;

  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.beginPath();
  ctx.ellipse(x, bot + s * 0.08, s * 0.42, s * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x - topW / 2, lidY);
  ctx.lineTo(x + topW / 2, lidY);
  ctx.lineTo(x + botW / 2, bot);
  ctx.lineTo(x - botW / 2, bot);
  ctx.closePath();
  ctx.fillStyle = CREAM;
  ctx.fill();

  const sleeveAt = (t: number) => {
    const yy = lidY + (bot - lidY) * t;
    const ww = topW + (botW - topW) * t;
    return { yy, ww };
  };
  const a = sleeveAt(0.52);
  const b = sleeveAt(1);
  ctx.beginPath();
  ctx.moveTo(x - a.ww / 2, a.yy);
  ctx.lineTo(x + a.ww / 2, a.yy);
  ctx.lineTo(x + b.ww / 2, b.yy);
  ctx.lineTo(x - b.ww / 2, b.yy);
  ctx.closePath();
  ctx.fillStyle = '#5A3828';
  ctx.fill();

  ctx.fillStyle = '#1A120C';
  ctx.beginPath();
  ctx.ellipse(x, lidY, topW / 2.02, s * 0.105, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2C241E';
  ctx.beginPath();
  ctx.ellipse(x, lidY - s * 0.02, topW * 0.28, s * 0.04, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(x, lidY + h * 0.22);
  bean(ctx, s * 0.075, '#3A241C', 'rgba(20,10,6,.45)');
  ctx.restore();

  ctx.fillStyle = '#F3E6D4';
  ctx.font = `600 ${Math.max(9, s * 0.095)}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ROVA', x, a.yy + (b.yy - a.yy) * 0.48);
  ctx.restore();
}

export function renderFrame(ctx: CanvasRenderingContext2D, g: Game, w: number, h: number, reduce: boolean) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#16110F';
  ctx.fillRect(0, 0, w, h);

  const glowX = g.cup * w;
  const glowY = h * 0.9;
  const glow = ctx.createRadialGradient(glowX, glowY, w * 0.02, glowX, glowY, w * 0.42);
  glow.addColorStop(0, 'rgba(217,138,60,0.34)');
  glow.addColorStop(1, 'rgba(217,138,60,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  if (!reduce && g.shake > 0) {
    const m = g.shake * w * 0.02;
    ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
  }

  for (const it of g.items) drawItem(ctx, it, w, h);

  const cupW = w * 0.27;
  drawCup(ctx, g.cup * w, h * 0.84, cupW);

  ctx.fillStyle = 'rgba(217,138,60,0.9)';
  ctx.beginPath();
  ctx.ellipse(g.cup * w, h * 0.9, cupW * 0.55, cupW * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245,239,230,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(g.cup * w, h * 0.9, cupW * 0.72, cupW * 0.14, 0, 0, Math.PI * 2);
  ctx.stroke();

  for (const part of g.parts) {
    ctx.globalAlpha = Math.max(0, part.life * 2);
    ctx.fillStyle = part.color;
    ctx.beginPath();
    ctx.arc(part.x * w, part.y * h, part.r * w, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.max(13, w * 0.045)}px Inter, sans-serif`;
  for (const f of g.floaters) {
    ctx.globalAlpha = Math.max(0, Math.min(1, f.life * 1.8));
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x * w, f.y * h);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}
