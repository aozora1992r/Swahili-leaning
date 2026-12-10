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

/**
 * Copy text. Must be called directly inside a tap handler (no await before it) — iOS refuses
 * clipboard writes that happen after an await.
 */
export function copyText(text: string): Promise<boolean> {
  // Start the modern API first, synchronously inside the tap (iOS 13.4+).
  const modern = navigator.clipboard?.writeText
    ? navigator.clipboard.writeText(text).then(
        () => true,
        () => false,
      )
    : Promise.resolve(false);
  // Legacy path, also synchronous, for browsers without (or refusing) the Clipboard API.
  let legacy = false;
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.contentEditable = 'true';
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.opacity = '0';
    ta.style.fontSize = '16px'; // avoid iOS zoom
    document.body.appendChild(ta);
    const range = document.createRange();
    range.selectNodeContents(ta);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
    ta.setSelectionRange(0, text.length);
    legacy = document.execCommand('copy');
    ta.remove();
    sel?.removeAllRanges();
  } catch {
    legacy = false;
  }
  return modern.then((ok) => ok || legacy);
}

/** The URL that opens the target, with the prompt pre-filled when it fits. */
export function handoffUrl(target: HandoffTarget, prompt: string): { url: string; prefilled: boolean } {
  const t = TARGETS[target];
  const prefilled = t.prefill && prompt.length <= MAX_URL_PROMPT;
  return { url: prefilled ? t.url(prompt) : t.url(''), prefilled };
}

export async function readClipboard(): Promise<string | null> {
  try {
    return await navigator.clipboard.readText();
  } catch {
    return null;
  }
}
