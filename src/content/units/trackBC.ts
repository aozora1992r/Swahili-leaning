import { C, Q, S, V, unit } from '../helpers';

// ───────────── Track B (B1): sounding natural in Kenya ─────────────

export const B1 = unit({
  id: 'B1',
  track: 'B',
  num: 15,
  title: '"who / which" with amba-',
  titleSw: 'Ambaye, ambacho…',
  scene: 'describing people and things in longer sentences',
  icon: 'link',
  jica: 'Beyond the JICA books (builds on Ⅰ 3.2.13 relatives)',
  grammar: [
    {
      tag: 'relative-amba',
      title: 'amba- + class ending = who / which / that',
      body: [
        'amba- takes the relative ending of the noun class: mtu ambaye, watu ambao, kitabu ambacho, vitabu ambavyo, nyumba ambayo, nyumba ambazo, jina ambalo, majina ambayo, mti ambao, mahali ambapo.',
        'It’s the easiest way to build long sentences in speech — news readers use it constantly.',
      ],
      table: [
        ['mtu ambaye / watu ambao', 'the person who / people who'],
        ['kitu ambacho / vitu ambavyo', 'the thing which / things which'],
        ['nyumba ambayo / ambazo', 'the house / houses which'],
        ['gari ambalo / magari ambayo', 'the car / cars which'],
      ],
      examples: [
        { sw: 'Mwanamke ambaye anauza mboga ni jirani yangu.', en: 'The woman who sells vegetables is my neighbour.' },
        { sw: 'Hiki ni kitabu ambacho nilikununulia.', en: 'This is the book that I bought for you.' },
      ],
      listenFor: '"amba-" is a signal: a description is coming. Hold the noun in your head until the main verb arrives.',
    },
  ],
  vocab: V`
ambaye | who (one person) | Mtu ambaye alinisaidia ni dereva. | The person who helped me is a driver.
ambao | who (people); which (M-MI) | Watu ambao walikuja ni wageni. | The people who came are guests.
ambacho | which (KI-VI sg.) | Chakula ambacho ulipika kilikuwa kitamu. | The food you cooked was tasty.
ambayo | which (N sg. / JI-MA pl.) | Nyumba ambayo ninaishi ni ndogo. | The house I live in is small.
ambalo | which (JI-MA sg.) | Swali ambalo uliuliza ni zuri. | The question you asked is good.
ambapo | where (place) | Mahali ambapo tulikutana ni hapa. | The place where we met is here.
`,
  sentences: S`
Mwanamke ambaye anauza mboga ni jirani yangu. | The woman who sells vegetables is my neighbour. | relative-amba
Hiki ni kitabu ambacho nilikununulia. | This is the book that I bought for you. | relative-amba
Watu ambao hawana kazi ni wengi. | People who don't have jobs are many. | relative-amba
Gari ambalo lilipata ajali ni la jirani. | The car that had the accident is the neighbour's. | relative-amba
Nyumba ambazo zimejengwa hapa ni ghali. | The houses that have been built here are expensive. | relative-amba
Mahali ambapo tulikutana pamebadilika. | The place where we met has changed. | relative-amba
`,
  choices: C`
mtu ___ alinisaidia (the person who helped me) | ambaye ; ambacho ; ambayo ; ambao | One person → ambaye. | relative-amba
kitabu ___ nilisoma (the book which I read) | ambacho ; ambaye ; ambalo ; ambavyo | KI-VI singular → ambacho. | relative-amba
watu ___ walikuja (the people who came) | ambao ; ambaye ; ambazo ; ambavyo | People plural → ambao. | relative-amba
`,
  quick: Q`
Nani ni rafiki yako wa karibu? | Who is your close friend? | Ni mtu ambaye tunafanya kazi pamoja. | It's someone I work with.
Unapenda chakula gani cha Kenya? | Which Kenyan food do you like? | Napenda chakula ambacho kina pilipili kidogo, kama pilau. | I like food with a little spice, like pilau.
`,
});

