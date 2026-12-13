import { UNITS } from '../content';
import { SCENARIOS } from '../content/scenarios';
import { hashStr } from '../lib/date';

/**
 * Pre-generated lesson audio. Every fixed Swahili text in the course is turned into a
 * small audio file in the cloud (GitHub Actions, see scripts/gen_audio.py) and served
 * as ./audio/<clipId>.m4a, so lessons need no API calls at all.
 */

/** Same text → same clip, regardless of spacing or case. */
export function normalizeClip(text: string): string {
  return text.replace(/…/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}

export function clipId(text: string): string {
  const n = normalizeClip(text);
  const rev = n.split('').reverse().join('');
  return `${hashStr(n).toString(36)}${hashStr(rev).toString(36)}${n.length.toString(36)}`;
}

/** The speakable part of a grammar-table cell, e.g. "ni-li-kula (I ate) / …" → "ni-li-kula". */
export function tableForm(cell: string): string {
  return cell.split('/')[0].split('→')[0].replace(/\(.*\)/, '').trim();
}

/** Heuristic used by grammar choices: is this answer English (no Swahili audio)? */
export function looksEnglish(text: string): boolean {
  return /\b(the|is|are|a|an|or|of|to|pm|am|you|it|and|has|have|been|here|there|according|because|small|money|town|house|car|drought|inflation|injured|unreachable|chemist)\b|\d/i.test(text);
}

/** Every fixed Swahili text the app can play aloud (lessons, review cards, grammar, scenarios). */
export function lessonTexts(): string[] {
  const out = new Map<string, string>();
  const add = (t?: string) => {
    if (!t) return;
    const n = normalizeClip(t);
    if (n && /[a-z]/.test(n) && !out.has(n)) out.set(n, t.replace(/…/g, '').trim());
  };
  for (const u of UNITS) {
    for (const v of u.vocab) {
      add(v.sw);
      add(v.exSw);
    }
    for (const s of u.sentences) add(s.sw);
    for (const g of u.grammar) {
      for (const e of g.examples) add(e.sw);
      for (const [a] of g.table ?? []) add(tableForm(a));
    }
    for (const c of u.choices) {
      add(c.audio);
      const right = c.options[c.answer];
      if (right && !looksEnglish(right)) add(right);
    }
    for (const q of u.quick) {
      add(q.qSw);
      add(q.sampleSw);
    }
  }
  for (const s of SCENARIOS) {
    add(s.opener.sw);
    for (const p of s.phrases) add(p);
  }
  return [...out.values()];
}
