import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Rating, type Grade } from 'ts-fsrs';
import { db } from '../db/db';
import { bump, counts, rateCard, reviewQueue, type Gain } from '../db/actions';
import { previewIntervals, State } from '../srs/fsrs';
import { AudioButton, Celebration, Empty, ProgressBar, RecordButton, TopBar, useAudioAvailable } from '../components/ui';
import { XP } from '../game/xp';
import { playSfx } from '../audio/sfx';
import type { CardRow } from '../types';
import { Icon, IconText } from '../components/Icon';

type Mode = 'listen' | 'speak' | 'cloze';

function modeFor(c: CardRow): Mode {
  if (c.state === State.New || c.reps < 2) return 'listen';
  const hasCloze = !!c.exSw && c.exSw.toLowerCase().includes(c.sw.toLowerCase().replace(/[?!.]/g, '').split(' ')[0]);
  const modes: Mode[] = hasCloze ? ['speak', 'listen', 'cloze'] : ['speak', 'listen'];
  return modes[c.reps % modes.length];
}

function blankOut(sentence: string, phrase: string): string {
  const first = phrase.replace(/[?!.…]/g, '').split(' ')[0];
  const re = new RegExp(first.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  return sentence.replace(re, '_____');
}

function CardView({ card, mode, audioOk, onRate }: { card: CardRow; mode: Mode; audioOk: boolean; onRate: (g: Grade) => void }) {
  const [shown, setShown] = useState(false);
  const iv = previewIntervals(card);
  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="text-sm font-bold uppercase tracking-wide text-kanga-500">
        {mode === 'listen' ? <IconText name="listen">Listen · what does it mean?</IconText> : mode === 'speak' ? <IconText name="speak">Say it in Swahili</IconText> : <IconText name="notebook">Which phrase fits? (say it)</IconText>}
      </div>
      <div className="card flex min-h-48 flex-col items-center justify-center gap-3 p-6 text-center">
        {mode === 'listen' && (
          <>
            <AudioButton text={card.sw} autoPlay size="lg" />
            {(!audioOk || shown) && <div className="text-3xl font-black">{card.sw}</div>}
          </>
        )}
        {mode === 'speak' && <div className="text-2xl font-black">{card.en}</div>}
        {mode === 'cloze' && card.exSw && (
          <>
            <div className="text-xl font-bold">{shown ? card.exSw : blankOut(card.exSw, card.sw)}</div>
            <div className="text-sm text-slate-500">{card.exEn}</div>
          </>
        )}
        {shown && (
          <div className="animate-rise flex flex-col items-center gap-2">
            {mode !== 'listen' && (
              <div className="flex items-center gap-2">
                <AudioButton text={card.sw} autoPlay size="sm" />
                <span className="text-2xl font-black">{card.sw}</span>
              </div>
            )}
            {mode !== 'speak' && <div className="text-lg text-slate-600 dark:text-slate-300">{card.en}</div>}
            {card.exSw && mode !== 'cloze' && (
              <div className="mt-2 rounded-xl bg-sand-100 p-3 text-left text-sm dark:bg-slate-800">
                <div className="flex items-center gap-2 font-semibold">
                  <AudioButton text={card.exSw} size="sm" /> {card.exSw}
                </div>
                <div className="text-slate-500">{card.exEn}</div>
              </div>
            )}
            {card.note && <div className="text-xs text-amber-700 dark:text-amber-300"><IconText name="compass" size={14}>{card.note}</IconText></div>}
          </div>
        )}
      </div>
      {mode !== 'listen' && !shown && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-slate-500">Say it out loud before you check.</p>
          <RecordButton compact />
        </div>
      )}
      <div className="safe-bottom fixed inset-x-0 bottom-0 bg-sand-50/95 p-4 dark:bg-[#0b1215]/95">
        <div className="mx-auto max-w-md">
          {!shown ? (
            <button className="btn-primary w-full" onClick={() => setShown(true)}>
              Show answer
            </button>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  [Rating.Again, 'Again', iv.again, 'bg-rose-500 text-white'],
                  [Rating.Hard, 'Hard', iv.hard, 'bg-amber-400 text-slate-900'],
                  [Rating.Good, 'Good', iv.good, 'bg-emerald-500 text-white'],
                  [Rating.Easy, 'Easy', iv.easy, 'bg-sky-500 text-white'],
                ] as const
              ).map(([g, label, when, cls]) => (
                <button key={label} className={`btn flex-col gap-0 px-1 py-2 ${cls}`} onClick={() => onRate(g as Grade)}>
                  <span className="text-sm">{label}</span>
                  <span className="text-[10px] opacity-80">{when}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Session() {
  const nav = useNavigate();
  const audio = useAudioAvailable();
  const [queue, setQueue] = useState<CardRow[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(0);
  const [again, setAgain] = useState<Set<string>>(new Set());
  const [end, setEnd] = useState<Gain | null>(null);
  const [ringGiven, setRingGiven] = useState(false);

  useEffect(() => {
    reviewQueue().then(setQueue);
  }, []);

  if (!queue) return <div className="grid h-[80vh] place-items-center text-slate-400">Loading…</div>;
  if (!queue.length)
    return (
      <div>
        <TopBar title="Review" />
        <div className="px-4">
          <Empty icon="palm" title="Nothing to review right now">
            Do a lesson or import words from a conversation — new cards appear here.
          </Empty>
        </div>
      </div>
    );

  const finishSession = async (n: number) => {
    const gain = await bump({}, ringGiven ? undefined : 'review');
    setEnd({ ...gain, xp: n * XP.review + gain.xp });
  };

  const onRate = async (g: Grade) => {
    const card = queue[idx];
    playSfx(g === Rating.Again ? 'wrong' : g === Rating.Hard ? 'close' : 'correct');
    const updated = await rateCard(card, g, modeFor(card));
    const n = done + 1;
    setDone(n);
    const giveRing = !ringGiven && n >= 10;
    if (giveRing) setRingGiven(true);
    await bump({ xp: XP.review, reviews: 1 }, giveRing ? 'review' : undefined);
    let q = queue;
    if (g === Rating.Again && !again.has(card.id)) {
      q = [...queue, updated];
      setQueue(q);
      setAgain(new Set(again).add(card.id));
    }
    if (idx + 1 >= q.length) await finishSession(n);
    else setIdx(idx + 1);
  };

  if (end)
    return (
      <Celebration
        icon="brain"
        title="Review done!"
        lines={[`${done} cards reviewed`, `+${end.xp} XP`, ...(end.streakExtended ? [<IconText key="s" name="flame">Streak extended!</IconText>] : []), ...end.questsDone.map((q) => <IconText key={q} name="checkCircle">{q}</IconText>), ...end.badges.map((b) => <IconText key={b.id} name={b.icon}>{b.name}</IconText>)]}
        onClose={() => nav('/', { replace: true })}
      />
    );

  const card = queue[idx];
  return (
    <div className="flex min-h-[100dvh] flex-col px-4 pb-32">
      <div className="safe-top flex items-center gap-3 pb-3">
        <button aria-label="Quit" className="text-slate-400" onClick={() => (done ? finishSession(done) : nav(-1))}>
          <Icon name="cross" size={26} />
        </button>
        <ProgressBar value={idx / queue.length} color="bg-sky-500" />
        <span className="text-sm font-bold text-slate-400">
          {idx + 1}/{queue.length}
        </span>
      </div>
      {card.introduced === 0 && <div className="mb-2 chip self-start bg-emerald-100 text-emerald-700"><IconText name="sparkles" size={14}>New card</IconText></div>}
      <CardView key={card.id + idx} card={card} mode={modeFor(card)} audioOk={audio.any} onRate={onRate} />
    </div>
  );
}

export default function ReviewPage({ session = false }: { session?: boolean }) {
  const nav = useNavigate();
  const c = useLiveQuery(() => counts(), []);
  const recent = useLiveQuery(() => db.cards.orderBy('createdAt').reverse().limit(30).toArray(), []);
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  if (session) return <Session />;
  return (
    <div>
      <TopBar title="Review" back={false} />
      <div className="flex flex-col gap-4 px-4">
        <div className="card grid grid-cols-3 gap-2 p-4 text-center">
          <div>
            <div className="text-2xl font-black text-sky-600">{c?.due ?? 0}</div>
            <div className="text-xs text-slate-500">due now</div>
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-600">{Math.min(c?.queued ?? 0, profile?.newPerDay ?? 15)}</div>
            <div className="text-xs text-slate-500">new today</div>
          </div>
          <div>
            <div className="text-2xl font-black text-amber-600">{c?.known ?? 0}</div>
            <div className="text-xs text-slate-500">known</div>
          </div>
        </div>
        <button className="btn-primary" onClick={() => nav('/review/session')}>
          <IconText name="review">Start review</IconText>
        </button>
        <p className="text-xs text-slate-500">
          Spaced repetition (FSRS): each card comes back just before you’d forget it. {c?.queued ?? 0} cards waiting in the new-card queue · limit {profile?.newPerDay ?? 15}/day (change in Settings).
        </p>
        <Link to="/cards" className="btn-ghost">
          <IconText name="cards">Flashcard Creator & deck</IconText>
        </Link>
        <h2 className="mt-2 font-black">Recently added</h2>
        <div className="card divide-y divide-slate-100 dark:divide-slate-800">
          {(recent ?? []).map((r) => (
            <div key={r.id} className="flex items-center gap-3 p-3">
              <AudioButton text={r.sw} size="sm" />
              <div className="flex-1">
                <div className="font-semibold">{r.sw}</div>
                <div className="text-xs text-slate-500">{r.en}</div>
              </div>
              <span className="chip bg-slate-100 text-slate-500 dark:bg-slate-800">{r.source}</span>
            </div>
          ))}
          {!recent?.length && <div className="p-4 text-sm text-slate-500">No cards yet — finish your first lesson!</div>}
        </div>
      </div>
    </div>
  );
}
