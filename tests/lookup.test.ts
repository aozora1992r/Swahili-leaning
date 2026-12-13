import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { lookupLocal } from '../src/content/lookup';

describe('lookupLocal', () => {
  it('finds course vocabulary directly', () => {
    expect(lookupLocal('Tafadhali,')?.meaning).toMatch(/please/);
    expect(lookupLocal('watoto')?.base).toBe('mtoto');
  });
  it('peels verb prefixes', () => {
    const a = lookupLocal('walikula')!;
    expect(a.base).toBe('kula');
    expect(a.note).toMatch(/they/);
    expect(a.note).toMatch(/past/);
    const b = lookupLocal('nilikupenda')!;
    expect(b.base).toBe('kupenda');
    expect(b.note).toMatch(/you/);
    expect(lookupLocal('nitanunua')?.base).toBe('kununua');
    expect(lookupLocal('sipendi')?.base).toBe('kupenda');
    expect(lookupLocal('amefika')?.note).toMatch(/perfect/);
    expect(lookupLocal('nasema')?.base).toBe('kusema');
    expect(lookupLocal('tumeshinda')?.base).toBe('kushinda');
  });
  it('handles locative -ni', () => {
    expect(lookupLocal('nyumbani')).not.toBeNull();
  });
  it('returns null for unknown words', () => {
    expect(lookupLocal('xyzzy')).toBeNull();
  });
});

describe('unknown words', () => {
  it('counts taps and turns a word into a card', async () => {
    const { recordLookup, lookupToCard } = await import('../src/db/actions');
    const { db } = await import('../src/db/db');
    await recordLookup('Walikula', 'Walikula ugali jana.', { meaning: 'eat', base: 'kula' });
    const row = await recordLookup('walikula,', 'Walikula ugali jana.');
    expect(row.count).toBe(2);
    expect(row.meaning).toBe('eat');
    const id = await lookupToCard('walikula');
    const card = await db.cards.get(id!);
    expect(card?.sw).toBe('walikula');
    expect(card?.source).toBe('lookup');
    expect(card?.introduced).toBe(1);
    expect((await db.lookups.get('walikula'))?.cardId).toBe(id);
  });
});
