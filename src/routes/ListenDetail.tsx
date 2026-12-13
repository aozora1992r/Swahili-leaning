import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { addCards, bump, logError, stampVideo } from '../db/actions';
import { resourceById, thumbUrl, watchUrl, type Resource, type Video } from '../content/immersion';
import { playSfx } from '../audio/sfx';
import { Celebration, RecordButton, TopBar } from '../components/ui';
import { HandoffLauncher, ImportPanel } from '../components/ai';
import { immersionPrompt } from '../ai/prompts';
import { buildLearnerContext } from '../ai/context';
import { evaluateSummary, geminiReady, type SummaryEval } from '../ai/service';
import { XP } from '../game/xp';
import type { Recording } from '../audio/recorder';
import { Icon, IconText } from '../components/Icon';

/** Stamp rally: every episode is its own link; watching it earns a stamp. */
function StampRally({ r, current, onOpen, onStamp }: { r: Resource & { videos: Video[] }; current: string | null; onOpen: (v: Video) => void; onStamp: (v: Video) => void }) {
  const stamped = useLiveQuery(
    async () => new Set((await db.immersion.where('resourceId').equals(r.id).toArray()).map((x) => x.videoId).filter(Boolean) as string[]),
    [r.id],
  );
  const done = r.videos.filter((v) => stamped?.has(v.id)).length;
  return (
    <div className="card flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <div className="font-bold"><IconText name="stamp">Stamp rally</IconText></div>
        <div className="text-sm font-black text-kanga-600">
          {done}/{r.videos.length}
        </div>
      </div>
      <div className="flex flex-wrap gap-1" aria-label={`${done} of ${r.videos.length} stamped`}>
        {r.videos.map((v, i) => (
          <span
            key={v.id}
            className={`grid h-7 w-7 place-items-center rounded-full border-2 text-[11px] font-black ${
              stamped?.has(v.id) ? 'border-kanga-500 bg-kanga-500 text-white' : 'border-dashed border-slate-300 text-slate-400 dark:border-slate-600'
            }`}
          >
            {stamped?.has(v.id) ? <Icon name="check" size={14} /> : i + 1}
          </span>
        ))}
      </div>
      <ol className="flex flex-col gap-3">
        {r.videos.map((v, i) => {
          const has = stamped?.has(v.id);
          return (
            <li key={v.id} className={`flex gap-3 rounded-xl p-2 ${current === v.id ? 'bg-sand-100 dark:bg-slate-800' : ''}`} data-video={v.id}>
              <a href={watchUrl(v)} target="_blank" rel="noopener noreferrer" onClick={() => onOpen(v)} className="relative w-32 shrink-0">
                <img src={thumbUrl(v)} alt="" loading="lazy" className="aspect-video w-full rounded-lg bg-slate-200 object-cover dark:bg-slate-700" />
                {has && (
                  <span className="absolute -right-1 -top-1 grid h-8 w-8 rotate-[-12deg] place-items-center rounded-full border-2 border-white bg-kanga-500 text-white shadow">
                    <Icon name="stamp" size={16} />
                  </span>
                )}
                <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[10px] font-bold text-white">{v.minutes} min</span>
              </a>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <a href={watchUrl(v)} target="_blank" rel="noopener noreferrer" onClick={() => onOpen(v)} className="line-clamp-2 text-sm font-bold">
                  {i + 1}. {v.title}
                </a>
                {has ? (
                  <span className="text-xs font-bold text-emerald-600"><IconText name="checkCircle" size={14}>Stamped</IconText></span>
                ) : (
                  <button className="btn-ghost self-start px-3 py-1 text-xs" onClick={() => onStamp(v)}>
                    <IconText name="stamp" size={14}>I watched it</IconText>
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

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
  const [saved, setSaved] = useState<{ xp: number; complete?: boolean; title?: string } | null>(null);
  const [video, setVideo] = useState<Video | null>(null);
  const tick = useRef<number>(0);
  const [, force] = useState(0);

  useEffect(() => {
    if (started == null) return;
    tick.current = window.setInterval(() => force((x) => x + 1), 1000);
    return () => clearInterval(tick.current);
  }, [started]);

  if (!r) return <TopBar title="Not found" />;
  const elapsed = started ? Math.floor((Date.now() - started) / 1000) : 0;

  const openVideo = (v: Video) => {
    setVideo(v);
    setMinutes(v.minutes);
    if (!started) setStarted(Date.now());
  };
  const stamp = async (v: Video) => {
    const res = await stampVideo(r.id, v, r.videos?.map((x) => x.id) ?? []);
    if (!res.complete) playSfx('correct');
    if (res.complete) setSaved({ xp: res.gain.xp, complete: true, title: r.title });
  };

  const save = async () => {
    const mins = started ? Math.max(1, Math.round(elapsed / 60)) : minutes;
    const summaryXp = res || summary.trim() ? XP.immersionSummary : 0;
    const speakMin = rec ? rec.seconds / 60 : 0;
    const said = res?.heard || summary;
    let total = 0;
    let complete = false;
    if (video && r.videos) {
      // The stamp books the listening minutes; the summary bonus is added on top.
      const s = await stampVideo(r.id, video, r.videos.map((x) => x.id), { summary: said, score: res?.score, minutes: mins });
      complete = s.complete;
      total += s.gain.xp;
      if (summaryXp || speakMin) total += (await bump({ xp: summaryXp, speakMin }, 'listen')).xp;
    } else {
      await db.immersion.add({ resourceId: r.id, minutes: mins, summary: said, score: res?.score, at: Date.now() });
      total += (await bump({ listenMin: mins, xp: Math.round(mins * XP.listenPerMin) + summaryXp, speakMin }, 'listen')).xp;
    }
    if (res) {
      await addCards(res.new_words.map((w) => ({ sw: w.sw, en: w.en })), 'immersion');
      for (const f of res.fixes) await logError({ said: f.said, correct: f.correct, tag: f.grammar ?? '', note: f.note ?? '', source: 'immersion' });
    }
    setSaved({ xp: total, complete });
  };

  if (saved !== null)
    return (
      <Celebration
        icon={saved.complete ? 'stamp' : 'listen'}
        title={saved.complete ? 'Stamp rally complete!' : 'Umesikiliza!'}
        lines={saved.complete ? [`+${saved.xp} XP`, `Every episode of ${r.title} stamped — hongera!`] : [`+${saved.xp} XP`, 'Listening time saved']}
        onClose={() => (saved.complete ? setSaved(null) : nav('/', { replace: true }))}
      />
    );

  return (
    <div>
      <TopBar title={r.title} />
      <div className="flex flex-col gap-4 px-4">
        <div className="card flex flex-col gap-3 p-4">
          <p className="text-sm">{r.note}</p>
          {r.videos ? (
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-kanga-600">
              <IconText name="external" size={16}>Whole playlist on YouTube</IconText>
            </a>
          ) : (
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              onClick={() => {
                if (!started) setStarted(Date.now());
              }}
            >
              <IconText name="play">Open & start listening</IconText>
            </a>
          )}
          <div className="text-xs text-slate-500">
            {r.mode === 'intensive'
              ? 'Intensive: 1) listen without subtitles 2) with Swahili subtitles 3) pause & shadow 2–3 lines 4) listen once more without subtitles.'
              : 'Extensive: relax and follow the gist. Don’t pause for every word — volume matters.'}
          </div>
        </div>

        {r.videos && <StampRally r={r as Resource & { videos: Video[] }} current={video?.id ?? null} onOpen={openVideo} onStamp={stamp} />}

        <div className="card flex flex-col gap-3 p-4">
          <div className="font-bold"><IconText name="timer">Listening time</IconText></div>
          {video && <div className="text-xs text-slate-500">Now: {video.title}</div>}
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
          {video ? 'Save & stamp this episode' : 'Save listening session'}
        </button>
      </div>
    </div>
  );
}
