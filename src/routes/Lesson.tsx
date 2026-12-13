import { warmStatic } from '../audio/tts';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { db } from '../db/db';
import { bump, errorsToRecycle, finishLesson, markErrorDrilled, testOutUnit, type Gain } from '../db/actions';
import { unitById } from '../content';
import { buildLesson, buildTestOut, isScored } from '../lesson/builder';
import { ExerciseView, type Result } from '../components/exercises';
import { Celebration, ProgressBar, useAudioAvailable } from '../components/ui';
import { askJson, geminiReady } from '../ai/service';
import { lessonJsonPrompt } from '../ai/prompts';
import { buildLearnerContext } from '../ai/context';
import { V } from '../content/helpers';
import type { Exercise, Unit, VocabItem } from '../types';
import { XP } from '../game/xp';
import { Icon, IconText } from '../components/Icon';

type Phase = 'loading' | 'run' | 'done' | 'error';

/** Turn an AI JSON practice set into a temporary unit so the normal lesson builder can use it. */
function aiUnit(base: Unit, data: any): Unit {
  const vocab: VocabItem[] = V(
    (data.vocab ?? [])
      .filter((v: any) => v?.sw && v?.en)
      .map((v: any) => [v.sw, v.en, v.example_sw ?? '', v.example_en ?? ''].map((x: string) => String(x).replace(/\|/g, '/')).join(' | '))
      .join('\n'),
  );
  return {
    ...base,
    vocab: vocab.length >= 4 ? vocab : base.vocab,
    sentences: (data.sentences ?? []).filter((s: any) => s?.sw && s?.en).map((s: any) => ({ sw: s.sw, en: s.en, tag: s.tag || base.grammar[0].tag })),
    choices: (data.choices ?? [])
      .filter((c: any) => c?.prompt && Array.isArray(c.options) && c.options.length === 4 && Number.isInteger(c.answer))
      .map((c: any) => ({ prompt: c.prompt, options: c.options.map(String), answer: c.answer, explain: c.explain ?? '', tag: c.tag || base.grammar[0].tag })),
  };
}

/** The main Swahili text an exercise plays. */
function exText(ex: Exercise): string {
  switch (ex.kind) {
    case 'intro':
      return ex.vocab.sw;
    case 'choose':
      return ex.item.audio ?? '';
    case 'quick':
      return ex.item.qSw;
    default:
      return ex.sw;
  }
}

