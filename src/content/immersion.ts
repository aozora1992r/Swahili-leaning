import videosJson from './videos.json';

/** Listening resources (links only). CEFR tags are approximate. */
export interface Resource {
  id: string;
  title: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  kind: 'video' | 'podcast' | 'news' | 'story';
  url: string;
  note: string;
  minutes: number; // typical length
  mode: 'intensive' | 'extensive';
  /** Individual episodes for the stamp rally (YouTube sources). */
  videos?: Video[];
}

export interface Video {
  id: string; // YouTube video id
  title: string;
  minutes: number;
}

type PlaylistData = Record<string, { playlist: string; videos: Video[] }>;
const PL = videosJson as PlaylistData;

/** Playlist URL plus its episodes, from src/content/videos.json (refresh with scripts/yt.py). */
function yt(id: string): Pick<Resource, 'url' | 'videos'> {
  const p = PL[id];
  return { url: `https://www.youtube.com/playlist?list=${p.playlist}`, videos: p.videos };
}

export const watchUrl = (v: Video) => `https://www.youtube.com/watch?v=${v.id}`;
export const thumbUrl = (v: Video) => `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`;

export const RESOURCES: Resource[] = [
  {
    id: 'easy-swahili',
    title: 'Easy Swahili (Easy Languages)',
    level: 'A2',
    kind: 'video',
    ...yt('easy-swahili'),
    note: 'Street interviews in Kenya about food, idioms, everyday life. Swahili + English subtitles — great for natural replies and rhythm.',
    minutes: 6,
    mode: 'intensive',
  },
  {
    id: 'abdulkarim',
    title: 'Kiswahili With Abdulkarim — Dialogue Series',
    level: 'A2',
    kind: 'video',
    ...yt('abdulkarim'),
    note: 'Mombasa-born teacher. Short subtitled dialogues: ordering food, directions, market, doctor, taxi, hotel, airport.',
    minutes: 5,
    mode: 'intensive',
  },
  {
    id: 'mimi-mercy',
    title: 'Swahili with Mimi Mercy — Conversation & Listening',
    level: 'A2',
    kind: 'podcast',
    ...yt('mimi-mercy'),
    note: 'Slow everyday conversations with English subtitles: greetings, phone calls, small talk, getting to know someone.',
    minutes: 7,
    mode: 'extensive',
  },
  {
    id: 'swahilipod101',
    title: 'SwahiliPod101 — Listening Practice (Beginner)',
    level: 'A2',
    kind: 'video',
    ...yt('swahilipod101'),
    note: '2–3 min skits set in Kenya: listen without subtitles → with subtitles → quiz. Perfect for a quick intensive session.',
    minutes: 2,
    mode: 'intensive',
  },
  {
    id: 'bookbox',
    title: 'BookBox — Swahili stories',
    level: 'A2',
    kind: 'story',
    ...yt('bookbox'),
    note: 'Animated stories with karaoke-style subtitles. Understand Swahili through pictures without a dictionary.',
    minutes: 6,
    mode: 'extensive',
  },
  {
    id: 'swahilipod101-int',
    title: 'SwahiliPod101 — Listening Practice (Intermediate)',
    level: 'B1',
    kind: 'video',
    ...yt('swahilipod101-int'),
    note: 'Longer skits at natural speed: apartments, the gym, school subjects, documents. Same 3-pass routine.',
    minutes: 3,
    mode: 'intensive',
  },
  {
    id: 'abdulkarim-input',
    title: 'Kiswahili With Abdulkarim — Comprehensible Input',
    level: 'B1',
    kind: 'story',
    ...yt('abdulkarim-input'),
    note: 'Narratives and explanations in Swahili: folk stories, little words like “tu”, “kamwe”, “eti”.',
    minutes: 7,
    mode: 'extensive',
  },
  {
    id: 'fairy-tales',
    title: 'Swahili Fairy Tales',
    level: 'B1',
    kind: 'story',
    ...yt('fairy-tales'),
    note: 'Full animated fables with expressive dialogue; everyday verbs and adjectives repeat often. Turn on English CC if needed.',
    minutes: 11,
    mode: 'extensive',
  },
  {
    id: 'nhk-sw',
    title: 'NHK WORLD Swahili',
    level: 'B1',
    kind: 'news',
    url: 'https://www3.nhk.or.jp/nhkworld/sw/',
    note: 'News and programmes in Swahili from Japan — clear, careful pronunciation. Good first step into news listening.',
    minutes: 10,
    mode: 'intensive',
  },
  {
    id: 'bbc-sw',
    title: 'BBC News Swahili',
    level: 'B2',
    kind: 'news',
    url: 'https://www.bbc.com/swahili',
    note: 'East African and world news. Short video clips with text — listen first, then read to check.',
    minutes: 5,
    mode: 'intensive',
  },
  {
    id: 'dw-sw',
    title: 'DW Kiswahili',
    level: 'B2',
    kind: 'news',
    url: 'https://www.dw.com/sw/',
    note: 'Deutsche Welle Swahili: radio-style news and features. Great for ear-training at natural speed.',
    minutes: 10,
    mode: 'extensive',
  },
  {
    id: 'voa-sw',
    title: 'VOA Swahili',
    level: 'B2',
    kind: 'news',
    url: 'https://www.voaswahili.com/',
    note: 'Voice of America Swahili news and interviews.',
    minutes: 10,
    mode: 'extensive',
  },
];

export const resourceById = (id: string) => RESOURCES.find((r) => r.id === id);

const ORDER = ['A1', 'A2', 'B1', 'B2'];
/** i+1: resources at the learner's band and one above. */
export function recommended(band: string): Resource[] {
  const base = band.startsWith('B2') ? 3 : band.startsWith('B1') ? 2 : 1;
  return RESOURCES.filter((r) => {
    const i = ORDER.indexOf(r.level);
    return i === base || i === base + 1;
  });
}
