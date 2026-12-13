/** XP economy. Listening & speaking are weighted higher on purpose. */
export const XP = {
  correct: 2,
  close: 1,
  comboBonusEvery: 5, // +comboBonus every N in a row
  comboBonus: 3,
  lessonComplete: 10,
  perfectLesson: 5,
  review: 1, // per card reviewed
  speakPerMin: 3,
  listenPerMin: 2,
  shadowSentence: 1,
  immersionSummary: 8,
  stampRallyComplete: 40,
  conversationImport: 10,
  perfectDay: 20,
  chest: 15,
  testOut: 30,
} as const;

export const GOALS = [
  { xp: 20, label: 'Casual', desc: '~10 min' },
  { xp: 50, label: 'Regular', desc: '~30 min' },
  { xp: 100, label: 'Serious', desc: '~60 min' },
] as const;

export function levelFromXp(total: number): { level: number; into: number; need: number } {
  // Level n requires 100 * n^1.5 cumulative-ish; simple increasing curve.
  let level = 1;
  let remaining = total;
  let need = 100;
  while (remaining >= need) {
    remaining -= need;
    level += 1;
    need = Math.round(100 * Math.pow(level, 1.3));
  }
  return { level, into: remaining, need };
}
