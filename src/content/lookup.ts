import { allVocab } from './index';

/**
 * Offline word lookup for tap-to-translate. Finds a tapped word in the course vocabulary
 * or a small core-verb list, peeling off the common verb prefixes
 * (negative + subject + tense + object) so that e.g. "walikula" → "kula" (eat).
 */

export interface LookupResult {
  word: string;
  /** Dictionary form, e.g. "kula" or "penda". */
  base: string;
  meaning: string;
  /** How the word is built, e.g. "wa- they · -li- past · kula eat". */
  note?: string;
}

/** Common verb stems (infinitive without ku-). Monosyllabic verbs keep ku- in tenses (ni-li-kula). */
const VERBS: Record<string, string> = {
  la: 'eat', nywa: 'drink', ja: 'come', fa: 'die', pa: 'give', wa: 'be, become', enda: 'go',
  fanya: 'do, make', sema: 'say, speak', ona: 'see', sikia: 'hear, feel', jua: 'know', penda: 'like, love', taka: 'want',
  pata: 'get', weza: 'be able, can', fika: 'arrive', rudi: 'return', ondoka: 'leave', kaa: 'sit, stay, live', simama: 'stand, stop',
  lala: 'sleep, lie down', amka: 'wake up', oga: 'bathe, shower', vaa: 'wear, put on', fua: 'wash (clothes)', osha: 'wash',
  pika: 'cook', nunua: 'buy', uza: 'sell; ask', lipa: 'pay', tafuta: 'look for', saidia: 'help', leta: 'bring', peleka: 'take (to)',
  chukua: 'take, carry', weka: 'put, keep', ngoja: 'wait', subiri: 'wait', fungua: 'open', funga: 'close, tie', anza: 'start',
  maliza: 'finish', isha: 'end, be finished', soma: 'read, study', andika: 'write', jifunza: 'learn', fundisha: 'teach',
  elewa: 'understand', fikiri: 'think', kumbuka: 'remember', sahau: 'forget', ambia: 'tell', uliza: 'ask', jibu: 'answer',
  ita: 'call', piga: 'hit; (piga simu) phone', zungumza: 'talk, chat', ongea: 'talk', imba: 'sing', cheza: 'play, dance',
  tembea: 'walk, visit', kimbia: 'run', panda: 'climb, board; plant', shuka: 'get off, go down', ingia: 'enter', toka: 'come from, go out',
  pita: 'pass', geuka: 'turn', vuka: 'cross', safiri: 'travel', endesha: 'drive', tuma: 'send', pokea: 'receive', rudisha: 'return (sth)',
  kosa: 'miss, lack, make a mistake', shinda: 'win; spend (the day)', jaribu: 'try', hitaji: 'need', bidi: 'be necessary', lazimu: 'must',
  pumzika: 'rest', choka: 'be tired', ugua: 'be ill', umwa: 'hurt, be sick', pona: 'recover', zaliwa: 'be born', ishi: 'live',
  tumia: 'use', haribika: 'break down', tengeneza: 'repair, make', safisha: 'clean', panga: 'arrange, rent',
  hamia: 'move (house)', karibisha: 'welcome', salimia: 'greet', shukuru: 'thank', omba: 'ask for, pray', samehe: 'forgive',
  pigia: 'call (someone)', zima: 'switch off', washa: 'switch on', ruka: 'jump, fly', nyesha: 'rain', vuma: 'blow (wind)',
  furahi: 'be happy', huzunika: 'be sad', ogopa: 'fear', shangaa: 'be surprised', amini: 'believe', kubali: 'agree, accept',
  kataa: 'refuse', ruhusu: 'allow', zuia: 'prevent, block', ongeza: 'add, increase', punguza: 'reduce', badilisha: 'change',
  chagua: 'choose', linganisha: 'compare', eleza: 'explain', onyesha: 'show', tazama: 'watch, look at', angalia: 'look, check',
  sikiliza: 'listen', jiandaa: 'get ready', andaa: 'prepare', oa: 'marry (man)', olewa: 'marry (woman)', zaa: 'give birth',
  lea: 'raise (a child)', kua: 'grow', zeeka: 'grow old', ua: 'kill', iba: 'steal', kamata: 'catch, arrest', tokea: 'happen, appear',
  ripoti: 'report', tangaza: 'announce', athiri: 'affect', endelea: 'continue', husu: 'concern', jenga: 'build', lima: 'farm, dig',
};
/** Everyday small words (pronouns, question words, linkers) that the course lists rarely gloss. */
const CORE: Record<string, string> = {
  mimi: 'I, me', wewe: 'you', yeye: 'he, she, him, her', sisi: 'we, us', ninyi: 'you (pl.)', nyinyi: 'you (pl.)', wao: 'they, them',
  na: 'and, with, by', ni: 'is, are (it is)', si: 'is not, are not', kwa: 'for, with, by, to (someone’s place)', katika: 'in, at',
  ya: 'of', wa: 'of', za: 'of', la: 'of; no', cha: 'of', vya: 'of', pa: 'of', kwamba: 'that', kuwa: 'that; to be', lakini: 'but',
  au: 'or', ama: 'or', pia: 'also', tu: 'only, just', sana: 'very, a lot', kabisa: 'completely', bado: 'still, not yet', tena: 'again',
  sasa: 'now', halafu: 'then, afterwards', kisha: 'then', baadaye: 'later', kwanza: 'first', mpaka: 'until', hadi: 'until, up to',
  kama: 'if, like, as', ili: 'so that', kwasababu: 'because', sababu: 'reason; because', hivyo: 'so, like that', hivi: 'like this; these',
  nini: 'what', nani: 'who', wapi: 'where', lini: 'when', vipi: 'how', gani: 'which, what kind', ngapi: 'how many',
  huyu: 'this (person)', huyo: 'that (person)', yule: 'that (person over there)', hawa: 'these (people)', hao: 'those (people)',
  hii: 'this', hiyo: 'that', ile: 'that (over there)', hiki: 'this (thing)', hicho: 'that (thing)', kile: 'that (thing)',
  hapa: 'here', hapo: 'there', pale: 'over there', huku: 'here, around here', huko: 'there', kule: 'over there', ndani: 'inside', nje: 'outside',
  juu: 'up, on top', chini: 'down, under', mbele: 'in front', nyuma: 'behind', karibu: 'near; welcome', mbali: 'far', kati: 'between',
  ndiyo: 'yes', ndio: 'yes', hapana: 'no', labda: 'maybe', kweli: 'true, really', sawa: 'OK, same', vizuri: 'well, nicely',
  kila: 'every', wote: 'all (people)', yote: 'all', zote: 'all', vyote: 'all', kitu: 'thing', mtu: 'person', watu: 'people',
  yangu: 'my', wangu: 'my', changu: 'my', zangu: 'my', yako: 'your', wako: 'your', chako: 'your', yake: 'his/her', wake: 'his/her',
  chake: 'his/her', yetu: 'our', wetu: 'our', yenu: 'your (pl.)', wenu: 'your (pl.)', yao: 'their',
  moja: 'one', mbili: 'two', tatu: 'three', nne: 'four', tano: 'five', sita: 'six', saba: 'seven', nane: 'eight', tisa: 'nine', kumi: 'ten',
  leo: 'today', jana: 'yesterday', kesho: 'tomorrow', siku: 'day', wiki: 'week', mwezi: 'month', mwaka: 'year', saa: 'hour, clock, watch',
};

