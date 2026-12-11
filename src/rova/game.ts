/** Arcade state for the ROVA Daily Cup demo. Mutated in place by the canvas loop. */

export type Kind = 'bean' | 'milk' | 'ice' | 'star' | 'burnt';
export type Tier = 'bronze' | 'silver' | 'gold';

export type Item = {
  id: number;
  kind: Kind;
  x: number;
  y: number;
  vy: number;
  vx: number;
  rot: number;
  vr: number;
  caught: boolean;
  life: number;
};

export type Floater = { x: number; y: number; text: string; life: number; color: string };
export type Particle = { x: number; y: number; vx: number; vy: number; life: number; color: string; r: number; spark?: boolean };
export type SfxEvent = { kind: 'catch' | 'gold' | 'burnt'; combo: number };

export type Game = {
  time: number;
  score: number;
  combo: number;
  best: number;
  cup: number;
  target: number;
  lean: number;
  squash: number;
  flash: number;
  items: Item[];
  spawn: number;
  id: number;
  floaters: Floater[];
  parts: Particle[];
  events: SfxEvent[];
  shake: number;
  ended: boolean;
  rng: () => number;
};

export const DURATION = 30;
export const SILVER = 180;
export const GOLD = 640;
/** Lid line, as a fraction of the playfield height. The cup sprite is pinned here. */
export const CATCH_Y = 0.66;
/** Cup sprite height as a fraction of the playfield height. */
export const CUP_H = 0.23;

const POINTS: Record<Kind, number> = { bean: 10, milk: 15, ice: 30, star: 50, burnt: -20 };

/** Half the cup's width in normalized x, for a canvas of aspect height/width. */
export function cupHalfNorm(aspect: number): number {
  return (CUP_H * aspect * (332 / 473)) / 2;
}

export function tierFor(score: number): Tier {
  if (score >= GOLD) return 'gold';
  if (score >= SILVER) return 'silver';
  return 'bronze';
}

export function discountFor(tier: Tier): number {
  if (tier === 'gold') return 25;
  if (tier === 'silver') return 15;
  return 10;
}

export function couponCode(tier: Tier, score: number): string {
  const p = tier === 'gold' ? 'GLD' : tier === 'silver' ? 'SLV' : 'BRZ';
  const n = String(1000 + (Math.abs(score * 73 + p.charCodeAt(0)) % 9000)).padStart(4, '0');
  return `ROVA-${p}-${n}`;
}

