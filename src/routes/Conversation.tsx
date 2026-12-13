import { TappableText } from '../components/lookup';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { applySwaLog } from '../db/actions';
import { scenarioById } from '../content/scenarios';
import { AudioButton, Celebration, RecordButton, TopBar } from '../components/ui';
import { HandoffLauncher, ImportPanel } from '../components/ai';
import { conversationPrompt } from '../ai/prompts';
import { buildLearnerContext } from '../ai/context';
import { chatTurn, type ChatTurn } from '../ai/service';
import type { GMessage } from '../ai/gemini';
import type { Recording } from '../audio/recorder';
import type { SwaLog } from '../ai/swaLog';
import { Icon, IconText } from '../components/Icon';

interface Msg {
  who: 'ai' | 'me';
  sw: string;
  en?: string;
  correction?: ChatTurn['correction'];
}

function GeminiChat({ id }: { id: string }) {
  const s = scenarioById(id)!;
  const nav = useNavigate();
  const [ctx, setCtx] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([{ who: 'ai', sw: s.opener.sw, en: s.opener.en }]);
  const [history, setHistory] = useState<GMessage[]>([{ role: 'model', parts: [{ text: JSON.stringify({ reply_sw: s.opener.sw, reply_en: s.opener.en }) }] }]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [showEn, setShowEn] = useState(false);
  const [finished, setFinished] = useState<null | { xp: number; cards: number; errors: number }>(null);
  const start = useRef(Date.now());
  const words = useRef<{ sw: string; en: string }[]>([]);
  const fixes = useRef<NonNullable<ChatTurn['correction']>[]>([]);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    buildLearnerContext().then(setCtx);
  }, []);
  useEffect(() => bottom.current?.scrollIntoView({ behavior: 'smooth' }), [msgs, busy]);

  const send = async (input: { text?: string; audio?: Blob }) => {
    setBusy(true);
    setErr('');
    try {
      const { turn, userMsg, modelMsg } = await chatTurn(s, ctx, history, input);
      setHistory((h) => [...h, userMsg, modelMsg]);
      setMsgs((m) => [...m, { who: 'me', sw: turn.heard || input.text || '…', correction: turn.correction }, { who: 'ai', sw: turn.reply_sw, en: turn.reply_en }]);
      if (turn.correction) fixes.current.push(turn.correction);
      words.current.push(...turn.new_words);
      setText('');
      if (turn.done) await end();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const end = async () => {
    const minutes = Math.max(1, Math.round((Date.now() - start.current) / 60000));
    const log: SwaLog = {
      activity: 'conversation',
      scenario: s.id,
      minutes,
      new_vocab: words.current.map((w) => ({ sw: w.sw, en: w.en })),
      errors: fixes.current.map((f) => ({ said: f.said, correct: f.correct, grammar: f.grammar, note: f.note })),
      grammar_practiced: [],
    };
    const r = await applySwaLog(log, JSON.stringify(log));
    setFinished({ xp: r.gain.xp, cards: r.cardsAdded, errors: r.errorsLogged });
  };

  if (finished)
    return (
      <Celebration
        icon={s.icon}
        title="Mazungumzo mazuri!"
        lines={[`+${finished.xp} XP`, `${finished.cards} new phrases queued`, `${finished.errors} corrections saved for review`]}
        onClose={() => nav('/', { replace: true })}
      />
    );

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <TopBar
        title={<IconText name={s.icon}>{s.title}</IconText>}
        right={
          <button className="chip bg-rose-100 py-2 text-rose-700" onClick={end} disabled={msgs.length < 3}>
            End
          </button>
        }
      />
      <div className="px-4 text-xs text-slate-500">
        You are {s.userRole}. Goals: {s.goals.join(' · ')}
        <div className="mt-1"><IconText name="search" size={12}>Tap any Swahili word to see its meaning and save it.</IconText></div>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-3 pb-56">
        {msgs.map((m, i) => (
          <div key={i} className={`flex flex-col gap-1 ${m.who === 'me' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${m.who === 'me' ? 'bg-kanga-500 text-white' : 'card'}`}>
              {m.who === 'ai' && (
                <div className="mb-1">
                  <AudioButton text={m.sw} size="sm" autoPlay={i === msgs.length - 1} />
                </div>
              )}
              <div className="font-semibold">{m.who === 'ai' ? <TappableText text={m.sw} /> : m.sw}</div>
              {m.who === 'ai' && m.en && showEn && <div className="text-sm text-slate-500">{m.en}</div>}
            </div>
            {m.correction && (
              <div className="max-w-[85%] rounded-2xl bg-amber-100 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">
                <IconText name="pencil" size={14}><b>{m.correction.correct}</b></IconText>
                {m.correction.note && <div className="text-xs">{m.correction.note}</div>}
              </div>
            )}
          </div>
        ))}
        {busy && <div className="animate-pulse text-sm text-slate-400">…</div>}
        {err && <div className="text-sm text-rose-600">{err}</div>}
        <div ref={bottom} />
      </div>
      <div className="safe-bottom fixed inset-x-0 bottom-0 border-t border-slate-200 bg-sand-50 p-3 dark:border-slate-800 dark:bg-[#0b1215]">
        <div className="mx-auto flex max-w-md flex-col gap-2">
          <div className="flex items-center justify-between">
            <RecordButton compact onDone={(r: Recording) => send({ audio: r.blob })} />
            <button className="text-xs font-semibold text-slate-500 underline" onClick={() => setShowEn(!showEn)}>
              {showEn ? 'Hide English' : 'Show English'}
            </button>
          </div>
          <div className="flex gap-2">
            <input className="input" placeholder="…or type in Swahili" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && text.trim() && send({ text })} />
            <button className="btn-primary px-4" disabled={!text.trim() || busy} onClick={() => send({ text })}>
              <Icon name="send" size={20} />
            </button>
          </div>
          <div className="text-[11px] text-slate-400">Tip: phrases to try — {s.phrases.join(' · ')}</div>
        </div>
      </div>
    </div>
  );
}

