import type { Grade } from 'ts-fsrs';
import { db, getProfile, updateProfile, type SafariDB } from './db';
import { dayKey, addDays } from '../lib/date';
import { dailyQuests } from '../game/quests';
import { reconcileStreak, recordActive } from '../game/streak';
import { XP } from '../game/xp';
import { newlyEarned, type Badge, type BadgeStats } from '../game/badges';
import { isKnown, newCardRow, reviewCard } from '../srs/fsrs';
import type { CardRow, CardSource, DayRow, ErrorRow, LookupRow, Profile, QuestMetric, Skill, VocabItem } from '../types';
import type { SwaLog } from '../ai/swaLog';
import { vid } from '../content/helpers';
import { nextUnit } from '../content';

/* ───────────── Day + quests ───────────── */

function emptyDay(date: string): DayRow {
  return {
    date,
    xp: 0,
    rings: { review: false, lesson: false, listen: false, speak: false },
    listenMin: 0,
    speakMin: 0,
    reviews: 0,
    lessons: 0,
    shadow: 0,
    quests: [],
    chestOpened: false,
    perfectBonus: false,
  };
}

export async function weakestSkill(database: SafariDB = db, today = dayKey()): Promise<Skill> {
  const from = addDays(today, -7);
  const days = await database.days.where('date').between(from, today, true, true).toArray();
  const score: Record<Skill, number> = { review: 0, lesson: 0, listen: 0, speak: 0 };
  for (const d of days) {
    score.review += d.reviews / 10;
    score.lesson += d.lessons * 2;
    score.listen += d.listenMin / 4;
    score.speak += d.speakMin / 3 + d.shadow / 5;
  }
  // Speaking/listening win ties — they are the app's focus.
  return (['speak', 'listen', 'lesson', 'review'] as Skill[]).sort((a, b) => score[a] - score[b])[0];
}

export async function getToday(database: SafariDB = db): Promise<DayRow> {
  const date = dayKey();
  const existing = await database.days.get(date);
  if (existing) return existing;
  const day = emptyDay(date);
  day.quests = dailyQuests(date, await weakestSkill(database, date));
  await database.days.put(day);
  return day;
}

/** Run once per app open: weekly freeze + missed-day check. */
export async function startOfDay(database: SafariDB = db): Promise<{ usedFreezes: number; broken: boolean; grantedFreeze: boolean }> {
  const p = await getProfile(database);
  const r = reconcileStreak(p, dayKey());
  await updateProfile({ ...r.state }, database);
  await getToday(database);
  return r;
}

type DayPatch = Partial<Record<'xp' | 'listenMin' | 'speakMin' | 'reviews' | 'lessons' | 'shadow', number>>;

const METRIC_FIELD: Record<QuestMetric, keyof DayRow | null> = {
  xp: 'xp',
  speakMin: 'speakMin',
  listenMin: 'listenMin',
  reviews: 'reviews',
  lessons: 'lessons',
  shadow: 'shadow',
  perfect: null,
};

export interface Gain {
  xp: number;
  streakExtended: boolean;
  perfectDay: boolean;
  questsDone: string[];
  badges: Badge[];
}

/** Add counters to today, refresh quest progress, apply perfect-day bonus. */
export async function bump(patch: DayPatch, ring?: Skill, database: SafariDB = db): Promise<Gain> {
  const day = await getToday(database);
  const beforeDone = new Set(day.quests.filter((q) => q.progress >= q.target).map((q) => q.id));
  for (const [k, v] of Object.entries(patch) as [keyof DayPatch, number][]) (day[k] as number) += v;
  if (ring) day.rings[ring] = true;

  let perfectDay = false;
  if (!day.perfectBonus && Object.values(day.rings).every(Boolean)) {
    day.perfectBonus = true;
    day.xp += XP.perfectDay;
    perfectDay = true;
  }
  for (const q of day.quests) {
    const f = METRIC_FIELD[q.metric];
    q.progress = f ? Math.min(q.target, Math.floor(day[f] as number)) : day.perfectBonus ? 1 : 0;
  }
  const questsDone = day.quests.filter((q) => q.progress >= q.target && !beforeDone.has(q.id)).map((q) => q.label);
  await database.days.put(day);

  const p = await getProfile(database);
  const addXp = (patch.xp ?? 0) + (perfectDay ? XP.perfectDay : 0);
  const changes: Partial<Profile> = { totalXp: p.totalXp + addXp };
  let streakExtended = false;
  if (ring === 'review' || ring === 'lesson') {
    const r = recordActive(p, day.date);
    Object.assign(changes, r.state);
    streakExtended = r.extended;
  }
  if (perfectDay) changes.perfectDays = (p.perfectDays ?? 0) + 1;
  await updateProfile(changes, database);
  const badges = await checkBadges(database);
  return { xp: addXp, streakExtended, perfectDay, questsDone, badges };
}

