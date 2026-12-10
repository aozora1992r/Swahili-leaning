import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { synthesize } from '../src/ai/gemini';
import { audioKey, purgeLegacyAudio } from '../src/audio/tts';
import { db } from '../src/db/db';

afterEach(() => vi.unstubAllGlobals());

describe('Gemini TTS request', () => {
  it('sends only the Swahili text, with no spoken instruction', async () => {
    let sent: any = null;
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: RequestInit) => {
        sent = JSON.parse(String(init.body));
        return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'audio/L16;rate=24000', data: 'AAAA' } }] } }] }), { status: 200 });
      }),
    );
    await synthesize('k', 'tts-model', 'Habari yako?', 'Kore');
    expect(sent.contents[0].parts[0].text).toBe('Habari yako?');
  });
});

describe('ttsProblem', () => {
  it('explains a missing setup and a used-up free quota', async () => {
    const { ttsProblem } = await import('../src/audio/tts');
    const store: Record<string, string> = {};
    vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => (store[k] = v) });
    expect(ttsProblem({ aiMode: 'handoff', geminiKey: '', geminiTtsModel: '' }).kind).toBe('not-set-up');
    expect(ttsProblem({ aiMode: 'gemini', geminiKey: 'k', geminiTtsModel: 'tts' }).kind).toBe(null);
    store['tts-blocked-until'] = String(Date.now() + 5 * 60000);
    const p = ttsProblem({ aiMode: 'gemini', geminiKey: 'k', geminiTtsModel: 'tts' });
    expect(p.kind).toBe('limit');
    expect(p.message).toMatch(/not your key/);
  });
});

describe('audio cache', () => {
  it('uses versioned keys and purges old clips', async () => {
    expect(audioKey('Habari', 'Kore').startsWith('v2:')).toBe(true);
    const blob = new Blob(['x']);
    await db.audio.bulkPut([
      { key: 'Kore:123:6', blob, at: 0 },
      { key: audioKey('Habari', 'Kore'), blob, at: 0 },
    ]);
    expect(await purgeLegacyAudio()).toBe(1);
    expect(await db.audio.count()).toBe(1);
  });
});
