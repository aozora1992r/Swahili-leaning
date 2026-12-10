import { getProfile } from '../db/db';
import { blobToBase64, generateText, type GMessage } from './gemini';
import { toWav16k } from '../audio/recorder';
import { evaluateSpeechPrompt, evaluateSummaryPrompt, geminiChatSystem } from './prompts';
import type { Scenario } from '../content/scenarios';
import type { Resource } from '../content/immersion';

export async function geminiReady(): Promise<boolean> {
  const p = await getProfile();
  return p.aiMode === 'gemini' && !!p.geminiKey;
}

async function creds() {
  const p = await getProfile();
  if (!p.geminiKey) throw new Error('Add your free Gemini API key in Settings, or use Hand-off mode.');
  return { key: p.geminiKey, model: p.geminiModel || 'gemini-flash-latest' };
}

export function parseJsonLoose<T = any>(text: string): T {
  const t = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  try {
    return JSON.parse(t);
  } catch {
    const s = t.indexOf('{');
    const e = t.lastIndexOf('}');
    if (s >= 0 && e > s) return JSON.parse(t.slice(s, e + 1));
    throw new Error('The AI reply was not valid JSON. Try again.');
  }
}

async function audioPart(blob: Blob) {
  const wav = await toWav16k(blob);
  return { inlineData: { mimeType: 'audio/wav', data: await blobToBase64(wav) } };
}

export async function askText(prompt: string, system?: string): Promise<string> {
  const { key, model } = await creds();
  return generateText(key, model, { system, messages: [{ role: 'user', parts: [{ text: prompt }] }] });
}

export async function askJson<T = any>(prompt: string, system?: string): Promise<T> {
  const { key, model } = await creds();
  const text = await generateText(key, model, { system, json: true, temperature: 0.6, messages: [{ role: 'user', parts: [{ text: prompt }] }] });
  return parseJsonLoose<T>(text);
}

export interface SpeechEval {
  heard: string;
  score: number;
  verdict: string;
  tips: string[];
}

export async function evaluateSpeech(rec: Blob, target: string, meaning: string): Promise<SpeechEval> {
  const { key, model } = await creds();
  const text = await generateText(key, model, {
    json: true,
    temperature: 0.2,
    messages: [{ role: 'user', parts: [{ text: evaluateSpeechPrompt(target, meaning) }, await audioPart(rec)] }],
  });
  const r = parseJsonLoose<SpeechEval>(text);
  return { heard: r.heard ?? '', score: Number(r.score) || 0, verdict: r.verdict ?? '', tips: Array.isArray(r.tips) ? r.tips : [] };
}

export interface ChatTurn {
  heard: string;
  reply_sw: string;
  reply_en: string;
  correction: null | { said: string; correct: string; grammar?: string; note?: string };
  new_words: { sw: string; en: string }[];
  done: boolean;
}

export async function chatTurn(s: Scenario, ctx: string, history: GMessage[], input: { text?: string; audio?: Blob }): Promise<{ turn: ChatTurn; userMsg: GMessage; modelMsg: GMessage }> {
  const { key, model } = await creds();
  const parts: GMessage['parts'] = [];
  if (input.audio) parts.push(await audioPart(input.audio));
  parts.push({ text: input.text ?? '(learner voice message)' });
  const userMsg: GMessage = { role: 'user', parts };
  const text = await generateText(key, model, { system: geminiChatSystem(s, ctx), json: true, messages: [...history, userMsg] });
  const t = parseJsonLoose<ChatTurn>(text);
  const turn: ChatTurn = {
    heard: t.heard ?? input.text ?? '',
    reply_sw: t.reply_sw ?? '',
    reply_en: t.reply_en ?? '',
    correction: t.correction && t.correction.correct ? t.correction : null,
    new_words: Array.isArray(t.new_words) ? t.new_words.filter((w) => w?.sw && w?.en) : [],
    done: !!t.done,
  };
  // Keep history light: store the transcript instead of the audio for later turns.
  const lightUser: GMessage = { role: 'user', parts: [{ text: turn.heard || input.text || '' }] };
  return { turn, userMsg: lightUser, modelMsg: { role: 'model', parts: [{ text }] } };
}

export interface SummaryEval {
  heard: string;
  corrected: string;
  score: number;
  fixes: { said: string; correct: string; grammar?: string; note?: string }[];
  questions: string[];
  new_words: { sw: string; en: string }[];
}

export async function evaluateSummary(r: Resource, input: { audio?: Blob; text?: string }): Promise<SummaryEval> {
  const { key, model } = await creds();
  const parts: GMessage['parts'] = [{ text: evaluateSummaryPrompt(r) }];
  if (input.audio) parts.push(await audioPart(input.audio));
  if (input.text) parts.push({ text: `Learner's written summary: ${input.text}` });
  const text = await generateText(key, model, { json: true, temperature: 0.3, messages: [{ role: 'user', parts }] });
  const e = parseJsonLoose<SummaryEval>(text);
  return {
    heard: e.heard ?? input.text ?? '',
    corrected: e.corrected ?? '',
    score: Number(e.score) || 0,
    fixes: Array.isArray(e.fixes) ? e.fixes.filter((f) => f?.said && f?.correct) : [],
    questions: Array.isArray(e.questions) ? e.questions : [],
    new_words: Array.isArray(e.new_words) ? e.new_words.filter((w) => w?.sw && w?.en) : [],
  };
}
