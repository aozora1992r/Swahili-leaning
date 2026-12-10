/**
 * CEFR progress estimate (A2 → B2). This is a motivational meter, not a test.
 * Each band needs: known cards, units mastered, speaking minutes, listening minutes.
 */
export interface CefrStats {
  knownCards: number;
  unitsMastered: number; // units at level >= 3
  speakMin: number;
  listenMin: number;
}

export const BANDS = [
  { band: 'A2', next: 'A2+', cards: 0, units: 0, speak: 0, listen: 0 },
  { band: 'A2+', next: 'B1', cards: 400, units: 7, speak: 300, listen: 900 },
  { band: 'B1', next: 'B1+', cards: 1200, units: 14, speak: 900, listen: 3000 },
  { band: 'B1+', next: 'B2', cards: 2500, units: 18, speak: 1800, listen: 6000 },
  { band: 'B2', next: 'B2+', cards: 4000, units: 22, speak: 3000, listen: 10000 },
] as const;

function frac(v: number, lo: number, hi: number): number {
  if (hi <= lo) return 1;
  return Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
}

export function cefrProgress(s: CefrStats): { band: string; next: string; pct: number; overall: number; parts: Record<string, number> } {
  let idx = 0;
  for (let i = 1; i < BANDS.length; i++) {
    const b = BANDS[i];
    if (s.knownCards >= b.cards && s.unitsMastered >= b.units && s.speakMin >= b.speak && s.listenMin >= b.listen) idx = i;
  }
  const cur = BANDS[idx];
  const nxt = BANDS[Math.min(idx + 1, BANDS.length - 1)];
  const parts = {
    vocab: frac(s.knownCards, cur.cards, nxt.cards),
    grammar: frac(s.unitsMastered, cur.units, nxt.units),
    speaking: frac(s.speakMin, cur.speak, nxt.speak),
    listening: frac(s.listenMin, cur.listen, nxt.listen),
  };
  const pct = idx === BANDS.length - 1 ? 1 : (parts.vocab + parts.grammar + parts.speaking + parts.listening) / 4;
  const overall = Math.min(1, (idx + pct) / (BANDS.length - 1));
  return { band: cur.band, next: idx === BANDS.length - 1 ? 'B2' : nxt.band, pct, overall, parts };
}