export const B2 = unit({
  id: 'B2',
  track: 'B',
  num: 16,
  title: 'Telling stories & reporting',
  titleSw: 'Alisema kwamba…',
  scene: 'retelling what people said, linking ideas smoothly',
  icon: 'chat',
  jica: 'Beyond the JICA books',
  grammar: [
    {
      tag: 'reported-speech',
      title: 'Reported speech: alisema kwamba…',
      body: [
        '"said that…" = -sema kwamba / kuwa / eti + the original tense (Swahili often keeps the original tense).',
        'Alisema kwamba atakuja (He said he would come). Aliniambia kuwa amechoka (She told me she was tired).',
        '"eti" adds doubt: "Eti amepoteza simu tena!" (Apparently he lost his phone again!)',
      ],
      examples: [
        { sw: 'Alisema kwamba atachelewa kidogo.', en: 'He said he’d be a little late.' },
        { sw: 'Waziri alieleza kuwa bei zitapanda.', en: 'The minister explained that prices will rise.' },
      ],
    },
    {
      tag: 'connectors',
      title: 'Connectors that make you sound fluent',
      body: [
        'basi (so, well then), yaani (I mean / that is), kwa hiyo (therefore), lakini / ila (but), ingawa (although), kwa sababu (because), halafu (then), hata hivyo (even so), kwanza… mwishowe (first… finally).',
        'Fillers buy you thinking time: "Eeh…", "Sasa…", "Unajua…", "Si ndiyo?" (right?).',
      ],
      examples: [
        { sw: 'Nilichelewa kwa sababu ya jam, kwa hiyo nilikosa mkutano.', en: 'I was late because of the jam, so I missed the meeting.' },
        { sw: 'Yaani, sikuelewa alichosema.', en: 'I mean, I didn’t understand what he said.' },
      ],
    },
  ],
  vocab: V`
kwamba | that (conjunction) | Alisema kwamba atakuja. | He said that he would come.
eti | apparently; supposedly | Eti mvua itanyesha leo. | Apparently it'll rain today.
basi | so, well then; enough | Basi, tuanze. | Well then, let's start.
yaani | I mean; that is | Yaani, sielewi kabisa. | I mean, I don't understand at all.
kwa hiyo | so, therefore | Kwa hiyo, tutaonana kesho. | So, we'll see each other tomorrow.
ingawa | although | Ingawa ni ghali, nitanunua. | Although it's expensive, I'll buy it.
hata hivyo | even so, however | Hata hivyo, asante kwa msaada. | Even so, thanks for the help.
kwanza | first | Kwanza, tupate chai. | First, let's have tea.
mwishowe | finally, in the end | Mwishowe tulifika salama. | In the end we arrived safely.
unajua | you know (filler) | Unajua, maisha ya Nairobi ni magumu. | You know, life in Nairobi is hard.
si ndiyo? | right? isn't it? | Tutakutana saa kumi, si ndiyo? | We're meeting at four, right?
`,
  sentences: S`
Alisema kwamba atachelewa kidogo. | He said that he'd be a little late. | reported-speech
Aliniambia kuwa amechoka sana. | She told me she was very tired. | reported-speech
Eti amepoteza simu tena! | Apparently he's lost his phone again! | reported-speech
Nilichelewa kwa sababu ya jam, kwa hiyo nilikosa mkutano. | I was late because of the jam, so I missed the meeting. | connectors
Ingawa mvua ilinyesha, tulienda sokoni. | Although it rained, we went to the market. | connectors
Kwanza tulikula, halafu tukaenda kuogelea. | First we ate, then we went swimming. | connectors
`,
  choices: C`
"He said that he will come." | Alisema kwamba atakuja ; Alisema kwamba alikuja ; Anasema atakuja jana ; Alisema kuja | Swahili keeps the original tense: "I will come" → atakuja. | reported-speech
"Although it's expensive…" | Ingawa ni ghali ; Kwa sababu ni ghali ; Kwa hiyo ni ghali ; Basi ni ghali | ingawa = although. | connectors
`,
  quick: Q`
Daktari alisema nini? | What did the doctor say? | Alisema kwamba ninahitaji kupumzika siku tatu. | He said I need to rest for three days.
Kwa nini ulichelewa? | Why were you late? | Kwa sababu kulikuwa na jam kubwa, kwa hiyo nilitembea. | Because there was a big jam, so I walked.
`,
});