export function comboMult(combo: number): number {
  return combo >= 5 ? 2 : 1;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function kindFor(r: number): Kind {
  if (r < 0.16) return 'burnt';
  if (r < 0.23) return 'star';
  if (r < 0.56) return 'bean';
  if (r < 0.78) return 'milk';
  return 'ice';
}

function pushItem(g: Game, y: number) {
  const kind = kindFor(g.rng());
  g.items.push({
    id: g.id++,
    kind,
    x: 0.14 + g.rng() * 0.72,
    y,
    vy: 0.18 + g.rng() * 0.06,
    vx: (g.rng() - 0.5) * 0.05,
    rot: g.rng() * Math.PI * 2,
    vr: (g.rng() - 0.5) * 0.7,
    caught: false,
    life: 1,
  });
}

export function createGame(seed: number): Game {
  const g: Game = {
    time: 0,
    score: 0,
    combo: 0,
    best: 0,
    cup: 0.5,
    target: 0.5,
    lean: 0,
    squash: 0,
    flash: 0,
    items: [],
    spawn: 0,
    id: 1,
    floaters: [],
    parts: [],
    events: [],
    shake: 0,
    ended: false,
    rng: mulberry32(seed || 1),
  };
  return g;
}

function burst(g: Game, it: Item, color: string, n: number, sparks = false) {
  for (let i = 0; i < n; i++) {
    const a = g.rng() * Math.PI * 2;
    const s = 0.1 + g.rng() * 0.28;
    g.parts.push({
      x: it.x,
      y: it.y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 0.08,
      life: 0.45 + g.rng() * 0.35,
      color,
      r: 0.004 + g.rng() * 0.007,
      spark: sparks && i % 2 === 0,
    });
  }
}

function floater(g: Game, it: Item, text: string, color: string) {
  g.floaters.push({ x: it.x, y: Math.min(it.y, CATCH_Y) - 0.06, text, life: 0.85, color });
}

function catchItem(g: Game, it: Item) {
  it.caught = true;
  g.squash = 1;
  if (it.kind === 'burnt') {
    g.combo = 0;
    g.score = Math.max(0, g.score + POINTS.burnt);
    g.shake = 0.28;
    g.flash = -1;
    floater(g, it, '−20', '#FF8A5A');
    burst(g, it, '#E07A4A', 12);
    g.events.push({ kind: 'burnt', combo: 0 });
    return;
  }
  g.combo += it.kind === 'star' ? 2 : 1;
  if (g.combo > g.best) g.best = g.combo;
  const pts = POINTS[it.kind] * comboMult(g.combo);
  g.score += pts;
  const color = it.kind === 'star' ? '#F6D98A' : '#F5EFE6';
  floater(g, it, `+${pts}`, color);
  if (g.combo >= 3 && g.combo % 3 === 0) {
    g.floaters.push({ x: g.cup, y: CATCH_Y - 0.04, text: `COMBO ×${g.combo}`, life: 0.95, color: '#F0C14A' });
  }
  burst(g, it, color, it.kind === 'star' ? 18 : 10, it.kind === 'star');
  if (it.kind === 'star') {
    g.flash = 1;
    g.shake = 0.06;
    g.events.push({ kind: 'gold', combo: g.combo });
  } else {
    g.events.push({ kind: 'catch', combo: g.combo });
  }
}

/** Advance the simulation by dt seconds. `target` is the desired cup position, 0–1. `aspect` is height/width. When `live` is false, only the cup moves. */
export function tick(g: Game, dt: number, target: number, aspect = 2.16, live = true) {
  if (g.ended) return;
  const step = Math.min(Math.max(dt, 0), 0.034);
  const half = cupHalfNorm(aspect);
  const margin = Math.min(0.42, Math.max(0.16, half * 0.92));
  g.target = Math.min(1 - margin, Math.max(margin, target));
  const prev = g.cup;
  const follow = 1 - Math.exp(-16 * step);
  g.cup += (g.target - g.cup) * follow;
  const vel = (g.cup - prev) / Math.max(step, 0.001);
  const want = Math.max(-0.26, Math.min(0.26, vel * 0.42));
  g.lean += (want - g.lean) * (1 - Math.exp(-12 * step));
  g.squash = Math.max(0, g.squash - step * 3.4);
  g.flash *= Math.max(0, 1 - step * 3.2);
  g.shake = Math.max(0, g.shake - step);
  if (!live) return;
  g.time += step;
  if (g.time >= DURATION) {
    g.time = DURATION;
    g.ended = true;
  }
  const p = g.time / DURATION;

  g.spawn -= step;
  const every = 0.72 - p * 0.22;
  if (g.spawn <= 0 && g.items.length < 11 && !g.ended) {
    g.spawn += every;
    pushItem(g, 0.28);
  }

  const cupY = CATCH_Y;
  const hit = Math.max(0.09, half * 0.55);
  for (const it of g.items) {
    if (it.caught) {
      it.life -= step * 3.4;
      it.x += (g.cup - it.x) * Math.min(1, step * 12);
      it.y += (cupY + 0.02 - it.y) * Math.min(1, step * 12);
      continue;
    }
    const speed = 1 + p * 0.42;
    it.y += it.vy * step * speed;
    it.x += it.vx * step;
    it.x = Math.min(0.88, Math.max(0.12, it.x));
    it.rot += it.vr * step;
    if (it.y > cupY - 0.02 && it.y < cupY + 0.07 && Math.abs(it.x - g.cup) < hit) catchItem(g, it);
  }
  g.items = g.items.filter((it) => (it.caught ? it.life > 0 : it.y < 0.84));

  for (const f of g.floaters) {
    f.life -= step;
    f.y -= step * 0.12;
  }
  g.floaters = g.floaters.filter((f) => f.life > 0);
  for (const part of g.parts) {
    part.life -= step;
    part.x += part.vx * step;
    part.y += part.vy * step;
    part.vy += step * 0.35;
  }
  g.parts = g.parts.filter((part) => part.life > 0);
}
