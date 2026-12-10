import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { SCENARIOS } from '../content/scenarios';
import { TopBar } from '../components/ui';
import { Icon, IconText } from '../components/Icon';

export default function SpeakPage() {
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const done = profile?.scenariosDone ?? [];
  return (
    <div>
      <TopBar title="Speak" back={false} />
      <div className="flex flex-col gap-4 px-4">
        <Link to="/shadow" className="card flex items-center gap-4 bg-gradient-to-r from-orange-400 to-rose-400 p-4 text-white">
          <Icon name="parrot" size={40} />
          <div className="flex-1">
            <div className="text-lg font-black">Shadowing</div>
            <div className="text-sm opacity-90">Listen → repeat at the same time → record → compare. 5 minutes a day trains your ear and mouth together.</div>
          </div>
        </Link>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black">Conversation Partner</h2>
          <span className="chip bg-slate-100 text-slate-500 dark:bg-slate-800">{profile?.aiMode === 'gemini' ? <IconText name="bot" size={14}>in-app (Gemini)</IconText> : <IconText name="send" size={14}>hand-off</IconText>}</span>
        </div>
        <p className="-mt-2 text-sm text-slate-500">Role-play real Kenyan situations. Mistakes are corrected on the spot and saved for review.</p>
        <div className="flex flex-col gap-3">
          {SCENARIOS.map((s) => (
            <Link key={s.id} to={`/speak/${s.id}`} className="card flex items-center gap-4 p-4">
              <Icon name={s.icon} size={36} className="text-kanga-500" />
              <div className="flex-1">
                <div className="font-extrabold">
                  {s.title} {done.includes(s.id) && <Icon name="checkCircle" size={16} className="align-[-2px] text-emerald-500" />}
                </div>
                <div className="line-clamp-2 text-xs text-slate-500">{s.setup}</div>
              </div>
              <span className="chip bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-200">{s.level}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
