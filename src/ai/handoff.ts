/** Hand-off mode: copy the prompt and open an AI chat app (free, no API key). */

export type HandoffTarget = 'chatgpt' | 'claude' | 'gemini';

export const TARGETS: Record<HandoffTarget, { name: string; voiceHint: string; url: (q: string) => string; prefill: boolean }> = {
  chatgpt: {
    name: 'ChatGPT',
    voiceHint: 'After the prompt is sent, tap the voice (waveform) button to talk.',
    url: (q) => `https://chatgpt.com/?q=${encodeURIComponent(q)}`,
    prefill: true,
  },
  claude: {
    name: 'Claude',
    voiceHint: 'Use the microphone / voice mode in the Claude app to talk.',
    url: (q) => `https://claude.ai/new?q=${encodeURIComponent(q)}`,
    prefill: true,
  },
  gemini: {
    name: 'Gemini',
    voiceHint: 'Paste the prompt, send it, then switch to Gemini Live to talk.',
    url: () => 'https://gemini.google.com/app',
    prefill: false,
  },
};

const MAX_URL_PROMPT = 6000;

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older iOS: hidden textarea + execCommand.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

/** Copies the prompt, then opens the target app/site. Returns whether the URL carries the prompt. */
export async function handOff(target: HandoffTarget, prompt: string): Promise<{ copied: boolean; prefilled: boolean }> {
  const copied = await copyText(prompt);
  const t = TARGETS[target];
  const prefilled = t.prefill && prompt.length <= MAX_URL_PROMPT;
  const url = prefilled ? t.url(prompt) : t.url('');
  window.open(url, '_blank', 'noopener');
  return { copied, prefilled };
}

export async function readClipboard(): Promise<string | null> {
  try {
    return await navigator.clipboard.readText();
  } catch {
    return null;
  }
}
