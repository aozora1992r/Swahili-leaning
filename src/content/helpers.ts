import type { ChoiceItem, GrammarNote, QuickItem, Sentence, Track, Unit, VocabItem } from '../types';

/**
 * Compact authoring helpers. All learning content in this app is ORIGINAL;
 * JICA textbook references point to where the topic is covered, without copying text.
 *
 * Line formats (one item per line, fields separated by " | "):
 *   V: sw | en | exampleSw | exampleEn | nounClass | note
 *   S: sw | en | grammarTag
 *   C: prompt | correct ; wrong ; wrong ; wrong | explanation | grammarTag   (first option is correct; shuffled at runtime)
 *   Q: questionSw | questionEn | sampleAnswerSw | sampleAnswerEn
 */

function lines(src: string): string[][] {
  return src
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => l.split('|').map((f) => f.trim()));
}

export function vid(sw: string): string {
  return (
    'v:' +
    sw
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .trim()
      .replace(/\s+/g, '-')
  );
}

export function V(src: TemplateStringsArray | string): VocabItem[] {
  const text = typeof src === 'string' ? src : src.join('');
  return lines(text).map(([sw, en, exSw, exEn, nc, note]) => ({
    id: vid(sw),
    sw,
    en,
    exSw: exSw || undefined,
    exEn: exEn || undefined,
    nc: nc || undefined,
    note: note || undefined,
  }));
}

export function S(src: TemplateStringsArray | string): Sentence[] {
  const text = typeof src === 'string' ? src : src.join('');
  return lines(text).map(([sw, en, tag]) => ({ sw, en, tag: tag || 'general' }));
}

export function C(src: TemplateStringsArray | string): ChoiceItem[] {
  const text = typeof src === 'string' ? src : src.join('');
  return lines(text).map(([prompt, opts, explain, tag]) => ({
    prompt,
    options: opts.split(';').map((o) => o.trim()),
    answer: 0,
    explain: explain || '',
    tag: tag || 'general',
  }));
}

export function Q(src: TemplateStringsArray | string): QuickItem[] {
  const text = typeof src === 'string' ? src : src.join('');
  return lines(text).map(([qSw, qEn, sampleSw, sampleEn]) => ({ qSw, qEn, sampleSw, sampleEn }));
}

export function unit(u: {
  id: string;
  track: Track;
  num: number;
  title: string;
  titleSw: string;
  scene: string;
  emoji: string;
  jica: string;
  grammar: GrammarNote[];
  vocab: VocabItem[];
  sentences: Sentence[];
  choices: ChoiceItem[];
  quick: QuickItem[];
}): Unit {
  return u;
}
