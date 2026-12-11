import { useEffect, useRef, type RefObject } from 'react';
import { preloadRovaSprites } from '../../rova/assets';
import { makeDust, renderFrame } from '../../rova/draw';
import { createGame, DURATION, GOLD, tick, type Game } from '../../rova/game';
import { playBurnt, playCatch, playGold } from '../../rova/sound';

type HudRefs = {
  time: RefObject<HTMLSpanElement | null>;
  score: RefObject<HTMLSpanElement | null>;
  fill: RefObject<HTMLDivElement | null>;
  star: RefObject<HTMLSpanElement | null>;
  combo: RefObject<HTMLSpanElement | null>;
};

function paintHud(g: Game, hud: HudRefs) {
  const left = Math.max(0, Math.ceil(DURATION - g.time));
  const label = `0:${String(left).padStart(2, '0')}`;
  if (hud.time.current && hud.time.current.textContent !== label) hud.time.current.textContent = label;
  const sc = String(g.score);
  if (hud.score.current && hud.score.current.textContent !== sc) hud.score.current.textContent = sc;
  const p = Math.max(0, Math.min(1, g.score / GOLD));
  if (hud.fill.current) hud.fill.current.style.width = `${p * 100}%`;
  if (hud.star.current) hud.star.current.style.left = `${p * 100}%`;
  if (hud.combo.current) {
    const show = g.combo >= 2;
    hud.combo.current.hidden = !show;
    if (show) {
      const t = `×${g.combo}`;
      if (hud.combo.current.textContent !== t) hud.combo.current.textContent = t;
    }
  }
}

export function RovaPlay({
  seed, warmup = 0, paused, armed = true, hud, onEnd, label,
}: {
  seed?: number;
  warmup?: number;
  paused: boolean;
  armed?: boolean;
  hud: HudRefs;
  onEnd: (score: number) => void;
  label: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const armedRef = useRef(armed);
  const onEndRef = useRef(onEnd);
  const hudRef = useRef(hud);
  pausedRef.current = paused;
  armedRef.current = armed;
  onEndRef.current = onEnd;
  hudRef.current = hud;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let cancelled = false;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dust = makeDust(reduce ? 10 : 34);
    const spritesPromise = preloadRovaSprites();
    const g = createGame(seed ?? ((Date.now() ^ Math.floor(Math.random() * 0x100000000)) >>> 0));
    if (warmup > 0) {
      let t = 0;
      const step = 1 / 60;
      while (t < warmup && !g.ended) {
        tick(g, step, 0.5 + Math.sin(t * 2.1) * 0.34);
        t += step;
      }
    }
    let ended = false;
    const keys = { left: false, right: false };
    let pointer: number | null = null;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number, sprites: Awaited<ReturnType<typeof preloadRovaSprites>>) => {
      const dt = (now - last) / 1000;
      last = now;
      const rect = wrap.getBoundingClientRect();
      const aspect = rect.width > 0 ? rect.height / rect.width : 2.16;
      const held = pausedRef.current || document.hidden;
      if (!held && !g.ended) {
        let target = g.target;
        if (keys.left) target -= 1.85 * Math.min(dt, 0.05);
        if (keys.right) target += 1.85 * Math.min(dt, 0.05);
        if (pointer != null) target = pointer;
        tick(g, dt, target, aspect, armedRef.current);
        if (armedRef.current) {
          for (const ev of g.events) {
            if (ev.kind === 'gold') playGold();
            else if (ev.kind === 'burnt') playBurnt();
            else playCatch(ev.combo);
          }
          g.events.length = 0;
        }
      }
      renderFrame(ctx, g, rect.width, rect.height, sprites, dust, reduce, held ? 0.016 : dt);
      paintHud(g, hudRef.current);
      if (g.ended && !ended) {
        ended = true;
        onEndRef.current(g.score);
      }
      raf = requestAnimationFrame((t) => frame(t, sprites));
    };
    void spritesPromise.then((sprites) => {
      if (cancelled) return;
      last = performance.now();
      raf = requestAnimationFrame((t) => frame(t, sprites));
    });

    const xOf = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width <= 0) return 0.5;
      return (e.clientX - rect.left) / rect.width;
    };
    const down = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      wrap.setPointerCapture(e.pointerId);
      pointer = xOf(e);
    };
    const move = (e: PointerEvent) => {
      if (pointer == null) return;
      pointer = xOf(e);
    };
    const up = () => { pointer = null; };

    wrap.addEventListener('pointerdown', down);
    wrap.addEventListener('pointermove', move);
    wrap.addEventListener('pointerup', up);
    wrap.addEventListener('pointercancel', up);

    const kd = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.left = true; e.preventDefault(); }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.right = true; e.preventDefault(); }
    };
    const ku = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    };
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', ku);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener('pointerdown', down);
      wrap.removeEventListener('pointermove', move);
      wrap.removeEventListener('pointerup', up);
      wrap.removeEventListener('pointercancel', up);
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup', ku);
    };
  }, [seed, warmup]);

  return (
    <div ref={wrapRef} className="absolute inset-0 touch-none" role="application" aria-label={label}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
