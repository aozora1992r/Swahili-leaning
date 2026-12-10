import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { addCards, bump, logError } from '../db/actions';
import { resourceById } from '../content/immersion';
import { Celebration, RecordButton, TopBar } from '../components/ui';
import { HandoffLauncher, ImportPanel } from '../components/ai';
import { immersionPrompt } from '../ai/prompts';
import { buildLearnerContext } from '../ai/context';
import { evaluateSummary, geminiReady, type SummaryEval } from '../ai/service';
import { XP } from '../game/xp';
import type { Recording } from '../audio/recorder';
import { Icon, IconText } from '../components/Icon';

export default function ListenDetailPage() {
  const { id = '' } = useParams();
  const r = resourceById(id);
  const nav = useNavigate();
  const ready = useLiveQuery(() => geminiReady(), []);
  const [started, setStarted] = useState<number | null>(null);
  const [minutes, setMinutes] = useState<number>(r?.minutes ?? 5);
  const [summary, setSummary] = useState('');
  const [rec, setRec] = useState<Recording | null>(null);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<SummaryEval | null>(null);
  const [err, setErr] = useState('');
  const [saved, setSaved] = useState<number | null>(null);
  const tick = useRef<number>(0);
  const [, force] = useState(0);

  useEffect(() => {
    if (started == null) return;
    tick.current = window.setInterval(() => force((x) => x + 1), 1000);
    return () => clearInterval(tick.current);
  }, [started]);

  if (!r) return <TopBar title="Not found" />;
  const elapsed = started ? Math.floor((Date.now() - started) / 1000) : 0;

  const save = async () => {
    const mins = started ? Math.max(1, Math.round(elapsed / 60)) : minutes;
    await db.immersion.add({ resourceId: r.id, minutes: mins, summary: res?.heard || summary, score: res?.score, at: Date.now() });
    const xp = Math.round(mins * XP.listenPerMin) + (res || summary.trim() ? XP.immersionSummary : 0);
    const g = await bump({ listenMin: mins, xp, speakMin: rec ? rec.seconds / 60 : 0 }, 'listen');
    if (res) {
      await addCards(res.new_words.map((w) => ({ sw: w.sw, en: w.en })), 'immersion');
      for (const f of res.fixes) await logError({ said: f.said, correct: f.correct, tag: f.grammar ?? '', note: f.note ?? '', source: 'immersion' });
    }
    setSaved(g.xp);
  };

  if (saved !== null) return <Celebration icon="listen" title="Umesikiliza!" lines={[`+${saved} XP`, 'Listening time saved']} onClose={() => nav('/', { replace: true })} />;

  return (
    <div>
      <TopBar title={r.title} />
      <div className="flex flex-col gap-4 px-4">
        <div className="card flex flex-col gap-3 p-4">
          <p className="text-sm">{r.note}</p>
          <a
            href={r.url}
            target="_blank"
            rel="noopener"
            className="btn-primary"
            onClick={() => {
              if (!started) setStarted(Date.now());
            }}
          >
            <IconText name="play">Open & start listening</IconText>
          </a>
          <div className="text-xs text-slate-500">
            {r.mode === 'intensive'
              ? 'Intensive: 1) listen without subtitles 2) with Swahili subtitles 3) pause & shadow 2–3 lines 4) listen once more without subtitles.'
              : 'Extensive: relax and follow the gist. Don’t pause for every word — volume matters.'}
          </div>
        </div>

        <div className="card flex flex-col gap-3 p-4">
          <div className="font-bold"><IconText name="timer">Listening time</IconText></div>
          {started ? (
            <div className="text-3xl font-black tabular-nums">
              {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <input type="number" min={1} max={180} className="input w-24" value={minutes} onChange={(e) => setMinutes(Number(e.target.value) || 1)} />
              <span className="text-sm text-slate-500">minutes (or tap Open to time it)</span>
            </div>
          )}
        </div>

        <div className="card flex flex-col gap-3 p-4">
          <div className="font-bold"><IconText name="speak">Summarise what you understood — in Swahili</IconText></div>
          <p className="text-xs text-slate-500">3 sentences is enough. Mixing in English is OK. Saying it out loud = speaking practice too.</p>
          <RecordButton onDone={setRec} />
          <textarea className="input h-24" placeholder="…or type: Video ilihusu… Nilielewa kwamba…" value={summary} onChange={(e) => setSummary(e.target.value)} />
          {ready ? (
            <button
              className="btn-ghost"
              disabled={busy || (!rec && !summary.trim())}
              onClick={async () => {
                setBusy(true);
                setErr('');
                try {
                  setRes(await evaluateSummary(r, { audio: rec?.blob, text: summary || undefined }));
                } catch (e) {
                  setErr((e as Error).message);
                } finally {
                  setBusy(false);
                }
              }}
            >
              {busy ? 'Checking…' : <IconText name="bot">Check my summary & quiz me</IconText>}
            </button>
          ) : (
            <>
              <HandoffLauncher buildPrompt={async () => immersionPrompt(r, summary, await buildLearnerContext())} label="Get a quiz in" />
              <ImportPanel />
            </>
          )}
          {err && <div className="text-sm text-rose-600">{err}</div>}
          {res && (
            <div className="flex flex-col gap-2 rounded-xl bg-sand-100 p-3 text-sm dark:bg-slate-800">
              <div className="font-black">Score {res.score}/10</div>
              {res.heard && <div className="text-slate-500">You said: “{res.heard}”</div>}
              <div>
                <b>Better:</b> {res.corrected}
              </div>
              {res.fixes.map((f, k) => (
                <div key={k}>
                  <Icon name="pencil" size={14} className="mr-1 align-[-2px]" />{f.said} → <b>{f.correct}</b> {f.note && <span className="text-slate-500">({f.note})</span>}
                </div>
              ))}
              {!!res.questions.length && (
                <div>
                  <b>Answer out loud:</b>
                  <ol className="ml-5 list-decimal">
                    {res.questions.map((q, k) => (
                      <li key={k}>{q}</li>
                    ))}
                  </ol>
                </div>
              )}
              {!!res.new_words.length && <div><IconText name="library" size={16}>New: {res.new_words.map((w) => `${w.sw} (${w.en})`).join(', ')}</IconText></div>}
            </div>
          )}
        </div>
        <button className="btn-sun mb-4" onClick={save}>
          Save listening session
        </button>
      </div>
    </div>
  );
}
