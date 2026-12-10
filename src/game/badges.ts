export interface BadgeStats {
  streak: number;
  longestStreak: number;
  knownCards: number;
  totalCards: number;
  speakMin: number;
  listenMin: number;
  lessons: number;
  scenariosDone: string[];
  perfectDays: number;
  totalXp: number;
}

export interface Badge {
  id: string;
  icon: string;
  name: string;
  desc: string;
  test: (s: BadgeStats) => boolean;
}

export const BADGES: Badge[] = [
  { id: 'first-steps', icon: 'footprints', name: 'Hatua ya Kwanza', desc: 'Finish your first lesson', test: (s) => s.lessons >= 1 },
  { id: 'streak7', icon: 'flame', name: 'Wiki Moja', desc: '7-day streak', test: (s) => s.longestStreak >= 7 },
  { id: 'streak30', icon: 'volcano', name: 'Mwezi Mzima', desc: '30-day streak', test: (s) => s.longestStreak >= 30 },
  { id: 'streak100', icon: 'crown', name: 'Simba', desc: '100-day streak', test: (s) => s.longestStreak >= 100 },
  { id: 'words100', icon: 'library', name: 'Maneno 100', desc: '100 known cards', test: (s) => s.knownCards >= 100 },
  { id: 'words500', icon: 'brain', name: 'Maneno 500', desc: '500 known cards', test: (s) => s.knownCards >= 500 },
  { id: 'speak60', icon: 'speak', name: 'Mzungumzaji', desc: 'Speak for 60 minutes in total', test: (s) => s.speakMin >= 60 },
  { id: 'speak600', icon: 'mic', name: 'Mzungumzaji Hodari', desc: 'Speak for 10 hours in total', test: (s) => s.speakMin >= 600 },
  { id: 'listen600', icon: 'listen', name: 'Listening 10h', desc: 'Listen for 10 hours in total', test: (s) => s.listenMin >= 600 },
  { id: 'listen3000', icon: 'radio', name: 'Listening 50h', desc: 'Listen for 50 hours in total', test: (s) => s.listenMin >= 3000 },
  { id: 'matatu', icon: 'bus', name: 'Matatu Master', desc: 'Complete the matatu conversation', test: (s) => s.scenariosDone.includes('matatu') },
  { id: 'mpesa', icon: 'smartphone', name: 'M-Pesa Pro', desc: 'Complete the M-Pesa conversation', test: (s) => s.scenariosDone.includes('mpesa') },
  { id: 'sokoni', icon: 'market', name: 'Bei Gani?', desc: 'Complete the market bargaining conversation', test: (s) => s.scenariosDone.includes('sokoni') },
  { id: 'perfect5', icon: 'star', name: 'Siku Kamili', desc: '5 perfect days (all 4 rings)', test: (s) => s.perfectDays >= 5 },
  { id: 'xp1000', icon: 'gem', name: '1,000 XP', desc: 'Earn 1,000 XP', test: (s) => s.totalXp >= 1000 },
];

export function newlyEarned(stats: BadgeStats, have: string[]): Badge[] {
  return BADGES.filter((b) => !have.includes(b.id) && b.test(stats));
}
