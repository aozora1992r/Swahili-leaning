import { db, getProfile, type SafariDB } from '../db/db';
import { cefrProgress } from '../game/cefr';
import { isKnown } from '../srs/fsrs';
import { State } from 'ts-fsrs';
import type { CardRow, ErrorRow, UnitProgressRow } from '../types';
import { unitById } from '../content';

export interface ContextSnapshot {
  band: string;
  currentUnit: string;
  currentUnitTitle: string;
  weakTags: { tag: string; count: number }[];
  recentErrors: ErrorRow[];
  struggling: CardRow[];
  recent: CardRow[];
  speakMin: number;
  listenMin: number;
}

/** Pure formatter — the text appended to every AI prompt. */
export function formatLearnerContext(s: ContextSnapshot): string {
  const lines: string[] = [];
  lines.push('LEARNER CONTEXT (from my learning app — use it to personalise):');
  lines.push(`- Level: about ${s.band} (CEFR). Goal: B2 — comfortable daily conversation in Kenya and understanding Swahili news by ear.`);
  lines.push('- Focus: LISTENING and SPEAKING (not reading/writing). Context: daily life in Kenya (Nairobi). Use standard Swahili, but point out common Kenyan/Sheng variants when useful.');
  lines.push(`- Current unit: ${s.currentUnit} — ${s.currentUnitTitle}.`);
  lines.push(`- Practice so far: ${Math.round(s.speakMin)} min speaking, ${Math.round(s.listenMin)} min listening.`);
  if (s.weakTags.length) lines.push(`- Weak grammar points (most errors first): ${s.weakTags.map((t) => `${t.tag} (${t.count})`).join(', ')}.`);
  if (s.recentErrors.length) {
    lines.push('- My recent mistakes (recycle these):');
    for (const e of s.recentErrors) lines.push(`  • "${e.said}" → "${e.correct}"${e.tag ? ` [${e.tag}]` : ''}`);
  }
  if (s.struggling.length) lines.push(`- Words I keep forgetting: ${s.struggling.map((c) => `${c.sw} (${c.en})`).join('; ')}.`);
  if (s.recent.length) lines.push(`- Recently learned (reuse naturally): ${s.recent.map((c) => c.sw).join(', ')}.`);
  return lines.join('\n');
}

export async function loadContextSnapshot(database: SafariDB = db): Promise<ContextSnapshot> {
  const profile = await getProfile(database);
  const [cards, errors, progress, days] = await Promise.all([
    database.cards.where('introduced').equals(1).toArray(),
    database.errors.orderBy('at').reverse().limit(200).toArray(),
    database.unitProgress.toArray(),
    database.days.toArray(),
  ]);
  const speakMin = days.reduce((a, d) => a + d.speakMin, 0);
  const listenMin = days.reduce((a, d) => a + d.listenMin, 0);
  const tagCounts = new Map<string, number>();
  for (const e of errors) if (e.tag) tagCounts.set(e.tag, (tagCounts.get(e.tag) ?? 0) + 1);
  const weakTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([tag, count]) => ({ tag, count }));
  const struggling = cards
    .filter((c) => c.lapses > 0 || (c.state === State.Relearning))
    .sort((a, b) => b.lapses - a.lapses || a.stability - b.stability)
    .slice(0, 20);
  const recent = cards.sort((a, b) => (b.last_review ?? b.createdAt) - (a.last_review ?? a.createdAt)).slice(0, 50);
  const band = cefrProgress(statsFrom(cards, progress, speakMin, listenMin)).band;
  const unit = unitById(profile.currentUnit);
  return {
    band,
    currentUnit: profile.currentUnit,
    currentUnitTitle: unit ? `${unit.title} (${unit.grammar.map((g) => g.title).join(', ')})` : '',
    weakTags,
    recentErrors: errors.slice(0, 10),
    struggling,
    recent,
    speakMin,
    listenMin,
  };
}

export function statsFrom(cards: CardRow[], progress: UnitProgressRow[], speakMin: number, listenMin: number) {
  return {
    knownCards: cards.filter(isKnown).length,
    unitsMastered: progress.filter((p) => p.level >= 3).length,
    speakMin,
    listenMin,
  };
}

export async function buildLearnerContext(): Promise<string> {
  return formatLearnerContext(await loadContextSnapshot());
}