export const B3 = unit({
  id: 'B3',
  track: 'B',
  num: 17,
  title: 'Street Swahili & Sheng (recognise)',
  titleSw: 'Sheng',
  scene: 'understanding young people, matatu crews and social media in Nairobi',
  icon: 'listen',
  jica: 'Not in the JICA books — Nairobi street language',
  grammar: [
    {
      tag: 'sheng',
      title: 'Sheng: learn to RECOGNISE it first',
      body: [
        'Sheng is Nairobi’s urban slang mixing Swahili, English and other Kenyan languages. Words change fast and vary by area.',
        'Goal: understand it when you hear it. Use a few safe ones (Niaje, Poa, Fiti, Sawa) with friends; use standard Swahili at work, with elders and officials.',
      ],
      table: [
        ['Niaje? / Sasa? → Poa / Fiti', 'Hi / What’s up? → Fine'],
        ['msee, manze', 'guy; man/dude'],
        ['doh, chapaa', 'money'],
        ['keja', 'house, home'],
        ['tao', 'town (CBD)'],
        ['mathe, buda', 'mum, dad'],
      ],
      examples: [
        { sw: 'Niaje msee? — Poa sana!', en: 'What’s up, man? — All good!' },
        { sw: 'Naenda tao, nitarudi keja jioni.', en: 'I’m going to town, I’ll be back home in the evening.' },
      ],
      listenFor: 'Sheng keeps Swahili grammar (prefixes and tenses) but swaps the nouns and verbs — so grammar still helps you.',
    },
  ],
  vocab: V`
Niaje? | What's up? (Sheng) | Niaje, msee? | What's up, man? | | Reply: Poa / Fiti.
Fiti | fine, good (Sheng) | Niko fiti, wewe je? | I'm good, and you?
msee | guy, person (Sheng) | Yule msee ni rafiki yangu. | That guy is my friend.
manze | man, dude (exclamation) | Manze, jam ni mingi leo! | Man, the traffic is bad today!
doh | money (Sheng) | Sina doh leo. | I've got no money today.
keja | house, home (Sheng) | Twende keja. | Let's go home.
tao | town, CBD (Sheng) | Naenda tao. | I'm going to town.
mathe | mother (Sheng) | Mathe yuko keja. | Mum is at home.
buda | father; old man (Sheng) | Buda amesafiri. | Dad has travelled.
sare | free (of charge) (Sheng) | Hii ni sare. | This one's free.
`,
  sentences: S`
Niaje msee? Poa sana! | What's up, man? All good! | sheng
Naenda tao, nitarudi keja jioni. | I'm going to town, I'll be home in the evening. | sheng
Sina doh, nitakulipa kesho. | I've got no money, I'll pay you tomorrow. | sheng
Mathe amepika chakula kitamu. | Mum has cooked tasty food. | sheng
`,
  choices: C`
Someone says "Niaje?". A good reply is… | Poa! ; Sijambo! ; Marahaba! ; Karibu! | Niaje (Sheng hi) → Poa / Fiti. | sheng
"keja" means… | house / home ; money ; town ; car | keja = home (Sheng). | sheng
`,
  quick: Q`
Niaje? | What's up? | Poa! Niko fiti. | Cool, I'm good.
Unaenda wapi? (Sheng: Unaenda wapi msee?) | Where are you going? | Naenda tao, nitarudi jioni. | Going to town, back in the evening.
`,
});

// ───────────── Track C (B2): understanding the news ─────────────

