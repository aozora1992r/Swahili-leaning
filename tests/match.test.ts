import { describe, expect, it } from 'vitest';
import { matchAnswer, wordDiff } from '../src/lib/match';

describe('matchAnswer', () => {
  it('ignores case and punctuation', () => {
    expect(matchAnswer('ninasoma kiswahili kila siku', 'Ninasoma Kiswahili kila siku.')).toBe('exact');
  });
  it('accepts a small typo as close', () => {
    expect(matchAnswer('Ninasoma Kiswahli kila siku', 'Ninasoma Kiswahili kila siku.')).toBe('close');
  });
  it('rejects a wrong tense', () => {
    expect(matchAnswer('Nilisoma', 'Ninasoma Kiswahili kila siku.')).toBe('wrong');
  });
  it('rejects empty', () => {
    expect(matchAnswer('  ', 'Sawa')).toBe('wrong');
  });
  it('wordDiff marks missing words', () => {
    const d = wordDiff('nina watoto', 'Nina watoto wawili.');
    expect(d.map((x) => x.ok)).toEqual([true, true, false]);
  });
});