/* ───────────── Listen stamp rally ───────────── */

/** Stamp one episode as watched. Returns the XP gained and whether the whole set is now stamped. */
export async function stampVideo(
  resourceId: string,
  video: { id: string; minutes: number },
  allIds: string[],
  extra: { summary?: string; score?: number; minutes?: number } = {},
  database: SafariDB = db,
): Promise<{ gain: Gain; complete: boolean; already: boolean }> {
  const before = new Set((await database.immersion.where('resourceId').equals(resourceId).toArray()).map((r) => r.videoId).filter(Boolean));
  const already = before.has(video.id);
  const minutes = extra.minutes ?? video.minutes;
  await database.immersion.add({ resourceId, videoId: video.id, minutes, summary: extra.summary ?? '', score: extra.score, at: Date.now() });
  before.add(video.id);
  const complete = !already && allIds.every((id) => before.has(id));
  const xp = Math.round(minutes * XP.listenPerMin) + (complete ? XP.stampRallyComplete : 0);
  const gain = await bump({ listenMin: minutes, xp }, 'listen', database);
  return { gain, complete, already };
}

export async function openChest(database: SafariDB = db): Promise<number> {
  const day = await getToday(database);
  if (day.chestOpened || !day.quests.every((q) => q.progress >= q.target)) return 0;
  day.chestOpened = true;
  day.xp += XP.chest;
  await database.days.put(day);
  const p = await getProfile(database);
  await updateProfile({ totalXp: p.totalXp + XP.chest }, database);
  return XP.chest;
}

/* ───────────── Cards ───────────── */

export async function addCards(
  items: (Pick<VocabItem, 'sw' | 'en' | 'exSw' | 'exEn' | 'nc' | 'note'> & { id?: string })[],
  source: CardSource,
  opts: { unitId?: string; introduce?: boolean } = {},
  database: SafariDB = db,
): Promise<number> {
  let added = 0;
  for (const it of items) {
    const id = it.id ?? vid(it.sw);
    const existing = await database.cards.get(id);
    if (existing) {
      if (opts.introduce && !existing.introduced) await database.cards.update(id, { introduced: 1, introducedAt: Date.now() });
      continue;
    }
    await database.cards.put(newCardRow({ ...it, id }, source, { unitId: opts.unitId, introduced: opts.introduce }));
    added++;
  }
  return added;
}

export async function introducedToday(database: SafariDB = db): Promise<number> {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  return database.cards.filter((c) => (c.introducedAt ?? 0) >= start.getTime()).count();
}

/** Due cards first (oldest due), then new cards from the queue within today's allowance. */
export async function reviewQueue(limit = 60, database: SafariDB = db): Promise<CardRow[]> {
  const p = await getProfile(database);
  const now = Date.now();
  const due = (await database.cards.where('due').belowOrEqual(now).toArray()).filter((c) => c.introduced === 1).sort((a, b) => a.due - b.due);
  const allowance = Math.max(0, p.newPerDay - (await introducedToday(database)));
  const fresh = allowance ? (await database.cards.where('introduced').equals(0).sortBy('createdAt')).slice(0, allowance) : [];
  return [...due.slice(0, limit), ...fresh].slice(0, limit + allowance);
}

export async function counts(database: SafariDB = db): Promise<{ due: number; queued: number; total: number; known: number }> {
  const now = Date.now();
  const all = await database.cards.toArray();
  return {
    due: all.filter((c) => c.introduced === 1 && c.due <= now).length,
    queued: all.filter((c) => c.introduced === 0).length,
    total: all.length,
    known: all.filter(isKnown).length,
  };
}

