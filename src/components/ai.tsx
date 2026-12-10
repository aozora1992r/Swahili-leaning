import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, updateProfile } from '../db/db';
import { handOff, readClipboard, TARGETS, copyText, type HandoffTarget } from '../ai/handoff';
import { parseSwaLog } from '../ai/swaLog';
import { applySwaLog, type ApplyResult } from '../db/actions';
import { Icon, IconText } from './Icon';

export function HandoffLauncher({ buildPrompt, voice = false, label = 'Copy prompt & open' }: { buildPrompt: () => Promise<string>; voice?: boolean; label?: string }) {
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const target: HandoffTarget = profile?.handoffTarget ?? 'chatgpt';
  const [status, setStatus] = useState('');
  const [preview, setPreview] = useState('');

  const go = async () => {
    const prompt = await buildPrompt();
    const r = await handOff(target, prompt);
    setStatus(
      r.prefilled
        ? `Opened ${TARGETS[target].name} with your prompt${r.copied ? ' (also copied)' : ''}.`
        : r.copied
          ? `Prompt copied — paste it into ${TARGETS[target].name}.`
          : 'Could not copy automatically — use “Show prompt” and copy it by hand.',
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
      <button className="btn-primary w-full" onClick={go}>
        {label} {TARGETS[target].name} <Icon name="send" size={16} className="ml-1 align-[-2px]" />
      </button>
      {voice && <p className="text-xs text-slate-500"><IconText name="mic" size={14}>{TARGETS[target].voiceHint}</IconText></p>}
      {status && <p className="text-sm font-semibold text-kanga-600">{status}</p>}
      <p className="text-xs text-slate-500">
        When you finish, ask the AI for the <b>swa-log</b> (type “END”), copy the whole block and come back to import it below.
      </p>
      <button
        className="self-start text-xs font-semibold text-slate-500 underline"
        onClick={async () => setPreview(preview ? '' : await buildPrompt())}
      >
        {preview ? 'Hide prompt' : 'Show prompt'}
      </button>
      {preview && (
        <div className="flex flex-col gap-2">
          <textarea readOnly className="input h-48 font-mono text-xs" value={preview} />
          <button className="btn-ghost text-sm" onClick={() => copyText(preview)}>
            Copy
          </button>
        </div>
      )}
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
