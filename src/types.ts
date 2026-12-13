// Shared domain types for Kiswahili Safari.

export type Track = 'A' | 'B' | 'C';
export type Skill = 'review' | 'lesson' | 'listen' | 'speak';
export type CardSource = 'lesson' | 'conversation' | 'immersion' | 'ai' | 'manual' | 'lookup';

/** A phrase or word in the seed vocabulary (original content). */
export interface VocabItem {
  id: string;
  sw: string;
  en: string;
  exSw?: string;
  exEn?: string;
  /** Noun class, e.g. "M-WA", "KI-VI", "N-N". */
  nc?: string;
  /** Short Kenya-specific usage note. */
  note?: string;
}

/** An example sentence tied to a grammar point. */
export interface Sentence {
  sw: string;
  en: string;
  tag: string;
}

export interface GrammarNote {
  tag: string;
  title: string;
  /** Plain-English explanation, short paragraphs. */
  body: string[];
  /** Mini table rows: [form, meaning]. */
  table?: [string, string][];
  examples: { sw: string; en: string }[];
  /** What it sounds like in real Kenyan speech. */
  listenFor?: string;
}

export interface ChoiceItem {
  prompt: string;
  /** Optional Swahili audio played with the prompt. */
  audio?: string;
  options: string[];
  answer: number;
  explain: string;
  tag: string;
}

export interface QuickItem {
  qSw: string;
  qEn: string;
  sampleSw: string;
  sampleEn: string;
}

export interface Unit {
  id: string;
  track: Track;
  num: number;
  title: string;
  titleSw: string;
  scene: string;
  icon: string;
  /** Textbook reference (location only, no copied text). */
  ref: string;
  grammar: GrammarNote[];
  vocab: VocabItem[];
  sentences: Sentence[];
  choices: ChoiceItem[];
  quick: QuickItem[];
}

export type Exercise =
  | { kind: 'listen_choose'; sw: string; options: string[]; answer: number; cardId?: string }
  | { kind: 'listen_fill'; sw: string; en: string; blankIndex: number; options: string[]; answer: number; tag?: string }
  | { kind: 'dictation'; sw: string; en: string; tag?: string }
  | { kind: 'build'; sw: string; en: string; tiles: string[]; tag?: string }
  | { kind: 'say'; en: string; sw: string; cardId?: string; tag?: string; errorId?: number }
  | { kind: 'choose'; item: ChoiceItem }
  | { kind: 'quick'; item: QuickItem }
  | { kind: 'intro'; vocab: VocabItem };

export interface CardRow {
  id: string;
  sw: string;
  en: string;
  exSw?: string;
  exEn?: string;
  nc?: string;
  note?: string;
  unitId?: string;
  source: CardSource;
  createdAt: number;
  /** false = waiting in the new-card queue. */
  introduced: 0 | 1;
  introducedAt?: number;
  // FSRS state (dates as epoch ms)
  due: number;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: number;
}

export interface ReviewLogRow {
  id?: number;
  cardId: string;
  rating: number;
  mode: string;
  at: number;
}

export interface UnitProgressRow {
  unitId: string;
  level: number; // 0..5
  correct: number;
  total: number;
  lastAt: number;
}

export interface ErrorRow {
  id?: number;
  said: string;
  correct: string;
  tag: string;
  note: string;
  source: string;
  at: number;
  /** times this error was re-drilled successfully */
  drilled: number;
}

export interface QuestState {
  id: string;
  label: string;
  target: number;
  progress: number;
  metric: QuestMetric;
}

export type QuestMetric = 'xp' | 'speakMin' | 'listenMin' | 'reviews' | 'lessons' | 'shadow' | 'perfect';

export interface DayRow {
  date: string; // YYYY-MM-DD
  xp: number;
  rings: Record<Skill, boolean>;
  listenMin: number;
  speakMin: number;
  reviews: number;
  lessons: number;
  shadow: number;
  quests: QuestState[];
  chestOpened: boolean;
  perfectBonus: boolean;
}

export interface ImmersionRow {
  id?: number;
  resourceId: string;
  /** Set when the session was one episode of the stamp rally. */
  videoId?: string;
  minutes: number;
  summary: string;
  score?: number;
  at: number;
}

/** A word the learner tapped because they didn't know it. */
export interface LookupRow {
  word: string; // lower-case, as tapped
  meaning: string;
  /** Dictionary form found locally (e.g. "kula" for "walikula"). */
  base?: string;
  note?: string;
  context: string; // the sentence it appeared in
  count: number;
  firstAt: number;
  lastAt: number;
  /** Card id once it was added to flashcards. */
  cardId?: string;
}

export interface AudioRow {
  key: string;
  blob: Blob;
  at: number;
}

export interface ImportRow {
  id?: number;
  raw: string;
  kind: string;
  at: number;
}

export type AIMode = 'handoff' | 'gemini';

export interface Profile {
  id: 'me';
  createdAt: number;
  dailyGoal: number;
  newPerDay: number;
  aiMode: AIMode;
  geminiKey: string;
  geminiModel: string;
  geminiTtsModel: string;
  geminiVoice: string;
  handoffTarget: 'chatgpt' | 'claude' | 'gemini';
  currentUnit: string;
  streak: number;
  longestStreak: number;
  lastActive: string; // YYYY-MM-DD or ''
  freezes: number;
  freezeWeek: string;
  totalXp: number;
  testedOut: string[];
  reminderTime: string;
  /** Sound effects on answers (default on). */
  sfx?: boolean;
  badges: string[];
  scenariosDone: string[];
  perfectDays: number;
  onboarded: boolean;
}