export const C1 = unit({
  id: 'C1',
  track: 'C',
  num: 18,
  title: 'News: politics & economy',
  titleSw: 'Habari: Siasa na Uchumi',
  scene: 'radio and TV news about government, prices and jobs',
  icon: 'news',
  jica: 'Beyond the JICA books — use with BBC Swahili / DW Kiswahili / NHK Swahili',
  grammar: [
    {
      tag: 'news-vocab',
      title: 'How Swahili news sentences are built',
      body: [
        'News Swahili is formal and uses many passives and stative forms: imeripotiwa (it has been reported), inasemekana (it is said), inatarajiwa (it is expected).',
        'Typical opening: "Kwa mujibu wa…" (According to…), "Serikali imetangaza kuwa…" (The government has announced that…).',
        'Listen for the WHO (subject prefix), WHEN (tense) and WHAT (verb root) — then the details.',
      ],
      examples: [
        { sw: 'Serikali imetangaza kuwa bei ya mafuta itapanda.', en: 'The government has announced that fuel prices will rise.' },
        { sw: 'Inatarajiwa kwamba mvua kubwa itanyesha wiki hii.', en: 'Heavy rain is expected this week.' },
      ],
    },
  ],
  vocab: V`
serikali | government | Serikali imetangaza mpango mpya. | The government has announced a new plan. | N-N
rais | president | Rais atahutubia taifa leo. | The president will address the nation today. | N-N (animate)
bunge | parliament | Bunge limepitisha sheria. | Parliament has passed a law. | JI-MA
mbunge | member of parliament | Mbunge wa eneo hilo amezungumza. | The area MP has spoken. | M-WA
uchaguzi | election | Uchaguzi mkuu utafanyika mwakani. | The general election will be held next year. | U
chama | party (political); association | Chama tawala | The ruling party | KI-VI
waziri | minister | Waziri wa fedha | The finance minister | N-N (animate)
sheria | law | Sheria mpya itaanza kutumika. | The new law will take effect. | N-N
uchumi | economy | Uchumi unakua polepole. | The economy is growing slowly. | U
mfumuko wa bei | inflation | Mfumuko wa bei umepanda. | Inflation has risen. | M-MI
ushuru | tax, duty | Ushuru wa mafuta umeongezwa. | Fuel tax has been increased. | U
bajeti | budget | Bajeti ya mwaka huu | This year's budget | N-N
ajira | employment, jobs | Vijana wanahitaji ajira. | Young people need jobs. | N-N
ukosefu wa ajira | unemployment | Ukosefu wa ajira ni tatizo kubwa. | Unemployment is a big problem. | U
wakulima | farmers | Wakulima wanalalamika kuhusu bei. | Farmers are complaining about prices. | M-WA
kwa mujibu wa | according to | Kwa mujibu wa ripoti… | According to the report…
imetangaza | has announced | Wizara imetangaza… | The ministry has announced…
inatarajiwa | it is expected | Inatarajiwa kwamba… | It is expected that…
inasemekana | it is said | Inasemekana kwamba… | It is said that…
`,
  sentences: S`
Serikali imetangaza kuwa bei ya mafuta itapanda. | The government has announced that fuel prices will rise. | news-vocab
Bunge limepitisha sheria mpya ya ushuru. | Parliament has passed a new tax law. | news-vocab
Kwa mujibu wa ripoti, mfumuko wa bei umeshuka. | According to the report, inflation has fallen. | news-vocab
Vijana wengi wanakabiliwa na ukosefu wa ajira. | Many young people face unemployment. | news-vocab
Uchaguzi mkuu unatarajiwa kufanyika mwakani. | The general election is expected to take place next year. | news-vocab
Wakulima wameomba serikali iwasaidie. | Farmers have asked the government to help them. | news-vocab
`,
  choices: C`
"kwa mujibu wa" means… | according to ; because of ; in spite of ; instead of | Very common news opener. | news-vocab
"Bunge limepitisha sheria." | Parliament has passed a law. ; The president signed a law. ; The court rejected a law. ; The minister wrote a law. | bunge = parliament; -pitisha = pass. | news-vocab
"mfumuko wa bei" is… | inflation ; tax ; budget ; salary | lit. "swelling of prices". | news-vocab
`,
  quick: Q`
Umesikia habari gani leo? | What news did you hear today? | Nimesikia kwamba bei ya mafuta itapanda. | I heard that fuel prices will rise.
Unafikiri nini kuhusu uchumi wa Kenya? | What do you think about Kenya's economy? | Nafikiri unakua, lakini maisha bado ni ghali. | I think it's growing, but life is still expensive.
`,
});

