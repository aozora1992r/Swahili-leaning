import Dexie, { type Table } from 'dexie';
import type {
  AudioRow,
  CardRow,
  DayRow,
  ErrorRow,
  ImmersionRow,
  ImportRow,
  LookupRow,
  Profile,
  ReviewLogRow,
  UnitProgressRow,
} from '../types';

export class SafariDB extends Dexie {
  profile!: Table<Profile, string>;
  cards!: Table<CardRow, string>;
  reviewLogs!: Table<ReviewLogRow, number>;
  unitProgress!: Table<UnitProgressRow, string>;
  errors!: Table<ErrorRow, number>;
  days!: Table<DayRow, string>;
  immersion!: Table<ImmersionRow, number>;
  audio!: Table<AudioRow, string>;
  imports!: Table<ImportRow, number>;
  lookups!: Table<LookupRow, string>;

  constructor(name = 'kiswahili-safari') {
    super(name);
    this.version(1).stores({
      profile: 'id',
      cards: 'id, due, introduced, source, unitId, createdAt, state',
      reviewLogs: '++id, cardId, at',
      unitProgress: 'unitId',
      errors: '++id, tag, at',
      days: 'date',
      immersion: '++id, resourceId, at',
      audio: 'key',
      imports: '++id, at',
    });
    this.version(2).stores({
      immersion: '++id, resourceId, videoId, at',
      lookups: 'word, lastAt, count',
    });
  }
}

export const db = new SafariDB();

export function defaultProfile(): Profile {
  return {
    id: 'me',
    createdAt: Date.now(),
    dailyGoal: 50,
    newPerDay: 15,
    aiMode: 'handoff',
    geminiKey: '',
    geminiModel: 'gemini-flash-latest',
    geminiTtsModel: '',
    geminiVoice: 'Kore',
    handoffTarget: 'chatgpt',
    currentUnit: 'A1',
    streak: 0,
    longestStreak: 0,
    lastActive: '',
    freezes: 1,
    freezeWeek: '',
    totalXp: 0,
    testedOut: [],
    reminderTime: '07:30',
    sfx: true,
    badges: [],
    scenariosDone: [],
    perfectDays: 0,
    onboarded: false,
  };
}

export async function getProfile(database: SafariDB = db): Promise<Profile> {
  const p = await database.profile.get('me');
  if (p) return { ...defaultProfile(), ...p };
  const fresh = defaultProfile();
  await database.profile.put(fresh);
  return fresh;
}

export async function updateProfile(patch: Partial<Profile>, database: SafariDB = db): Promise<Profile> {
  const p = await getProfile(database);
  const next = { ...p, ...patch, id: 'me' as const };
  await database.profile.put(next);
  return next;
}

/** Ask Safari not to evict our data (best effort). */
export async function requestPersistence(): Promise<boolean> {
  try {
    if (navigator.storage?.persist) return await navigator.storage.persist();
  } catch {
    /* ignore */
  }
  return false;
}

/** Full JSON backup (audio cache excluded — it can be regenerated). */
export async function exportBackup(database: SafariDB = db): Promise<string> {
  const [profile, cards, reviewLogs, unitProgress, errors, days, immersion, imports, lookups] = await Promise.all([
    database.profile.toArray(),
    database.cards.toArray(),
    database.reviewLogs.toArray(),
    database.unitProgress.toArray(),
    database.errors.toArray(),
    database.days.toArray(),
    database.immersion.toArray(),
    database.imports.toArray(),
    database.lookups.toArray(),
  ]);
  // Never put the API key in a backup file.
  const safeProfile = profile.map((p) => ({ ...p, geminiKey: '' }));
  return JSON.stringify(
    { app: 'kiswahili-safari', version: 1, exportedAt: new Date().toISOString(), profile: safeProfile, cards, reviewLogs, unitProgress, errors, days, immersion, imports, lookups },
    null,
    0,
  );
}

export async function importBackup(json: string, database: SafariDB = db): Promise<void> {
  const data = JSON.parse(json);
  if (data?.app !== 'kiswahili-safari') throw new Error('Not a Kiswahili Safari backup file.');
  const currentKey = (await database.profile.get('me'))?.geminiKey ?? '';
  await database.transaction(
    'rw',
    [database.profile, database.cards, database.reviewLogs, database.unitProgress, database.errors, database.days, database.immersion, database.imports, database.lookups],
    async () => {
      await Promise.all([
        database.profile.clear(),
        database.cards.clear(),
        database.reviewLogs.clear(),
        database.unitProgress.clear(),
        database.errors.clear(),
        database.days.clear(),
        database.immersion.clear(),
        database.imports.clear(),
        database.lookups.clear(),
      ]);
      await database.profile.bulkPut((data.profile ?? []).map((p: { geminiKey?: string }) => ({ ...p, geminiKey: p.geminiKey || currentKey })));
      await database.cards.bulkPut(data.cards ?? []);
      await database.reviewLogs.bulkPut(data.reviewLogs ?? []);
      await database.unitProgress.bulkPut(data.unitProgress ?? []);
      await database.errors.bulkPut(data.errors ?? []);
      await database.days.bulkPut(data.days ?? []);
      await database.immersion.bulkPut(data.immersion ?? []);
      await database.imports.bulkPut(data.imports ?? []);
      await database.lookups.bulkPut(data.lookups ?? []);
    },
  );
}