const NEG = ['hatu', 'ham', 'hawa', 'hu', 'ha', 'si'];
const SUBJ: [string, string][] = [
  ['ni', 'I'], ['u', 'you'], ['a', 'he/she'], ['tu', 'we'], ['m', 'you (pl.)'], ['mu', 'you (pl.)'], ['wa', 'they'],
  ['n', 'I'], ['i', 'it'], ['ki', 'it'], ['vi', 'they'], ['li', 'it'], ['ya', 'they'], ['zi', 'they'], ['ku', 'it'], ['pa', 'there'],
];
const TENSE: [string, string][] = [
  ['na', 'present'], ['li', 'past'], ['ta', 'future'], ['me', 'perfect (has …)'], ['ki', 'while/if'], ['nge', 'would'],
  ['ngali', 'would have'], ['ka', 'and then'], ['ja', 'not yet'], ['ku', 'past (negative)'], ['a', 'present'], ['', ''],
];
const OBJ: [string, string][] = [
  ['ni', 'me'], ['ku', 'you'], ['m', 'him/her'], ['mw', 'him/her'], ['tu', 'us'], ['wa', 'them'], ['ji', 'oneself'], ['', ''],
];

function clean(w: string): string {
  return w.toLowerCase().replace(/[^a-z'-]/g, '').replace(/^-+|-+$/g, '');
}

interface Entry {
  base: string;
  meaning: string;
}

let index: Map<string, Entry> | null = null;

function buildIndex(): Map<string, Entry> {
  const m = new Map<string, Entry>();
  const put = (k: string, e: Entry) => {
    if (k && !m.has(k)) m.set(k, e);
  };
  for (const v of allVocab()) {
    const sw = v.sw.trim();
    const one = clean(sw);
    if (!/\s/.test(sw.replace(/[?!.,]/g, '').trim())) put(one, { base: one, meaning: v.en });
    const pl = v.en.match(/\bpl\.\s*([A-Za-z]+)/);
    if (pl) put(clean(pl[1]), { base: one, meaning: `${v.en.replace(/\s*\(pl\.[^)]*\)/, '')} (plural)` });
  }
  for (const [w, en] of Object.entries(CORE)) put(w, { base: w, meaning: en });
  for (const [stem, en] of Object.entries(VERBS)) {
    put(stem, { base: stem, meaning: en });
    put('ku' + stem, { base: 'ku' + stem, meaning: `to ${en}` });
  }
  return m;
}

function verbStem(rest: string): { stem: string; meaning: string; extra?: string } | null {
  const tries: [string, string | undefined][] = [[rest, undefined]];
  // Monosyllabic verbs keep "ku": ni-li-ku-la
  if (rest.startsWith('ku')) tries.push([rest.slice(2), undefined]);
  // Negative present ends in -i: sipendi → penda
  if (rest.endsWith('i')) tries.push([rest.slice(0, -1) + 'a', 'negative']);
  // Subjunctive -e: nisaidie → saidia, twende → enda
  if (rest.endsWith('e')) tries.push([rest.slice(0, -1) + 'a', 'subjunctive (let…/should)']);
  // Applied / passive endings
  for (const [suf, label] of [['ia', 'for/to (applied)'], ['ea', 'for/to (applied)'], ['wa', 'passive'], ['iwa', 'passive'], ['ewa', 'passive'], ['ika', 'stative']] as const) {
    if (rest.endsWith(suf) && rest.length > suf.length + 1) tries.push([rest.slice(0, -suf.length) + 'a', label]);
  }
  for (const [s, extra] of tries) {
    if (VERBS[s]) return { stem: s, meaning: VERBS[s], extra };
  }
  return null;
}

/** Look a tapped word up offline. Returns null when it isn't known locally. */
export function lookupLocal(raw: string): LookupResult | null {
  const word = clean(raw);
  if (!word) return null;
  index ??= buildIndex();
  const hit = index.get(word);
  if (hit) return { word, base: hit.base, meaning: hit.meaning };

  // Verb analysis: [neg] subject [tense] [object] stem
  const starts: { rest: string; parts: string[] }[] = [];
  for (const n of [...NEG, '']) {
    if (!word.startsWith(n)) continue;
    const afterNeg = word.slice(n.length);
    const negPart = n ? [`${n}- not`] : [];
    // "si" / "hu" / "ha" can include the subject already (si = I not, hu = you not, ha = he/she not)
    const subjects: [string, string][] = n === 'si' || n === 'hu' || n === 'ha' || n === 'hatu' || n === 'ham' || n === 'hawa' ? [['', ''], ...SUBJ] : SUBJ;
    for (const [s, sEn] of subjects) {
      if (!afterNeg.startsWith(s)) continue;
      const afterSubj = afterNeg.slice(s.length);
      for (const [t, tEn] of TENSE) {
        if (!afterSubj.startsWith(t)) continue;
        const afterTense = afterSubj.slice(t.length);
        for (const [o, oEn] of OBJ) {
          if (!afterTense.startsWith(o)) continue;
          const rest = afterTense.slice(o.length);
          if (rest.length < 2) continue;
          // "ku" before a one-syllable verb is the infinitive marker (ni-li-ku-la), not "you".
          if (o === 'ku' && rest.length <= 3 && VERBS[rest]) continue;
          // Contracted "n-a-" (nasema) only exists with the -a- present.
          if ((s === 'n') !== (t === 'a')) continue;
          const parts = [...negPart, s && `${s}- ${sEn}`, t && `-${t}- ${tEn}`, o && `-${o}- ${oEn}`].filter(Boolean) as string[];
          starts.push({ rest, parts });
        }
      }
    }
  }
  // Prefer the reading that explains the most prefixes; ties → shorter stem.
  starts.sort((x, y) => y.parts.length - x.parts.length || x.rest.length - y.rest.length);
  let best: LookupResult | null = null;
  for (const st of starts) {
    const v = verbStem(st.rest);
    if (!v) continue;
    const note = [...st.parts, `${v.stem} ${v.meaning}`, v.extra].filter(Boolean).join(' · ');
    best = { word, base: `ku${v.stem}`, meaning: v.meaning, note };
    break;
  }
  if (best) return best;

  // Possessives & common noun prefixes: kitabu-changu, nyumbani (locative -ni)
  if (word.endsWith('ni') && word.length > 4) {
    const loc = index.get(word.slice(0, -2));
    if (loc) return { word, base: loc.base, meaning: loc.meaning, note: '-ni = at/in/to (place)' };
  }
  return null;
}