export const C2 = unit({
  id: 'C2',
  track: 'C',
  num: 19,
  title: 'News: society, weather & health',
  titleSw: 'Habari: Jamii na Hali ya Hewa',
  scene: 'weather reports, floods and drought, health and education news',
  icon: 'weather',
  jica: 'Beyond the JICA books — use with BBC Swahili / DW Kiswahili',
  grammar: [
    {
      tag: 'news-vocab',
      title: 'Numbers and places in the news',
      body: [
        'Numbers in news are fast: "watu ishirini na watano wamefariki" (25 people have died). Practise hearing tens + units.',
        'Places: "katika kaunti ya…" (in … county), "eneo la…" (the area of…), "mjini…" (in the town of…).',
        'Common passive verbs: wameokolewa (were rescued), wamejeruhiwa (were injured), wamekamatwa (were arrested).',
      ],
      examples: [
        { sw: 'Watu kumi wamejeruhiwa katika ajali ya barabarani.', en: 'Ten people have been injured in a road accident.' },
        { sw: 'Mafuriko yameathiri kaunti tano.', en: 'Floods have affected five counties.' },
      ],
    },
  ],
  vocab: V`
hali ya hewa | weather | Hali ya hewa itakuwa ya mvua. | The weather will be rainy. | N-N
mvua kubwa | heavy rain | Mvua kubwa inatarajiwa. | Heavy rain is expected. | N-N
mafuriko | floods | Mafuriko yamesomba nyumba. | Floods have swept away houses. | JI-MA
ukame | drought | Ukame umeathiri wafugaji. | Drought has affected herders. | U
joto | heat; temperature | Joto litapanda wiki hii. | Temperatures will rise this week. | JI-MA
afya | health | Wizara ya Afya | The Ministry of Health | N-N
elimu | education | Elimu ya bure | Free education | N-N
mgomo | strike | Walimu wako kwenye mgomo. | Teachers are on strike. | M-MI
maandamano | protests, demonstrations | Maandamano yamefanyika mjini. | Protests took place in town. | JI-MA
wakazi | residents | Wakazi wamehamishwa. | Residents have been relocated. | M-WA
kaunti | county | Kaunti ya Kisumu | Kisumu County | N-N
wamejeruhiwa | have been injured | Watu watatu wamejeruhiwa. | Three people have been injured.
wamekamatwa | have been arrested | Washukiwa wawili wamekamatwa. | Two suspects have been arrested.
wameokolewa | have been rescued | Watoto wameokolewa salama. | The children were rescued safely.
taarifa | report, statement | Kwa mujibu wa taarifa ya polisi… | According to a police statement… | N-N
`,
  sentences: S`
Watu kumi wamejeruhiwa katika ajali ya barabarani. | Ten people have been injured in a road accident. | news-vocab
Mafuriko yameathiri kaunti tano. | Floods have affected five counties. | news-vocab
Mvua kubwa inatarajiwa katika maeneo ya pwani. | Heavy rain is expected in coastal areas. | news-vocab
Walimu wameanza mgomo wa kitaifa. | Teachers have started a national strike. | news-vocab
Washukiwa wawili wamekamatwa na polisi. | Two suspects have been arrested by police. | news-vocab
Wizara ya Afya imewashauri wananchi kuchemsha maji. | The Ministry of Health has advised citizens to boil water. | news-vocab
`,
  choices: C`
"wamejeruhiwa" means… | have been injured ; have died ; have been arrested ; have been rescued | jeruhi = injure, -wa = passive. | news-vocab
"ukame" is… | drought ; flood ; storm ; heat wave | Opposite situation to mafuriko (floods). | news-vocab
`,
  quick: Q`
Hali ya hewa itakuwaje kesho? | What will the weather be like tomorrow? | Inasemekana mvua kubwa itanyesha. | They say heavy rain will fall.
Kuna habari gani za kaunti yako? | What's the news from your county? | Kuna mgomo wa walimu, kwa hiyo shule zimefungwa. | There's a teachers' strike, so schools are closed.
`,
});

