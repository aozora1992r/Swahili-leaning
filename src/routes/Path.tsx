import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { TRACKS, UNITS } from '../content';
import { TopBar } from '../components/ui';
import { Icon, IconText } from '../components/Icon';

const CROWN_COLORS = ['bg-slate-200 text-slate-500', 'bg-teal-200', 'bg-teal-300', 'bg-amber-300', 'bg-amber-400', 'bg-orange-400'];

export default function PathPage() {
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const progress = useLiveQuery(() => db.unitProgress.toArray(), []);
  const lvl = (id: string) => progress?.find((p) => p.unitId === id)?.level ?? 0;

  return (
    <div>
      <TopBar title="Learning path" back={false} />
      <div className="flex flex-col gap-6 px-4">
        {TRACKS.map((t) => (
          <section key={t.id}>
            <h2 className="text-lg font-black">{t.title}</h2>
            <p className="mb-3 text-sm text-slate-500">{t.desc}</p>
            <div className="flex flex-col items-center gap-3">
              {UNITS.filter((u) => u.track === t.id).map((u, i) => {
                const l = lvl(u.id);
                const current = profile?.currentUnit === u.id;
                const offset = [0, 40, 60, 40, 0, -40, -60, -40][i % 8];
                return (
                  <Link key={u.id} to={`/unit/${u.id}`} className="flex w-full flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
                    <div
                      className={`relative grid h-20 w-20 place-items-center rounded-full shadow-[0_6px_0_rgba(0,0,0,.15)] ring-4 ${
                        current ? 'bg-kanga-500 ring-sun-400 animate-pulse' : l >= 3 ? 'bg-amber-300 ring-amber-500' : l > 0 ? 'bg-teal-200 ring-teal-400' : 'bg-white ring-slate-200 dark:bg-slate-800 dark:ring-slate-700'
                      }`}
                    >
                      <Icon name={u.icon} size={34} className={current ? 'text-white' : 'text-slate-700 dark:text-slate-200'} />
                      <span className={`chip absolute -bottom-2 ${CROWN_COLORS[l]} text-[10px] text-slate-900`}><IconText name="crown" size={11}>{l}</IconText></span>
                    </div>
                    <div className="mt-3 text-center text-sm font-bold">
                      {u.num}. {u.title}
                    </div>
                    <div className="text-center text-xs text-slate-500">{u.titleSw}</div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
