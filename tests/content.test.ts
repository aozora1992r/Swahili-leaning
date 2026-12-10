import { describe, expect, it } from 'vitest';
import { UNITS, allVocab } from '../src/content';
import { buildLesson, buildTestOut } from '../src/lesson/builder';

describe('content', () => {
  it('has 14 Track A units mapped to textbook lessons', () => {
    const a = UNITS.filter((u) => u.track === 'A');
    expect(a).toHaveLength(14);
    for (const u of a) expect(u.ref).toMatch(/Textbook/);
  });

  it('every unit has grammar, vocab, sentences, choices and quick items', () => {
    for (const u of UNITS) {
      expect(u.grammar.length, u.id).toBeGreaterThan(0);
      expect(u.vocab.length, u.id).toBeGreaterThanOrEqual(6);
      expect(u.sentences.length, u.id).toBeGreaterThanOrEqual(4);
      expect(u.choices.length, u.id).toBeGreaterThanOrEqual(2);
      expect(u.quick.length, u.id).toBeGreaterThanOrEqual(1);
      for (const c of u.choices) expect(c.options.length, `${u.id} ${c.prompt}`).toBe(4);
      for (const v of u.vocab) expect(v.en, `${u.id} ${v.sw}`).toBeTruthy();
    }
  });

  it('has 350+ unique vocab items', () => {
    expect(allVocab().length).toBeGreaterThanOrEqual(350);
  });

  it('builds lessons for every unit and level with valid answers', () => {
    for (const u of UNITS) {
      for (let lvl = 0; lvl <= 5; lvl++) {
        const l = buildLesson(u, lvl, { seed: 'x' });
        expect(l.exercises.length, `${u.id}/${lvl}`).toBeGreaterThanOrEqual(8);
        for (const e of l.exercises) {
          if (e.kind === 'listen_choose') expect(e.options[e.answer]).toBeDefined();
          if (e.kind === 'listen_fill') expect(e.options[e.answer]).toBeDefined();
          if (e.kind === 'choose') expect(e.item.options[e.item.answer]).toBeDefined();
          if (e.kind === 'build') {
            const need = e.sw.split(/\s+/);
            for (const w of need) expect(e.tiles).toContain(w);
          }
        }
      }
      expect(buildTestOut(u).length).toBeGreaterThanOrEqual(5);
    }
  });
});
