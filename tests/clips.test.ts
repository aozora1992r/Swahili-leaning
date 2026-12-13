import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { clipId, lessonTexts, normalizeClip } from '../src/audio/clips';
import { getBlob, resetStaticClips } from '../src/audio/tts';
import { updateProfile } from '../src/db/db';
import videos from '../src/content/videos.json';
import { RESOURCES } from '../src/content/immersion';

afterEach(() => {
  vi.unstubAllGlobals();
  resetStaticClips();
});

describe('clip ids', () => {
  it('are stable and ignore case/spacing', () => {
    expect(clipId('Habari  yako?')).toBe(clipId('habari yako?'));
    expect(clipId('Habari yako?')).not.toBe(clipId('Habari yako'));
    expect(clipId('Habari')).toMatch(/^[a-z0-9]+$/);
    expect(normalizeClip(' Twende… ')).toBe('twende');
  });
  it('cover the course with no collisions', () => {
    const texts = lessonTexts();
    expect(texts.length).toBeGreaterThan(500);
    expect(new Set(texts.map(clipId)).size).toBe(texts.length);
  });
});

describe('audio priority', () => {
  it('plays the pre-generated clip without calling Gemini', async () => {
    await updateProfile({ aiMode: 'gemini', geminiKey: 'k', geminiTtsModel: 'tts' });
    const id = clipId('Habari yako?');
    const calls: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        calls.push(String(url));
        if (String(url).endsWith('manifest.json')) return new Response(JSON.stringify({ ids: [id] }));
        if (String(url).endsWith(`${id}.m4a`)) return new Response(new Blob(['aac']));
        return new Response('{}', { status: 500 });
      }),
    );
    const r = await getBlob('Habari yako?', true);
    expect(r.source).toBe('library');
    expect(calls.some((u) => u.includes('generativelanguage'))).toBe(false);
  });
  it('falls back to Gemini when no clip exists', async () => {
    await updateProfile({ aiMode: 'gemini', geminiKey: 'k', geminiTtsModel: 'tts' });
    const store: Record<string, string> = {};
    vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => (store[k] = v) });
    const calls: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        calls.push(String(url));
        if (String(url).endsWith('manifest.json')) return new Response(JSON.stringify({ ids: [] }));
        return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'audio/L16;rate=24000', data: 'AAAA' } }] } }] }));
      }),
    );
    const r = await getBlob('Sentensi mpya kabisa', true);
    expect(r.source).toBe('gemini');
    expect(calls.some((u) => u.includes('generativelanguage'))).toBe(true);
  });
});

describe('stamp rally videos', () => {
  it('has real-looking, unique YouTube ids', () => {
    const all = Object.values(videos as Record<string, { videos: { id: string }[] }>).flatMap((p) => p.videos.map((v) => v.id));
    expect(all.length).toBeGreaterThan(40);
    for (const id of all) expect(id).toMatch(/^[\w-]{11}$/);
    expect(new Set(all).size).toBe(all.length);
  });
  it('links YouTube sources to playlists, never to search pages', () => {
    for (const r of RESOURCES) expect(r.url).not.toMatch(/results\?search_query/);
    expect(RESOURCES.find((r) => r.id === 'easy-swahili')?.videos?.length).toBe(6);
  });
});
