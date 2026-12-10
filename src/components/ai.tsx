import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, updateProfile } from '../db/db';
import { handoffUrl, readClipboard, TARGETS, copyText, type HandoffTarget } from '../ai/handoff';
import { parseSwaLog } from '../ai/swaLog';
import { applySwaLog, type ApplyResult } from '../db/actions';
import { Icon, IconText } from './Icon';

export function HandoffLauncher({ buildPrompt, voice = false, label = 'Copy prompt & open' }: { buildPrompt: () => Promise<string>; voice?: boolean; label?: string }) {
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const target: HandoffTarget = profile?.handoffTarget ?? 'chatgpt';
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  // The prompt is built ahead of time: iOS only allows copying / opening links
  // synchronously inside the tap, with no await in between.
  const builder = useRef(buildPrompt);
  builder.current = buildPrompt;
  const [prompt, setPrompt] = useState<string | null>(null);
  const refresh = useCallback(() => {
    builder.current().then(setPrompt, () => setPrompt(null));
  }, []);
  useEffect(refresh, [refresh]);

  const name = TARGETS[target].name;
  const { url, prefilled } = handoffUrl(target, prompt ?? '');

  const onOpen = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!prompt) {
      e.preventDefault();
      setStatus({ ok: false, text: 'Preparing your prompt… tap again in a second.' });
      refresh();
      return;
    }
    copyText(prompt).then((copied) =>
      setStatus(
        prefilled
          ? { ok: true, text: `Opening ${name} with your prompt${copied ? ' (also copied)' : ''}.` }
          : copied
            ? { ok: true, text: `Prompt copied — paste it into ${name}.` }
            : { ok: false, text: 'Could not copy automatically — open “Show prompt” and copy it there.' },
      ),
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        {(Object.keys(TARGETS) as HandoffTarget[]).map((t) => (
          <button
            key={t}
            onClick={() => updateProfile({ handoffTarget: t })}
            className={`chip flex-1 justify-center py-2 text-sm ${t === target ? 'bg-kanga-500 text-white' : 'bg-white ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700'}`}
          >
            {TARGETS[t].name}
          </button>
        ))}
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full" onPointerDown={refresh} onClick={onOpen}>
        {label} {name} <Icon name="send" size={16} className="ml-1" />
      </a>
      {voice && (
        <p className="text-xs text-slate-500">
          <IconText name="mic" size={14}>{TARGETS[target].voiceHint}</IconText>
        </p>
      )}
      {status && <p className={`text-sm font-semibold ${status.ok ? 'text-emerald-600' : 'text-amber-600'}`}>{status.text}</p>}
      <p className="text-xs text-slate-500">
        When you finish, ask the AI for the <b>swa-log</b> (type “END”), copy the whole block and come back to import it below.
      </p>
      <button className="self-start text-xs font-semibold text-slate-500 underline" onClick={() => setShowPrompt(!showPrompt)}>
        {showPrompt ? 'Hide prompt' : 'Show prompt'}
      </button>
      {showPrompt && <CopyBox text={prompt ?? 'Preparing…'} />}
    </div>
  );
}

/** Read-only text with a Copy button that confirms ("Copied!") or falls back to manual copy. */
export function CopyBox({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => setState('idle'), [text]);
  const copy = () => {
    copyText(text).then((ok) => {
      setState(ok ? 'ok' : 'fail');
      if (!ok && ref.current) {
        ref.current.focus();
        ref.current.setSelectionRange(0, text.length);
      }
      if (ok) setTimeout(() => setState('idle'), 2000);
    });
  };
  return (
    <div className="flex flex-col gap-2">
      <textarea ref={ref} readOnly className="input h-48 font-mono text-xs" value={text} />
      <button className={`text-sm ${state === 'ok' ? 'btn bg-emerald-500 text-white' : 'btn-ghost'}`} onClick={copy}>
        {state === 'ok' ? <IconText name="check">Copied!</IconText> : <IconText name="paste">Copy</IconText>}
      </button>
      {state === 'fail' && <p className="text-xs text-amber-600">Couldn’t copy automatically — the text is selected; long-press it and choose Copy.</p>}
    </div>
  );
}

export function ImportPanel({ onApplied, hint }: { onApplied?: (r: ApplyResult) => void; hint?: string }) {
  const [text, setText] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const paste = async () => {
    const t = await readClipboard();
    if (t) setText(t);
    else setMsg({ ok: false, text: 'Clipboard access was blocked — long-press the box and choose Paste.' });
  };

  const run = async () => {
    const r = parseSwaLog(text);
    if (!r.ok) {
      setMsg({ ok: false, text: r.error });
      return;
    }
    setBusy(true);
    try {
      const res = await applySwaLog(r.log, text);
      setMsg({
        ok: true,
        text: `Saved! +${res.gain.xp} XP · ${res.cardsAdded} new card${res.cardsAdded === 1 ? '' : 's'} queued · ${res.errorsLogged} mistake${res.errorsLogged === 1 ? '' : 's'} logged for review.${r.warnings.length ? ` (${r.warnings.length} item(s) skipped)` : ''}`,
      });
      setText('');
      onApplied?.(res);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <textarea className="input h-32 font-mono text-xs" placeholder={hint ?? 'Paste the ```swa-log block from the AI here…'} value={text} onChange={(e) => setText(e.target.value)} />
      <div className="flex gap-2">
        <button className="btn-ghost flex-1 text-sm" onClick={paste}>
          <IconText name="paste">Paste</IconText>
        </button>
        <button className="btn-primary flex-1 text-sm" disabled={!text.trim() || busy} onClick={run}>
          Import results
        </button>
      </div>
      {msg && <p className={`text-sm font-semibold ${msg.ok ? 'text-emerald-600' : 'text-rose-600'}`}>{msg.text}</p>}
    </div>
  );
}