export const C3 = unit({
  id: 'C3',
  track: 'C',
  num: 20,
  title: 'Proverbs & formal speech',
  titleSw: 'Methali',
  scene: 'speeches, sermons, elders, and opinions on radio talk shows',
  icon: 'owl',
  jica: 'Beyond the JICA books',
  grammar: [
    {
      tag: 'methali',
      title: 'Methali (proverbs) in conversation',
      body: [
        'Kenyans quote proverbs in speeches, advice and even adverts. You usually hear only the first half — the listener completes it in their head!',
        'Knowing 15–20 common methali makes formal speech and talk radio much easier to follow.',
      ],
      examples: [
        { sw: 'Haraka haraka haina baraka.', en: 'Hurry hurry has no blessing. (More haste, less speed.)' },
        { sw: 'Pole pole ndio mwendo.', en: 'Slowly slowly is the way to go.' },
      ],
    },
  ],
  vocab: V`
Haraka haraka haina baraka | more haste, less speed | Usikimbie, haraka haraka haina baraka. | Don't rush — more haste, less speed.
Pole pole ndio mwendo | slow and steady wins | Utajifunza tu, pole pole ndio mwendo. | You'll learn — slow and steady.
Umoja ni nguvu, utengano ni udhaifu | unity is strength, division is weakness | Tushirikiane — umoja ni nguvu. | Let's cooperate — unity is strength.
Akufaaye kwa dhiki ndiye rafiki | a friend in need is a friend indeed | Alinisaidia nilipokuwa mgonjwa; akufaaye kwa dhiki ndiye rafiki. | She helped me when I was sick — a friend in need is a friend indeed.
Bandu bandu huisha gogo | chip by chip finishes the log (little by little) | Soma kila siku; bandu bandu huisha gogo. | Study every day — little by little.
Usipoziba ufa utajenga ukuta | a stitch in time saves nine | Rekebisha sasa; usipoziba ufa utajenga ukuta. | Fix it now — a stitch in time.
Maji yakimwagika hayazoleki | no use crying over spilt milk | Yamepita; maji yakimwagika hayazoleki. | It's done — no use crying over spilt milk.
Mgeni njoo, mwenyeji apone | a guest brings blessing to the host | Karibu sana! Mgeni njoo, mwenyeji apone. | Very welcome! A guest is a blessing.
Kidole kimoja hakivunji chawa | one finger can't crush a louse (teamwork) | Tufanye pamoja — kidole kimoja hakivunji chawa. | Let's do it together — teamwork.
Asiyesikia la mkuu huvunjika guu | who ignores elders' advice gets hurt | Msikilize mama; asiyesikia la mkuu huvunjika guu. | Listen to mum — ignore advice and you'll get hurt.
`,
  sentences: S`
Haraka haraka haina baraka. | More haste, less speed. | methali
Pole pole ndio mwendo. | Slowly is the way to go. | methali
Bandu bandu huisha gogo. | Little by little the log is finished. | methali
Umoja ni nguvu, utengano ni udhaifu. | Unity is strength, division is weakness. | methali
Akufaaye kwa dhiki ndiye rafiki. | A friend in need is a friend indeed. | methali
`,
  choices: C`
"Bandu bandu huisha gogo" is about… | small steady efforts ; friendship ; hospitality ; money | Chip by chip the log is finished. | methali
Someone rushes and makes mistakes. You say… | Haraka haraka haina baraka ; Mgeni njoo, mwenyeji apone ; Umoja ni nguvu ; Akufaaye kwa dhiki ndiye rafiki | haste has no blessing. | methali
`,
  quick: Q`
Methali gani unaipenda? | Which proverb do you like? | Napenda "Pole pole ndio mwendo" kwa sababu ninajifunza Kiswahili polepole. | I like "Pole pole ndio mwendo" because I'm learning Swahili slowly.
`,
});
