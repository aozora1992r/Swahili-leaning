import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from 'ts-fsrs';
import type { CardRow, CardSource, VocabItem } from '../types';

export { Rating, State };

const scheduler = fsrs(generatorParameters({ request_retention: 0.9, maximum_interval: 3650, enable_fuzz: true }));

export function toFsrsCard(row: CardRow): Card {
  return {
    due: new Date(row.due),
    stability: row.stability,
    difficulty: row.difficulty,
    elapsed_days: row.elapsed_days,
    scheduled_days: row.scheduled_days,
    learning_steps: row.learning_steps,
    reps: row.reps,
    lapses: row.lapses,
    state: row.state as State,
    last_review: row.last_review ? new Date(row.last_review) : undefined,
  };
}

function fromFsrsCard(card: Card): Pick<
  CardRow,
  'due' | 'stability' | 'difficulty' | 'elapsed_days' | 'scheduled_days' | 'learning_steps' | 'reps' | 'lapses' | 'state' | 'last_review'
> {
  return {
    due: card.due.getTime(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review ? card.last_review.getTime() : undefined,
  };
}

export function newCardRow(
  v: Pick<VocabItem, 'sw' | 'en' | 'exSw' | 'exEn' | 'nc' | 'note'> & { id?: string },
  source: CardSource,
  opts: { unitId?: string; introduced?: boolean; now?: Date } = {},
): CardRow {
  const now = opts.now ?? new Date();
  const base = createEmptyCard(now);
  return {
    id: v.id ?? `v:${normKey(v.sw)}`,
    sw: v.sw,
    en: v.en,
    exSw: v.exSw,
    exEn: v.exEn,
    nc: v.nc,
    note: v.note,
    unitId: opts.unitId,
    source,
    createdAt: now.getTime(),
    introduced: opts.introduced ? 1 : 0,
    introducedAt: opts.introduced ? now.getTime() : undefined,
    ...fromFsrsCard(base),
  };
}

export function normKey(sw: string): string {
  return sw
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/** Apply a rating and return the updated row. */
export function reviewCard(row: CardRow, rating: Grade, now: Date = new Date()): CardRow {
  const { card } = scheduler.next(toFsrsCard(row), now, rating);
  return { ...row, ...fromFsrsCard(card), introduced: 1, introducedAt: row.introducedAt ?? now.getTime() };
}

/** Preview the next interval for each grade (for button labels). */
export function previewIntervals(row: CardRow, now: Date = new Date()): Record<'again' | 'hard' | 'good' | 'easy', string> {
  const rec = scheduler.repeat(toFsrsCard(row), now);
  const fmt = (d: Date) => formatInterval(d.getTime() - now.getTime());
  return {
    again: fmt(rec[Rating.Again].card.due),
    hard: fmt(rec[Rating.Hard].card.due),
    good: fmt(rec[Rating.Good].card.due),
    easy: fmt(rec[Rating.Easy].card.due),
  };
}

export function formatInterval(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60_000));
  if (min < 60) return `${min}m`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h}h`;
  const d = Math.round(h / 24);
  if (d < 31) return `${d}d`;
  const mo = Math.round(d / 30);
  if (mo < 12) return `${mo}mo`;
  return `${(d / 365).toFixed(1)}y`;
}

/** A card counts as "known" once it has survived to a 7+ day interval. */
export function isKnown(row: CardRow): boolean {
  return row.state === State.Review && row.stability >= 7;
}
