import { useEffect, useState } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { requestPersistence } from './db/db';
import { startOfDay } from './db/actions';
import { purgeLegacyAudio } from './audio/tts';
import { setSfxEnabled, unlockSfxOnFirstTap } from './audio/sfx';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from './db/db';
import { Toast } from './components/ui';
import { Icon } from './components/Icon';
import TodayPage from './routes/Today';
import PathPage from './routes/Path';
import UnitPage from './routes/Unit';
import LessonPage from './routes/Lesson';
import ReviewPage from './routes/Review';
import SpeakPage from './routes/Speak';
import ConversationPage from './routes/Conversation';
import ShadowPage from './routes/Shadow';
import ListenPage from './routes/Listen';
import ListenDetailPage from './routes/ListenDetail';
import MePage from './routes/Me';
import SettingsPage from './routes/Settings';
import CardsPage from './routes/Cards';
import ImportPage from './routes/Import';

const NAV = [
  { to: '/', label: 'Today', icon: 'today' },
  { to: '/path', label: 'Path', icon: 'path' },
  { to: '/review', label: 'Review', icon: 'review' },
  { to: '/speak', label: 'Speak', icon: 'speak' },
  { to: '/me', label: 'Me', icon: 'me' },
];

function BottomNav() {
  const loc = useLocation();
  // Hide during focused activities.
  if (/^\/(lesson|review\/session|speak\/|shadow)/.test(loc.pathname)) return null;
  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto grid max-w-md grid-cols-5">
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            end={n.to === '/'}
            className={({ isActive }) => `flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold ${isActive ? 'text-kanga-500' : 'text-slate-400'}`}
          >
            {({ isActive }) => (
              <>
                <Icon name={n.icon} size={24} strokeWidth={isActive ? 2.6 : 2} className={`transition ${isActive ? 'scale-110' : ''}`} />
                {n.label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default function App() {
  const [toast, setToast] = useState<{ icon: string; text: string } | null>(null);
  const sfxOn = useLiveQuery(() => db.profile.get('me').then((p) => p?.sfx !== false), []);
  useEffect(() => setSfxEnabled(sfxOn !== false), [sfxOn]);
  useEffect(() => {
    unlockSfxOnFirstTap();
    requestPersistence();
    purgeLegacyAudio().catch(() => {});
    startOfDay().then((r) => {
      if (r.usedFreezes) setToast({ icon: 'freeze', text: 'Streak Freeze used — your streak is safe!' });
      else if (r.broken) setToast({ icon: 'dumbbell', text: 'Your streak reset — start a new one today!' });
      else if (r.grantedFreeze) setToast({ icon: 'freeze', text: 'You got a new Streak Freeze for this week.' });
    });
  }, []);
  return (
    <HashRouter>
      {toast && (
        <Toast onClose={() => setToast(null)}>
          <span className="inline-flex items-center gap-2">
            <Icon name={toast.icon} size={18} />
            {toast.text}
          </span>
        </Toast>
      )}
      <main className="mx-auto min-h-full max-w-md pb-28">
        <Routes>
          <Route path="/" element={<TodayPage />} />
          <Route path="/path" element={<PathPage />} />
          <Route path="/unit/:id" element={<UnitPage />} />
          <Route path="/lesson/:id" element={<LessonPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/review/session" element={<ReviewPage session />} />
          <Route path="/cards" element={<CardsPage />} />
          <Route path="/speak" element={<SpeakPage />} />
          <Route path="/speak/:id" element={<ConversationPage />} />
          <Route path="/shadow" element={<ShadowPage />} />
          <Route path="/listen" element={<ListenPage />} />
          <Route path="/listen/:id" element={<ListenDetailPage />} />
          <Route path="/me" element={<MePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/import" element={<ImportPage />} />
        </Routes>
      </main>
      <BottomNav />
    </HashRouter>
  );
}
