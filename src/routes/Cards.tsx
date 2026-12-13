import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { addCards } from '../db/actions';
import { AudioButton, TopBar } from '../components/ui';
import { HandoffLauncher, ImportPanel } from '../components/ai';
import { flashcardPrompt } from '../ai/prompts';
import { buildLearnerContext } from '../ai/context';
import { askText, geminiReady } from '../ai/service';
import { parseSwaLog } from '../ai/swaLog';
import { applySwaLog } from '../db/actions';
import { isKnown } from '../srs/fsrs';
import { dayKey } from '../lib/date';
import { IconText } from '../components/Icon';
import { UnknownWords } from '../components/lookup';

export default function CardsPage() {
  const [words, setWords] = useState('');
  const [sw, setSw] = useState('');
  const [en, setEn] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('');
  const [tab, setTab] = useState<'deck' | 'unknown'>(() => (location.hash.includes('unknown') ? 'unknown' : 'deck'));
  const unknownCount = useLiveQuery(() => db.lookups.filter((r) => !r.cardId).count(), []);
  const ready = useLiveQuery(() => geminiReady(), []);
  const cards = useLiveQuery(() => db.cards.orderBy('createdAt').reverse().toArray(), []);
  const today = useLiveQuery(async () => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    return db.cards.filter((c) => c.createdAt >= start.getTime() || (c.introducedAt ?? 0) >= start.getTime()).toArray();
  }, [dayKey()]);

  const todaysWords = () => (today ?? []).map((c) => c.sw).join(', ');

  const generate = async () => {
    setBusy(true);
    setMsg('');
    try {
      const text = await askText(flashcardPrompt(words || todaysWords(), await buildLearnerContext()));
      const r = parseSwaLog(text);
      if (!r.ok) throw new Error(r.error);
      const res = await applySwaLog({ ...r.log, activity: 'flashcards' }, text);
      setMsg(`Added ${res.cardsAdded} cards to your new-card queue.`);
      setWords('');
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const shown = (cards ?? []).filter((c) => !filter || c.sw.toLowerCase().includes(filter.toLowerCase()) || c.en.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <TopBar title="Flashcards" />
      <div className="flex flex-col gap-4 px-4">
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1 text-sm font-bold dark:bg-slate-800" role="tablist">
          {(['deck', 'unknown'] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={`rounded-xl py-2 ${tab === t ? 'bg-white shadow dark:bg-slate-900' : 'text-slate-500'}`}
              onClick={() => setTab(t)}
            >
              {t === 'deck' ? 'Deck & creator' : `Unknown words${unknownCount ? ` (${unknownCount})` : ''}`}
            </button>
          ))}
        </div>
        {tab === 'unknown' ? (
          <UnknownWords />
        ) : (
          <>
        <section className="card flex flex-col gap-3 p-4">
          <h2 className="font-black"><IconText name="bot">Make cards with AI</IconText></h2>
          <p className="text-sm text-slate-500">
            Type words you heard today (Swahili or English, comma-separated). Leave empty to use today’s words. Each card gets a meaning, a Kenyan example sentence and the noun class.
          </p>
          <textarea className="input h-24" placeholder="e.g. foleni, kuchelewa, receipt, landlord…" value={words} onChange={(e) => setWords(e.target.value)} />
          {ready ? (
            <button className="btn-primary" disabled={busy} onClick={generate}>
              {busy ? 'Creating…' : 'Create cards'}
            </button>
          ) : (
            <>
              <HandoffLauncher buildPrompt={async () => flashcardPrompt(words || todaysWords(), await buildLearnerContext())} />
              <ImportPanel hint="Paste the swa-log with your new cards here…" />
            </>
          )}
          {msg && <p className="text-sm font-semibold text-kanga-600">{msg}</p>}
        </section>

        <section className="card flex flex-col gap-2 p-4">
          <h2 className="font-black"><IconText name="pencil">Add a card yourself</IconText></h2>
          <input className="input" placeholder="Swahili (e.g. Nishukishe hapa)" value={sw} onChange={(e) => setSw(e.target.value)} />
          <input className="input" placeholder="English meaning" value={en} onChange={(e) => setEn(e.target.value)} />
          <button
            className="btn-ghost"
            disabled={!sw.trim() || !en.trim()}
            onClick={async () => {
              const n = await addCards([{ sw: sw.trim(), en: en.trim() }], 'manual');
              setMsg(n ? 'Card added to the new-card queue.' : 'You already have this card.');
              setSw('');
              setEn('');
            }}
          >
            Add card
          </button>
        </section>

        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-black">Deck ({cards?.length ?? 0})</h2>
            <span className="text-xs text-slate-500">{(cards ?? []).filter(isKnown).length} known</span>
          </div>
          <input className="input mb-2" placeholder="Search…" value={filter} onChange={(e) => setFilter(e.target.value)} />
          <div className="card divide-y divide-slate-100 dark:divide-slate-800">
            {shown.slice(0, 200).map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-3">
                <AudioButton text={c.sw} size="sm" />
                <div className="flex-1">
                  <div className="font-semibold">{c.sw}</div>
                  <div className="text-xs text-slate-500">{c.en}</div>
                </div>
                <div className="text-right text-[10px] text-slate-400">
                  {c.introduced ? (isKnown(c) ? <IconText name="checkCircle" size={12}>known</IconText> : `due ${new Date(c.due).toLocaleDateString()}`) : <IconText name="hourglass" size={12}>queued</IconText>}
                  <div>{c.source}</div>
                </div>
              </div>
            ))}
            {!shown.length && <div className="p-4 text-sm text-slate-500">No cards yet.</div>}
          </div>
        </section>
          </>
        )}
      </div>
    </div>
  );
}
