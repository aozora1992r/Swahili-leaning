import { hashStr, seededShuffle } from '../lib/date';
import type { QuestMetric, QuestState, Skill } from '../types';

interface QuestTemplate {
  id: string;
  label: string;
  metric: QuestMetric;
  target: number;
  skill: Skill;
}

const POOL: QuestTemplate[] = [
  { id: 'speak5', label: 'Speak Swahili for 5 minutes', metric: 'speakMin', target: 5, skill: 'speak' },
  { id: 'speak10', label: 'Speak Swahili for 10 minutes', metric: 'speakMin', target: 10, skill: 'speak' },
  { id: 'shadow10', label: 'Shadow 10 sentences', metric: 'shadow', target: 10, skill: 'speak' },
  { id: 'listen8', label: 'Listen to Swahili for 8 minutes', metric: 'listenMin', target: 8, skill: 'listen' },
  { id: 'listen15', label: 'Listen to Swahili for 15 minutes', metric: 'listenMin', target: 15, skill: 'listen' },
  { id: 'review20', label: 'Review 20 cards', metric: 'reviews', target: 20, skill: 'review' },
  { id: 'review40', label: 'Review 40 cards', metric: 'reviews', target: 40, skill: 'review' },
  { id: 'lesson1', label: 'Finish a lesson', metric: 'lessons', target: 1, skill: 'lesson' },
  { id: 'lesson2', label: 'Finish 2 lessons', metric: 'lessons', target: 2, skill: 'lesson' },
  { id: 'xp40', label: 'Earn 40 XP', metric: 'xp', target: 40, skill: 'lesson' },
];

/**
 * Three quests per day, deterministic for the date.
 * The weakest skill (fewest minutes/actions this week) always gets one quest.
 */
export function dailyQuests(date: string, weakest: Skill): QuestState[] {
  const shuffled = seededShuffle(POOL, hashStr(date));
  const first = shuffled.find((q) => q.skill === weakest) ?? shuffled[0];
  const rest = shuffled.filter((q) => q.id !== first.id && q.skill !== first.skill);
  const picked: QuestTemplate[] = [first];
  for (const q of rest) {
    if (picked.length >= 3) break;
    if (!picked.some((p) => p.skill === q.skill)) picked.push(q);
  }
  return picked.map((q) => ({ id: q.id, label: q.label, metric: q.metric, target: q.target, progress: 0 }));
}
