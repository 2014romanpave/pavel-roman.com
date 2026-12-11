import { useEffect, useRef, useState } from 'react';
import { CONTACTS, type Lang } from '../../i18n';
import { preloadRovaSprites } from '../../rova/assets';
import { ROVA_GAME } from '../../rova/copy';
import { tierFor } from '../../rova/game';
import { playTick, playWin, setMuted, unlockAudio } from '../../rova/sound';
import { RovaPlay } from './RovaPlay';
import { GameplayStill, Hud, RewardScreen, StartScreen, StatusBar } from './screens';

type Phase = 'start' | 'play' | 'reward';

export function RovaApp({ lang, still }: { lang: Lang; still?: 'start' | 'play' | 'reward' }) {
  const copy = ROVA_GAME[lang];
  const [phase, setPhase] = useState<Phase>(still === 'reward' ? 'reward' : 'start');
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(still === 'reward' ? 640 : 0);
  const [round, setRound] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [count, setCount] = useState<number | null>(null);
  const [sim, setSim] = useState<{ seed?: number; warmup: number }>({ warmup: 0 });
  const countTimers = useRef<number[]>([]);
  const timeRef = useRef<HTMLSpanElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLSpanElement>(null);
  const comboRef = useRef<HTMLSpanElement>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    countTimers.current.forEach((id) => window.clearTimeout(id));
  }, []);
  useEffect(() => { if (!still) void preloadRovaSprites(); }, [still]);

  useEffect(() => {
    if (still) return;
    const q = new URLSearchParams(location.search);
    if (q.get('screen') === 'reward') {
      setScore(Number(q.get('score') || '640'));
      setPhase('reward');
      return;
    }
    if (q.get('screen') === 'play') {
      if (q.get('freeze') === '1') {
        setSim({ seed: 11, warmup: 12 });
        setPaused(true);
      }
      setRound(1);
      setPhase('play');
    }
  }, [still]);

  useEffect(() => {
    if (phase !== 'play') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setPaused((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  const clearCount = () => {
    countTimers.current.forEach((id) => window.clearTimeout(id));
    countTimers.current = [];
  };
  const play = () => {
    unlockAudio();
    clearCount();
    setToast(null);
    setPaused(false);
    setSim({ warmup: 0 });
    setRound((n) => n + 1);
    setPhase('play');
    setCount(3);
    playTick();
    countTimers.current = [2, 1, 0].map((n, i) => window.setTimeout(() => {
      if (n === 0) setCount(null);
      else {
        setCount(n);
        playTick();
      }
    }, (i + 1) * 550));
  };
  const save = () => {
    setToast(copy.saved);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  };

  const discuss = `/${lang}/#contact`;
  const tier = tierFor(score);

  if (still) {
    return (
      <div className="h-full w-full" style={{ containerType: 'size' }}>
        {still === 'play' && <GameplayStill copy={copy} />}
        {still === 'start' && <StartScreen copy={copy} />}
        {still === 'reward' && <RewardScreen copy={copy} tier="gold" score={640} discussHref={discuss} telegramHref={CONTACTS.telegram} />}
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-0 bg-[#16110F] text-[#F5EFE6]" style={{ containerType: 'size' }} data-phase={phase}>
      {phase === 'start' && <StartScreen copy={copy} onPlay={play} />}
      {phase === 'play' && (
        <div className="relative h-full">
          <RovaPlay
            key={round}
            seed={sim.seed}
            warmup={sim.warmup}
            paused={paused}
            label={copy.aria}
            armed={count === null}
            onEnd={(n) => { playWin(); setScore(n); setPaused(false); setCount(null); setPhase('reward'); }}
            hud={{ time: timeRef, score: scoreRef, fill: fillRef, star: starRef, combo: comboRef }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
            <StatusBar />
            <div className="pointer-events-auto flex items-center justify-between px-[4cqw] pt-[1.4cqw]">
              <button type="button" onClick={() => { clearCount(); setCount(null); setPaused(false); setPhase('start'); }} aria-label={copy.back} className="grid h-[8cqw] w-[8cqw] place-items-center rounded-full text-[4.4cqw] text-[#F5EFE6] hover:bg-white/10">←</button>
              <span className="flex items-center gap-[1cqw]">
                <button type="button" onClick={() => setSoundOn((v) => { setMuted(v); return !v; })} aria-label={soundOn ? copy.mute : copy.unmute} aria-pressed={!soundOn} className="grid h-[8cqw] w-[8cqw] place-items-center rounded-full text-[#F5EFE6] hover:bg-white/10">
                  {soundOn ? (
                    <svg viewBox="0 0 24 24" className="h-[4.2cqw] w-[4.2cqw]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M4 10v4h3l4 3V7L7 10H4Z" fill="currentColor" stroke="none" /><path d="M15 9.5a3.5 3.5 0 0 1 0 5M17.5 7a7 7 0 0 1 0 10" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-[4.2cqw] w-[4.2cqw]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M4 10v4h3l4 3V7L7 10H4Z" fill="currentColor" stroke="none" /><path d="M16 10l4 4M20 10l-4 4" /></svg>
                  )}
                </button>
                <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? copy.resume : copy.pause} className="grid h-[8cqw] w-[8cqw] place-items-center rounded-full text-[3cqw] tracking-[0.12em] text-[#F5EFE6] hover:bg-white/10">{paused ? '▶' : '❚❚'}</button>
              </span>
            </div>
            <Hud copy={copy} time="0:30" score="0" progress={0} timeRef={timeRef} scoreRef={scoreRef} fillRef={fillRef} starRef={starRef} comboRef={comboRef} />
          </div>
          {count !== null && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center" data-count={count}>
              <p className="text-[22cqw] font-semibold leading-none text-white drop-shadow-[0_8px_24px_rgba(0,0,0,.45)]">{count}</p>
            </div>
          )}
          {paused && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50">
              <div className="text-center">
                <p className="text-[3cqw] uppercase tracking-[0.22em] text-[#E2B06A]">{copy.paused}</p>
                <button type="button" onClick={() => setPaused(false)} className="mt-[3cqw] rounded-full bg-[#F5EFE6] px-[6cqw] py-[2.4cqw] text-[3.8cqw] font-semibold text-[#1A120C]">{copy.resume}</button>
              </div>
            </div>
          )}
        </div>
      )}
      {phase === 'reward' && (
        <RewardScreen
          copy={copy}
          tier={tier}
          score={score}
          onAgain={play}
          onSave={save}
          discussHref={discuss}
          telegramHref={CONTACTS.telegram}
          toast={toast}
        />
      )}
    </div>
  );
}
