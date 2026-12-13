import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getProfile } from '../db/db';
import { speak, stopAudio, swahiliVoice, playBlob, ttsProblem, staticClips } from '../audio/tts';
import { Recorder, micErrorMessage, type Recording } from '../audio/recorder';
import { Icon, IconText } from './Icon';
import { playSfx } from '../audio/sfx';

/* ───────────── Audio availability ───────────── */

export function useAudioAvailable(): { any: boolean; gemini: boolean; device: boolean; library: boolean } {
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const [device, setDevice] = useState(() => !!swahiliVoice());
  const [library, setLibrary] = useState(false);
  useEffect(() => {
    let alive = true;
    staticClips().then((s) => alive && setLibrary(s.size > 0));
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => {
    if (typeof speechSynthesis === 'undefined') return;
    const on = () => setDevice(!!swahiliVoice());
    speechSynthesis.addEventListener?.('voiceschanged', on);
    on();
    return () => speechSynthesis.removeEventListener?.('voiceschanged', on);
  }, []);
  const gemini = !!profile && profile.aiMode === 'gemini' && !!profile.geminiKey && !!profile.geminiTtsModel;
  return { any: gemini || device || library, gemini, device, library };
}

/* ───────────── Buttons ───────────── */

export function AudioButton({ text, autoPlay = false, size = 'md', label }: { text: string; autoPlay?: boolean; size?: 'sm' | 'md' | 'lg'; label?: string }) {
  const [state, setState] = useState<'idle' | 'loading' | 'playing' | 'none'>('idle');
  const [why, setWhy] = useState('');
  const played = useRef(false);
  const play = async (rate = 1) => {
    setState('loading');
    const t = setTimeout(() => setState((s) => (s === 'loading' ? 'playing' : s)), 50);
    const src = await speak(text, { rate });
    clearTimeout(t);
    if (src === 'none') setWhy(ttsProblem(await getProfile()).message || 'No Swahili voice available right now.');
    setState(src === 'none' ? 'none' : 'idle');
  };
  useEffect(() => {
    if (autoPlay && !played.current) {
      played.current = true;
      play();
    }
    return () => stopAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  const dims = size === 'lg' ? 'h-20 w-20' : size === 'sm' ? 'h-9 w-9' : 'h-14 w-14';
  const iconSize = size === 'lg' ? 38 : size === 'sm' ? 18 : 26;
  return (
    <span className={`inline-flex items-center gap-2 ${state === 'none' && size !== 'sm' ? 'flex-wrap justify-center' : ''}`}>
      <button
        type="button"
        aria-label={label ?? 'Play audio'}
        onClick={() => play()}
        className={`${dims} grid place-items-center rounded-2xl bg-sky-500 text-white shadow-[0_4px_0_#0369a1] active:translate-y-[2px] active:shadow-none`}
      >
        {state === 'loading' ? <span className="animate-pulse">…</span> : <Icon name="volume" size={iconSize} />}
      </button>
      {size !== 'sm' && (
        <button type="button" aria-label="Play slowly" onClick={() => play(0.7)} className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-lg dark:bg-sky-900">
          <Icon name="slow" size={20} />
        </button>
      )}
      {state === 'none' && size !== 'sm' && <span className="basis-full text-center text-xs text-slate-500">{why}</span>}
    </span>
  );
}

export function RecordButton({ onDone, compact = false }: { onDone?: (r: Recording) => void; compact?: boolean }) {
  const recRef = useRef<Recorder | null>(null);
  const [state, setState] = useState<'idle' | 'rec' | 'done' | 'error'>('idle');
  const [last, setLast] = useState<Recording | null>(null);
  const [err, setErr] = useState('');
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    if (state !== 'rec') return;
    const t0 = Date.now();
    const iv = setInterval(() => setSecs(Math.floor((Date.now() - t0) / 1000)), 250);
    return () => clearInterval(iv);
  }, [state]);
  useEffect(() => () => recRef.current?.cancel(), []);

  if (!Recorder.supported()) return <p className="text-xs text-slate-500">Recording isn’t supported in this browser — just say it out loud!</p>;

  const toggle = async () => {
    if (state === 'rec') {
      const r = await recRef.current!.stop();
      setLast(r);
      setState('done');
      onDone?.(r);
      return;
    }
    try {
      stopAudio();
      recRef.current = new Recorder();
      await recRef.current.start();
      setSecs(0);
      setState('rec');
    } catch (e) {
      console.warn('mic', e);
      setErr(micErrorMessage(e).message);
      setState('error');
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={toggle}
        className={`btn ${state === 'rec' ? 'bg-rose-500 text-white shadow-[0_4px_0_#9f1239]' : 'bg-white text-rose-600 ring-2 ring-rose-200 shadow-[0_3px_0_#fecdd3] dark:bg-slate-800'} ${compact ? 'px-3 py-2 text-sm' : ''}`}
      >
        {state === 'rec' ? <IconText name="stop">Stop ({secs}s)</IconText> : state === 'error' ? <IconText name="mic">Try again</IconText> : <IconText name="mic">Record</IconText>}
      </button>
      {last && state !== 'rec' && (
        <button type="button" className="btn-ghost px-3 py-2 text-sm" onClick={() => playBlob(last.blob)}>
          <IconText name="play" size={16}>My voice</IconText>
        </button>
      )}
      {state === 'error' && <span className="basis-full text-xs text-rose-600">{err}</span>}
    </div>
  );
}

/* ───────────── Layout bits ───────────── */

export function TopBar({ title, back = true, right }: { title: ReactNode; back?: boolean; right?: ReactNode }) {
  const nav = useNavigate();
  return (
    <header className="safe-top sticky top-0 z-20 flex items-center gap-2 bg-sand-50/90 px-4 pb-2 backdrop-blur dark:bg-[#0b1215]/90">
      {back && (
        <button aria-label="Back" onClick={() => nav(-1)} className="grid h-10 w-10 place-items-center rounded-xl text-slate-500">
          <Icon name="back" size={26} />
        </button>
      )}
      <h1 className="flex-1 truncate text-lg font-extrabold">{title}</h1>
      {right}
    </header>
  );
}

export function ProgressBar({ value, color = 'bg-kanga-500', className = '' }: { value: number; color?: string; className?: string }) {
  return (
    <div className={`h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700 ${className}`}>
      <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} />
    </div>
  );
}

export function Ring({ value, color, size = 64, stroke = 8, children }: { value: number; color: string; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={stroke} fill="none" className="text-slate-200 dark:text-slate-700" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, Math.min(1, value)))}
          style={{ transition: 'stroke-dashoffset .6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}

export function Toast({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 safe-top">
      <div className="animate-rise rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg">{children}</div>
    </div>
  );
}

export function Sheet({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title?: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-end bg-black/40" onClick={onClose}>
      <div className="animate-rise safe-bottom max-h-[88vh] w-full overflow-y-auto rounded-t-3xl bg-sand-50 p-5 dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300" />
        {title && <h2 className="mb-3 text-lg font-extrabold">{title}</h2>}
        {children}
      </div>
    </div>
  );
}

export function Celebration({ icon = 'party', title, lines, onClose, cta = 'Continue' }: { icon?: string; title: string; lines: ReactNode[]; onClose: () => void; cta?: string }) {
  useEffect(() => playSfx('complete'), []);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-gradient-to-b from-kanga-500 to-kanga-700 p-6 text-white">
      <div className="flex w-full max-w-sm flex-col items-center gap-4 text-center">
        <div className="animate-pop"><Icon name={icon} size={88} strokeWidth={1.6} /></div>
        <h2 className="animate-rise text-3xl font-black">{title}</h2>
        <div className="flex flex-col gap-2">
          {lines.map((l, i) => (
            <div key={i} className="animate-rise rounded-2xl bg-white/15 px-4 py-2 font-bold" style={{ animationDelay: `${0.15 * (i + 1)}s` }}>
              {l}
            </div>
          ))}
        </div>
        <button className="btn-sun mt-4 w-full" onClick={onClose}>
          {cta}
        </button>
      </div>
    </div>
  );
}

export function Empty({ icon, title, children }: { icon: string; title: string; children?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-2 p-6 text-center">
      <Icon name={icon} size={48} strokeWidth={1.6} className="text-slate-400" />
      <div className="font-extrabold">{title}</div>
      <div className="text-sm text-slate-500">{children}</div>
    </div>
  );
}
