import { TappableText } from '../components/lookup';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db, getProfile } from '../db/db';
import { bump } from '../db/actions';
import { UNITS, unitById } from '../content';
import { seededShuffle, hashStr, dayKey } from '../lib/date';
import { AudioButton, Celebration, ProgressBar, RecordButton, useAudioAvailable } from '../components/ui';
import { evaluateSpeech, geminiReady, type SpeechEval } from '../ai/service';
import type { Recording } from '../audio/recorder';
import type { Sentence } from '../types';
import { Icon, IconText } from '../components/Icon';

const ROUND = 10;

async function pickSentences(): Promise<Sentence[]> {
  const p = await getProfile();
  const prog = await db.unitProgress.toArray();
  const idx = UNITS.findIndex((u) => u.id === p.currentUnit);
  const studied = UNITS.filter((u, i) => i <= Math.max(0, idx) || prog.some((x) => x.unitId === u.id && x.level > 0));
  const cur = unitById(p.currentUnit);
  const pool = [...(cur?.sentences ?? []), ...(cur?.sentences ?? []), ...studied.flatMap((u) => u.sentences)];
  const seen = new Set<string>();
  return seededShuffle(pool, hashStr(dayKey() + Math.random()))
    .filter((s) => (seen.has(s.sw) ? false : (seen.add(s.sw), true)))
    .slice(0, ROUND);
}

export default function ShadowPage() {
  const nav = useNavigate();
  const audio = useAudioAvailable();
  const [items, setItems] = useState<Sentence[]>([]);
  const [i, setI] = useState(0);
  const [rec, setRec] = useState<Recording | null>(null);
  const [evalRes, setEvalRes] = useState<SpeechEval | null>(null);
  const [busy, setBusy] = useState(false);
  const [ai, setAi] = useState(false);
  const [secs, setSecs] = useState(0);
  const [done, setDone] = useState<number | null>(null);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    pickSentences().then(setItems);
    geminiReady().then(setAi);
  }, []);

  if (!items.length) return <div className="grid h-[80vh] place-items-center text-slate-400">Loading…</div>;
  if (done !== null)
    return <Celebration icon="parrot" title="Shadowing done!" lines={[`${items.length} sentences`, `+${done} XP`, 'Your ear and mouth thank you']} onClose={() => nav('/', { replace: true })} />;

  const s = items[i];
  const next = async () => {
    const speakMin = Math.max(secs, 8) / 60;
    const last = i + 1 >= items.length;
    const g = await bump({ shadow: 1, xp: 1, speakMin }, last ? 'speak' : undefined);
    setSecs(0);
    setRec(null);
    setEvalRes(null);
    setShowText(false);
    if (last) setDone(items.length + g.xp - 1);
    else setI(i + 1);
  };

  return (
    <div className="flex min-h-[100dvh] flex-col gap-4 px-4 pb-32">
      <div className="safe-top flex items-center gap-3">
        <button aria-label="Quit" className="text-slate-400" onClick={() => nav(-1)}>
          <Icon name="cross" size={26} />
        </button>
        <ProgressBar value={i / items.length} color="bg-orange-400" />
      </div>
      <div className="text-sm font-bold uppercase tracking-wide text-orange-500"><IconText name="parrot" size={16}>Shadowing {i + 1}/{items.length}</IconText></div>
      {!audio.any && (
        <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950 dark:text-amber-200">
          No Swahili voice available yet — read the sentence aloud instead, or add a free Gemini key in Settings to get audio. You can also shadow any Easy Swahili video in the Listen tab.
        </div>
      )}
      <div className="card flex flex-col items-center gap-4 p-6 text-center">
        <AudioButton key={s.sw} text={s.sw} autoPlay size="lg" />
        {showText || !audio.any ? (
          <>
            <div className="text-2xl font-black"><TappableText text={s.sw} /></div>
            <div className="text-slate-500">{s.en}</div>
          </>
        ) : (
          <button className="text-sm font-semibold text-slate-500 underline" onClick={() => setShowText(true)}>
            Show text (try 2 listens first)
          </button>
        )}
      </div>
      <ol className="ml-5 list-decimal text-sm text-slate-600 dark:text-slate-300">
        <li>Listen once. Then play again and speak <b>at the same time</b>, copying rhythm and melody.</li>
        <li>Record yourself, then compare with “My voice”.</li>
      </ol>
      <div className="flex justify-center">
        <RecordButton
          key={s.sw}
          onDone={(r) => {
            setRec(r);
            setSecs((x) => x + r.seconds);
          }}
        />
      </div>
      {ai && rec && !evalRes && (
        <button
          className="btn-ghost"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              setEvalRes(await evaluateSpeech(rec.blob, s.sw, s.en));
            } catch (e) {
              setEvalRes({ heard: '', score: 0, verdict: (e as Error).message, tips: [] });
            } finally {
              setBusy(false);
            }
          }}
        >
          {busy ? 'Listening…' : <IconText name="bot">Rate my pronunciation</IconText>}
        </button>
      )}
      {evalRes && (
        <div className="card p-4 text-sm">
          <div className="text-lg font-black">
            {evalRes.score}/100 · {evalRes.verdict}
          </div>
          {evalRes.heard && <div className="text-slate-500">Heard: “{evalRes.heard}”</div>}
          {evalRes.tips.map((t, k) => (
            <div key={k}>• {t}</div>
          ))}
        </div>
      )}
      <div className="safe-bottom fixed inset-x-0 bottom-0 bg-sand-50/95 p-4 dark:bg-[#0b1215]/95">
        <div className="mx-auto max-w-md">
          <button className="btn-primary w-full" onClick={next}>
            {i + 1 >= items.length ? 'Finish' : 'Next sentence'}
          </button>
        </div>
      </div>
    </div>
  );
}
