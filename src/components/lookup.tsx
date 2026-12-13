import { Fragment, useEffect, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { lookupKey, lookupToCard, recordLookup, updateLookup } from '../db/actions';
import { lookupLocal } from '../content/lookup';
import { askJson, geminiReady } from '../ai/service';
import { wordLookupPrompt } from '../ai/prompts';
import { AudioButton, Sheet } from './ui';
import { Icon, IconText } from './Icon';
import { playSfx } from '../audio/sfx';

/** Split a sentence into tappable words, keeping spaces and punctuation as plain text. */
export function splitWords(text: string): { t: string; word: boolean }[] {
  return text.split(/([A-Za-zÀ-ÿ'’-]+)/).filter(Boolean).map((t) => ({ t, word: /[A-Za-zÀ-ÿ]/.test(t) }));
}

/**
 * Swahili text where every word can be tapped: shows the meaning, plays it and can add it to
 * flashcards. Every tapped word is collected in “Unknown words” (Cards tab).
 */
export function TappableText({ text, className = '' }: { text: string; className?: string }) {
  const [word, setWord] = useState<string | null>(null);
  return (
    <>
      <span className={className}>
        {splitWords(text).map((p, i) =>
          p.word ? (
            <button
              key={i}
              type="button"
              className="rounded-md underline decoration-dotted decoration-slate-400 underline-offset-4 active:bg-sky-100 dark:active:bg-sky-900"
              onClick={() => setWord(p.t)}
            >
              {p.t}
            </button>
          ) : (
            <Fragment key={i}>{p.t}</Fragment>
          ),
        )}
      </span>
      {word && <WordSheet word={word} context={text} onClose={() => setWord(null)} />}
    </>
  );
}

function WordSheet({ word, context, onClose }: { word: string; context: string; onClose: () => void }) {
  const key = lookupKey(word);
  const row = useLiveQuery(() => db.lookups.get(key), [key]);
  const [state, setState] = useState<'asking' | 'ready'>('asking');
  const [err, setErr] = useState('');
  const started = useRef(false);

  // First open: look it up offline, store it, and ask Gemini only if needed.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void (async () => {
      const local = lookupLocal(word);
      await recordLookup(word, context, local ?? {});
      if (!local && !(await db.lookups.get(key))?.meaning && (await geminiReady())) {
        try {
          const r = await askJson<{ base?: string; meaning?: string; note?: string }>(wordLookupPrompt(word, context));
          await updateLookup(word, { meaning: r.meaning ?? '', base: r.base || undefined, note: r.note || undefined });
        } catch (e) {
          setErr((e as Error).message);
        }
      }
      setState('ready');
    })();
  }, [word, key, context]);

  const add = async () => {
    await lookupToCard(word);
    playSfx('correct');
  };

  return (
    <Sheet open onClose={onClose}>
      <div className="flex flex-col gap-3" data-testid="word-sheet">
        <div className="flex items-center gap-3">
          <AudioButton text={word} size="sm" />
          <div className="text-2xl font-black">{word.toLowerCase()}</div>
          {row?.base && row.base !== key && <div className="text-sm text-slate-500">← {row.base}</div>}
        </div>
        {state !== 'ready' && !row?.meaning ? (
          <div className="animate-pulse text-slate-500">Looking up…</div>
        ) : row?.meaning ? (
          <div className="text-lg font-bold">{row.meaning}</div>
        ) : (
          <MeaningInput word={word} />
        )}
        {row?.note && <div className="rounded-xl bg-sand-100 p-2 text-sm dark:bg-slate-800">{row.note}</div>}
        {err && <div className="text-xs text-rose-600">{err}</div>}
        <div className="text-xs text-slate-500">“{context}”</div>
        {row?.cardId ? (
          <div className="btn-ghost pointer-events-none text-emerald-600"><IconText name="checkCircle">In your flashcards</IconText></div>
        ) : (
          <button className="btn-primary" onClick={add}>
            <IconText name="addCard">Add to flashcards</IconText>
          </button>
        )}
        <div className="text-center text-xs text-slate-400">
          <Icon name="search" size={12} className="mr-1 align-[-2px]" />
          Saved to Unknown words (Cards){row && row.count > 1 ? ` · tapped ${row.count}×` : ''}
        </div>
      </div>
    </Sheet>
  );
}

function MeaningInput({ word }: { word: string }) {
  const [v, setV] = useState('');
  return (
    <div className="flex flex-col gap-2">
      <div className="text-sm text-slate-500">Not in the offline dictionary. Add Gemini in Settings for instant meanings — or type it yourself:</div>
      <div className="flex gap-2">
        <input className="input" placeholder="meaning" value={v} onChange={(e) => setV(e.target.value)} />
        <button className="btn-ghost px-4" disabled={!v.trim()} onClick={() => updateLookup(word, { meaning: v.trim() })}>
          Save
        </button>
      </div>
    </div>
  );
}

/** Every word the learner tapped, most-tapped first, with one-tap “make a card”. */
export function UnknownWords() {
  const rows = useLiveQuery(() => db.lookups.orderBy('count').reverse().toArray(), []);
  const [open, setOpen] = useState<{ word: string; context: string } | null>(null);
  const pending = (rows ?? []).filter((r) => !r.cardId);
  const addAll = async () => {
    for (const r of pending) await lookupToCard(r.word);
    playSfx('correct');
  };
  if (rows && !rows.length)
    return (
      <div className="card flex flex-col items-center gap-2 p-6 text-center text-sm text-slate-500">
        <Icon name="search" size={40} strokeWidth={1.6} className="text-slate-400" />
        <div className="font-bold text-slate-700 dark:text-slate-200">No unknown words yet</div>
        In Speak (AI conversation or Shadowing), tap any Swahili word you don’t know. It appears here with its meaning and the sentence you saw it in.
      </div>
    );
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">{rows?.length ?? 0} {rows?.length === 1 ? 'word' : 'words'} · {pending.length} not in cards yet</span>
        {pending.length > 1 && (
          <button className="chip bg-kanga-500 py-2 text-white" onClick={addAll}>
            <IconText name="addCard" size={14}>Add all</IconText>
          </button>
        )}
      </div>
      <div className="card divide-y divide-slate-100 dark:divide-slate-800">
        {(rows ?? []).map((r) => (
          <div key={r.word} className="flex items-center gap-3 p-3" data-word={r.word}>
            <AudioButton text={r.word} size="sm" />
            <button className="min-w-0 flex-1 text-left" onClick={() => setOpen({ word: r.word, context: r.context })}>
              <div className="font-semibold">
                {r.word} {r.base && r.base !== r.word && <span className="text-xs font-normal text-slate-400">← {r.base}</span>}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">{r.meaning || 'meaning not checked yet'}</div>
              {r.context && <div className="truncate text-[11px] text-slate-400">“{r.context}”</div>}
            </button>
            <div className="flex flex-col items-end gap-1">
              {r.cardId ? (
                <span className="text-emerald-600" title="In flashcards"><Icon name="checkCircle" size={20} /></span>
              ) : (
                <button className="chip bg-sky-100 py-1.5 text-sky-800 dark:bg-sky-900 dark:text-sky-100" onClick={() => lookupToCard(r.word)}>
                  <IconText name="addCard" size={14}>Card</IconText>
                </button>
              )}
              <span className="text-[10px] text-slate-400">{r.count}×</span>
            </div>
          </div>
        ))}
      </div>
      {open && <WordSheet word={open.word} context={open.context} onClose={() => setOpen(null)} />}
    </section>
  );
}
