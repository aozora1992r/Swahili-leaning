import { describe, expect, it } from 'vitest';
import { handoffUrl } from '../src/ai/handoff';
import { micErrorMessage } from '../src/audio/recorder';

describe('handoffUrl', () => {
  it('pre-fills ChatGPT and Claude with short prompts', () => {
    const r = handoffUrl('chatgpt', 'Habari? Let us practise.');
    expect(r.prefilled).toBe(true);
    expect(r.url).toBe('https://chatgpt.com/?q=Habari%3F%20Let%20us%20practise.');
    expect(handoffUrl('claude', 'x').url.startsWith('https://claude.ai/new?q=')).toBe(true);
  });
  it('does not put very long prompts in the URL', () => {
    const r = handoffUrl('chatgpt', 'a'.repeat(7000));
    expect(r.prefilled).toBe(false);
    expect(r.url).toBe('https://chatgpt.com/?q=');
  });
  it('never pre-fills Gemini (no URL parameter support)', () => {
    expect(handoffUrl('gemini', 'hi')).toEqual({ url: 'https://gemini.google.com/app', prefilled: false });
  });
});

describe('micErrorMessage', () => {
  it('explains a blocked microphone with a retry and settings path', () => {
    const m = micErrorMessage({ name: 'NotAllowedError', message: 'The request is not allowed by the user agent…' });
    expect(m.kind).toBe('denied');
    expect(m.message).toMatch(/Try again/);
    expect(m.message).toMatch(/Settings/);
    expect(m.message).not.toMatch(/user agent/);
  });
  it('handles missing and busy microphones', () => {
    expect(micErrorMessage({ name: 'NotFoundError' }).kind).toBe('no-mic');
    expect(micErrorMessage({ name: 'NotReadableError' }).kind).toBe('busy');
    expect(micErrorMessage(new Error('x')).kind).toBe('other');
  });
});