function HandoffChat({ id }: { id: string }) {
  const s = scenarioById(id)!;
  return (
    <div>
      <TopBar title={<IconText name={s.icon}>{s.title}</IconText>} />
      <div className="flex flex-col gap-4 px-4">
        <div className="card flex flex-col gap-2 p-4">
          <div className="text-sm text-slate-500">{s.setup}</div>
          <div className="text-sm">
            <b>AI plays:</b> {s.aiRole}
          </div>
          <div className="text-sm">
            <b>Your goals:</b>
            <ul className="ml-5 list-disc">
              {s.goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="card flex flex-col gap-2 p-4">
          <div className="font-bold">Warm up: say these out loud</div>
          {s.phrases.map((p) => (
            <div key={p} className="flex items-center gap-2">
              <AudioButton text={p.replace('…', '')} size="sm" /> <span className="font-semibold">{p}</span>
            </div>
          ))}
        </div>
        <div className="card flex flex-col gap-3 p-4">
          <div className="font-bold">1 · Talk with the AI (voice mode)</div>
          <HandoffLauncher voice buildPrompt={async () => conversationPrompt(s, await buildLearnerContext(), true)} label="Start role-play in" />
        </div>
        <div className="card flex flex-col gap-3 p-4">
          <div className="font-bold">2 · Bring your results back</div>
          <ImportPanel />
        </div>
        <p className="text-xs text-slate-500">Want it all inside the app (voice in/out)? Add a free Gemini key in Settings → AI.</p>
      </div>
    </div>
  );
}

export default function ConversationPage() {
  const { id = '' } = useParams();
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  if (!scenarioById(id)) return <TopBar title="Scenario not found" />;
  if (!profile) return null;
  return profile.aiMode === 'gemini' && profile.geminiKey ? <GeminiChat id={id} /> : <HandoffChat id={id} />;
}
