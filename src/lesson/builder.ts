import { hashStr, seededShuffle } from '../lib/date';
import type { ChoiceItem, ErrorRow, Exercise, Sentence, Unit, VocabItem } from '../types';

export interface BuiltLesson {
  unitId: string;
  level: number;
  newVocab: VocabItem[];
  exercises: Exercise[];
}

const PER_LEVEL = 8;

/** Which vocab a given level introduces (levels 0–2 introduce, 3+ consolidate). */
export function vocabForLevel(unit: Unit, level: number): VocabItem[] {
  const start = Math.min(level, 3) * PER_LEVEL;
  const slice = unit.vocab.slice(start, start + PER_LEVEL);
  return slice.length ? slice : unit.vocab.slice(0, PER_LEVEL);
}

function shuffleChoice(item: ChoiceItem, seed: number): ChoiceItem {
  const idx = seededShuffle(item.options.map((_, i) => i), seed);
  return { ...item, options: idx.map((i) => item.options[i]), answer: idx.indexOf(item.answer) };
}

function words(s: string): string[] {
  return s.split(/\s+/).filter(Boolean);
}

function stripPunct(w: string): string {
  return w.replace(/[.,!?;:"“”]/g, '');
}

function makeBuild(s: Sentence, pool: Sentence[], seed: number): Exercise {
  const ws = words(s.sw);
  const others = pool.filter((p) => p.sw !== s.sw).flatMap((p) => words(p.sw));
  const extras = seededShuffle(others.filter((w) => !ws.map(stripPunct).includes(stripPunct(w))), seed).slice(0, 2);
  return { kind: 'build', sw: s.sw, en: s.en, tiles: seededShuffle([...ws, ...extras], seed + 1), tag: s.tag };
}

function makeFill(s: Sentence, pool: Sentence[], seed: number): Exercise | null {
  const ws = words(s.sw);
  // Blank the longest "content" word (often the verb that carries the grammar).
  const candidates = ws.map((w, i) => ({ w: stripPunct(w), i })).filter((x) => x.w.length >= 4);
  if (!candidates.length) return null;
  const pick = [...candidates].sort((a, b) => b.w.length - a.w.length)[seed % Math.min(2, candidates.length)];
  const distract = seededShuffle(
    [...new Set(pool.flatMap((p) => words(p.sw).map(stripPunct)).filter((w) => w.length >= 4 && w.toLowerCase() !== pick.w.toLowerCase()))],
    seed,
  ).slice(0, 3);
  if (distract.length < 3) return null;
  const options = seededShuffle([pick.w, ...distract], seed + 7);
  return { kind: 'listen_fill', sw: s.sw, en: s.en, blankIndex: pick.i, options, answer: options.indexOf(pick.w), tag: s.tag };
}

function makeListenChoose(v: VocabItem, pool: VocabItem[], seed: number): Exercise {
  const wrong = seededShuffle(pool.filter((p) => p.id !== v.id && p.en !== v.en), seed).slice(0, 3).map((p) => p.en);
  const options = seededShuffle([v.en, ...wrong], seed + 3);
  return { kind: 'listen_choose', sw: v.sw, options, answer: options.indexOf(v.en), cardId: v.id };
}

/**
 * Build one ~8-minute lesson. Listening & speaking first; reading only to check.
 * Recent errors (any unit) are recycled as "say it right" items.
 */
export function buildLesson(unit: Unit, level: number, opts: { errors?: ErrorRow[]; seed?: string } = {}): BuiltLesson {
  const seed = hashStr(`${unit.id}:${level}:${opts.seed ?? ''}`);
  const fresh = vocabForLevel(unit, level);
  const consolidate = level >= 3;
  const pool = unit.vocab;
  const ex: Exercise[] = [];

  // 1. Meet the new phrases (listen + repeat). Consolidation levels skip intros.
  if (!consolidate) for (const v of fresh) ex.push({ kind: 'intro', vocab: v });

  // 2. Recognise by ear.
  const target = consolidate ? seededShuffle(pool, seed).slice(0, 6) : fresh;
  for (const v of seededShuffle(target, seed).slice(0, 3)) ex.push(makeListenChoose(v, pool, seed + ex.length));

  // 3. Grammar choices (concord / tense) — shuffled.
  const choices = seededShuffle(unit.choices, seed + 11).slice(0, consolidate ? 3 : 2);
  for (const c of choices) ex.push({ kind: 'choose', item: shuffleChoice(c, seed + ex.length) });

  // 4. Sentence work by ear: fill, build, dictation.
  const sents = seededShuffle(unit.sentences, seed + 5);
  const fill = sents[0] && makeFill(sents[0], unit.sentences, seed);
  if (fill) ex.push(fill);
  if (sents[1]) ex.push(makeBuild(sents[1], unit.sentences, seed));
  if (consolidate && sents[2]) ex.push(makeBuild(sents[2], unit.sentences, seed + 2));
  const shortest = [...sents.slice(2)].sort((a, b) => a.sw.length - b.sw.length)[0];
  if (shortest) ex.push({ kind: 'dictation', sw: shortest.sw, en: shortest.en, tag: shortest.tag });

  // 5. Speak: produce phrases from English.
  for (const v of seededShuffle(target, seed + 9).slice(0, consolidate ? 3 : 2)) ex.push({ kind: 'say', en: v.en, sw: v.sw, cardId: v.id });
  if (sents[3]) ex.push({ kind: 'say', en: sents[3].en, sw: sents[3].sw, tag: sents[3].tag });

  // 6. Recycle recent errors.
  for (const e of (opts.errors ?? []).slice(0, 2)) {
    ex.push({ kind: 'say', en: `Say it correctly: “${e.said}”${e.note ? ` — ${e.note}` : ''}`, sw: e.correct, tag: e.tag, errorId: e.id });
  }

  // 7. Quick response (fluency) at the end.
  const q = unit.quick[(seed >>> 3) % Math.max(1, unit.quick.length)];
  if (q) ex.push({ kind: 'quick', item: q });

  return { unitId: unit.id, level, newVocab: consolidate ? [] : fresh, exercises: ex };
}

/** Test-out: a harder mixed check over the whole unit. Pass ≥ 80% to skip it. */
export function buildTestOut(unit: Unit, seed = 'testout'): Exercise[] {
  const s = hashStr(unit.id + seed);
  const ex: Exercise[] = [];
  for (const c of unit.choices) ex.push({ kind: 'choose', item: shuffleChoice(c, s + ex.length) });
  for (const v of seededShuffle(unit.vocab, s).slice(0, 4)) ex.push(makeListenChoose(v, unit.vocab, s + ex.length));
  for (const st of seededShuffle(unit.sentences, s).slice(0, 3)) {
    const f = makeFill(st, unit.sentences, s + ex.length);
    if (f) ex.push(f);
  }
  return seededShuffle(ex, s);
}

export function isScored(e: Exercise): boolean {
  return e.kind !== 'intro';
}
