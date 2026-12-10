import { A1, A2 } from './units/trackA1';
import { A3, A4 } from './units/trackA2';
import { A5, A6, A7, A8 } from './units/trackA3';
import { A9, A10, A11 } from './units/trackA4';
import { A12, A13, A14 } from './units/trackA5';
import { B1, B2, B3, C1, C2, C3 } from './units/trackBC';
import type { Unit, VocabItem } from '../types';

export const UNITS: Unit[] = [A1, A2, A3, A4, A5, A6, A7, A8, A9, A10, A11, A12, A13, A14, B1, B2, B3, C1, C2, C3];

export const TRACKS = [
  { id: 'A', title: 'Track A · Refresh (A2)', desc: 'Re-activate the grammar you’ve already studied by ear and mouth, in Kenyan situations.' },
  { id: 'B', title: 'Track B · Natural Kenya (B1)', desc: 'Longer sentences, storytelling, street Swahili.' },
  { id: 'C', title: 'Track C · News & formal (B2)', desc: 'Understand radio/TV news and formal speech.' },
] as const;

export function unitById(id: string): Unit | undefined {
  return UNITS.find((u) => u.id === id);
}

export function nextUnit(id: string): Unit | undefined {
  const i = UNITS.findIndex((u) => u.id === id);
  return i >= 0 ? UNITS[i + 1] : undefined;
}

export function allVocab(): (VocabItem & { unitId: string })[] {
  const seen = new Set<string>();
  const out: (VocabItem & { unitId: string })[] = [];
  for (const u of UNITS) {
    for (const v of u.vocab) {
      if (seen.has(v.id)) continue;
      seen.add(v.id);
      out.push({ ...v, unitId: u.id });
    }
  }
  return out;
}

/** All grammar tags with their human title (for error tagging + context). */
export function grammarTags(): { tag: string; title: string; unitId: string }[] {
  return UNITS.flatMap((u) => u.grammar.map((g) => ({ tag: g.tag, title: g.title, unitId: u.id })));
}