export default function LessonPage() {
  const { id = '' } = useParams();
  const [params] = useSearchParams();
  const testOut = params.get('testout') === '1';
  const useAI = params.get('ai') === '1';
  const nav = useNavigate();
  const audio = useAudioAvailable();
  const unit = unitById(id);

  const [phase, setPhase] = useState<Phase>('loading');
  const [err, setErr] = useState('');
  const [queue, setQueue] = useState<Exercise[]>([]);
  const [idx, setIdx] = useState(0);
  const [level, setLevel] = useState(0);
  const [newVocab, setNewVocab] = useState<VocabItem[]>([]);
  const [correct, setCorrect] = useState(0);
  const [scored, setScored] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [retried, setRetried] = useState<Set<number>>(new Set());
  const [result, setResult] = useState<{ gain: Gain; newLevel?: number; passed?: boolean } | null>(null);

  useEffect(() => {
    if (!unit) return;
    (async () => {
      try {
        const prog = await db.unitProgress.get(unit.id);
        const lvl = prog?.level ?? 0;
        setLevel(lvl);
        let exercises: Exercise[];
        if (testOut) {
          exercises = buildTestOut(unit, String(Date.now()));
        } else {
          let source = unit;
          if (useAI) {
            if (!(await geminiReady())) throw new Error('AI practice needs a Gemini key (Settings).');
            source = aiUnit(unit, await askJson(lessonJsonPrompt(unit, await buildLearnerContext())));
          }
          const errors = await errorsToRecycle(2);
          const l = buildLesson(source, useAI ? 3 : lvl, { errors, seed: String(Date.now()) });
          exercises = l.exercises;
          setNewVocab(useAI ? source.vocab.slice(0, 6) : l.newVocab);
        }
        setQueue(exercises);
        setPhase('run');
        // Warm the pre-generated clips (static files — no API calls). Gemini is used only on demand.
        warmStatic(exercises.slice(0, 3).map(exText));
      } catch (e) {
        setErr((e as Error).message);
        setPhase('error');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, testOut, useAI]);

  const total = useMemo(() => queue.length, [queue]);
  useEffect(() => {
    const next = queue.slice(idx + 1, idx + 3);
    if (next.length) warmStatic(next.map(exText));
  }, [idx, queue]);

  if (!unit) return <div className="p-6">Unit not found.</div>;

  const finish = async (c: number, s: number) => {
    if (testOut) {
      const passed = s > 0 && c / s >= 0.8;
      const gain = passed ? await testOutUnit(unit.id) : ({ xp: 0, streakExtended: false, perfectDay: false, questsDone: [], badges: [] } as Gain);
      setResult({ gain, passed });
    } else {
      const r = await finishLesson(unit.id, level, c, s, newVocab);
      if (bonus) await bump({ xp: bonus });
      setResult({ gain: { ...r.gain, xp: r.gain.xp + bonus }, newLevel: r.newLevel });
    }
    setPhase('done');
  };

  const onResult = async (r: Result) => {
    const ex = queue[idx];
    let c = correct;
    let s = scored;
    if (isScored(ex)) {
      const first = !retried.has(idx);
      if (first) s += 1;
      if (r === 'correct' || r === 'close') {
        if (first) c += r === 'correct' ? 1 : 0.5;
        const nc = combo + 1;
        setCombo(nc);
        if (nc % XP.comboBonusEvery === 0) setBonus((b) => b + XP.comboBonus);
        if (ex.kind === 'say' && ex.errorId != null) await markErrorDrilled(ex.errorId);
      } else {
        setCombo(0);
        // Retry missed items once at the end (retrieval practice).
        if (first && !testOut) {
          setQueue((q) => [...q, ex]);
          setRetried((set) => new Set(set).add(queue.length));
        }
      }
    }
    setCorrect(c);
    setScored(s);
    const nextIdx = idx + 1;
    const len = queue.length + (isScored(ex) && r === 'wrong' && !retried.has(idx) && !testOut ? 1 : 0);
    if (nextIdx >= len) await finish(Math.round(c), s);
    else setIdx(nextIdx);
  };

  if (phase === 'loading') return <div className="grid h-[80vh] place-items-center text-slate-500">{useAI ? <IconText name="bot">Building your AI practice set…</IconText> : 'Preparing your lesson…'}</div>;
  if (phase === 'error')
    return (
      <div className="flex flex-col gap-3 p-6">
        <div className="text-rose-600">{err}</div>
        <button className="btn-ghost" onClick={() => nav(-1)}>
          Back
        </button>
      </div>
    );

  if (phase === 'done' && result) {
    const acc = scored ? Math.round((correct / scored) * 100) : 100;
    const lines = testOut
      ? result.passed
        ? [<IconText key="p" name="target">Passed with {acc}%</IconText>, `+${result.gain.xp} XP`, 'Unit unlocked to level 3']
        : [`${acc}% — you need 80% to test out.`, 'Do the lessons — they’re quick!']
      : [
          `+${result.gain.xp} XP`,
          `Accuracy ${acc}%`,
          ...(newVocab.length ? [`${newVocab.length} new phrases added to Review`] : []),
          ...(result.gain.streakExtended ? [<IconText key="s" name="flame">Streak extended!</IconText>] : []),
          ...(result.gain.perfectDay ? [<IconText key="pd" name="star">Perfect day bonus!</IconText>] : []),
          ...result.gain.questsDone.map((q) => <IconText key={q} name="checkCircle">Quest: {q}</IconText>),
          ...result.gain.badges.map((b) => <IconText key={b.id} name={b.icon}>New badge: {b.name}</IconText>),
        ];
    return (
      <Celebration
        icon={testOut && !result.passed ? 'dumbbell' : acc >= 90 ? 'trophy' : 'party'}
        title={testOut ? (result.passed ? 'Umefaulu!' : 'Karibu tena!') : 'Hongera!'}
        lines={lines}
        onClose={() => nav('/', { replace: true })}
      />
    );
  }

  const ex = queue[idx];
  return (
    <div className="flex min-h-[100dvh] flex-col px-4 pb-40">
      <div className="safe-top sticky top-0 z-10 flex items-center gap-3 bg-sand-50/95 pb-3 dark:bg-[#0b1215]/95">
        <button aria-label="Quit" className="text-slate-400" onClick={() => nav(-1)}>
          <Icon name="cross" size={26} />
        </button>
        <ProgressBar value={idx / Math.max(1, total)} />
        {combo >= 3 && <span className="chip animate-pop bg-orange-100 text-orange-600"><IconText name="flame" size={14}>{combo}</IconText></span>}
      </div>
      {!audio.any && idx === 0 && (
        <div className="mb-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-950 dark:text-amber-200">
          No Swahili voice on this device yet, so listening items show the text. Add a free Gemini key in Settings to hear every phrase.
        </div>
      )}
      {retried.has(idx) && <div className="mb-2 text-xs font-bold text-orange-600"><IconText name="review" size={12}>Second chance</IconText></div>}
      {ex && <ExerciseView ex={ex} audioOk={audio.any} onResult={onResult} />}
    </div>
  );
}
