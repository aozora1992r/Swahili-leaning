import { db, getProfile } from '../db/db';
import { synthesize } from '../ai/gemini';
import { hashStr } from '../lib/date';

/**
 * Audio priority: ① cached Gemini TTS ② generate with Gemini (if key) ③ device voice (sw) ④ none.
 */

let current: HTMLAudioElement | null = null;
const inflight = new Map<string, Promise<Blob | null>>();

/** Bump when the way audio is generated changes, so old clips are regenerated. */
const AUDIO_VERSION = 'v2';

export function audioKey(text: string, voice: string): string {
  return `${AUDIO_VERSION}:${voice}:${hashStr(text.trim().toLowerCase())}:${text.length}`;
}

/** Delete clips from older generation versions (e.g. v1 clips that read the prompt aloud). */
export async function purgeLegacyAudio(): Promise<number> {
  const old = (await db.audio.toCollection().primaryKeys()).filter((k) => !String(k).startsWith(`${AUDIO_VERSION}:`));
  if (old.length) await db.audio.bulkDelete(old);
  return old.length;
}

export function swahiliVoice(): SpeechSynthesisVoice | null {
  if (typeof speechSynthesis === 'undefined') return null;
  const voices = speechSynthesis.getVoices();
  return voices.find((v) => /^sw(-|_|$)/i.test(v.lang)) ?? null;
}

export type AudioSource = 'cache' | 'gemini' | 'device' | 'none';

export async function audioAvailability(): Promise<{ gemini: boolean; device: boolean }> {
  const p = await getProfile();
  return { gemini: p.aiMode === 'gemini' && !!p.geminiKey && !!p.geminiTtsModel, device: !!swahiliVoice() };
}

async function getBlob(text: string, allowGenerate: boolean): Promise<{ blob: Blob | null; source: AudioSource }> {
  const p = await getProfile();
  const key = audioKey(text, p.geminiVoice);
  const cached = await db.audio.get(key);
  if (cached) return { blob: cached.blob, source: 'cache' };
  if (!allowGenerate || p.aiMode !== 'gemini' || !p.geminiKey || !p.geminiTtsModel) return { blob: null, source: 'none' };
  if (!inflight.has(key)) {
    inflight.set(
      key,
      synthesize(p.geminiKey, p.geminiTtsModel, text, p.geminiVoice)
        .then(async (blob) => {
          await db.audio.put({ key, blob, at: Date.now() });
          return blob;
        })
        .catch((e) => {
          console.warn('TTS failed', e);
          return null;
        })
        .finally(() => inflight.delete(key)),
    );
  }
  const blob = await inflight.get(key)!;
  return { blob, source: blob ? 'gemini' : 'none' };
}

export function stopAudio() {
  current?.pause();
  current = null;
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
}

export async function playBlob(blob: Blob, rate = 1): Promise<void> {
  stopAudio();
  const url = URL.createObjectURL(blob);
  const a = new Audio(url);
  a.playbackRate = rate;
  current = a;
  await new Promise<void>((resolve) => {
    a.onended = () => resolve();
    a.onerror = () => resolve();
    a.play().catch(() => resolve());
  });
  URL.revokeObjectURL(url);
}

/** Speak Swahili text. Returns where the audio came from ('none' if nothing could play). */
export async function speak(text: string, opts: { rate?: number } = {}): Promise<AudioSource> {
  const rate = opts.rate ?? 1;
  const { blob, source } = await getBlob(text, true);
  if (blob) {
    await playBlob(blob, rate);
    return source;
  }
  const v = swahiliVoice();
  if (v) {
    stopAudio();
    await new Promise<void>((resolve) => {
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v;
      u.lang = v.lang;
      u.rate = 0.9 * rate;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      speechSynthesis.speak(u);
    });
    return 'device';
  }
  return 'none';
}

/** Warm the cache for upcoming items (fire-and-forget, sequential to respect free-tier limits). */
export async function prefetch(texts: string[]): Promise<void> {
  for (const t of texts) {
    try {
      await getBlob(t, true);
    } catch {
      return;
    }
  }
}
