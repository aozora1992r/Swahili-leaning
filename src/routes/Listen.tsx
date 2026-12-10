import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { RESOURCES, recommended } from '../content/immersion';
import { cefrProgress } from '../game/cefr';
import { statsFrom } from '../ai/context';
import { TopBar } from '../components/ui';
import type { Resource } from '../content/immersion';
import { Icon, IconText } from '../components/Icon';

const KIND: Record<Resource['kind'], string> = { video: 'video', podcast: 'mic', news: 'radio', story: 'book' };

function Row({ r, minutes }: { r: Resource; minutes: number }) {
  return (
    <Link to={`/listen/${r.id}`} className="card flex items-center gap-3 p-4">
      <Icon name={KIND[r.kind]} size={30} className="text-kanga-500" />
      <div className="flex-1">
        <div className="font-extrabold">{r.title}</div>
        <div className="line-clamp-2 text-xs text-slate-500">{r.note}</div>
        <div className="mt-1 flex gap-1">
          <span className="chip bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200">{r.level}</span>
          <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{r.mode === 'intensive' ? 'intensive' : 'extensive'}</span>
          {minutes > 0 && <span className="chip bg-emerald-100 text-emerald-700"><IconText name="check" size={14}>{Math.round(minutes)} min</IconText></span>}
        </div>
      </div>
    </Link>
  );
}

export default function ListenPage() {
  const data = useLiveQuery(async () => {
    const [cards, progress, days, log] = await Promise.all([db.cards.toArray(), db.unitProgress.toArray(), db.days.toArray(), db.immersion.toArray()]);
    const band = cefrProgress(statsFrom(cards, progress, days.reduce((a, d) => a + d.speakMin, 0), days.reduce((a, d) => a + d.listenMin, 0))).band;
    const mins: Record<string, number> = {};
    for (const l of log) mins[l.resourceId] = (mins[l.resourceId] ?? 0) + l.minutes;
    return { band, mins, total: days.reduce((a, d) => a + d.listenMin, 0) };
  }, []);
  const rec = data ? recommended(data.band) : [];
  return (
    <div>
      <TopBar title="Listen · Cultural immersion" />
      <div className="flex flex-col gap-4 px-4">
        <div className="card p-4 text-sm">
          <div className="font-bold"><IconText name="listen">{Math.round(data?.total ?? 0)} minutes listened so far</IconText></div>
          <div className="text-slate-500">
            Mix <b>intensive</b> (short clip, replay until you catch every word, then shadow) and <b>extensive</b> (longer, just enjoy and follow the story). B2 learners usually have 100+ hours of listening.
          </div>
        </div>
        <h2 className="text-lg font-black">Recommended for you ({data?.band ?? 'A2'} → +1)</h2>
        <div className="flex flex-col gap-3">
          {rec.map((r) => (
            <Row key={r.id} r={r} minutes={data?.mins[r.id] ?? 0} />
          ))}
        </div>
        <h2 className="text-lg font-black">All sources</h2>
        <div className="flex flex-col gap-3">
          {RESOURCES.filter((r) => !rec.includes(r)).map((r) => (
            <Row key={r.id} r={r} minutes={data?.mins[r.id] ?? 0} />
          ))}
        </div>
      </div>
    </div>
  );
}
