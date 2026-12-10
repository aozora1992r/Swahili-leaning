import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, updateProfile } from '../db/db';
import { unitById } from '../content';
import { AudioButton, TopBar, Sheet } from '../components/ui';
import { HandoffLauncher, ImportPanel } from '../components/ai';
import { grammarPrompt, lessonPrompt } from '../ai/prompts';
import { buildLearnerContext } from '../ai/context';
import { askText, geminiReady } from '../ai/service';
import type { GrammarNote } from '../types';
import { Icon, IconText } from '../components/Icon';

function GrammarCard({ g, onAsk }: { g: GrammarNote; onAsk: (g: GrammarNote) => void }) {
  return (
    <div className="card flex flex-col gap-3 p-4">
      <h3 className="text-lg font-black">{g.title}</h3>
      {g.body.map((p, i) => (
        <p key={i} className="text-[15px] leading-relaxed">
          {p}
        </p>
      ))}
      {g.table && (
        <div className="overflow-hidden rounded-xl ring-1 ring-slate-200 dark:ring-slate-700">
          {g.table.map(([a, b], i) => (
            <div key={i} className={`flex items-center gap-2 px-3 py-2 text-sm ${i % 2 ? 'bg-slate-50 dark:bg-slate-800/60' : ''}`}>
              <AudioButton text={a.split('/')[0].split('→')[0].replace(/\(.*\)/, '').trim()} size="sm" />
              <span className="flex-1 font-semibold">{a}</span>
              <span className="text-slate-500">{b}</span>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2">
        {g.examples.map((e, i) => (
          <div key={i} className="flex items-start gap-2">
            <AudioButton text={e.sw} size="sm" />
            <div>
              <div className="font-semibold">{e.sw}</div>
              <div className="text-sm text-slate-500">{e.en}</div>
            </div>
          </div>
        ))}
      </div>
      {g.listenFor && <div className="rounded-xl bg-violet-50 p-3 text-sm text-violet-900 dark:bg-violet-950 dark:text-violet-100"><Icon name="ear" size={16} className="mr-1 align-[-3px]" /><b>Listen for:</b> {g.listenFor}</div>}
      <button className="btn-ghost py-2 text-sm" onClick={() => onAsk(g)}>
        <IconText name="bot">Explain simpler / more examples</IconText>
      </button>
    </div>
  );
}

export default function UnitPage() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const unit = unitById(id);
  const prog = useLiveQuery(() => db.unitProgress.get(id), [id]);
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const [ask, setAsk] = useState<GrammarNote | null>(null);
  const [aiText, setAiText] = useState('');
  const [busy, setBusy] = useState(false);
  const [lessonAI, setLessonAI] = useState(false);
  if (!unit) return <TopBar title="Unit not found" />;
  const level = prog?.level ?? 0;

  const askGemini = async (mode: 'simpler' | 'examples') => {
    if (!ask) return;
    setBusy(true);
    setAiText('');
    try {
      setAiText(await askText(grammarPrompt(unit, ask, mode).split('\n\nWhen the session ends')[0].replace(/Then quiz me[\s\S]*$/, '')));
    } catch (e) {
      setAiText((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <TopBar title={<IconText name={unit.icon}>{unit.num}. {unit.title}</IconText>} />
      <div className="flex flex-col gap-4 px-4">
        <div className="card flex flex-col gap-3 p-4">
          <div className="text-sm text-slate-500">
            {unit.titleSw} · {unit.scene}
          </div>
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-2 flex-1 rounded-full ${i < level ? 'bg-amber-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
            ))}
            <span className="text-sm font-bold"><IconText name="crown" size={16}>{level}/5</IconText></span>
          </div>
          <button
            className="btn-primary"
            onClick={async () => {
              if (profile?.currentUnit !== unit.id && level < 3) await updateProfile({ currentUnit: unit.id });
              nav(`/lesson/${unit.id}`);
            }}
          >
            {level >= 5 ? 'Practise again' : level >= 3 ? `Level ${level + 1}: consolidate` : `Start lesson ${level + 1}`}
          </button>
          {level < 3 && (
            <button className="btn-ghost text-sm" onClick={() => nav(`/lesson/${unit.id}?testout=1`)}>
              <IconText name="fast">Test out (skip if you know it — 80% to pass)</IconText>
            </button>
          )}
          <button className="btn-ghost text-sm" onClick={() => setLessonAI(true)}>
            <IconText name="bot">AI tutor lesson on this unit</IconText>
          </button>
          <div className="text-xs text-slate-500"><IconText name="book" size={14}>{unit.jica}</IconText></div>
        </div>

        <h2 className="text-lg font-black">Grammar, simply</h2>
        {unit.grammar.map((g) => (
          <GrammarCard key={g.tag} g={g} onAsk={setAsk} />
        ))}

        <h2 className="text-lg font-black">Phrases in this unit</h2>
        <div className="card divide-y divide-slate-100 dark:divide-slate-800">
          {unit.vocab.map((v) => (
            <div key={v.id} className="flex items-center gap-3 p-3">
              <AudioButton text={v.sw} size="sm" />
              <div className="flex-1">
                <div className="font-semibold">{v.sw}</div>
                <div className="text-sm text-slate-500">{v.en}</div>
              </div>
              {v.nc && <span className="chip bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200">{v.nc}</span>}
            </div>
          ))}
        </div>
        <Link to="/path" className="btn-ghost mb-4 text-sm">
          <IconText name="back">Back to the path</IconText>
        </Link>
      </div>

      <Sheet open={!!ask} onClose={() => { setAsk(null); setAiText(''); }} title={ask ? `Ask about: ${ask.title}` : ''}>
        {ask && (
          <AskGrammar
            busy={busy}
            aiText={aiText}
            onGemini={askGemini}
            buildPrompt={async () => grammarPrompt(unit, ask, 'simpler')}
            buildExamples={async () => grammarPrompt(unit, ask, 'examples')}
          />
        )}
      </Sheet>
      <Sheet open={lessonAI} onClose={() => setLessonAI(false)} title="AI tutor lesson (10 min)">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate-500">A live, step-by-step lesson on this unit — personalised with your mistakes and weak words. Answer by voice where you can.</p>
          <HandoffLauncher voice buildPrompt={async () => lessonPrompt(unit, await buildLearnerContext())} />
          <div className="font-bold">Import results</div>
          <ImportPanel />
        </div>
      </Sheet>
    </div>
  );
}

function AskGrammar({ busy, aiText, onGemini, buildPrompt, buildExamples }: { busy: boolean; aiText: string; onGemini: (m: 'simpler' | 'examples') => void; buildPrompt: () => Promise<string>; buildExamples: () => Promise<string> }) {
  const ready = useLiveQuery(() => geminiReady(), []);
  return (
    <div className="flex flex-col gap-3">
      {ready ? (
        <>
          <div className="grid grid-cols-2 gap-2">
            <button className="btn-primary text-sm" disabled={busy} onClick={() => onGemini('simpler')}>
              Explain simpler
            </button>
            <button className="btn-primary text-sm" disabled={busy} onClick={() => onGemini('examples')}>
              More examples
            </button>
          </div>
          {busy && <div className="animate-pulse text-sm text-slate-500">Thinking…</div>}
          {aiText && <div className="card whitespace-pre-wrap p-4 text-[15px] leading-relaxed">{aiText}</div>}
        </>
      ) : (
        <>
          <div className="font-bold">Explain simpler + quiz me</div>
          <HandoffLauncher buildPrompt={buildPrompt} />
          <div className="font-bold">8 real-life examples</div>
          <HandoffLauncher buildPrompt={buildExamples} label="Get examples in" />
        </>
      )}
    </div>
  );
}
