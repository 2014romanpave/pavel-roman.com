/** Short synthesized cues. The context stays suspended until the player starts a round. */

let ctx: AudioContext | null = null;
let muted = false;

export function setMuted(next: boolean) {
  muted = next;
}

export function isMuted() {
  return muted;
}

export function unlockAudio() {
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') void ctx.resume();
}

function tone(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0) {
  if (!ctx || muted || ctx.state !== 'running') return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function playCatch(combo: number) {
  const lift = Math.min(Math.max(combo, 1), 8) * 26;
  tone(480 + lift, 0.07, 'triangle', 0.07);
  tone(720 + lift, 0.05, 'sine', 0.035, 0.018);
}

export function playGold() {
  tone(880, 0.16, 'sine', 0.08);
  tone(1318, 0.2, 'triangle', 0.045, 0.04);
  tone(1760, 0.18, 'sine', 0.03, 0.09);
}

export function playBurnt() {
  tone(98, 0.12, 'sine', 0.09);
  tone(62, 0.14, 'triangle', 0.05, 0.015);
}

export function playWin() {
  tone(523.25, 0.26, 'sine', 0.06);
  tone(659.25, 0.3, 'sine', 0.05, 0.07);
  tone(783.99, 0.38, 'triangle', 0.045, 0.14);
}

export function playTick() {
  tone(740, 0.045, 'square', 0.025);
}
