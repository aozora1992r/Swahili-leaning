/** Microphone recording (MediaRecorder works in iOS Safari 14.3+). */
import { pcm16ToWav } from '../ai/gemini';

export interface Recording {
  blob: Blob;
  seconds: number;
}

/*
 * One shared microphone stream, reused between recordings and released after a minute of no use.
 * iOS home-screen apps can refuse repeated getUserMedia calls even after the user allowed the mic,
 * so asking once per session is more reliable than asking on every tap.
 */
let shared: MediaStream | null = null;
let releaseTimer: ReturnType<typeof setTimeout> | undefined;
const IDLE_MS = 60_000;

function live(s: MediaStream | null): s is MediaStream {
  return !!s && s.getAudioTracks().some((t) => t.readyState === 'live');
}

async function acquireStream(): Promise<MediaStream> {
  clearTimeout(releaseTimer);
  if (live(shared)) return shared;
  shared = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  return shared;
}

function scheduleRelease() {
  clearTimeout(releaseTimer);
  releaseTimer = setTimeout(releaseMic, IDLE_MS);
}

/** Turn the microphone off now (e.g. when leaving a screen). */
export function releaseMic() {
  clearTimeout(releaseTimer);
  shared?.getTracks().forEach((t) => t.stop());
  shared = null;
}

export type MicProblem = 'denied' | 'no-mic' | 'busy' | 'other';

/** Turn a getUserMedia / MediaRecorder error into something a learner can act on. */
export function micErrorMessage(e: unknown): { kind: MicProblem; message: string } {
  const name = (e as { name?: string })?.name ?? '';
  if (name === 'NotAllowedError' || name === 'SecurityError')
    return {
      kind: 'denied',
      message: 'The microphone was blocked. Tap “Try again”. If it keeps failing: iPhone Settings → Apps → Safari → Microphone → Allow, then close and reopen the app.',
    };
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return { kind: 'no-mic', message: 'No microphone was found on this device.' };
  if (name === 'NotReadableError' || name === 'AbortError') return { kind: 'busy', message: 'The microphone is busy (a call or another app?). Close it and tap “Try again”.' };
  return { kind: 'other', message: 'Recording could not start. Tap “Try again”.' };
}

export class Recorder {
  private rec: MediaRecorder | null = null;
  private chunks: BlobPart[] = [];
  private stream: MediaStream | null = null;
  private started = 0;

  static supported(): boolean {
    return typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';
  }

  async start(): Promise<void> {
    this.stream = await acquireStream();
    const mime = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find((m) => MediaRecorder.isTypeSupported?.(m));
    this.rec = new MediaRecorder(this.stream, mime ? { mimeType: mime } : undefined);
    this.chunks = [];
    this.rec.ondataavailable = (e) => e.data.size && this.chunks.push(e.data);
    this.rec.start();
    this.started = performance.now();
  }

  stop(): Promise<Recording> {
    return new Promise((resolve, reject) => {
      if (!this.rec) return reject(new Error('Not recording'));
      const rec = this.rec;
      rec.onstop = () => {
        const blob = new Blob(this.chunks, { type: rec.mimeType || 'audio/mp4' });
        this.rec = null;
        scheduleRelease();
        resolve({ blob, seconds: (performance.now() - this.started) / 1000 });
      };
      rec.stop();
    });
  }

  cancel() {
    try {
      this.rec?.stop();
    } catch {
      /* ignore */
    }
    this.rec = null;
    scheduleRelease();
  }
}

/** Convert any recording to 16 kHz mono WAV (a format Gemini accepts everywhere). */
export async function toWav16k(blob: Blob): Promise<Blob> {
  const AC: typeof AudioContext = (window as any).AudioContext || (window as any).webkitAudioContext;
  const ctx = new AC();
  const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
  await ctx.close();
  const rate = 16000;
  const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * rate), rate);
  const src = offline.createBufferSource();
  src.buffer = decoded;
  src.connect(offline.destination);
  src.start();
  const rendered = await offline.startRendering();
  const data = rendered.getChannelData(0);
  const pcm = new Int16Array(data.length);
  for (let i = 0; i < data.length; i++) pcm[i] = Math.max(-1, Math.min(1, data[i])) * 0x7fff;
  return pcm16ToWav(new Uint8Array(pcm.buffer), rate);
}
