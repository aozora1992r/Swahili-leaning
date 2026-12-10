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
}

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

export const RESOURCES: Resource[] = [
  {
    id: 'easy-swahili',
    title: 'Easy Swahili (Easy Languages)',
    level: 'A2',
    kind: 'video',
    url: yt('Easy Swahili Easy Languages'),
    note: 'Street interviews in Kenya/Tanzania about food, family, school, holidays. Swahili + English subtitles burned in — great for natural replies and rhythm. 5–10 min.',
    minutes: 8,
    mode: 'intensive',
  },
  {
    id: 'abdulkarim',
    title: 'Kiswahili With Abdulkarim — A2 Listening',
    level: 'A2',
    kind: 'podcast',
    url: yt('Kiswahili With Abdulkarim Swahili A2 listening'),
    note: 'Mombasa-born teacher. CEFR-levelled podcasts: last weekend, future plans, hospital, market. Subtitled.',
    minutes: 10,
    mode: 'extensive',
  },
  {
    id: 'anisa',
    title: 'Kiswahili With Anisa — slow conversations',
    level: 'A2',
    kind: 'podcast',
    url: yt('Kiswahili with Anisa'),
    note: 'Slow, natural conversation podcasts with Swahili + English subtitles, followed by explanations of phrases. A1–A2 bridge.',
    minutes: 12,
    mode: 'extensive',
  },
  {
    id: 'swahilipod101',
    title: 'SwahiliPod101 — Listening Practice',
    level: 'A2',
    kind: 'video',
    url: yt('SwahiliPod101 Swahili listening practice'),
    note: '2–3 min skits: listen without subtitles → with subtitles → quiz. Perfect for a quick intensive session.',
    minutes: 3,
    mode: 'intensive',
  },
  {
    id: 'bookbox',
    title: 'BookBox — Swahili stories',
    level: 'A2',
    kind: 'story',
    url: yt('BookBox Swahili'),
    note: 'Animated folk tales with karaoke-style subtitles. Understand Swahili through pictures without a dictionary.',
    minutes: 6,
    mode: 'extensive',
  },
  {
    id: 'fairy-tales',
    title: 'Swahili Fairy Tales / Edewcate Swahili',
    level: 'B1',
    kind: 'story',
    url: yt('Swahili Fairy Tales hadithi za kiswahili'),
    note: 'Full animated fables with expressive dialogue; everyday verbs and adjectives repeat often. Turn on English CC if needed.',
    minutes: 12,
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
