/**
 * Short feedback sounds synthesised with Web Audio (no files, works offline).
 * iOS only allows audio after a user gesture, so the context is unlocked on the first tap.
 */

export type Sfx = 'correct' | 'close' | 'wrong' | 'complete';

let ctx: AudioContext | null = null;
let enabled = true;

export function setSfxEnabled(on: boolean) {
  enabled = on;
}

function audioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

/** Call once at startup: resumes the audio context on the first touch (iOS requirement). */
export function unlockSfxOnFirstTap() {
  if (typeof window === 'undefined') return;
  const unlock = () => {
    const c = audioCtx();
    if (c) {
      // A silent blip fully unlocks iOS Safari.
      const o = c.createOscillator();
      const g = c.createGain();
      g.gain.value = 0;
      o.connect(g).connect(c.destination);
      o.start();
      o.stop(c.currentTime + 0.01);
    }
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('touchend', unlock);
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('touchend', unlock, { passive: true });
}

/** [frequency Hz, start s, duration s] */
type Note = [number, number, number];

const PATTERNS: Record<Sfx, { wave: OscillatorType; volume: number; notes: Note[] }> = {
  // bright rising two-note chime
  correct: { wave: 'sine', volume: 0.22, notes: [[880, 0, 0.12], [1318.5, 0.09, 0.22]] },
  // single soft mid note
  close: { wave: 'sine', volume: 0.18, notes: [[659.3, 0, 0.18], [740, 0.12, 0.18]] },
  // low falling buzz
  wrong: { wave: 'triangle', volume: 0.25, notes: [[311.1, 0, 0.16], [233.1, 0.13, 0.28]] },
  // little fanfare
  complete: { wave: 'sine', volume: 0.2, notes: [[523.3, 0, 0.14], [659.3, 0.12, 0.14], [784, 0.24, 0.14], [1046.5, 0.36, 0.4]] },
};

export function playSfx(kind: Sfx) {
  if (!enabled) return;
  const c = audioCtx();
  if (!c) return;
  const { wave, volume, notes } = PATTERNS[kind];
  const t0 = c.currentTime + 0.01;
  for (const [freq, start, dur] of notes) {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = wave;
    o.frequency.value = freq;
    const s = t0 + start;
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(volume, s + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
    o.connect(g).connect(c.destination);
    o.start(s);
    o.stop(s + dur + 0.02);
  }
}