export async function rateCard(card: CardRow, rating: Grade, mode: string, database: SafariDB = db): Promise<CardRow> {
  const next = reviewCard(card, rating);
  await database.cards.put(next);
  await database.reviewLogs.add({ cardId: card.id, rating, mode, at: Date.now() });
  return next;
}

/* ───────────── Lessons & units ───────────── */

export async function finishLesson(
  unitId: string,
  level: number,
  correct: number,
  total: number,
  newVocab: VocabItem[],
  database: SafariDB = db,
): Promise<{ newLevel: number; gain: Gain }> {
  await addCards(newVocab, 'lesson', { unitId, introduce: true }, database);
  const prev = (await database.unitProgress.get(unitId)) ?? { unitId, level: 0, correct: 0, total: 0, lastAt: 0 };
  const acc = total ? correct / total : 1;
  const newLevel = acc >= 0.6 ? Math.min(5, Math.max(prev.level, level + 1)) : prev.level;
  await database.unitProgress.put({ unitId, level: newLevel, correct: prev.correct + correct, total: prev.total + total, lastAt: Date.now() });
  // Move the "current unit" pointer forward once a unit reaches level 3.
  const p = await getProfile(database);
  if (p.currentUnit === unitId && newLevel >= 3) {
    const n = nextUnit(unitId);
    if (n) await updateProfile({ currentUnit: n.id }, database);
  }
  const xp = correct * XP.correct + XP.lessonComplete + (acc === 1 ? XP.perfectLesson : 0);
  const gain = await bump({ xp, lessons: 1 }, 'lesson', database);
  return { newLevel, gain };
}

export async function testOutUnit(unitId: string, database: SafariDB = db): Promise<Gain> {
  const prev = await database.unitProgress.get(unitId);
  await database.unitProgress.put({ unitId, level: Math.max(3, prev?.level ?? 0), correct: prev?.correct ?? 0, total: prev?.total ?? 0, lastAt: Date.now() });
  const p = await getProfile(database);
  await updateProfile({ testedOut: [...new Set([...p.testedOut, unitId])] }, database);
  if (p.currentUnit === unitId) {
    const n = nextUnit(unitId);
    if (n) await updateProfile({ currentUnit: n.id }, database);
  }
  return bump({ xp: XP.testOut }, undefined, database);
}

/* ───────────── Errors ───────────── */

export async function logError(e: Omit<ErrorRow, 'id' | 'at' | 'drilled'>, database: SafariDB = db): Promise<void> {
  await database.errors.add({ ...e, at: Date.now(), drilled: 0 });
}

/** Errors that still need practice, most recent first. */
export async function errorsToRecycle(limit = 3, database: SafariDB = db): Promise<ErrorRow[]> {
  const all = await database.errors.orderBy('at').reverse().limit(100).toArray();
  return all.filter((e) => e.drilled < 2).slice(0, limit);
}

export async function markErrorDrilled(id: number | undefined, database: SafariDB = db): Promise<void> {
  if (id == null) return;
  const e = await database.errors.get(id);
  if (e) await database.errors.update(id, { drilled: e.drilled + 1 });
}

/* ───────────── AI results (swa-log) ───────────── */

export interface ApplyResult {
  cardsAdded: number;
  errorsLogged: number;
  gain: Gain;
}

