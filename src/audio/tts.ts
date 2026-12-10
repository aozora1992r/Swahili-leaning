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

/* ───── Why Gemini voice is (not) available — shown to the learner instead of a vague hint ───── */

const BLOCK_KEY = 'tts-blocked-until';
let lastError = '';

export type TtsProblem = 'not-set-up' | 'limit' | 'error' | null;

export function ttsProblem(p?: { aiMode: string; geminiKey: string; geminiTtsModel: string }): { kind: TtsProblem; message: string } {
  if (p && (p.aiMode !== 'gemini' || !p.geminiKey || !p.geminiTtsModel)) {
    return { kind: 'not-set-up', message: p.aiMode === 'gemini' && p.geminiKey ? 'No Gemini voice model found — open Settings → Connect again.' : 'No Swahili voice yet — add Gemini audio in Settings.' };
  }
  const until = Number(localStorage.getItem(BLOCK_KEY) || 0);
  if (until > Date.now()) {
    const mins = Math.ceil((until - Date.now()) / 60000);
    return { kind: 'limit', message: `Gemini’s free voice limit is used up for now (not your key). Saved clips still play; new ones in ~${mins} min.` };
  }
  if (lastError) return { kind: 'error', message: `Gemini voice failed: ${lastError}` };
  return { kind: null, message: '' };
}

function blockTts(minutes: number) {
  localStorage.setItem(BLOCK_KEY, String(Date.now() + minutes * 60000));
}

async function getBlob(text: string, allowGenerate: boolean): Promise<{ blob: Blob | null; source: AudioSource }> {
  const p = await getProfile();
  const key = audioKey(text, p.geminiVoice);
  const cached = await db.audio.get(key);
  if (cached) return { blob: cached.blob, source: 'cache' };
  if (!allowGenerate || p.aiMode !== 'gemini' || !p.geminiKey || !p.geminiTtsModel) return { blob: null, source: 'none' };
  if (ttsProblem().kind === 'limit') return { blob: null, source: 'none' };
  if (!inflight.has(key)) {
    inflight.set(
      key,
      synthesize(p.geminiKey, p.geminiTtsModel, text, p.geminiVoice)
        .then(async (blob) => {
          lastError = '';
          await db.audio.put({ key, blob, at: Date.now() });
          return blob;
        })
        .catch((e: { status?: number; message?: string }) => {
          console.warn('TTS failed', e);
          // 429 = free-tier quota. Pause generation instead of hammering the API.
          if (e?.status === 429) blockTts(30);
          else lastError = (e?.message ?? 'unknown error').slice(0, 140);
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
