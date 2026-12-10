import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AudioButton, RecordButton } from './ui';
import { matchAnswer, normalize, wordDiff } from '../lib/match';
import { evaluateSpeech, geminiReady, type SpeechEval } from '../ai/service';
import type { Recording } from '../audio/recorder';
import type { Exercise } from '../types';
import { IconText } from './Icon';
import { playSfx } from '../audio/sfx';

export type Result = 'correct' | 'close' | 'wrong' | 'skip';

interface Props {
  ex: Exercise;
  audioOk: boolean;
  onResult: (r: Result) => void;
}

function Feedback({ result, children, onNext }: { result: Result; children?: ReactNode; onNext: () => void }) {
  const style =
    result === 'correct'
      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100'
      : result === 'close'
        ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-100'
        : result === 'skip'
          ? 'bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-100'
          : 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-100';
  useEffect(() => {
    if (result !== 'skip') playSfx(result === 'correct' ? 'correct' : result === 'close' ? 'close' : 'wrong');
  }, [result]);
  const title = result === 'correct' ? ['Safi sana!', 'Hongera!', 'Vizuri!', 'Poa!'][Math.floor(Math.random() * 4)] : result === 'close' ? 'Almost!' : result === 'skip' ? 'Keep going' : 'Not quite';
  return (
    <div className={`animate-rise safe-bottom fixed inset-x-0 bottom-0 z-30 rounded-t-3xl p-5 ${style}`}>
      <div className="mx-auto flex max-w-md flex-col gap-3">
        <div className="text-xl font-black">{title}</div>
        {children}
        <button className={result === 'wrong' ? 'btn-danger' : 'btn-primary'} onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
}

function CheckBar({ disabled, onCheck, label = 'Check' }: { disabled?: boolean; onCheck: () => void; label?: string }) {
  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-20 bg-sand-50/95 p-4 dark:bg-[#0b1215]/95">
      <div className="mx-auto max-w-md">
        <button className="btn-primary w-full" disabled={disabled} onClick={onCheck}>
          {label}
        </button>
      </div>
    </div>
  );
}

function Prompt({ kind, children }: { kind: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-sm font-bold uppercase tracking-wide text-kanga-500">{kind}</div>
      {children}
    </div>
  );
}

function SpeechChecker({ target, meaning, rec }: { target: string; meaning: string; rec: Recording | null }) {
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<SpeechEval | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    geminiReady().then(setReady);
  }, []);
  if (!ready || !rec) return null;
  return (
    <div className="flex flex-col gap-1 text-sm">
      {!res && (
        <button
          className="btn-ghost py-2 text-sm"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setErr('');
            try {
              setRes(await evaluateSpeech(rec.blob, target, meaning));
            } catch (e) {
              setErr((e as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          {busy ? 'Listening…' : <IconText name="bot">Check my pronunciation</IconText>}
        </button>
      )}
      {res && (
        <div className="rounded-xl bg-white/70 p-3 dark:bg-black/20">
          <div className="font-bold">
            {res.score}/100 · {res.verdict}
          </div>
          <div className="text-xs opacity-80">Heard: “{res.heard}”</div>
          {res.tips.map((t, i) => (
            <div key={i}>• {t}</div>
          ))}
        </div>
      )}
      {err && <div className="text-rose-600">{err}</div>}
    </div>
  );
}

/* ───────────── Individual exercises ───────────── */

function Intro({ ex, onResult }: Props & { ex: Extract<Exercise, { kind: 'intro' }> }) {
  const v = ex.vocab;
  const [done, setDone] = useState(false);
  return (
    <Prompt kind="New phrase · listen & repeat">
      <div className="card flex flex-col items-center gap-3 p-5 text-center">
        <AudioButton text={v.sw} autoPlay size="lg" />
        <div className="text-3xl font-black">{v.sw}</div>
        <div className="text-lg text-slate-500">{v.en}</div>
        {v.nc && <span className="chip bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200">{v.nc}</span>}
        {v.exSw && (
          <div className="mt-2 w-full rounded-xl bg-sand-100 p-3 text-left dark:bg-slate-800">
            <div className="flex items-center gap-2">
              <AudioButton text={v.exSw} size="sm" />
              <span className="font-semibold">{v.exSw}</span>
            </div>
            <div className="text-sm text-slate-500">{v.exEn}</div>
          </div>
        )}
        {v.note && <div className="text-sm text-amber-700 dark:text-amber-300"><IconText name="compass" size={14}>{v.note}</IconText></div>}
      </div>
      <div className="flex flex-col items-center gap-2">
        <RecordButton onDone={() => setDone(true)} />
        <p className="text-center text-sm text-slate-500">Say it out loud 2–3 times. Record yourself to compare.</p>
      </div>
      <CheckBar label={done ? 'Next' : 'I said it — next'} onCheck={() => onResult('skip')} />
    </Prompt>
  );
}

function ListenChoose({ ex, audioOk, onResult }: Props & { ex: Extract<Exercise, { kind: 'listen_choose' }> }) {
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const ok = sel === ex.answer;
  return (
    <Prompt kind="Listen · what does it mean?">
      <div className="flex flex-col items-center gap-3">
        <AudioButton text={ex.sw} autoPlay size="lg" />
        {(!audioOk || checked) && <div className="text-2xl font-black">{ex.sw}</div>}
      </div>
      <div className="flex flex-col gap-3">
        {ex.options.map((o, i) => (
          <button
            key={i}
            disabled={checked}
            onClick={() => setSel(i)}
            className={`option ${checked ? (i === ex.answer ? 'option-correct' : i === sel ? 'option-wrong' : '') : sel === i ? 'option-selected' : ''}`}
          >
            {o}
          </button>
        ))}
      </div>
      {!checked && <CheckBar disabled={sel === null} onCheck={() => setChecked(true)} />}
      {checked && (
        <Feedback result={ok ? 'correct' : 'wrong'} onNext={() => onResult(ok ? 'correct' : 'wrong')}>
          <div>
            <b>{ex.sw}</b> = {ex.options[ex.answer]}
          </div>
        </Feedback>
      )}
    </Prompt>
  );
}

function ListenFill({ ex, audioOk, onResult }: Props & { ex: Extract<Exercise, { kind: 'listen_fill' }> }) {
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const ws = ex.sw.split(/\s+/);
  const ok = sel === ex.answer;
  return (
    <Prompt kind="Listen · fill the gap">
      <div className="flex flex-col items-center gap-3">
        <AudioButton text={ex.sw} autoPlay />
      </div>
      <div className="card p-4 text-xl font-bold leading-relaxed">
        {ws.map((w, i) =>
          i === ex.blankIndex ? (
            <span key={i} className="mx-1 inline-block min-w-16 border-b-4 border-kanga-500 text-center text-kanga-600">
              {sel !== null ? ex.options[sel] : ' '}
            </span>
          ) : (
            <span key={i}> {w} </span>
          ),
        )}
        <div className="mt-2 text-sm font-normal text-slate-500">{audioOk ? (checked ? ex.en : '') : ex.en}</div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {ex.options.map((o, i) => (
          <button
            key={i}
            disabled={checked}
            onClick={() => setSel(i)}
            className={`option text-center ${checked ? (i === ex.answer ? 'option-correct' : i === sel ? 'option-wrong' : '') : sel === i ? 'option-selected' : ''}`}
          >
            {o}
          </button>
        ))}
      </div>
      {!checked && <CheckBar disabled={sel === null} onCheck={() => setChecked(true)} />}
      {checked && (
        <Feedback result={ok ? 'correct' : 'wrong'} onNext={() => onResult(ok ? 'correct' : 'wrong')}>
          <div className="font-bold">{ex.sw}</div>
          <div className="text-sm">{ex.en}</div>
        </Feedback>
      )}
    </Prompt>
  );
}

function Dictation({ ex, audioOk, onResult }: Props & { ex: Extract<Exercise, { kind: 'dictation' }> }) {
  const [text, setText] = useState('');
  const [res, setRes] = useState<Result | null>(null);
  return (
    <Prompt kind={audioOk ? 'Dictation · write what you hear' : 'Write it in Swahili'}>
      <div className="flex flex-col items-center gap-2">
        {audioOk ? <AudioButton text={ex.sw} autoPlay /> : <div className="card w-full p-4 text-lg font-bold">{ex.en}</div>}
      </div>
      <textarea
        className="input h-28 text-lg"
        autoCapitalize="sentences"
        autoCorrect="off"
        spellCheck={false}
        placeholder="Andika hapa…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={!!res}
      />
      {!res && <CheckBar disabled={!text.trim()} onCheck={() => { const m = matchAnswer(text, ex.sw); setRes(m === 'exact' ? 'correct' : m); }} />}
      {res && (
        <Feedback result={res} onNext={() => onResult(res)}>
          <div className="flex flex-wrap gap-1 text-lg font-bold">
            {wordDiff(text, ex.sw).map((w, i) => (
              <span key={i} className={w.ok ? '' : 'rounded bg-rose-300/60 px-1'}>
                {w.word}
              </span>
            ))}
          </div>
          <div className="text-sm">{ex.en}</div>
        </Feedback>
      )}
    </Prompt>
  );
}

function Build({ ex, audioOk, onResult }: Props & { ex: Extract<Exercise, { kind: 'build' }> }) {
  const [picked, setPicked] = useState<number[]>([]);
  const [res, setRes] = useState<Result | null>(null);
  const answer = picked.map((i) => ex.tiles[i]).join(' ');
  return (
    <Prompt kind={audioOk ? 'Listen · build the sentence' : 'Build the sentence'}>
      <div className="flex items-center gap-3">
        {audioOk && <AudioButton text={ex.sw} autoPlay />}
        <div className="text-slate-500">{!audioOk || res ? ex.en : 'Tap the words you hear, in order.'}</div>
      </div>
      <div className="card flex min-h-20 flex-wrap content-start gap-2 p-3">
        {picked.map((ti, k) => (
          <button key={k} disabled={!!res} onClick={() => setPicked(picked.filter((_, j) => j !== k))} className="rounded-xl bg-white px-3 py-2 font-semibold ring-2 ring-slate-200 dark:bg-slate-800 dark:ring-slate-600">
            {ex.tiles[ti]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {ex.tiles.map((t, i) => (
          <button
            key={i}
            disabled={picked.includes(i) || !!res}
            onClick={() => setPicked([...picked, i])}
            className={`rounded-xl px-3 py-2 font-semibold ring-2 ${picked.includes(i) ? 'bg-slate-200 text-transparent ring-slate-200 dark:bg-slate-700 dark:ring-slate-700' : 'bg-white ring-slate-200 shadow-[0_3px_0_#e2e8f0] dark:bg-slate-800 dark:ring-slate-600'}`}
          >
            {t}
          </button>
        ))}
      </div>
      {!res && <CheckBar disabled={!picked.length} onCheck={() => setRes(normalize(answer) === normalize(ex.sw) ? 'correct' : 'wrong')} />}
      {res && (
        <Feedback result={res} onNext={() => onResult(res)}>
          <div className="flex items-center gap-2 font-bold">
            <AudioButton text={ex.sw} size="sm" /> {ex.sw}
          </div>
          <div className="text-sm">{ex.en}</div>
        </Feedback>
      )}
    </Prompt>
  );
}

function SelfRate({ onRate }: { onRate: (r: Result) => void }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <button className="btn bg-rose-500 py-2 text-sm text-white" onClick={() => onRate('wrong')}>
        Missed
      </button>
      <button className="btn bg-amber-400 py-2 text-sm text-slate-900" onClick={() => onRate('close')}>
        Almost
      </button>
      <button className="btn bg-emerald-500 py-2 text-sm text-white" onClick={() => onRate('correct')}>
        <IconText name="check">Said it</IconText>
      </button>
    </div>
  );
}

function Say({ ex, onResult }: Props & { ex: Extract<Exercise, { kind: 'say' }> }) {
  const [shown, setShown] = useState(false);
  const [rec, setRec] = useState<Recording | null>(null);
  return (
    <Prompt kind="Speak · say it in Swahili">
      <div className="card p-5 text-xl font-bold">{ex.en}</div>
      <p className="text-sm text-slate-500">Say your answer OUT LOUD first (record it if you like), then check.</p>
      <RecordButton onDone={setRec} />
      {!shown && <CheckBar label="Show answer" onCheck={() => setShown(true)} />}
      {shown && (
        <div className="safe-bottom animate-rise fixed inset-x-0 bottom-0 z-30 rounded-t-3xl bg-sky-100 p-5 text-sky-950 dark:bg-sky-950 dark:text-sky-50">
          <div className="mx-auto flex max-w-md flex-col gap-3">
            <div className="flex items-center gap-3">
              <AudioButton text={ex.sw} autoPlay size="sm" />
              <div className="text-xl font-black">{ex.sw}</div>
            </div>
            <SpeechChecker target={ex.sw} meaning={ex.en} rec={rec} />
            <div className="text-sm font-semibold">How did you do?</div>
            <SelfRate onRate={onResult} />
          </div>
        </div>
      )}
    </Prompt>
  );
}

function Choose({ ex, onResult }: Props & { ex: Extract<Exercise, { kind: 'choose' }> }) {
  const it = ex.item;
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const ok = sel === it.answer;
  const correctText = it.options[it.answer];
  const looksEnglish = /\b(the|is|are|a|an|or|of|to|pm|am|you|it|and|has|have|been|here|there|according|because|small|money|town|house|car|drought|inflation|injured|unreachable|chemist)\b|\d/i.test(correctText);
  const swahiliAnswer = looksEnglish ? '' : correctText;
  return (
    <Prompt kind="Grammar · choose">
      <div className="card p-5 text-lg font-bold">{it.prompt}</div>
      {it.audio && <AudioButton text={it.audio} autoPlay />}
      <div className="flex flex-col gap-3">
        {it.options.map((o, i) => (
          <button
            key={i}
            disabled={checked}
            onClick={() => setSel(i)}
            className={`option ${checked ? (i === it.answer ? 'option-correct' : i === sel ? 'option-wrong' : '') : sel === i ? 'option-selected' : ''}`}
          >
            {o}
          </button>
        ))}
      </div>
      {!checked && <CheckBar disabled={sel === null} onCheck={() => setChecked(true)} />}
      {checked && (
        <Feedback result={ok ? 'correct' : 'wrong'} onNext={() => onResult(ok ? 'correct' : 'wrong')}>
          <div className="flex items-center gap-2 font-bold">
            {swahiliAnswer && <AudioButton text={correctText} size="sm" />} {correctText}
          </div>
          <div className="text-sm">{it.explain}</div>
        </Feedback>
      )}
    </Prompt>
  );
}

function Quick({ ex, audioOk, onResult }: Props & { ex: Extract<Exercise, { kind: 'quick' }> }) {
  const it = ex.item;
  const LIMIT = 8;
  const [left, setLeft] = useState(LIMIT);
  const [shown, setShown] = useState(false);
  const [rec, setRec] = useState<Recording | null>(null);
  useEffect(() => {
    if (shown || left <= 0) return;
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left, shown]);
  return (
    <Prompt kind="Quick response · answer out loud">
      <div className="flex items-center gap-3">
        <AudioButton text={it.qSw} autoPlay />
        <div className={`ml-auto grid h-14 w-14 place-items-center rounded-full text-xl font-black ${left > 3 ? 'bg-sky-100 text-sky-700' : 'bg-rose-100 text-rose-600'}`}>{left}</div>
      </div>
      {(!audioOk || shown) && (
        <div className="card p-4">
          <div className="text-xl font-bold">{it.qSw}</div>
          <div className="text-sm text-slate-500">{it.qEn}</div>
        </div>
      )}
      <p className="text-sm text-slate-500">Answer before the timer ends — short and simple is fine. Fluency first!</p>
      <RecordButton onDone={setRec} />
      {!shown && <CheckBar label="Show a sample answer" onCheck={() => setShown(true)} />}
      {shown && (
        <div className="safe-bottom animate-rise fixed inset-x-0 bottom-0 z-30 rounded-t-3xl bg-sky-100 p-5 text-sky-950 dark:bg-sky-950 dark:text-sky-50">
          <div className="mx-auto flex max-w-md flex-col gap-3">
            <div className="flex items-center gap-3">
              <AudioButton text={it.sampleSw} autoPlay size="sm" />
              <div>
                <div className="text-lg font-black">{it.sampleSw}</div>
                <div className="text-sm">{it.sampleEn}</div>
              </div>
            </div>
            <SpeechChecker target={it.sampleSw} meaning={it.sampleEn} rec={rec} />
            <div className="text-sm font-semibold">Could you answer in time?</div>
            <SelfRate onRate={onResult} />
          </div>
        </div>
      )}
    </Prompt>
  );
}

export function ExerciseView(props: Props) {
  const key = useMemo(() => JSON.stringify(props.ex).slice(0, 200), [props.ex]);
  const { ex } = props;
  switch (ex.kind) {
    case 'intro':
      return <Intro key={key} {...props} ex={ex} />;
    case 'listen_choose':
      return <ListenChoose key={key} {...props} ex={ex} />;
    case 'listen_fill':
      return <ListenFill key={key} {...props} ex={ex} />;
    case 'dictation':
      return <Dictation key={key} {...props} ex={ex} />;
    case 'build':
      return <Build key={key} {...props} ex={ex} />;
    case 'say':
      return <Say key={key} {...props} ex={ex} />;
    case 'choose':
      return <Choose key={key} {...props} ex={ex} />;
    case 'quick':
      return <Quick key={key} {...props} ex={ex} />;
  }
}
