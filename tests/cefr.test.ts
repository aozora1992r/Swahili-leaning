import { describe, expect, it } from 'vitest';
import { cefrProgress } from '../src/game/cefr';
import { dailyQuests } from '../src/game/quests';
import { levelFromXp } from '../src/game/xp';

describe('cefr meter', () => {
  it('starts at A2 with 0 progress', () => {
    const r = cefrProgress({ knownCards: 0, unitsMastered: 0, speakMin: 0, listenMin: 0 });
    expect(r.band).toBe('A2');
    expect(r.pct).toBe(0);
  });
  it('needs ALL skills to move up a band', () => {
    const r = cefrProgress({ knownCards: 5000, unitsMastered: 22, speakMin: 0, listenMin: 0 });
    expect(r.band).toBe('A2');
    const r2 = cefrProgress({ knownCards: 400, unitsMastered: 7, speakMin: 300, listenMin: 900 });
    expect(r2.band).toBe('A2+');
  });
  it('reaches B2', () => {
    const r = cefrProgress({ knownCards: 4000, unitsMastered: 22, speakMin: 3000, listenMin: 10000 });
    expect(r.band).toBe('B2');
    expect(r.overall).toBe(1);
  });
});

describe('quests', () => {
  it('gives 3 quests with different skills, first targets the weakest', () => {
    const q = dailyQuests('2026-12-10', 'speak');
    expect(q).toHaveLength(3);
    expect(['speakMin', 'shadow']).toContain(q[0].metric);
    expect(dailyQuests('2026-12-10', 'speak')).toEqual(q);
  });
});

describe('levels', () => {
  it('levels up with xp', () => {
    expect(levelFromXp(0).level).toBe(1);
    expect(levelFromXp(100).level).toBe(2);
  });
});
