import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { TopBar } from '../components/ui';
import { ImportPanel } from '../components/ai';

export default function ImportPage() {
  const history = useLiveQuery(() => db.imports.orderBy('at').reverse().limit(20).toArray(), []);
  return (
    <div>
      <TopBar title="Import AI results" />
      <div className="flex flex-col gap-4 px-4">
        <p className="text-sm text-slate-500">
          After a session in ChatGPT / Claude / Gemini, type <b>END</b> to get the <code>swa-log</code> block, copy it and paste it here. New phrases go to your Review queue, mistakes to your drill list, and minutes count toward your rings and CEFR meter.
        </p>
        <ImportPanel />
        <h2 className="font-black">History</h2>
        <div className="card divide-y divide-slate-100 dark:divide-slate-800">
          {(history ?? []).map((h) => (
            <div key={h.id} className="flex justify-between p-3 text-sm">
              <span className="font-semibold">{h.kind}</span>
              <span className="text-slate-500">{new Date(h.at).toLocaleString()}</span>
            </div>
          ))}
          {!history?.length && <div className="p-3 text-sm text-slate-500">Nothing imported yet.</div>}
        </div>
      </div>
    </div>
  );
}
