import { describe, expect, it } from 'vitest';
import { reconcileStreak, recordActive, type StreakState } from '../src/game/streak';

const base: StreakState = { streak: 5, longestStreak: 5, lastActive: '2026-12-08', freezes: 1, freezeWeek: '2026-12-07' };

describe('streak', () => {
  it('continues the next day', () => {
    const r = recordActive(base, '2026-12-09');
    expect(r.state.streak).toBe(6);
    expect(r.extended).toBe(true);
  });

  it('does not double count the same day', () => {
    const r = recordActive({ ...base, lastActive: '2026-12-09' }, '2026-12-09');
    expect(r.state.streak).toBe(5);
    expect(r.extended).toBe(false);
  });

  it('uses a freeze for one missed day', () => {
    const r = reconcileStreak(base, '2026-12-10'); // missed 12-09
    expect(r.broken).toBe(false);
    expect(r.usedFreezes).toBe(1);
    expect(r.state.freezes).toBe(0);
    expect(recordActive(r.state, '2026-12-10').state.streak).toBe(6);
  });

  it('breaks when missed days exceed freezes', () => {
    const r = reconcileStreak(base, '2026-12-12');
    expect(r.broken).toBe(true);
    expect(r.state.streak).toBe(0);
    expect(recordActive(r.state, '2026-12-12').state.streak).toBe(1);
  });

  it('grants one freeze per new week, capped at 2', () => {
    const r = reconcileStreak({ ...base, lastActive: '2026-12-13', freezes: 1 }, '2026-12-14'); // Monday
    expect(r.grantedFreeze).toBe(true);
    expect(r.state.freezes).toBe(2);
    const r2 = reconcileStreak({ ...r.state, freezeWeek: '2026-12-07' }, '2026-12-14');
    expect(r2.state.freezes).toBe(2);
  });

  it('handles month boundaries', () => {
    const r = recordActive({ ...base, lastActive: '2026-11-30' }, '2026-12-01');
    expect(r.state.streak).toBe(6);
  });
});
