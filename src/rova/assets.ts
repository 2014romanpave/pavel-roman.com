import type { Kind } from './game';

export const ROVA_IMG = {
  bg: '/images/rova-game/bg-studio.jpg',
  cup: '/images/rova-game/cup.png',
  cupOpen: '/images/rova-game/cup-open.png',
  bean: '/images/rova-game/bean.png',
  star: '/images/rova-game/bean-gold.png',
  milk: '/images/rova-game/milk-drop.png',
  ice: '/images/rova-game/ice-cube.png',
  burnt: '/images/rova-game/burnt-bean.png',
  medal: '/images/rova-game/medal-gold.png',
} as const;

export type RovaSprites = Partial<Record<Kind | 'cup' | 'cupOpen' | 'bg' | 'medal', HTMLImageElement>>;

let pending: Promise<RovaSprites> | null = null;

function load(src: string): Promise<HTMLImageElement | undefined> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img.naturalWidth > 0 ? img : undefined);
    img.onerror = () => resolve(undefined);
    img.src = src;
  });
}

/** Decode every studio sprite. A missing file resolves without that image so the game can fall back. */
export function preloadRovaSprites(): Promise<RovaSprites> {
  if (pending) return pending;
  const keys = Object.keys(ROVA_IMG) as (keyof typeof ROVA_IMG)[];
  pending = Promise.all(keys.map(async (key) => [key, await load(ROVA_IMG[key])] as const)).then((pairs) => {
    const out: RovaSprites = {};
    for (const [key, img] of pairs) if (img) out[key] = img;
    return out;
  });
  return pending;
}
