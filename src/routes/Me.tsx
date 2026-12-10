import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { addDays, dayKey, weekKey } from '../lib/date';
import { cefrProgress } from '../game/cefr';
import { BADGES } from '../game/badges';
import { levelFromXp } from '../game/xp';
import { statsFrom } from '../ai/context';
import { AudioButton, ProgressBar, Ring, TopBar } from '../components/ui';
import { Icon, IconText } from '../components/Icon';

export default function MePage() {
  const d = useLiveQuery(async () => {
    const [profile, cards, progress, days, errors] = await Promise.all([
      db.profile.get('me'),
      db.cards.toArray(),
      db.unitProgress.toArray(),
      db.days.toArray(),
      db.errors.orderBy('at').reverse().toArray(),
    ]);
    const speak = days.reduce((a, x) => a + x.speakMin, 0);
    const listen = days.reduce((a, x) => a + x.listenMin, 0);
    const today = dayKey();
    const week: { date: string; listen: number; speak: number; xp: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const k = addDays(today, -i);
      const day = days.find((x) => x.date === k);
      week.push({ date: k, listen: day?.listenMin ?? 0, speak: day?.speakMin ?? 0, xp: day?.xp ?? 0 });
    }
    const thisWeek = weekKey(today);
    const lastWeek = weekKey(addDays(thisWeek, -1));
    const xpThis = days.filter((x) => weekKey(x.date) === thisWeek).reduce((a, x) => a + x.xp, 0);
    const xpLast = days.filter((x) => weekKey(x.date) === lastWeek).reduce((a, x) => a + x.xp, 0);
    const tagCounts = new Map<string, number>();
    for (const e of errors) if (e.tag) tagCounts.set(e.tag, (tagCounts.get(e.tag) ?? 0) + 1);
    return { profile, cards, progress, speak, listen, week, xpThis, xpLast, errors, tags: [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6) };
  }, []);
  if (!d?.profile) return null;
  const cefr = cefrProgress(statsFrom(d.cards, d.progress, d.speak, d.listen));
  const lvl = levelFromXp(d.profile.totalXp);
  const maxBar = Math.max(10, ...d.week.map((w) => w.listen + w.speak));

  return (
    <div>
      <TopBar title="Me" back={false} right={<Link to="/settings" className="text-slate-500" aria-label="Settings"><Icon name="settings" size={26} /></Link>} />
      <div className="flex flex-col gap-4 px-4">
        <section className="card flex flex-col gap-4 p-4">
          <div className="flex items-center gap-4">
            <Ring value={cefr.overall} color="#0f766e" size={88} stroke={10}>
              <div className="text-center">
                <div className="text-xl font-black">{cefr.band}</div>
                <div className="text-[10px] text-slate-500">→ {cefr.next}</div>
              </div>
            </Ring>
            <div className="flex-1 text-sm">
              <div className="font-black">CEFR journey · A2 → B2</div>
              <div className="text-slate-500">A motivation meter built from your practice (not an official test).</div>
            </div>
          </div>
          {(
            [
              ['library', 'Known phrases', cefr.parts.vocab, `${d.cards.filter((c) => c.state === 2 && c.stability >= 7).length}`],
              ['puzzle', 'Grammar units mastered', cefr.parts.grammar, `${d.progress.filter((p) => p.level >= 3).length}`],
              ['speak', 'Speaking time', cefr.parts.speaking, `${Math.round(d.speak)} min`],
              ['listen', 'Listening time', cefr.parts.listening, `${Math.round(d.listen)} min`],
            ] as const
          ).map(([ic, label, v, n]) => (
            <div key={label}>
              <div className="flex justify-between text-sm font-semibold">
                <IconText name={ic}>{label}</IconText>
                <span className="text-slate-500">{n}</span>
              </div>
              <ProgressBar value={v} className="mt-1 h-2" />
            </div>
          ))}
        </section>

        <section className="grid grid-cols-3 gap-3 text-center">
          <div className="card p-3">
            <div className="text-2xl font-black text-orange-500"><IconText name="flame" size={22}>{d.profile.streak}</IconText></div>
            <div className="text-xs text-slate-500">best {d.profile.longestStreak}</div>
          </div>
          <div className="card p-3">
            <div className="text-2xl font-black text-amber-500">Lv {lvl.level}</div>
            <div className="text-xs text-slate-500">{d.profile.totalXp} XP</div>
          </div>
          <div className="card p-3">
            <div className="text-2xl font-black text-sky-500">{d.cards.length}</div>
            <div className="text-xs text-slate-500">cards</div>
          </div>
        </section>

        <section className="card p-4">
          <h2 className="mb-3 font-black">This week · listening & speaking</h2>
          <div className="flex h-32 items-end gap-2">
            {d.week.map((w) => (
              <div key={w.date} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex w-full flex-1 flex-col justify-end overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                  <div className="w-full bg-orange-400" style={{ height: `${(w.speak / maxBar) * 100}%` }} />
                  <div className="w-full bg-violet-500" style={{ height: `${(w.listen / maxBar) * 100}%` }} />
                </div>
                <div className="text-[10px] text-slate-500">{['S', 'M', 'T', 'W', 'T', 'F', 'S'][new Date(w.date + 'T00:00').getDay()]}</div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-3 text-xs">
            <span>
              <span className="inline-block h-2 w-2 rounded-full bg-violet-500" /> listening
            </span>
            <span>
              <span className="inline-block h-2 w-2 rounded-full bg-orange-400" /> speaking
            </span>
          </div>
        </section>

        <section className="card p-4">
          <h2 className="mb-2 font-black"><IconText name="ghost">Ghost league</IconText></h2>
          <p className="mb-3 text-xs text-slate-500">Race against last week’s you.</p>
          {(
            [
              ['You (this week)', d.xpThis, 'bg-kanga-500'],
              ['Ghost (last week)', d.xpLast, 'bg-slate-400'],
            ] as const
          ).map(([n, xp, c]) => (
            <div key={n} className="mb-2">
              <div className="flex justify-between text-sm font-semibold">
                <span>{n}</span>
                <span>{xp} XP</span>
              </div>
              <ProgressBar value={xp / Math.max(1, d.xpThis, d.xpLast)} color={c} className="h-2" />
            </div>
          ))}
          <div className="text-sm font-bold">{d.xpThis >= d.xpLast ? (d.xpThis ? <IconText name="trophy" size={16}>You’re ahead of your ghost!</IconText> : 'Start the week strong!') : `${d.xpLast - d.xpThis} XP to beat your ghost`}</div>
        </section>

        <section className="card p-4">
          <h2 className="mb-3 font-black">Badges</h2>
          <div className="grid grid-cols-3 gap-3">
            {BADGES.map((b) => {
              const has = d.profile!.badges.includes(b.id);
              return (
                <div key={b.id} className={`flex flex-col items-center gap-1 rounded-2xl p-2 text-center ${has ? 'bg-amber-50 dark:bg-amber-950' : 'opacity-40 grayscale'}`}>
                  <Icon name={b.icon} size={30} className={has ? 'text-amber-500' : ''} />
                  <div className="text-[11px] font-bold leading-tight">{b.name}</div>
                  <div className="text-[10px] leading-tight text-slate-500">{b.desc}</div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="errors" className="card p-4">
          <h2 className="mb-1 font-black"><IconText name="pencil">My mistakes</IconText></h2>
          <p className="mb-3 text-xs text-slate-500">Collected from conversations and lessons. Each comes back as a “say it correctly” drill until you get it right twice.</p>
          {!!d.tags.length && (
            <div className="mb-3 flex flex-wrap gap-1">
              {d.tags.map(([t, n]) => (
                <span key={t} className="chip bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-200">
                  {t} ×{n}
                </span>
              ))}
            </div>
          )}
          <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
            {d.errors.slice(0, 40).map((e) => (
              <div key={e.id} className="flex items-start gap-2 py-2 text-sm">
                <AudioButton text={e.correct} size="sm" />
                <div className="flex-1">
                  <div className="text-rose-500 line-through">{e.said}</div>
                  <div className="font-bold">{e.correct}</div>
                  {e.note && <div className="text-xs text-slate-500">{e.note}</div>}
                </div>
                <span className="text-xs">{e.drilled >= 2 ? <Icon name="checkCircle" size={16} className="text-emerald-500" /> : `${e.drilled}/2`}</span>
              </div>
            ))}
            {!d.errors.length && <div className="text-sm text-slate-500">No mistakes logged yet. Talk more — mistakes are how you learn!</div>}
          </div>
        </section>
      </div>
    </div>
  );
}
