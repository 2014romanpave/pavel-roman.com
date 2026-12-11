import { useMemo, useState, type RefObject } from 'react';
import { ROVA_IMG } from '../../rova/assets';
import { couponCode, discountFor, GOLD, type Tier } from '../../rova/game';
import type { RovaGameCopy } from '../../rova/copy';

function StudioBg() {
  const [ok, setOk] = useState(true);
  if (!ok) return <div className="absolute inset-0 bg-[#16110F]" aria-hidden />;
  return <img src={ROVA_IMG.bg} alt="" onError={() => setOk(false)} className="pointer-events-none absolute inset-0 h-full w-full object-cover" />;
}

export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-[6cqw] pt-[2.4cqw] text-[3cqw] font-medium text-[#F5EFE6]" aria-hidden>
      <span>9:41</span>
      <span className="flex items-center gap-[1.2cqw]">
        <svg viewBox="0 0 18 12" className="h-[2.6cqw] w-[4cqw]" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="0.5" /><rect x="5" y="4" width="3" height="8" rx="0.5" /><rect x="10" y="2" width="3" height="10" rx="0.5" /><rect x="15" y="0" width="3" height="12" rx="0.5" /></svg>
        <svg viewBox="0 0 16 12" className="h-[2.6cqw] w-[3.6cqw]" fill="currentColor"><path d="M8 2.2c2.2 0 4.2.8 5.7 2.2l-1.2 1.2A6.4 6.4 0 0 0 8 3.8 6.4 6.4 0 0 0 3.5 5.6L2.3 4.4A8.2 8.2 0 0 1 8 2.2Zm0 3.2c1.2 0 2.3.4 3.2 1.2L9.9 7.8A3.2 3.2 0 0 0 8 7a3.2 3.2 0 0 0-1.9.8L4.8 6.6A5 5 0 0 1 8 5.4ZM8 9.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" /></svg>
        <svg viewBox="0 0 25 12" className="h-[2.8cqw] w-[5.6cqw]"><rect x="0.5" y="0.5" width="21" height="11" rx="2" stroke="currentColor" fill="none" /><rect x="2" y="2" width="16" height="8" rx="1" fill="currentColor" /><rect x="22.5" y="3.5" width="1.5" height="5" rx="0.5" fill="currentColor" /></svg>
      </span>
    </div>
  );
}

export function CupMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 200" className={className} aria-hidden>
      <ellipse cx="80" cy="182" rx="50" ry="8" fill="#000" opacity="0.35" />
      <path d="M36 52h88L112 168H48Z" fill="#F5EFE6" />
      <path d="M44 118h72l-4 50H48Z" fill="#5A3828" />
      <ellipse cx="80" cy="52" rx="44" ry="13" fill="#1A120C" />
      <ellipse cx="80" cy="47" rx="20" ry="5" fill="#2A211C" />
      <ellipse cx="80" cy="90" rx="11" ry="15" fill="#3A241C" />
      <path d="M80 78c4 6 4 14 0 24" fill="none" stroke="#1A100C" strokeWidth="2" strokeLinecap="round" />
      <text x="80" y="150" textAnchor="middle" fill="#F3E6D4" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600" letterSpacing="1.6">ROVA</text>
    </svg>
  );
}

function Crown({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M3 17h18l-1.2-9-4.2 4.2L12 6l-3.6 6.2L4.2 8 3 17Zm1.4 2h15.2v1.6H4.4V19Z" />
    </svg>
  );
}

export function Medal({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <circle cx="60" cy="60" r="48" fill="#8A6218" />
      <circle cx="60" cy="60" r="42" fill="#E2B15A" />
      <circle cx="60" cy="58" r="28" fill="#F3D48A" opacity="0.45" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="#FFF4D2" strokeWidth="1.4" />
      <path d="M24 78c6-6 10-16 10-28" fill="none" stroke="#7A5614" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 72c4-2 8-3 12-8M26 80c5-1 9-4 12-9" fill="none" stroke="#7A5614" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M96 78c-6-6-10-16-10-28" fill="none" stroke="#7A5614" strokeWidth="2" strokeLinecap="round" />
      <path d="M98 72c-4-2-8-3-12-8M94 80c-5-1-9-4-12-9" fill="none" stroke="#7A5614" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M38 72l6-16 8 10 8-18 8 18 8-10 6 16H38Z" fill="#FFF8E4" />
      <path d="M40 72h40v5H40Z" fill="#FFF8E4" />
      <circle cx="44" cy="54" r="2" fill="#E2B15A" />
      <circle cx="60" cy="46" r="2.2" fill="#E2B15A" />
      <circle cx="76" cy="54" r="2" fill="#E2B15A" />
    </svg>
  );
}

