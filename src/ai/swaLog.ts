/**
 * swa-log: the JSON block every AI session ends with, so results flow back into the app.
 * Parsing is tolerant: accepts ```swa-log```, ```json``` fences, or a bare JSON object.
 */

export interface SwaVocab {
  sw: string;
  en: string;
  example_sw?: string;
  example_en?: string;
  noun_class?: string;
}

export interface SwaError {
  said: string;
  correct: string;
  grammar?: string;
  note?: string;
}

export interface SwaLog {
  activity: 'conversation' | 'lesson' | 'immersion' | 'grammar' | 'flashcards' | 'other';
  scenario?: string;
  minutes?: number;
  listen_minutes?: number;
  new_vocab: SwaVocab[];
  errors: SwaError[];
  grammar_practiced: string[];
  score?: number;
  summary?: string;
}

export type ParseResult = { ok: true; log: SwaLog; warnings: string[] } | { ok: false; error: string };

const ACTIVITIES = ['conversation', 'lesson', 'immersion', 'grammar', 'flashcards', 'other'] as const;

function extractJson(text: string): string | null {
  const fence = /```\s*(swa-log|json)?\s*\n([\s\S]*?)```/gi;
  let m: RegExpExecArray | null;
  const blocks: { lang: string; body: string }[] = [];
  while ((m = fence.exec(text))) blocks.push({ lang: (m[1] || '').toLowerCase(), body: m[2] });
  const tagged = blocks.find((b) => b.lang === 'swa-log');
  if (tagged) return tagged.body;
  const anyJson = blocks.find((b) => b.body.trim().startsWith('{'));
  if (anyJson) return anyJson.body;
  // Bare object: take from the first "{" to the matching last "}".
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start >= 0 && end > start) return text.slice(start, end + 1);
  return null;
}

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '';
}

export function parseSwaLog(text: string): ParseResult {
  const raw = extractJson(text);
  if (!raw) return { ok: false, error: 'No swa-log JSON block found. Copy the whole block that starts with ```swa-log.' };
  let data: Record<string, unknown>;
  try {
    // Tolerate smart quotes and trailing commas that chat apps sometimes introduce.
    const cleaned = raw
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/,\s*([}\]])/g, '$1');
    data = JSON.parse(cleaned);
  } catch (e) {
    return { ok: false, error: `The JSON could not be read (${(e as Error).message}).` };
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { ok: false, error: 'swa-log must be a JSON object.' };

  const warnings: string[] = [];
  const activity = (ACTIVITIES as readonly string[]).includes(str(data.activity)) ? (str(data.activity) as SwaLog['activity']) : 'other';
  if (activity === 'other' && data.activity) warnings.push(`Unknown activity "${str(data.activity)}" — saved as "other".`);

  const vocabIn = Array.isArray(data.new_vocab) ? data.new_vocab : [];
  const new_vocab: SwaVocab[] = [];
  for (const v of vocabIn) {
    if (!v || typeof v !== 'object') continue;
    const o = v as Record<string, unknown>;
    const sw = str(o.sw);
    const en = str(o.en);
    if (!sw || !en) {
      warnings.push('Skipped a vocab item without "sw" and "en".');
      continue;
    }
    new_vocab.push({ sw, en, example_sw: str(o.example_sw) || undefined, example_en: str(o.example_en) || undefined, noun_class: str(o.noun_class) || undefined });
  }

  const errIn = Array.isArray(data.errors) ? data.errors : [];
  const errors: SwaError[] = [];
  for (const v of errIn) {
    if (!v || typeof v !== 'object') continue;
    const o = v as Record<string, unknown>;
    const said = str(o.said);
    const correct = str(o.correct);
    if (!said || !correct) continue;
    errors.push({ said, correct, grammar: str(o.grammar) || undefined, note: str(o.note) || undefined });
  }

  const grammar_practiced = Array.isArray(data.grammar_practiced) ? data.grammar_practiced.map(str).filter(Boolean) : [];

  const num = (v: unknown, min: number, max: number): number | undefined => {
    const n = typeof v === 'number' ? v : typeof v === 'string' ? parseFloat(v) : NaN;
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : undefined;
  };

  return {
    ok: true,
    warnings,
    log: {
      activity,
      scenario: str(data.scenario) || undefined,
      minutes: num(data.minutes, 0, 180),
      listen_minutes: num(data.listen_minutes, 0, 300),
      new_vocab: new_vocab.slice(0, 100),
      errors: errors.slice(0, 50),
      grammar_practiced,
      score: num(data.score, 0, 10),
      summary: str(data.summary) || undefined,
    },
  };
}

export const SWA_LOG_INSTRUCTIONS = `When the session ends (or when I write "END"), output ONE fenced code block with the language tag swa-log and valid JSON, exactly in this shape (no comments):
\`\`\`swa-log
{"activity":"<conversation|lesson|immersion|grammar|flashcards>","scenario":"<id or empty>","minutes":<number>,
 "new_vocab":[{"sw":"...","en":"...","example_sw":"...","example_en":"...","noun_class":"<e.g. N-N or empty>"}],
 "errors":[{"said":"<what I said>","correct":"<corrected Swahili>","grammar":"<short tag e.g. past-li, concord-ki-vi, subjunctive>","note":"<one-line English explanation>"}],
 "grammar_practiced":["<tags>"],"score":<0-10>,"summary":"<one sentence in English>"}
\`\`\`
Include every useful new word/phrase I met (max 20) and every real error I made (max 15).`;
