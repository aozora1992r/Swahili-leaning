import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ICONS } from '../src/components/Icon';
import { UNITS } from '../src/content';
import { SCENARIOS } from '../src/content/scenarios';
import { BADGES } from '../src/game/badges';

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.tsx') ? [p] : [];
  });
}

describe('icons', () => {
  it('content and badges only use known icon names', () => {
    for (const u of UNITS) expect(ICONS, u.id).toHaveProperty(u.icon);
    for (const s of SCENARIOS) expect(ICONS, s.id).toHaveProperty(s.icon);
    for (const b of BADGES) expect(ICONS, b.id).toHaveProperty(b.icon);
  });
  it('literal icon names in components exist', () => {
    const names = new Set<string>();
    for (const f of walk('src')) {
      const s = readFileSync(f, 'utf8');
      for (const m of s.matchAll(/(?:name|icon)="([a-zA-Z]+)"/g)) names.add(m[1]);
      for (const m of s.matchAll(/icon: '([a-zA-Z]+)'/g)) names.add(m[1]);
      for (const m of s.matchAll(/'(dumbbell|trophy|party|inbox|gift|check)'/g)) names.add(m[1]);
    }
    for (const n of names) expect(ICONS, n).toHaveProperty(n);
  });
  it('source has no emoji', () => {
    const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2705}\u{274C}\u{23E9}\u{23F1}-\u{23F3}\u{FE0F}]/u;
    const files = [...walk('src')];
    for (const f of files) expect(emoji.test(readFileSync(f, 'utf8')), f).toBe(false);
  });
});

describe('branding', () => {
  it('source contains no textbook publisher name', () => {
    const files = (function w(d: string): string[] {
      return readdirSync(d).flatMap((f) => {
        const p = join(d, f);
        return statSync(p).isDirectory() ? w(p) : /\.(ts|tsx)$/.test(p) ? [p] : [];
      });
    })('src');
    for (const f of files) expect(/ji[c]a/i.test(readFileSync(f, 'utf8')), f).toBe(false);
  });
});