function qrGrid(seed: string, n = 25): boolean[][] {
  const g = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const finder = (x0: number, y0: number) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      const edge = x === 0 || y === 0 || x === 6 || y === 6;
      const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
      g[y0 + y][x0 + x] = edge || core;
    }
  };
  finder(0, 0);
  finder(n - 7, 0);
  finder(0, n - 7);
  for (let i = 8; i < n - 8; i++) {
    g[6][i] = i % 2 === 0;
    g[i][6] = i % 2 === 0;
  }
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const reserved = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9) || x === 6 || y === 6;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (reserved(x, y)) continue;
    h = Math.imul(h ^ (x * 131 + y * 17), 16777619);
    g[y][x] = (h & 1) === 1;
  }
  return g;
}

export function DemoQr({ seed, className = '' }: { seed: string; className?: string }) {
  const cells = useMemo(() => qrGrid(seed), [seed]);
  const n = cells.length;
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className={className} shapeRendering="crispEdges" role="img" aria-label={seed}>
      <rect width={n} height={n} fill="#F5EFE6" />
      {cells.flatMap((row, y) => row.map((on, x) => (on ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1A120C" /> : null)))}
    </svg>
  );
}

const btn = 'flex w-full items-center justify-center rounded-full text-[3.6cqw] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B06A]';

export function StartScreen({ copy, onPlay }: { copy: RovaGameCopy; onPlay?: () => void }) {
  const [cupOk, setCupOk] = useState(true);
  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[#16110F] text-[#F5EFE6]">
      <StudioBg />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <StatusBar />
        <div className="flex items-center justify-between px-[5cqw] pt-[2cqw] text-[3.3cqw] text-[#E7D9CC]">
          <span className="flex items-center gap-[1.6cqw]">
            <svg viewBox="0 0 24 24" className="h-[4cqw] w-[4cqw]" fill="currentColor" aria-hidden><path d="M21 4 3.2 11.2c-.8.3-.8 1.4.1 1.6l4.6 1.4 1.8 5.5c.3.8 1.3.9 1.8.2l2.6-3.3 4.8 3.5c.7.5 1.7.1 1.8-.8L22.2 5c.2-1-.8-1.8-1.2-1Z" /></svg>
            {copy.miniApp}
          </span>
          <span className="text-[4.4cqw] leading-none text-[#F5EFE6]/80" aria-hidden>×</span>
        </div>
        <div className="px-[6cqw] pt-[4cqw]">
          <h2 className="text-[8cqw] font-semibold leading-[1.02] tracking-[-0.03em] text-white">{copy.title}</h2>
          <p className="mt-[2cqw] max-w-[34ch] text-[3.6cqw] leading-snug text-[#CDBFB2]">{copy.tagline}</p>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-[6cqw]">
          <p className="text-[2.8cqw] uppercase tracking-[0.32em] text-[#CDBFB2]">{copy.brand}</p>
          <div className="relative mt-[1cqw] flex w-[52cqw] items-end justify-center">
            <div className="absolute bottom-[2%] left-1/2 h-[22%] w-[78%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(217,138,60,.8),rgba(217,138,60,.15)_55%,transparent)]" aria-hidden />
            {cupOk ? (
              <img src={ROVA_IMG.cup} alt="" onError={() => setCupOk(false)} className="relative w-full drop-shadow-[0_18px_28px_rgba(0,0,0,.45)]" />
            ) : <CupMark className="relative w-full" />}
          </div>
          <p className="mt-[3cqw] inline-flex items-center gap-[1.6cqw] rounded-full border border-[#E2B06A]/50 bg-[#1A120C]/55 px-[3.2cqw] py-[1.5cqw] text-[3cqw] text-[#F3D7B0] backdrop-blur-sm">
            <Crown className="h-[3.4cqw] w-[3.4cqw] text-[#E2B06A]" />
            {copy.free}
          </p>
        </div>
        <div className="px-[6cqw] pb-[5cqw]">
          <button type="button" onClick={onPlay} className={`${btn} h-[13cqw] gap-[2cqw] bg-[#D98A3C] font-semibold text-[#1A120C] shadow-[0_10px_24px_rgba(217,138,60,.35)] hover:bg-[#E39A4E] active:translate-y-px`}>
            {copy.play}
            <svg viewBox="0 0 24 24" className="h-[4cqw] w-[4cqw]" fill="currentColor" aria-hidden><path d="M8 5v14l11-7L8 5Z" /></svg>
          </button>
          <p className="mt-[3cqw] text-center text-[3cqw] leading-snug text-[#B7A89A]">{copy.how}</p>
        </div>
      </div>
    </div>
  );
}

type HudProps = {
  copy: RovaGameCopy;
  time: string;
  score: string;
  progress: number;
  timeRef?: RefObject<HTMLSpanElement | null>;
  scoreRef?: RefObject<HTMLSpanElement | null>;
  fillRef?: RefObject<HTMLDivElement | null>;
  starRef?: RefObject<HTMLSpanElement | null>;
  comboRef?: RefObject<HTMLSpanElement | null>;
};

export function Hud({ copy, time, score, progress, timeRef, scoreRef, fillRef, starRef, comboRef }: HudProps) {
  const pct = Math.max(0, Math.min(100, progress * 100));
  return (
    <div className="pointer-events-none mx-[4cqw] mt-[1.6cqw] rounded-[3.2cqw] bg-[#1a120e]/55 px-[4cqw] py-[2.4cqw] shadow-[0_10px_30px_rgba(0,0,0,.35)] ring-1 ring-[#F5EFE6]/15 backdrop-blur-md">
      <div className="flex items-end justify-between gap-[3cqw]">
        <div>
          <p className="text-[2.2cqw] uppercase tracking-[0.2em] text-[#B7A89A]">{copy.time}</p>
          <p className="mt-[0.6cqw] text-[6.4cqw] font-semibold leading-none tabular-nums text-white"><span ref={timeRef}>{time}</span></p>
        </div>
        <div className="text-right">
          <p className="text-[2.2cqw] uppercase tracking-[0.2em] text-[#B7A89A]">{copy.score}</p>
          <p className="mt-[0.6cqw] text-[6.4cqw] font-semibold leading-none tabular-nums text-[#B7D7A8]">
            <span ref={scoreRef}>{score}</span>
            <span className="ml-[1cqw] text-[2.6cqw] font-medium text-[#B7D7A8]/80">{copy.pts}</span>
            <span ref={comboRef} hidden className="ml-[1.6cqw] text-[3cqw] font-semibold text-[#E2B06A]" />
          </p>
        </div>
      </div>
      <div className="relative mt-[2.6cqw] h-[1.8cqw] rounded-full bg-[#F5EFE6]/15">
        <div ref={fillRef} className="h-full rounded-full bg-gradient-to-r from-[#6a4328] via-[#D98A3C] to-[#F6D98A] shadow-[0_0_14px_rgba(217,138,60,.75)]" style={{ width: `${pct}%` }} />
        <span ref={starRef} className="absolute top-1/2 grid h-[4.2cqw] w-[4.2cqw] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#F6D98A] text-[2.4cqw] leading-none text-[#6A4320] shadow-[0_0_10px_rgba(246,217,138,.9)]" style={{ left: `${pct}%` }} aria-hidden>★</span>
      </div>
      <div className="mt-[1.6cqw] flex justify-between text-[2.15cqw] uppercase tracking-[0.16em] text-[#8C7B6C]">
        <span>{copy.bronze}</span>
        <span>{copy.silver}</span>
        <span className="text-[#E2B06A]">{copy.gold}</span>
      </div>
    </div>
  );
}

export function GameplayStill({ copy }: { copy: RovaGameCopy }) {
  return (
    <div className="relative h-full overflow-hidden bg-[#16110F] text-[#F5EFE6]">
      <StudioBg />
      <div className="relative z-10">
        <StatusBar />
        <div className="flex items-center justify-between px-[4cqw] pt-[2cqw] text-[#F5EFE6]">
          <span className="text-[4.5cqw] leading-none" aria-hidden>←</span>
          <span className="text-[3.2cqw] tracking-[0.14em]" aria-hidden>❚❚</span>
        </div>
        <Hud copy={copy} time="0:18" score="240" progress={240 / GOLD} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[30%]">
        <img src={ROVA_IMG.bean} alt="" className="absolute left-[14%] top-[4%] w-[18%] -rotate-12 drop-shadow-lg" />
        <img src={ROVA_IMG.star} alt="" className="absolute left-[54%] top-[0%] w-[24%] rotate-6" />
        <img src={ROVA_IMG.milk} alt="" className="absolute left-[40%] top-[16%] w-[12%]" />
        <img src={ROVA_IMG.ice} alt="" className="absolute left-[18%] top-[32%] w-[16%] rotate-6 drop-shadow" />
        <img src={ROVA_IMG.ice} alt="" className="absolute right-[12%] top-[30%] w-[16%] -rotate-6 drop-shadow" />
        <img src={ROVA_IMG.bean} alt="" className="absolute left-[44%] top-[36%] w-[16%] rotate-3" />
        <img src={ROVA_IMG.burnt} alt="" className="absolute left-[8%] top-[46%] w-[15%] rotate-12" />
        <div className="absolute left-1/2 top-[62%] h-[16%] w-[50%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(217,138,60,.75),transparent)]" />
        <img src={ROVA_IMG.cup} alt="" className="absolute left-1/2 top-[48%] w-[42%] -translate-x-1/2 drop-shadow-[0_16px_18px_rgba(0,0,0,.4)]" />
      </div>
    </div>
  );
}

export function RewardScreen({
  copy, tier, score, onAgain, onSave, discussHref, telegramHref, toast,
}: {
  copy: RovaGameCopy;
  tier: Tier;
  score: number;
  onAgain?: () => void;
  onSave?: () => void;
  discussHref: string;
  telegramHref: string;
  toast?: string | null;
}) {
  const n = discountFor(tier);
  const label = couponCode(tier, score);
  const [medalOk, setMedalOk] = useState(true);
  const glow = tier === 'gold' ? 'rgba(226,177,90,.75)' : tier === 'silver' ? 'rgba(214,214,224,.55)' : 'rgba(176,112,58,.5)';
  return (
    <div className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[#16110F] text-[#F5EFE6]">
      <StudioBg />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
      <StatusBar />
      <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-[5cqw] pb-[4cqw] pt-[2cqw]">
        <p className="text-[2.7cqw] uppercase tracking-[0.22em] text-[#E2B06A]">✦ {copy.rewardKicker}</p>
        <div className="relative mt-[1cqw]">
          <div className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: `radial-gradient(closest-side, ${glow}, transparent 70%)` }} aria-hidden />
          {medalOk ? (
            <img src={ROVA_IMG.medal} alt="" onError={() => setMedalOk(false)} className="relative w-[30cqw] drop-shadow-[0_10px_18px_rgba(0,0,0,.4)]" />
          ) : <Medal className="relative w-[30cqw]" />}
        </div>
        <h2 className="mt-[2cqw] text-center text-[5.2cqw] font-semibold uppercase tracking-[0.08em]">{copy.rewardName[tier]}</h2>
        <p className="mt-[1.4cqw] max-w-[28ch] text-center text-[3.2cqw] leading-snug text-[#CDBFB2]">{copy.rewardLine[tier]}</p>
        <div className="mt-[3.5cqw] w-full rounded-[4cqw] bg-[#F5EFE6] px-[4cqw] py-[3.6cqw] text-center text-[#1A120C]">
          <p className="text-[12cqw] font-bold leading-none tracking-[-0.04em]">{n}%</p>
          <p className="mt-[1.2cqw] whitespace-pre-line text-[3.5cqw] font-semibold uppercase leading-tight tracking-[0.14em]">{copy.couponLine}</p>
          <DemoQr seed={label} className="mx-auto mt-[3cqw] w-[30cqw]" />
          <p className="mt-[2cqw] text-[2.3cqw] uppercase tracking-[0.14em] text-[#6B5344]">{copy.qr}</p>
          <p className="mt-[1.4cqw] inline-flex rounded-full bg-[#1A120C]/8 px-[3cqw] py-[0.8cqw] text-[2.5cqw] text-[#6B5344]">{copy.valid}</p>
          <p className="mt-[2cqw] font-mono text-[3.1cqw] tracking-[0.08em]">{label}</p>
          <p className="mt-[1cqw] text-[2.5cqw] leading-snug text-[#8A7060]">{copy.demoCoupon}</p>
        </div>
        <button type="button" onClick={onSave} className={`${btn} mt-[3cqw] h-[11.5cqw] shrink-0 border border-[#F5EFE6]/30 text-[#F5EFE6] hover:bg-white/5`}>{copy.save}</button>
        <button type="button" onClick={onAgain} className={`${btn} mt-[2cqw] h-[11.5cqw] shrink-0 border border-[#F5EFE6]/15 text-[#F5EFE6]/85 hover:bg-white/5`}>{copy.again}</button>
        <a href={discussHref} className={`${btn} mt-[2cqw] h-[11.5cqw] shrink-0 bg-[#D98A3C] font-semibold text-[#1A120C] hover:bg-[#E39A4E]`}>{copy.discuss}</a>
        <a href={telegramHref} target="_blank" rel="noopener" className="mt-[2.4cqw] shrink-0 text-[3.1cqw] text-[#E2B06A] underline decoration-[#E2B06A]/40 underline-offset-[0.4cqw]">{copy.telegram}</a>
      </div>
      </div>
      {toast && (
        <p role="status" className="rova-toast absolute bottom-[4cqw] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F5EFE6] px-[4cqw] py-[2cqw] text-[3cqw] text-[#1A120C] shadow-lg">{toast}</p>
      )}
    </div>
  );
}
