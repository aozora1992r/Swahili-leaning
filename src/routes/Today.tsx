import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, updateProfile } from '../db/db';
import { counts, openChest } from '../db/actions';
import { dayKey } from '../lib/date';
import { unitById } from '../content';
import { GOALS, levelFromXp } from '../game/xp';
import { cefrProgress } from '../game/cefr';
import { statsFrom } from '../ai/context';
import { ProgressBar, Ring, Sheet, Celebration } from '../components/ui';
import { Icon, IconText } from '../components/Icon';

const RINGS = [
  { key: 'review', label: 'Review', icon: 'review', color: '#0ea5e9', to: '/review/session', mins: '~7 min' },
  { key: 'lesson', label: 'Lesson', icon: 'lesson', color: '#0f766e', to: '', mins: '~8 min' },
  { key: 'listen', label: 'Listen', icon: 'listen', color: '#8b5cf6', to: '/listen', mins: '~8 min' },
  { key: 'speak', label: 'Speak', icon: 'speak', color: '#f97316', to: '/speak', mins: '~7 min' },
] as const;

function Onboarding({ onDone }: { onDone: () => void }) {
  const [goal, setGoal] = useState(50);
  const [start, setStart] = useState('A1');
  return (
    <Sheet open onClose={() => {}} title="Karibu! Let’s set up">
      <div className="flex flex-col gap-5">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          This app trains <b>listening and speaking</b> for life in Kenya — from A2 to B2. Every day: Review → Lesson → Listen → Speak.
        </p>
        <div>
          <div className="mb-2 font-bold">Daily goal</div>
          <div className="grid grid-cols-3 gap-2">
            {GOALS.map((g) => (
              <button key={g.xp} onClick={() => setGoal(g.xp)} className={`option text-center ${goal === g.xp ? 'option-selected' : ''}`}>
                <div>{g.label}</div>
                <div className="text-xs font-normal text-slate-500">
                  {g.xp} XP · {g.desc}
                </div>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 font-bold">Where to start?</div>
          <div className="flex flex-col gap-2">
            {[
              { id: 'A1', t: 'Unit 1 — refresh everything (recommended)', d: 'Lessons are quick; use “Test out” to skip what you know.' },
              { id: 'A7', t: 'Unit 7 — start of JICA Book Ⅱ', d: 'If Book Ⅰ still feels solid.' },
              { id: 'B1', t: 'Track B — B1', d: 'If all 14 JICA lessons feel comfortable.' },
            ].map((o) => (
              <button key={o.id} onClick={() => setStart(o.id)} className={`option ${start === o.id ? 'option-selected' : ''}`}>
                <div>{o.t}</div>
                <div className="text-xs font-normal text-slate-500">{o.d}</div>
              </button>
            ))}
          </div>
        </div>
        <button
          className="btn-primary"
          onClick={async () => {
            await updateProfile({ dailyGoal: goal, currentUnit: start, onboarded: true });
            onDone();
          }}
        >
          Tuanze! (Let’s start)
        </button>
        <p className="text-xs text-slate-500">AI features work for free: hand-off to ChatGPT/Claude/Gemini, or add a free Gemini key later in Settings for in-app voice.</p>
      </div>
    </Sheet>
  );
}

export default function TodayPage() {
  const nav = useNavigate();
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const day = useLiveQuery(() => db.days.get(dayKey()), []);
  const c = useLiveQuery(() => counts(), [day?.reviews]);
  const progress = useLiveQuery(() => db.unitProgress.toArray(), []);
  const totals = useLiveQuery(async () => {
    const ds = await db.days.toArray();
    const cards = await db.cards.toArray();
    return { cards, speak: ds.reduce((a, d) => a + d.speakMin, 0), listen: ds.reduce((a, d) => a + d.listenMin, 0) };
  }, [day?.xp]);
  const errorsOpen = useLiveQuery(() => db.errors.filter((e) => e.drilled < 2).count(), []);
  const [chest, setChest] = useState(0);

  if (!profile || !day) return <div className="p-6 text-center text-slate-400">Loading…</div>;

  const unit = unitById(profile.currentUnit);
  const unitLevel = progress?.find((p) => p.unitId === profile.currentUnit)?.level ?? 0;
  const lvl = levelFromXp(profile.totalXp);
  const cefr = totals && progress ? cefrProgress(statsFrom(totals.cards, progress, totals.speak, totals.listen)) : null;
  const allQuests = day.quests.length > 0 && day.quests.every((q) => q.progress >= q.target);
  const ringDone = Object.values(day.rings).filter(Boolean).length;

  return (
    <div className="flex flex-col gap-4 px-4">
      {!profile.onboarded && <Onboarding onDone={() => {}} />}
      {chest > 0 && <Celebration icon="gift" title={`+${chest} XP`} lines={['All daily quests complete!', 'Tutaonana kesho']} onClose={() => setChest(0)} />}

      <header className="safe-top flex items-center gap-3 pt-2">
        <div className="flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1.5 font-black text-orange-600 dark:bg-orange-950">
          <span className={profile.streak > 0 && day.rings.review !== undefined ? 'animate-flame' : ''}><Icon name="flame" size={20} /></span> {profile.streak}
        </div>
        <div className="flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1.5 font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300" title="Streak Freezes">
          <Icon name="freeze" size={18} /> {profile.freezes}
        </div>
        <div className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300"><Icon name="star" size={18} /> Lv {lvl.level}</div>
        <Link to="/settings" className="ml-auto text-slate-500" aria-label="Settings">
          <Icon name="settings" size={26} />
        </Link>
      </header>

      <section className="card p-4">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-sm font-bold text-slate-500">Today’s goal</div>
            <div className="text-2xl font-black">
              {day.xp} <span className="text-base font-bold text-slate-400">/ {profile.dailyGoal} XP</span>
            </div>
          </div>
          <div className="text-right text-xs text-slate-500">
            <IconText name="listen" size={14}>{Math.round(day.listenMin)} min</IconText> · <IconText name="speak" size={14}>{Math.round(day.speakMin)} min</IconText>
          </div>
        </div>
        <ProgressBar value={day.xp / profile.dailyGoal} color={day.xp >= profile.dailyGoal ? 'bg-sun-400' : 'bg-kanga-500'} className="mt-2" />
        {day.xp >= profile.dailyGoal && <div className="mt-2 text-sm font-bold text-amber-600"><IconText name="party" size={16}>Goal reached — vizuri sana!</IconText></div>}
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg font-black">Today’s plan</h2>
          <span className="text-sm font-bold text-slate-500">{ringDone}/4 {ringDone === 4 ? <IconText name="star" size={14}>Perfect day!</IconText> : ''}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {RINGS.map((r) => {
            const done = day.rings[r.key];
            const sub =
              r.key === 'review'
                ? `${c?.due ?? 0} due · ${Math.min(c?.queued ?? 0, profile.newPerDay)} new`
                : r.key === 'lesson'
                  ? unit?.title ?? ''
                  : r.key === 'listen'
                    ? 'Video · podcast · news'
                    : 'Chat · role-play · shadowing';
            const to = r.key === 'lesson' ? `/lesson/${profile.currentUnit}` : r.to;
            return (
              <button key={r.key} onClick={() => nav(to)} className={`card flex flex-col items-start gap-2 p-3 text-left active:scale-[.98] ${done ? 'ring-2 ring-emerald-400' : ''}`}>
                <div className="flex w-full items-center justify-between">
                  <Ring value={done ? 1 : 0} color={r.color} size={48} stroke={6}>
                    <Icon name={done ? 'check' : r.icon} size={22} className={done ? 'text-emerald-500' : ''} />
                  </Ring>
                  <span className="text-xs text-slate-400">{r.mins}</span>
                </div>
                <div className="font-extrabold">{r.label}</div>
                <div className="line-clamp-1 text-xs text-slate-500">{sub}</div>
              </button>
            );
          })}
        </div>
        {unit && (
          <p className="mt-2 text-xs text-slate-500">
            Lesson: Unit {unit.num} · Level {unitLevel}/5 · <Link className="underline" to={`/unit/${unit.id}`}>grammar notes</Link>
          </p>
        )}
      </section>

      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-black">Daily quests</h2>
          <button
            className={`${allQuests && !day.chestOpened ? 'animate-bounce' : 'opacity-40'}`}
            disabled={!allQuests || day.chestOpened}
            onClick={async () => setChest(await openChest())}
            aria-label="Open chest"
          >
            <Icon name={day.chestOpened ? 'inbox' : 'gift'} size={30} />
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {day.quests.map((q) => (
            <div key={q.id}>
              <div className="flex justify-between text-sm font-semibold">
                <span>
                  {q.progress >= q.target && <Icon name="checkCircle" size={14} className="mr-1 align-[-2px] text-emerald-500" />}
                  {q.label}
                </span>
                <span className="text-slate-400">
                  {q.progress}/{q.target}
                </span>
              </div>
              <ProgressBar value={q.progress / q.target} color="bg-sun-400" className="mt-1 h-2" />
            </div>
          ))}
        </div>
      </section>

      {!!errorsOpen && (
        <Link to="/me#errors" className="card flex items-center gap-3 p-4">
          <Icon name="pencil" size={28} className="text-rose-500" />
          <div className="flex-1">
            <div className="font-bold">{errorsOpen} mistake{errorsOpen > 1 ? 's' : ''} to fix</div>
            <div className="text-xs text-slate-500">They come back in your lessons until you get them right.</div>
          </div>
          <Icon name="next" size={20} className="text-slate-400" />
        </Link>
      )}

      {cefr && (
        <Link to="/me" className="card flex items-center gap-4 p-4">
          <Ring value={cefr.overall} color="#0f766e" size={60} stroke={7}>
            <span className="text-sm font-black">{cefr.band}</span>
          </Ring>
          <div className="flex-1">
            <div className="font-bold">
              On the way to {cefr.next}: {Math.round(cefr.pct * 100)}%
            </div>
            <div className="text-xs text-slate-500">A2 → B2 journey · tap for details</div>
          </div>
        </Link>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Link to="/cards" className="btn-ghost text-sm">
          <IconText name="cards">Flashcards</IconText>
        </Link>
        <Link to="/import" className="btn-ghost text-sm">
          <IconText name="download">Import AI results</IconText>
        </Link>
      </div>
    </div>
  );
}
