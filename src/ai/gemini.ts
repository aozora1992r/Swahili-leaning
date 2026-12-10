/**
 * Minimal Gemini REST client (browser → Google directly; the key stays on this device).
 * Model names change often, so we can auto-detect available models.
 */

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

export type GPart = { text: string } | { inlineData: { mimeType: string; data: string } };
export interface GMessage {
  role: 'user' | 'model';
  parts: GPart[];
}

export class GeminiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
  }
}

async function post(path: string, key: string, body: unknown, signal?: AbortSignal): Promise<any> {
  const res = await fetch(`${BASE}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
    signal,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = json?.error?.message || res.statusText || 'Request failed';
    if (res.status === 429) throw new GeminiError('Free-tier limit reached for now. Wait a minute (or until tomorrow) and try again, or use Hand-off mode.', 429);
    throw new GeminiError(msg, res.status);
  }
  return json;
}

export interface DetectedModels {
  text: string[];
  tts: string[];
}

export async function listModels(key: string): Promise<DetectedModels> {
  const res = await fetch(`${BASE}/models?pageSize=200`, { headers: { 'x-goog-api-key': key } });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new GeminiError(json?.error?.message || 'Could not list models — check the API key.', res.status);
  const models: { name: string; supportedGenerationMethods?: string[] }[] = json.models ?? [];
  const gen = models.filter((m) => m.supportedGenerationMethods?.includes('generateContent')).map((m) => m.name.replace(/^models\//, ''));
  const tts = gen.filter((n) => /tts/i.test(n));
  const text = gen.filter((n) => /gemini/i.test(n) && !/tts|image|live|embed|audio|veo|imagen|robotics|computer/i.test(n));
  return { text, tts };
}

/** Prefer a cheap, current "flash" text model; prefer a "flash" / "lite" TTS model. */
export function pickModels(d: DetectedModels): { text: string; tts: string } {
  const rank = (n: string) => {
    let s = 0;
    if (/flash/.test(n)) s += 10;
    if (/latest/.test(n)) s += 5;
    if (/lite/.test(n)) s -= 1;
    if (/preview|exp/.test(n)) s -= 3;
    const v = n.match(/(\d+)\.(\d+)/);
    if (v) s += parseFloat(`${v[1]}.${v[2]}`);
    return s;
  };
  const text = [...d.text].sort((a, b) => rank(b) - rank(a))[0] ?? 'gemini-flash-latest';
  const ttsRank = (n: string) => rank(n) + (/lite/.test(n) ? 2 : 0) + (/pro/.test(n) ? -5 : 0);
  const tts = [...d.tts].sort((a, b) => ttsRank(b) - ttsRank(a))[0] ?? '';
  return { text, tts };
}

export async function generateText(
  key: string,
  model: string,
  opts: { system?: string; messages: GMessage[]; json?: boolean; temperature?: number; signal?: AbortSignal },
): Promise<string> {
  const body: Record<string, unknown> = {
    contents: opts.messages,
    generationConfig: {
      temperature: opts.temperature ?? 0.7,
      ...(opts.json ? { responseMimeType: 'application/json' } : {}),
    },
  };
  if (opts.system) body.systemInstruction = { parts: [{ text: opts.system }] };
  const json = await post(`models/${encodeURIComponent(model)}:generateContent`, key, body, opts.signal);
  const parts: { text?: string }[] = json?.candidates?.[0]?.content?.parts ?? [];
  const text = parts.map((p) => p.text ?? '').join('');
  if (!text) {
    const reason = json?.candidates?.[0]?.finishReason || json?.promptFeedback?.blockReason;
    throw new GeminiError(`Empty response${reason ? ` (${reason})` : ''}.`);
  }
  return text;
}

/**
 * Text-to-speech → WAV Blob.
 * Only the Swahili text itself is sent: TTS models may read any instruction aloud.
 * Speed is handled on playback (slow button).
 */
export async function synthesize(key: string, model: string, text: string, voice = 'Kore'): Promise<Blob> {
  const body = {
    contents: [{ role: 'user', parts: [{ text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
    },
  };
  const json = await post(`models/${encodeURIComponent(model)}:generateContent`, key, body);
  const part = (json?.candidates?.[0]?.content?.parts ?? []).find((p: any) => p.inlineData?.data);
  if (!part) throw new GeminiError('No audio returned by the TTS model.');
  const mime: string = part.inlineData.mimeType || '';
  const bytes = base64ToBytes(part.inlineData.data);
  if (/wav/.test(mime)) return new Blob([bytes as BlobPart], { type: 'audio/wav' });
  const rate = parseInt(mime.match(/rate=(\d+)/)?.[1] ?? '24000', 10);
  return pcm16ToWav(bytes, rate);
}

export function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function blobToBase64(blob: Blob): Promise<string> {
  const buf = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  const chunk = 0x8000;
  for (let i = 0; i < buf.length; i += chunk) bin += String.fromCharCode(...buf.subarray(i, i + chunk));
  return btoa(bin);
}

export function pcm16ToWav(pcm: Uint8Array, sampleRate: number, channels = 1): Blob {
  const header = new ArrayBuffer(44);
  const v = new DataView(header);
  const write = (o: number, s: string) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  write(0, 'RIFF');
  v.setUint32(4, 36 + pcm.length, true);
  write(8, 'WAVE');
  write(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, channels, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, sampleRate * channels * 2, true);
  v.setUint16(32, channels * 2, true);
  v.setUint16(34, 16, true);
  write(36, 'data');
  v.setUint32(40, pcm.length, true);
  return new Blob([header, pcm as BlobPart], { type: 'audio/wav' });
}
