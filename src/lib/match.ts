/** Answer matching for dictation / typed answers. */

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

export type MatchResult = 'exact' | 'close' | 'wrong';

/** exact = identical after normalising; close = small typo (≤15% edits); otherwise wrong. */
export function matchAnswer(given: string, expected: string): MatchResult {
  const g = normalize(given);
  const e = normalize(expected);
  if (!g) return 'wrong';
  if (g === e) return 'exact';
  const dist = levenshtein(g, e);
  const allowed = Math.max(1, Math.floor(e.length * 0.15));
  return dist <= allowed ? 'close' : 'wrong';
}

/** Word-level diff for feedback: marks which expected words were missed. */
export function wordDiff(given: string, expected: string): { word: string; ok: boolean }[] {
  const g = new Set(normalize(given).split(' '));
  return expected.split(/\s+/).map((w) => ({ word: w, ok: g.has(normalize(w)) }));
}
