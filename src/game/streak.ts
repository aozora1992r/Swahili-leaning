import { daysBetween, weekKey } from '../lib/date';

export interface StreakState {
  streak: number;
  longestStreak: number;
  lastActive: string; // '' = never
  freezes: number;
  freezeWeek: string;
}

export const MAX_FREEZES = 2;

export interface ReconcileResult {
  state: StreakState;
  usedFreezes: number;
  broken: boolean;
  grantedFreeze: boolean;
}

/**
 * Called when the app opens. Grants the weekly freeze, then checks missed days.
 * Missed days are covered by freezes if enough are available; otherwise the streak resets.
 */
export function reconcileStreak(s: StreakState, today: string): ReconcileResult {
  let state = { ...s };
  let grantedFreeze = false;
  const wk = weekKey(today);
  if (state.freezeWeek !== wk) {
    if (state.freezeWeek !== '' && state.freezes < MAX_FREEZES) {
      state.freezes += 1;
      grantedFreeze = true;
    }
    state.freezeWeek = wk;
  }
  if (!state.lastActive || state.streak === 0) return { state, usedFreezes: 0, broken: false, grantedFreeze };
  const gap = daysBetween(state.lastActive, today);
  const missed = gap - 1;
  if (missed <= 0) return { state, usedFreezes: 0, broken: false, grantedFreeze };
  if (missed <= state.freezes) {
    // Freezes cover the missed days; shift lastActive so the streak continues today.
    state.freezes -= missed;
    state.lastActive = addDaysLocal(today, -1);
    return { state, usedFreezes: missed, broken: false, grantedFreeze };
  }
  state = { ...state, streak: 0 };
  return { state, usedFreezes: 0, broken: true, grantedFreeze };
}

/** Called when today's minimum (one Review or Lesson) is completed. */
export function recordActive(s: StreakState, today: string): { state: StreakState; extended: boolean } {
  if (s.lastActive === today) return { state: s, extended: false };
  const gap = s.lastActive ? daysBetween(s.lastActive, today) : Infinity;
  const streak = gap === 1 ? s.streak + 1 : 1;
  return {
    state: { ...s, streak, lastActive: today, longestStreak: Math.max(s.longestStreak, streak) },
    extended: true,
  };
}

function addDaysLocal(key: string, n: number): string {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}
