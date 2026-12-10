import { C, Q, S, V, unit } from '../helpers';

export const A3 = unit({
  id: 'A3',
  track: 'A',
  num: 3,
  title: 'People, now & where',
  titleSw: 'Watu',
  scene: 'talking about people, what they are doing now and where they are',
  icon: 'people',
  ref: 'Textbook Ⅰ, Lesson 3 (3.0 present p.28; 3.2 M-WA p.34; 3.2.9 -po/-ko/-mo p.50; 3.2.11 kuwa na p.56)',
  grammar: [
    {
      tag: 'present-na',
      title: 'Present tense -na- (and its negative)',
      body: [
        'Subject prefix + na + verb: ni-na-soma (I read / I am reading). Prefixes: ni, u, a, tu, m, wa.',
        'Negative: special negative prefix + verb ending in -i, and NO -na-: si-som-i (I don’t read), ha-fany-i (he doesn’t do).',
        'In fast speech "ninasoma" often becomes "nasoma", "unasoma" stays. Recognise both.',
      ],
      table: [
        ['ninafanya / sifanyi', 'I do / I don’t'],
        ['unafanya / hufanyi', 'you do / you don’t'],
        ['anafanya / hafanyi', 's/he does / doesn’t'],
        ['tunafanya / hatufanyi', 'we do / don’t'],
        ['mnafanya / hamfanyi', 'you (pl.) do / don’t'],
        ['wanafanya / hawafanyi', 'they do / don’t'],
      ],
      examples: [
        { sw: 'Ninasoma Kiswahili kila siku.', en: 'I study Swahili every day.' },
        { sw: 'Hafanyi kazi leo.', en: 'She isn’t working today.' },
        { sw: 'Nakuja! (= Ninakuja)', en: 'I’m coming!' },
      ],
      listenFor: 'The negative is easy to hear at the START: si-, hu-, ha-, hatu-, ham-, hawa-.',
    },
    {
      tag: 'nc-m-wa',
      title: 'M-WA class: people',
      body: [
        'Most nouns for people are m-/mw- (one) and wa- (many): mtu/watu, mtoto/watoto, mwalimu/walimu.',
        'Adjectives copy the prefix: mtoto mzuri, watoto wazuri. Verbs use a-/wa-: Mtoto analala, watoto wanalala.',
        'Words like rafiki, daktari, dada look different but still take a-/wa- on the verb because they are people.',
      ],
      table: [
        ['mtu mzuri / watu wazuri', 'a good person / good people'],
        ['mtoto mdogo / watoto wadogo', 'a small child / small children'],
        ['yeye anakuja / wao wanakuja', 's/he comes / they come'],
      ],
      examples: [
        { sw: 'Watoto wanacheza nje.', en: 'The children are playing outside.' },
        { sw: 'Mwalimu mzuri anafundisha vizuri.', en: 'A good teacher teaches well.' },
      ],
    },
    {
      tag: 'kuwa-na',
      title: 'nina / sina = I have / I don’t have; kuna = there is',
      body: [
        '"To have" = subject prefix + na: nina, una, ana, tuna, mna, wana. Negative: sina, huna, hana, hatuna, hamna, hawana.',
        '"There is / are" = kuna; "there isn’t" = hakuna (as in Hakuna matata).',
      ],
      examples: [
        { sw: 'Nina watoto wawili.', en: 'I have two children.' },
        { sw: 'Sina gari, ninatumia matatu.', en: 'I don’t have a car, I use matatus.' },
        { sw: 'Hakuna shida!', en: 'No problem!' },
      ],
      listenFor: '"Hamna" in Kenya often means "there isn’t any" too: "Hamna maji" = there’s no water.',
    },
    {
      tag: 'locative-po-ko-mo',
      title: 'Where someone is: niko, uko, yuko…',
      body: [
        'To say where someone/something IS, use subject prefix + -ko: niko, uko, yuko, tuko, mko, wako.',
        '-po = at a specific spot, -mo = inside. But in everyday Kenyan speech -ko is by far the most common.',
        'Things use their class prefix: Funguo ziko mezani (the keys are on the table), Kitabu kiko wapi?',
      ],
      table: [
        ['Uko wapi? — Niko njiani.', 'Where are you? — On the way.'],
        ['Yuko nyumbani.', 'S/he is at home.'],
        ['Wako kazini.', 'They are at work.'],
      ],
      examples: [
        { sw: 'Uko wapi sasa? — Niko njiani.', en: 'Where are you now? — I’m on the way.' },
        { sw: 'Mama yuko sokoni.', en: 'Mum is at the market.' },
      ],
      listenFor: '"Niko njiani" is the classic Kenyan phone line — it may mean "I haven’t left yet"!',
    },
  ],
  vocab: V`
mtu | person (pl. watu) | Kuna watu wengi stejini. | There are many people at the stage. | M-WA
mtoto | child (pl. watoto) | Mtoto analala. | The child is sleeping. | M-WA
mwanamke | woman (pl. wanawake) | Wanawake wawili wanasubiri nje. | Two women are waiting outside. | M-WA
mwanamume | man (pl. wanaume) | Yule mwanamume ni fundi. | That man is a mechanic. | M-WA
rafiki | friend | Rafiki yangu anakuja leo. | My friend is coming today. | N-N (animate)
jirani | neighbour | Jirani yangu ni mkarimu sana. | My neighbour is very generous. | N-N (animate)
mwenzangu | my colleague, my companion | Mwenzangu yuko likizo. | My colleague is on leave. | M-WA
dada | sister; young woman (polite) | Dada, samahani! | Excuse me, miss! | N-N (animate)
kaka | brother | Kaka yangu anaishi Kisumu. | My brother lives in Kisumu. | N-N (animate)
mzee | elder, old man; respectful "sir" | Habari yako, mzee? | How are you, sir? | M-WA
mgeni | guest, stranger, foreigner | Karibu, mgeni! | Welcome, guest! | M-WA
mwalimu | teacher | Mwalimu wangu ni Mkenya. | My teacher is Kenyan. | M-WA
daktari | doctor | Daktari yuko? | Is the doctor in? | N-N (animate)
dereva | driver | Dereva, simama hapa! | Driver, stop here! | N-N (animate)
fundi | craftsman, mechanic, repairer | Fundi atakuja kesho. | The repairman will come tomorrow. | N-N (animate)
askari | guard, security officer | Askari wa usiku yuko langoni. | The night guard is at the gate. | N-N (animate) | In Kenya the gate guard is usually "askari".
mfanyakazi | worker, employee | Yeye ni mfanyakazi mwenzangu. | He's my co-worker. | M-WA
Uko wapi? | Where are you? | Uko wapi sasa hivi? | Where are you right now?
Niko njiani | I'm on the way | Niko njiani, nitafika baada ya dakika kumi. | I'm on the way, I'll arrive in ten minutes.
Yuko nyumbani | s/he is at home | Mama yuko nyumbani. | Mum is at home.
Nina haraka | I'm in a hurry | Samahani, nina haraka. | Sorry, I'm in a hurry.
Sina pesa | I have no money | Sina pesa taslimu. | I have no cash.
Una watoto? | Do you have children? | Una watoto wangapi? | How many children do you have?
Kuna shida? | Is there a problem? | Kuna shida yoyote? | Is there any problem?
Hakuna shida | no problem | Hakuna shida, nitasubiri. | No problem, I'll wait.
Ninatafuta kazi | I'm looking for work | Ninatafuta kazi Nairobi. | I'm looking for work in Nairobi.
Sasa hivi | right now; in a moment | Ninakuja sasa hivi! | I'm coming right now! | | In Kenya "sasa hivi" can mean "soon" — be patient!
`,
  sentences: S`
Ninasoma Kiswahili kila siku. | I study Swahili every day. | present-na
Mtoto analala sasa. | The child is sleeping now. | present-na
Sielewi Kiswahili vizuri bado. | I don't understand Swahili well yet. | present-na
Hafanyi kazi leo. | She isn't working today. | present-na
Watoto wanacheza nje. | The children are playing outside. | nc-m-wa
Mwalimu mzuri anafundisha vizuri. | A good teacher teaches well. | nc-m-wa
Wanawake wawili wanasubiri nje. | Two women are waiting outside. | nc-m-wa
Nina watoto wawili. | I have two children. | kuwa-na
Sina gari, ninatumia matatu. | I don't have a car, I use matatus. | kuwa-na
Hatuna maji leo. | We don't have water today. | kuwa-na
Uko wapi sasa? Niko njiani. | Where are you now? I'm on the way. | locative-po-ko-mo
Mama yuko sokoni. | Mum is at the market. | locative-po-ko-mo
Funguo ziko mezani. | The keys are on the table. | locative-po-ko-mo
`,
  choices: C`
Watoto ___ shuleni. (are at) | wako ; yuko ; iko ; ziko | Children = wa- class → wa-ko. | locative-po-ko-mo
"She doesn't work." | Hafanyi kazi ; Anafanyi kazi ; Hafanya kazi ; Sifanyi kazi | Negative: ha- + verb ending in -i, no -na-. | present-na
"I don't have money." | Sina pesa ; Nina si pesa ; Hanina pesa ; Sinana pesa | Negative of nina is sina. | kuwa-na
Mwalimu ___ (good) | mzuri ; wazuri ; kizuri ; nzuri | One person (M-WA) → m-zuri. | nc-m-wa
Walimu ___ (good) | wazuri ; mzuri ; vizuri ; zuri | Many people → wa-zuri. | nc-m-wa
`,
  quick: Q`
Uko wapi? | Where are you? | Niko kazini. | I'm at work.
Una ndugu wangapi? | How many siblings do you have? | Nina dada mmoja na kaka wawili. | I have one sister and two brothers.
Unafanya nini sasa hivi? | What are you doing right now? | Ninapika chakula cha jioni. | I'm cooking dinner.
Una gari? | Do you have a car? | Hapana, sina gari. Ninatumia matatu. | No, I don't. I use matatus.
`,
});

