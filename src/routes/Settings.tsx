import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, exportBackup, importBackup, updateProfile } from '../db/db';
import { listModels, pickModels } from '../ai/gemini';
import { speak, swahiliVoice } from '../audio/tts';
import { playSfx, setSfxEnabled } from '../audio/sfx';
import { GOALS } from '../game/xp';
import { TARGETS, type HandoffTarget } from '../ai/handoff';
import { TopBar } from '../components/ui';
import { Icon, IconText } from '../components/Icon';

const VOICES = ['Kore', 'Puck', 'Charon', 'Aoede', 'Fenrir', 'Leda', 'Orus', 'Zephyr'];

function icsFor(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const start = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(h)}${pad(m)}00`;
  const endM = (m + 30) % 60;
  const endH = h + Math.floor((m + 30) / 60);
  const end = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(endH % 24)}${pad(endM)}00`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kiswahili Safari//EN',
    'BEGIN:VEVENT',
    `UID:kiswahili-safari-daily@local`,
    `DTSTAMP:${start}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    'RRULE:FREQ=DAILY',
    'SUMMARY:Kiswahili Safari — 30 min (Review · Lesson · Listen · Speak)',
    'DESCRIPTION:Fungua app yako! Open Kiswahili Safari from your home screen.',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Wakati wa Kiswahili!',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export default function SettingsPage() {
  const p = useLiveQuery(() => db.profile.get('me'), []);
  const [key, setKey] = useState('');
  const [models, setModels] = useState<{ text: string[]; tts: string[] } | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [deviceVoice, setDeviceVoice] = useState(false);
  const audioCount = useLiveQuery(() => db.audio.count(), []);

  useEffect(() => {
    if (p) setKey(p.geminiKey);
  }, [p?.geminiKey]);
  useEffect(() => {
    setDeviceVoice(!!swahiliVoice());
  }, []);

  if (!p) return null;

  const detect = async () => {
    setBusy(true);
    setMsg('');
    try {
      await updateProfile({ geminiKey: key.trim() });
      const m = await listModels(key.trim());
      setModels(m);
      const pick = pickModels(m);
      await updateProfile({ geminiModel: pick.text, geminiTtsModel: pick.tts, aiMode: 'gemini' });
      setMsg(`Connected. Chat model: ${pick.text}. Voice model: ${pick.tts || 'none found (device voice will be used if available)'}.`);
    } catch (e) {
      setMsg(`Error: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <TopBar title="Settings" />
      <div className="flex flex-col gap-4 px-4 pb-8">
        <section className="card flex flex-col gap-3 p-4">
          <h2 className="font-black"><IconText name="bot">AI (free)</IconText></h2>
          <div className="grid grid-cols-2 gap-2">
            <button className={`option text-center ${p.aiMode === 'handoff' ? 'option-selected' : ''}`} onClick={() => updateProfile({ aiMode: 'handoff' })}>
              <IconText name="send">Hand-off</IconText>
              <div className="text-[11px] font-normal text-slate-500">No key. Opens ChatGPT / Claude / Gemini</div>
            </button>
            <button className={`option text-center ${p.aiMode === 'gemini' ? 'option-selected' : ''}`} onClick={() => updateProfile({ aiMode: 'gemini' })}>
              <IconText name="mic">Gemini in-app</IconText>
              <div className="text-[11px] font-normal text-slate-500">Free API key · voice chat · audio</div>
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <div className="text-sm font-bold">Default hand-off app</div>
            <div className="flex gap-2">
              {(Object.keys(TARGETS) as HandoffTarget[]).map((t) => (
                <button key={t} className={`chip flex-1 justify-center py-2 ${p.handoffTarget === t ? 'bg-kanga-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`} onClick={() => updateProfile({ handoffTarget: t })}>
                  {TARGETS[t].name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-2xl bg-sand-100 p-3 dark:bg-slate-800">
            <div className="text-sm font-bold">Gemini API key</div>
            <ol className="ml-5 list-decimal text-xs text-slate-600 dark:text-slate-300">
              <li>
                Open{' '}
                <a className="underline" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">
                  aistudio.google.com/apikey
                </a>{' '}
                and sign in with a Google account.
              </li>
              <li>Create an API key (free tier) and paste it here.</li>
              <li>Tap “Connect & detect models”.</li>
            </ol>
            <input className="input font-mono text-sm" type="password" autoComplete="off" placeholder="AIza…" value={key} onChange={(e) => setKey(e.target.value)} />
            <button className="btn-primary text-sm" disabled={!key.trim() || busy} onClick={detect}>
              {busy ? 'Connecting…' : 'Connect & detect models'}
            </button>
            {msg && <div className="text-xs font-semibold">{msg}</div>}
            <p className="text-[11px] text-slate-500">
              <Icon name="lock" size={12} className="mr-1 align-[-2px]" />The key is stored only on this iPhone and sent only to Google. <Icon name="warn" size={12} className="mr-1 align-[-2px]" />On the free tier, Google may use what you send to improve its products — don’t share private information in chats.
            </p>
          </div>

          {p.geminiKey && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold">Chat model</label>
              <select className="input text-sm" value={p.geminiModel} onChange={(e) => updateProfile({ geminiModel: e.target.value })}>
                {[p.geminiModel, ...(models?.text ?? [])].filter((v, i, a) => v && a.indexOf(v) === i).map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <label className="text-sm font-bold">Voice (TTS) model</label>
              <select className="input text-sm" value={p.geminiTtsModel} onChange={(e) => updateProfile({ geminiTtsModel: e.target.value })}>
                <option value="">— none —</option>
                {[p.geminiTtsModel, ...(models?.tts ?? [])].filter((v, i, a) => v && a.indexOf(v) === i).map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              <label className="text-sm font-bold">Voice</label>
              <select className="input text-sm" value={p.geminiVoice} onChange={(e) => updateProfile({ geminiVoice: e.target.value })}>
                {VOICES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
              <button className="btn-ghost text-sm" onClick={async () => setMsg((await speak('Habari yako? Karibu Kenya!')) === 'none' ? 'No audio — check the TTS model (free-tier limits apply).' : 'Audio works.')}>
                <IconText name="volume">Test voice</IconText>
              </button>
              <div className="text-[11px] text-slate-500">
                {audioCount ?? 0} audio clips cached offline. Device Swahili voice: {deviceVoice ? 'available' : 'not found'}.
              </div>
            </div>
          )}
        </section>

        <section className="card flex flex-col gap-3 p-4">
          <h2 className="font-black"><IconText name="target">Goals</IconText></h2>
          <div className="grid grid-cols-3 gap-2">
            {GOALS.map((g) => (
              <button key={g.xp} className={`option text-center text-sm ${p.dailyGoal === g.xp ? 'option-selected' : ''}`} onClick={() => updateProfile({ dailyGoal: g.xp })}>
                {g.label}
                <div className="text-[11px] font-normal text-slate-500">{g.xp} XP</div>
              </button>
            ))}
          </div>
          <label className="text-sm font-bold">New cards per day: {p.newPerDay}</label>
          <input type="range" min={5} max={50} step={5} value={p.newPerDay} onChange={(e) => updateProfile({ newPerDay: Number(e.target.value) })} />
          <p className="text-[11px] text-slate-500">15 is recommended for 30 min/day. Each new card creates several reviews over the next month — 50/day soon means hundreds of reviews daily.</p>
          <label className="flex items-center justify-between gap-3 text-sm font-bold">
            <IconText name="volume">Sound effects (right / wrong)</IconText>
            <input
              type="checkbox"
              className="h-5 w-5 accent-kanga-500"
              checked={p.sfx !== false}
              onChange={(e) => {
                updateProfile({ sfx: e.target.checked });
                setSfxEnabled(e.target.checked);
                if (e.target.checked) playSfx('correct');
              }}
            />
          </label>
          <p className="-mt-2 text-[11px] text-slate-500">On iPhone, effects are silent while the ring/silent switch is on.</p>
        </section>

        <section className="card flex flex-col gap-3 p-4">
          <h2 className="font-black"><IconText name="clock">Daily reminder</IconText></h2>
          <p className="text-xs text-slate-500">Pick a fixed time (habit = same time, same place). This adds a repeating event with an alert to your iPhone Calendar.</p>
          <div className="flex gap-2">
            <input type="time" className="input" value={p.reminderTime} onChange={(e) => updateProfile({ reminderTime: e.target.value })} />
            <button className="btn-ghost whitespace-nowrap text-sm" onClick={() => download('kiswahili-safari.ics', icsFor(p.reminderTime), 'text/calendar')}>
              <IconText name="calendar">Add to Calendar</IconText>
            </button>
          </div>
        </section>

        <section className="card flex flex-col gap-3 p-4">
          <h2 className="font-black"><IconText name="download">Backup</IconText></h2>
          <p className="text-xs text-slate-500">Your progress lives on this device. Safari can clear website data, so export a backup now and then (the API key is never included).</p>
          <button className="btn-ghost text-sm" onClick={async () => download(`kiswahili-safari-${new Date().toISOString().slice(0, 10)}.json`, await exportBackup(), 'application/json')}>
            <IconText name="download">Export backup</IconText>
          </button>
          <label className="btn-ghost text-sm">
            <IconText name="upload">Restore backup</IconText>
            <input
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                if (!confirm('Replace all progress on this device with the backup?')) return;
                try {
                  await importBackup(await f.text());
                  setMsg('Backup restored.');
                } catch (err) {
                  setMsg(`Error: ${(err as Error).message}`);
                }
              }}
            />
          </label>
        </section>

        <section className="card flex flex-col gap-2 p-4 text-xs text-slate-500">
          <div className="font-bold text-slate-700 dark:text-slate-200">About</div>
          <p>Kiswahili Safari · listening & speaking for life in Kenya. Grammar units follow the order of a standard two-volume Swahili textbook (page references only); all explanations, examples and phrases in the app are original.</p>
          <p>Lesson audio: pre-generated with Meta MMS-TTS (facebook/mms-tts-swh, CC-BY-NC 4.0). Videos in Listen open on YouTube and belong to their creators.</p>
          <p>Install: Safari → Share → “Add to Home Screen”.</p>
          <button
            className="mt-2 self-start text-rose-500 underline"
            onClick={async () => {
              if (!confirm('Delete ALL progress? This cannot be undone.')) return;
              await db.delete();
              location.reload();
            }}
          >
            Reset all data
          </button>
        </section>
      </div>
    </div>
  );
}