export async function applySwaLog(log: SwaLog, raw: string, database: SafariDB = db): Promise<ApplyResult> {
  await database.imports.add({ raw, kind: log.activity, at: Date.now() });
  const source: CardSource = log.activity === 'conversation' ? 'conversation' : log.activity === 'immersion' ? 'immersion' : 'ai';
  const cardsAdded = await addCards(
    log.new_vocab.map((v) => ({ sw: v.sw, en: v.en, exSw: v.example_sw, exEn: v.example_en, nc: v.noun_class })),
    source,
    {},
    database,
  );
  for (const e of log.errors) {
    await logError({ said: e.said, correct: e.correct, tag: e.grammar ?? '', note: e.note ?? '', source: log.activity }, database);
  }
  const minutes = log.minutes ?? 0;
  const listen = log.listen_minutes ?? 0;
  const patch: DayPatch = {};
  let ring: Skill | undefined;
  let xp = 0;
  if (log.activity === 'conversation') {
    patch.speakMin = minutes;
    xp += XP.conversationImport + Math.round(minutes * XP.speakPerMin);
    ring = 'speak';
    if (log.scenario) {
      const p = await getProfile(database);
      if (!p.scenariosDone.includes(log.scenario)) await updateProfile({ scenariosDone: [...p.scenariosDone, log.scenario] }, database);
    }
  } else if (log.activity === 'immersion') {
    patch.listenMin = listen || minutes;
    xp += XP.immersionSummary + Math.round((listen || minutes) * XP.listenPerMin);
    ring = 'listen';
  } else if (log.activity === 'lesson') {
    patch.speakMin = minutes / 2;
    patch.lessons = 1;
    xp += XP.lessonComplete + Math.round(minutes * 2);
    ring = 'lesson';
  } else {
    xp += Math.min(10, cardsAdded);
  }
  patch.xp = xp;
  const gain = await bump(patch, ring, database);
  return { cardsAdded, errorsLogged: log.errors.length, gain };
}

/* ───────────── Badges ───────────── */

export async function badgeStats(database: SafariDB = db): Promise<BadgeStats> {
  const [p, cards, days] = await Promise.all([getProfile(database), database.cards.toArray(), database.days.toArray()]);
  return {
    streak: p.streak,
    longestStreak: p.longestStreak,
    knownCards: cards.filter(isKnown).length,
    totalCards: cards.length,
    speakMin: days.reduce((a, d) => a + d.speakMin, 0),
    listenMin: days.reduce((a, d) => a + d.listenMin, 0),
    lessons: days.reduce((a, d) => a + d.lessons, 0),
    scenariosDone: p.scenariosDone,
    perfectDays: p.perfectDays ?? 0,
    totalXp: p.totalXp,
  };
}

export async function checkBadges(database: SafariDB = db): Promise<Badge[]> {
  const p = await getProfile(database);
  const earned = newlyEarned(await badgeStats(database), p.badges);
  if (earned.length) await updateProfile({ badges: [...p.badges, ...earned.map((b) => b.id)] }, database);
  return earned;
}

/* ───────────── Unknown words (tap-to-translate) ───────────── */

export function lookupKey(word: string): string {
  return word.toLowerCase().replace(/[^a-z'-]/g, '');
}

/** Remember a tapped word (count goes up each time it is tapped again). */
export async function recordLookup(
  word: string,
  context: string,
  found: { meaning?: string; base?: string; note?: string } = {},
  database: SafariDB = db,
): Promise<LookupRow> {
  const key = lookupKey(word);
  const now = Date.now();
  const prev = await database.lookups.get(key);
  const row: LookupRow = {
    word: key,
    meaning: found.meaning || prev?.meaning || '',
    base: found.base || prev?.base,
    note: found.note || prev?.note,
    context: context || prev?.context || '',
    count: (prev?.count ?? 0) + 1,
    firstAt: prev?.firstAt ?? now,
    lastAt: now,
    cardId: prev?.cardId,
  };
  await database.lookups.put(row);
  return row;
}

export async function updateLookup(word: string, patch: Partial<LookupRow>, database: SafariDB = db): Promise<void> {
  await database.lookups.update(lookupKey(word), patch);
}

/** Turn a tapped word into a flashcard (introduced right away, so it shows up in today's review). */
export async function lookupToCard(word: string, database: SafariDB = db): Promise<string | null> {
  const row = await database.lookups.get(lookupKey(word));
  if (!row) return null;
  // The card shows the word as it was heard; the dictionary form goes in the note.
  const id = vid(row.word);
  const base = row.base && row.base !== row.word ? `from ${row.base}` : '';
  const note = [base, row.note].filter(Boolean).join(' · ') || undefined;
  await addCards(
    [{ id, sw: row.word, en: row.meaning || '(meaning to check)', exSw: row.context || undefined, note }],
    'lookup',
    { introduce: true },
    database,
  );
  await database.lookups.update(row.word, { cardId: id });
  return id;
}