export const A4 = unit({
  id: 'A4',
  track: 'A',
  num: 4,
  title: 'Time, days & numbers',
  titleSw: 'Saa, Siku na Namba',
  scene: 'making appointments, prices, telling Swahili time',
  icon: 'clock',
  ref: 'Textbook Ⅰ, Lesson 4 (4.0 numbers p.63; 4.2 time p.65; 4.5 dates p.73–77)',
  grammar: [
    {
      tag: 'time-saa',
      title: 'Swahili time: the day starts at 7',
      body: [
        'Swahili time counts hours from sunrise (about 6 am). So 7 am is "saa moja" (hour one), 8 am is "saa mbili".',
        'Quick rule: add or subtract 6 from the clock number. 9 o’clock → saa tatu. Saa nane → 2 o’clock.',
        'Add the part of day: asubuhi (morning), mchana (afternoon), jioni (evening), usiku (night).',
        'na nusu = :30, na robo = :15, kasoro robo = :45 (a quarter to), na dakika kumi = :10.',
      ],
      table: [
        ['saa moja asubuhi', '7:00 am'],
        ['saa sita mchana', '12:00 noon'],
        ['saa tisa na nusu mchana', '3:30 pm'],
        ['saa moja kasoro robo jioni', '6:45 pm'],
        ['saa nne usiku', '10:00 pm'],
      ],
      examples: [
        { sw: 'Ni saa ngapi sasa? — Ni saa tatu na nusu.', en: 'What time is it? — 9:30.' },
        { sw: 'Mkutano ni saa nane mchana.', en: 'The meeting is at 2 pm.' },
      ],
      listenFor: 'Some Kenyans in offices use English clock time ("saa nane" vs "two o’clock"). If unsure ask: "Saa za Kiswahili au za Kizungu?"',
    },
    {
      tag: 'numbers',
      title: 'Numbers and prices',
      body: [
        '1–10: moja, mbili, tatu, nne, tano, sita, saba, nane, tisa, kumi. 11 = kumi na moja.',
        'Tens: ishirini (20), thelathini (30), arobaini (40), hamsini (50), sitini, sabini, themanini, tisini. 100 = mia, 1000 = elfu.',
        'Prices: shilingi mia tatu na hamsini = 350 bob. In Nairobi people also say "bob" or "thao" (= 1000, slang).',
        'With people the number agrees: watu wawili, watoto watatu. With things it often doesn’t change: viti viwili, nyumba mbili.',
      ],
      examples: [
        { sw: 'Bei ni shilingi mia tano.', en: 'The price is 500 shillings.' },
        { sw: 'Nina miaka thelathini na mbili.', en: 'I am 32 years old.' },
      ],
    },
    {
      tag: 'days',
      title: 'Days, dates and "when"',
      body: [
        'Days count from Saturday: Jumamosi (Sat, "day 1"), Jumapili (Sun), Jumatatu (Mon), Jumanne (Tue), Jumatano (Wed), then Alhamisi (Thu), Ijumaa (Fri).',
        'Months are often numbered: mwezi wa tatu = March. Dates: tarehe kumi na tano = the 15th.',
        'jana (yesterday), leo (today), kesho (tomorrow), juzi (the day before yesterday), keshokutwa (the day after tomorrow).',
      ],
      examples: [
        { sw: 'Leo ni Jumanne.', en: 'Today is Tuesday.' },
        { sw: 'Nilifika Kenya mwezi wa tatu.', en: 'I arrived in Kenya in March.' },
      ],
    },
  ],
  vocab: V`
Saa ngapi? | What time? | Ni saa ngapi sasa? | What time is it now?
saa moja asubuhi | 7 am | Ninaondoka saa moja asubuhi. | I leave at 7 am.
saa sita mchana | noon | Tutakula saa sita mchana. | We'll eat at noon.
saa moja jioni | 7 pm | Duka linafunga saa moja jioni. | The shop closes at 7 pm.
na nusu | half past | saa tatu na nusu | 9:30
kasoro robo | a quarter to | saa nne kasoro robo | 9:45
asubuhi | morning | Habari za asubuhi? | Good morning, how are you?
mchana | afternoon, daytime | Nitakuja mchana. | I'll come in the afternoon.
jioni | evening | Tuonane jioni. | Let's meet in the evening.
usiku | night | Usiku kuna baridi. | It's cold at night.
leo | today | Leo ni siku gani? | What day is today?
kesho | tomorrow | Tutaonana kesho. | See you tomorrow.
jana | yesterday | Jana nilikuwa mgonjwa. | Yesterday I was sick.
juzi | the day before yesterday | Nilimwona juzi. | I saw him the day before yesterday.
keshokutwa | the day after tomorrow | Nitasafiri keshokutwa. | I'll travel the day after tomorrow.
wiki ijayo | next week | Wiki ijayo nina likizo. | Next week I'm on leave.
wiki iliyopita | last week | Wiki iliyopita kulikuwa na mvua. | Last week it rained.
mapema | early | Njoo mapema, tafadhali. | Come early, please.
nimechelewa | I'm late | Samahani, nimechelewa. | Sorry, I'm late.
dakika | minute | Subiri dakika tano. | Wait five minutes.
Jumamosi | Saturday | Jumamosi tunaenda sokoni. | On Saturday we go to the market.
Jumapili | Sunday | Jumapili ninaenda kanisani. | On Sunday I go to church.
Jumatatu | Monday | Kazi inaanza Jumatatu. | Work starts on Monday.
Ijumaa | Friday | Ijumaa jioni tunapumzika. | Friday evening we relax.
ishirini | twenty | Nauli ni shilingi ishirini? | Is the fare twenty shillings?
hamsini | fifty | Nyanya ni hamsini kwa fungu. | Tomatoes are fifty per pile.
mia | hundred | Ni shilingi mia moja. | It's one hundred shillings.
elfu | thousand | Kodi ni elfu kumi. | Rent is ten thousand.
tarehe | date | Leo ni tarehe ngapi? | What's the date today?
mwezi | month; moon | Mwezi ujao nitarudi Japani. | Next month I'll go back to Japan. | M-MI
mwaka | year | Mwaka jana nilifika Kenya. | Last year I came to Kenya. | M-MI
`,
  sentences: S`
Ni saa ngapi sasa? Ni saa tatu na nusu. | What time is it? It's half past nine. | time-saa
Ninaamka saa kumi na mbili asubuhi. | I wake up at six in the morning. | time-saa
Mkutano ni saa nane mchana. | The meeting is at two in the afternoon. | time-saa
Duka linafunga saa moja jioni. | The shop closes at seven in the evening. | time-saa
Nitarudi kesho saa nne. | I'll be back tomorrow at ten. | time-saa
Leo ni Jumanne. | Today is Tuesday. | days
Tunakutana kila Ijumaa. | We meet every Friday. | days
Nilifika Kenya mwezi wa tatu. | I arrived in Kenya in March. | days
Bei ni shilingi mia tano. | The price is five hundred shillings. | numbers
Nina miaka thelathini na mbili. | I am thirty-two years old. | numbers
Matatu inaondoka baada ya dakika kumi. | The matatu leaves in ten minutes. | numbers
`,
  choices: C`
8:00 am in Swahili time is… | saa mbili asubuhi ; saa nane asubuhi ; saa sita asubuhi ; saa moja asubuhi | Subtract 6: 8 → 2 → saa mbili. | time-saa
"Saa tisa mchana" is… | 3 pm ; 9 am ; 9 pm ; 1 pm | 9 − 6 = 3 → 3 pm. | time-saa
7:30 pm is… | saa moja na nusu jioni ; saa saba na nusu jioni ; saa kumi na moja jioni ; saa mbili kasoro jioni | 7 pm = saa moja (jioni) + na nusu. | time-saa
The day after Monday (Jumatatu) is… | Jumanne ; Jumatano ; Jumapili ; Alhamisi | Jumatatu (Mon) → Jumanne (Tue). | days
150 shillings | shilingi mia moja na hamsini ; shilingi hamsini na mia ; shilingi mia hamsini moja ; shilingi elfu moja na hamsini | Big number first: mia moja na hamsini. | numbers
`,
  quick: Q`
Ni saa ngapi sasa? | What time is it now? | Ni saa nne kasoro robo. | It's a quarter to ten.
Unaamka saa ngapi? | What time do you wake up? | Ninaamka saa kumi na mbili. | I wake up at six.
Leo ni siku gani? | What day is it today? | Leo ni Alhamisi. | Today is Thursday.
Utarudi lini? | When will you be back? | Nitarudi Jumatatu ijayo. | I'll be back next Monday.
Bei gani? | How much? | Ni shilingi mia mbili na hamsini. | It's 250 shillings.
`,
});
