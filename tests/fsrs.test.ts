import { describe, expect, it } from 'vitest';
import { newCardRow, reviewCard, Rating, State, isKnown, formatInterval } from '../src/srs/fsrs';

describe('fsrs wrapper', () => {
  const now = new Date('2026-12-10T08:00:00');
  const card = newCardRow({ sw: 'Habari yako?', en: 'How are you?' }, 'lesson', { now, introduced: true });

  it('creates a new card due now with a stable id', () => {
    expect(card.id).toBe('v:habari-yako');
    expect(card.state).toBe(State.New);
    expect(card.introduced).toBe(1);
  });

  it('Good on a new card schedules into the future; Again sooner than Easy', () => {
    const good = reviewCard(card, Rating.Good, now);
    const again = reviewCard(card, Rating.Again, now);
    const easy = reviewCard(card, Rating.Easy, now);
    expect(good.due).toBeGreaterThan(now.getTime());
    expect(again.due).toBeLessThan(easy.due);
    expect(good.reps).toBe(1);
  });

  it('intervals grow with repeated Good reviews and the card becomes known', () => {
    let c = card;
    let t = now;
    const intervals: number[] = [];
    for (let i = 0; i < 6; i++) {
      c = reviewCard(c, Rating.Good, t);
      intervals.push(c.due - t.getTime());
      t = new Date(c.due);
    }
    expect(intervals[5]).toBeGreaterThan(intervals[2]);
    expect(isKnown(c)).toBe(true);
  });

  it('formats intervals', () => {
    expect(formatInterval(5 * 60_000)).toBe('5m');
    expect(formatInterval(3 * 86_400_000)).toBe('3d');
  });
});
