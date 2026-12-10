import { C, Q, S, V, unit } from '../helpers';

export const A5 = unit({
  id: 'A5',
  track: 'A',
  num: 5,
  title: 'Family, things & yesterday',
  titleSw: 'Familia na Vitu',
  scene: 'talking about family, household things and what happened yesterday',
  icon: 'family',
  ref: 'Textbook Ⅰ, Lesson 5 (5.1 family p.78; 5.3 KI-VI p.81; 5.7 -ote/-enye p.89; 5.13 past p.95)',
  grammar: [
    {
      tag: 'past-li',
      title: 'Past tense -li- (and "didn’t" = -ku-)',
      body: [
        'Subject prefix + li + verb: ni-li-kula (I ate), a-li-fika (she arrived), tu-li-enda (we went).',
        'Negative past: negative prefix + ku + verb (ending stays -a): si-ku-ja (I didn’t come), ha-ku-fika (he didn’t arrive), hatu-ku-enda.',
        'Use -li- with jana, juzi, mwaka jana… A very common learner error is "Jana nimekula" — say "Jana nilikula".',
      ],
      table: [
        ['nilifanya / sikufanya', 'I did / I didn’t'],
        ['ulifanya / hukufanya', 'you did / didn’t'],
        ['alifanya / hakufanya', 's/he did / didn’t'],
        ['tulifanya / hatukufanya', 'we did / didn’t'],
      ],
      examples: [
        { sw: 'Jana nilienda kanisani.', en: 'Yesterday I went to church.' },
        { sw: 'Hukuja kazini jana?', en: 'Didn’t you come to work yesterday?' },
        { sw: 'Sikula chakula cha mchana.', en: 'I didn’t eat lunch.' },
      ],
      listenFor: 'Listen for "-li-" right after the person prefix: "a-LI-sema" (he said). "-ku-" after hu-/ha-/si- = didn’t.',
    },
    {
      tag: 'nc-ki-vi',
      title: 'KI-VI class: things (kitabu/vitabu)',
      body: [
        'Many objects start with ki-/ch- (one) and vi-/vy- (many): kitabu/vitabu, kiti/viti, chakula, choo, chumba/vyumba.',
        'Everything that agrees copies ki-/vi-: kitabu kizuri, vitabu vizuri; kitabu changu, vitabu vyangu; kiko/viko; hiki/hivi.',
        'Also the language names: Kiswahili, Kijapani, Kiingereza — and the adverb "vizuri" (well).',
      ],
      table: [
        ['kitabu changu kiko hapa', 'my book is here'],
        ['vitabu vyangu viko hapa', 'my books are here'],
        ['kiti hiki / viti hivi', 'this chair / these chairs'],
      ],
      examples: [
        { sw: 'Choo kiko wapi?', en: 'Where is the toilet?' },
        { sw: 'Viatu vyangu ni vichafu.', en: 'My shoes are dirty.' },
      ],
    },
    {
      tag: 'ote-enye',
      title: '-ote (all) and -enye (having/with)',
      body: [
        '-ote = all, takes the class prefix: watu wote, vitu vyote, nyumba zote, kila kitu (everything).',
        '-enye = having/with: chumba chenye bafu (a room with a bathroom), mtu mwenye pesa (a person with money), nyumba yenye bustani.',
      ],
      examples: [
        { sw: 'Vyakula vyote vilikuwa vitamu.', en: 'All the food was delicious.' },
        { sw: 'Ninatafuta nyumba yenye vyumba viwili.', en: 'I’m looking for a house with two rooms.' },
      ],
    },
  ],
  vocab: V`
familia | family | Familia yangu iko Japani. | My family is in Japan. | N-N
mke | wife | Mke wangu ni mwalimu. | My wife is a teacher. | M-WA
mume | husband | Mume wake anafanya kazi benki. | Her husband works at a bank. | M-WA
bibi | grandmother; lady | Bibi yangu ana miaka themanini. | My grandmother is eighty. | N-N (animate)
babu | grandfather | Babu anaishi kijijini. | Grandpa lives in the village. | N-N (animate)
mjomba | (maternal) uncle | Mjomba wangu ni dereva. | My uncle is a driver. | M-WA
shangazi | (paternal) aunt | Shangazi alikuja jana. | My aunt came yesterday. | N-N (animate)
binamu | cousin | Binamu yangu anasoma chuo kikuu. | My cousin is at university. | N-N (animate)
ndugu | sibling, relative | Ndugu zangu wote wako nyumbani. | All my siblings are at home. | N-N (animate)
kitabu | book (pl. vitabu) | Kitabu changu kiko wapi? | Where's my book? | KI-VI
kiti | chair (pl. viti) | Kaa kwenye kiti hiki. | Sit on this chair. | KI-VI
chakula | food | Chakula kiko tayari! | Food is ready! | KI-VI
kikombe | cup (pl. vikombe) | Naomba kikombe cha chai. | May I have a cup of tea. | KI-VI
kisu | knife (pl. visu) | Kisu hiki ni kikali. | This knife is sharp. | KI-VI
kitanda | bed (pl. vitanda) | Chumba kina kitanda kikubwa. | The room has a big bed. | KI-VI
kiatu | shoe (pl. viatu) | Viatu vyangu vimechakaa. | My shoes are worn out. | KI-VI
choo | toilet | Choo kiko wapi, tafadhali? | Where is the toilet, please? | KI-VI
chumba | room (pl. vyumba) | Chumba changu ni kidogo. | My room is small. | KI-VI
kitu | thing (pl. vitu) | Kuna kitu kimoja tu. | There's just one thing. | KI-VI
kidogo | a little | Ninaongea Kiswahili kidogo. | I speak a little Swahili.
kila kitu | everything | Kila kitu ni sawa. | Everything is fine.
vyote | all (things) | Nimenunua vitu vyote. | I've bought all the things.
-enye | having, with | chumba chenye bafu | a room with a bathroom
nilienda | I went | Jana nilienda Nakuru. | Yesterday I went to Nakuru.
sikuja | I didn't come | Samahani, sikuja jana. | Sorry, I didn't come yesterday.
nilikuwa | I was | Nilikuwa na homa jana. | I had a fever yesterday.
ulifanya nini? | what did you do? | Wikendi ulifanya nini? | What did you do at the weekend?
`,
  sentences: S`
Jana nilienda kanisani na familia yangu. | Yesterday I went to church with my family. | past-li
Hukuja kazini jana? | Didn't you come to work yesterday? | past-li
Sikula chakula cha mchana. | I didn't eat lunch. | past-li
Tulifika Mombasa usiku. | We arrived in Mombasa at night. | past-li
Mama yangu alipika chapati. | My mother cooked chapati. | past-li
Kaka yangu hakupiga simu. | My brother didn't call. | past-li
Kitabu changu kiko wapi? | Where is my book? | nc-ki-vi
Viatu vyangu ni vichafu. | My shoes are dirty. | nc-ki-vi
Kiti hiki ni kizuri. | This chair is nice. | nc-ki-vi
Choo kiko nje. | The toilet is outside. | nc-ki-vi
Vyakula vyote vilikuwa vitamu. | All the food was delicious. | ote-enye
Ninatafuta nyumba yenye vyumba viwili. | I'm looking for a house with two rooms. | ote-enye
`,
  choices: C`
Kitabu ___ (my) | changu ; yangu ; wangu ; vyangu | KI-VI singular: ch-angu. | nc-ki-vi
Viti ___ (these) | hivi ; hiki ; hii ; hawa | KI-VI plural "these" = hivi. | nc-ki-vi
"We didn't arrive." | Hatukufika ; Hatufiki ; Tulifika ; Hatutafika | Negative past = hatu- + ku + fika. | past-li
"Yesterday I cooked." | Jana nilipika ; Jana ninapika ; Jana nitapika ; Jana nimepika | With "jana" use the past -li-, not -me-. | past-li
"a room with a bathroom": chumba ___ bafu | chenye ; yenye ; wenye ; lenye | chumba is KI-VI → ch-enye. | ote-enye
`,
  quick: Q`
Ulifanya nini jana? | What did you do yesterday? | Jana nilifanya kazi, halafu nilipumzika. | Yesterday I worked, then I rested.
Ulikula nini asubuhi? | What did you eat this morning? | Nilikula mkate na mayai. | I ate bread and eggs.
Familia yako iko wapi? | Where is your family? | Familia yangu iko Japani. | My family is in Japan.
Ulilala vizuri? | Did you sleep well? | Ndiyo, nililala vizuri sana. | Yes, I slept very well.
`,
});

export const A6 = unit({
  id: 'A6',
  track: 'A',
  num: 6,
  title: 'Eating out & ordering',
  titleSw: 'Hotelini',
  scene: 'ordering food and drinks at a local "hoteli" (eatery)',
  icon: 'food',
  ref: 'Textbook Ⅰ, Lesson 6 (6.0 kutaka p.101; 6.1 object prefixes p.104; 6.4 reflexive p.115)',
  grammar: [
    {
      tag: 'object-infix',
      title: 'Object prefixes: "I love YOU" = ni-na-KU-penda',
      body: [
        'The object goes INSIDE the verb, right before the verb stem: ni-na-ku-penda (I love you), a-li-ni-ona (she saw me).',
        'People: ni (me), ku (you), m/mw (him/her), tu (us), wa (them), wa…-eni (you pl.).',
        'Things use their class: ki (KI-VI sg.), vi, i (N sg.), zi (N pl.), li (JI-MA sg.), ya, u…',
        '"mw" before vowels: ni-li-mw-ona (I saw him).',
      ],
      table: [
        ['Ninakupenda', 'I love you'],
        ['Nilimwona', 'I saw him/her'],
        ['Wanatusubiri', 'They are waiting for us'],
        ['Nitakupigia simu', 'I’ll call you'],
      ],
      examples: [
        { sw: 'Nilimwona Juma stejini.', en: 'I saw Juma at the stage.' },
        { sw: 'Nitakupigia simu kesho.', en: 'I’ll call you tomorrow.' },
      ],
      listenFor: 'Short syllables like "-ku-", "-m-", "-tu-" before the verb tell you WHO is affected. Very fast in speech!',
    },
    {
      tag: 'kutaka',
      title: 'Wanting & polite ordering',
      body: [
        '-taka + infinitive: Ninataka kula (I want to eat). Casual: "Nataka…".',
        'More polite: "Ningependa…" (I would like…) or "Naomba…" (May I have…). In a hoteli "Naomba" is perfect.',
        'Asking someone: "Ungependa kunywa nini?" (What would you like to drink?)',
      ],
      examples: [
        { sw: 'Ningependa chai bila sukari.', en: 'I’d like tea without sugar.' },
        { sw: 'Naomba ugali na sukuma.', en: 'Ugali and sukuma, please.' },
      ],
    },
    {
      tag: 'reflexive-ji',
      title: 'Reflexive -ji- (myself / yourself)',
      body: ['-ji- in the object slot = oneself: Jisaidie! (Help yourself!), alijikata (he cut himself), jitambulishe (introduce yourself).'],
      examples: [{ sw: 'Karibu, jisaidie!', en: 'Welcome, help yourself!' }],
    },
  ],
  vocab: V`
hoteli | eatery, restaurant (Kenya); hotel | Twende hoteli tukale. | Let's go to a hoteli and eat. | N-N | In Kenya "hoteli" usually means a simple restaurant.
mhudumu | waiter, attendant | Mhudumu, tafadhali! | Waiter, please! | M-WA
menyu | menu | Naomba menyu. | May I have the menu. | N-N
Naomba bili | the bill, please | Naomba bili, tafadhali. | The bill, please.
chai ya maziwa | tea with milk | Chai ya maziwa moja, tafadhali. | One milk tea, please. | N-N
kahawa | coffee | Kahawa bila sukari. | Coffee without sugar. | N-N
maji ya kunywa | drinking water | Kuna maji ya kunywa? | Is there drinking water? | JI-MA (ma-)
ugali | ugali (maize meal) | Ugali na sukuma ni chakula kikuu. | Ugali and sukuma is a staple. | U
sukuma wiki | kale (collard greens) | Nipe ugali, sukuma na nyama. | Give me ugali, sukuma and meat. | | Often just "sukuma".
nyama choma | roast meat | Leo tule nyama choma! | Let's eat nyama choma today! | N-N
chapati | chapati (flatbread) | Chapati mbili na maharagwe. | Two chapatis and beans. | N-N
wali | cooked rice | Wali na kuku, tafadhali. | Rice and chicken, please. | U
maharagwe | beans | Maharagwe ni matamu leo. | The beans are tasty today. | JI-MA (ma-)
mboga | vegetables; side dish | Mboga ni gani leo? | What's the side dish today? | N-N
kuku | chicken | Kuku wa kienyeji ni mtamu. | Free-range chicken is tasty. | N-N (animate)
samaki | fish | Samaki wa Ziwa Victoria | fish from Lake Victoria | N-N (animate)
tamu | sweet; tasty | Chakula ni kitamu sana! | The food is very tasty!
Ningependa … | I would like … | Ningependa kahawa. | I'd like a coffee.
Ungependa nini? | What would you like? | Ungependa kunywa nini? | What would you like to drink?
Nimeshiba | I'm full | Asante, nimeshiba. | Thanks, I'm full.
Kwa hapa au kubeba? | Eat in or take away? | Kwa hapa au kubeba? — Kubeba. | Eat in or take away? — Take away.
bila | without | Chai bila sukari | Tea without sugar
pilipili | chilli pepper | Usiweke pilipili nyingi. | Don't put a lot of chilli. | N-N
Jisaidie | help yourself | Karibu chakula, jisaidie! | Food's here, help yourself!
Ninakupenda | I love you / I like you | Ninakupenda sana, mama. | I love you so much, mum.
Nitakupigia | I'll call you | Nitakupigia simu baadaye. | I'll call you later.
`,
  sentences: S`
Mhudumu, tafadhali tuletee menyu. | Waiter, please bring us the menu. | object-infix
Nilimwona Juma stejini. | I saw Juma at the stage. | object-infix
Wanatusubiri nje. | They are waiting for us outside. | object-infix
Nitakupigia simu kesho. | I'll call you tomorrow. | object-infix
Ninakijua kitabu hiki. | I know this book. | object-infix
Ninataka kula nyama choma leo. | I want to eat nyama choma today. | kutaka
Ungependa kunywa nini? | What would you like to drink? | kutaka
Ningependa chai bila sukari. | I'd like tea without sugar. | kutaka
Karibu, jisaidie! | Welcome, help yourself! | reflexive-ji
Alijikata kwa kisu. | He cut himself with a knife. | reflexive-ji
Jitambulishe, tafadhali. | Introduce yourself, please. | reflexive-ji
`,
  choices: C`
"I love you." | Ninakupenda ; Ninapenda wewe ; Unanipenda ; Ninakupendwa | Object "you" = -ku- inside the verb. | object-infix
"Did you see him?" | Ulimwona? ; Ulimona? ; Ulikuona? ; Uliwaona? | him/her = -m-, but -mw- before a vowel (ona). | object-infix
"I want to eat." | Ninataka kula ; Ninataka anakula ; Ninakula kutaka ; Nataka nakula | -taka + infinitive (ku-). | kutaka
"Help yourself!" | Jisaidie! ; Nisaidie! ; Msaidie! ; Tusaidie! | -ji- = yourself. Nisaidie = help me. | reflexive-ji
The waiter asks "Kwa hapa au kubeba?" — it means… | Eat here or take away? ; Hot or cold? ; Here or there? ; Cash or M-Pesa? | kubeba = to carry (take away). | kutaka
`,
  quick: Q`
Ungependa kunywa nini? | What would you like to drink? | Ningependa chai ya maziwa, tafadhali. | I'd like milk tea, please.
Chakula kilikuwaje? | How was the food? | Kilikuwa kitamu sana, asante. | It was very tasty, thank you.
Utakula nini? | What will you eat? | Nitakula ugali na sukuma, na nyama kidogo. | I'll have ugali and sukuma, and a little meat.
Kwa hapa au kubeba? | Eat in or take away? | Kwa hapa, tafadhali. | Eat in, please.
`,
});

export const A7 = unit({
  id: 'A7',
  track: 'A',
  num: 7,
  title: 'Directions & "already / not yet"',
  titleSw: 'Njia',
  scene: 'asking and giving directions around town',
  icon: 'compass',
  ref: 'Textbook Ⅱ, Lesson 7 (7.1 perfect p.5; 7.1.8 -ka- p.11; 7.1.9 location words p.12; 7.2 mahali p.14)',
  grammar: [
    {
      tag: 'perfect-me',
      title: 'Perfect -me-: "have done", and -ja- "not yet"',
      body: [
        '-me- = something has happened and matters now: Nimefika (I’ve arrived / I’m here), Umechoka? (Are you tired?), Nimeshiba (I’m full).',
        '-mesha- = already: Umeshakula? (Have you already eaten?)',
        'Negative "not yet" = negative prefix + ja: Sijafika (I haven’t arrived yet), Bado hajaja (He hasn’t come yet).',
      ],
      table: [
        ['nimefika / sijafika', 'I’ve arrived / not yet'],
        ['amelala / hajalala', 's/he’s asleep / not yet'],
        ['umeshakula? — bado, sijala', 'have you eaten? — not yet'],
      ],
      examples: [
        { sw: 'Umeshakula? — Bado, sijala.', en: 'Have you eaten? — Not yet.' },
        { sw: 'Mgeni amefika, karibu ndani.', en: 'The guest has arrived, come in.' },
      ],
      listenFor: 'Many adjectives in English are -me- verbs in Swahili: nimechoka (tired), nimeshiba (full), imeharibika (broken), amelewa (drunk).',
    },
    {
      tag: 'ka-narrative',
      title: '-ka-: "and then…" in stories',
      body: [
        'After a first verb in the past, the next actions use -ka-: Nilifika, nikaoga, nikalala. (I arrived, showered, and slept.)',
        'It makes stories flow — you will hear it constantly when people tell what happened.',
      ],
      examples: [
        { sw: 'Nilitoka nyumbani, nikapanda matatu, nikashuka mjini.', en: 'I left home, took a matatu and got off in town.' },
        { sw: 'Alifika, akasalimia, akaketi.', en: 'He arrived, greeted everyone and sat down.' },
      ],
    },
    {
      tag: 'nc-mahali',
      title: 'Places: hapa, huku, humu & location words',
      body: [
        'Place words use pa- (specific), ku- (general), mu- (inside): hapa (right here), huku (around here), humu (in here); pale/kule/mle (there).',
        'Position: mbele ya (in front of), nyuma ya (behind), karibu na (near), mbali na (far from), kati ya (between), juu ya (on), chini ya (under), ndani ya (inside), nje ya (outside).',
        'Add -ni to a noun for "at/in": nyumbani, sokoni, kazini, stejini. Then agreement uses ku-/pa-/m-: Nyumbani kwangu (at my place).',
      ],
      examples: [
        { sw: 'Benki iko mbele ya hospitali.', en: 'The bank is in front of the hospital.' },
        { sw: 'Hapa ni mahali pazuri pa kupumzika.', en: 'This is a nice place to relax.' },
      ],
    },
  ],
  vocab: V`
njia | way, path, route | Hii ni njia ya kwenda Westlands? | Is this the way to Westlands? | N-N
barabara | road | Vuka barabara kwa uangalifu. | Cross the road carefully. | N-N
moja kwa moja | straight ahead | Nenda moja kwa moja. | Go straight.
kulia | right | Geuka kulia kwenye kona. | Turn right at the corner.
kushoto | left | Ofisi iko upande wa kushoto. | The office is on the left side.
geuka | turn | Geuka kushoto kwenye mataa. | Turn left at the traffic lights.
mataa | traffic lights | Shuka kwenye mataa. | Get off at the traffic lights. | | Kenyan usage.
mzunguko | roundabout | Pita mzunguko, halafu kulia. | Pass the roundabout, then right. | M-MI
kona | corner | Duka liko pale kona. | The shop is at the corner. | N-N
karibu na | near | Ninaishi karibu na soko. | I live near the market.
mbali | far | Ni mbali? — Si mbali sana. | Is it far? — Not very far.
mbele ya | in front of | Nisubiri mbele ya benki. | Wait for me in front of the bank.
nyuma ya | behind | Maegesho yako nyuma ya jengo. | Parking is behind the building.
kati ya | between | Duka liko kati ya benki na kanisa. | The shop is between the bank and the church.
jengo | building | Jengo lile refu ni ofisi. | That tall building is an office. | JI-MA
ghorofa | floor, storey | Ofisi iko ghorofa ya tatu. | The office is on the third floor. | N-N
Nimepotea | I'm lost | Samahani, nimepotea. | Sorry, I'm lost.
Unaweza kunielekeza? | Can you direct me? | Unaweza kunielekeza kwenda Sarit? | Can you show me the way to Sarit?
Umefika? | Have you arrived? | Umefika wapi? | Where have you got to?
Nimefika | I've arrived, I'm here | Nimefika, niko getini. | I'm here, I'm at the gate.
bado | still; not yet | Bado sijafika. | I haven't arrived yet.
tayari | ready; already | Chakula kiko tayari. | Food is ready.
Umeshakula? | Have you eaten already? | Umeshakula? Twende tukale. | Have you eaten? Let's go eat.
Nimechoka | I'm tired | Nimechoka sana leo. | I'm very tired today.
kwa miguu | on foot | Ni dakika tano kwa miguu. | It's five minutes on foot.
hapa | here | Simama hapa. | Stop here.
pale | there (visible) | Iko pale, karibu na mti. | It's over there, near the tree.
`,
  sentences: S`
Umeshakula? Bado, sijala. | Have you eaten? Not yet. | perfect-me
Nimefika stejini. | I've arrived at the stage. | perfect-me
Mgeni amefika, karibu ndani. | The guest has arrived, come in. | perfect-me
Sijamaliza kazi bado. | I haven't finished work yet. | perfect-me
Umepotea? Nikusaidie? | Are you lost? Shall I help you? | perfect-me
Nilitoka nyumbani, nikapanda matatu, nikashuka mjini. | I left home, took a matatu and got off in town. | ka-narrative
Alifika, akasalimia, akaketi. | He arrived, greeted and sat down. | ka-narrative
Benki iko mbele ya hospitali. | The bank is in front of the hospital. | nc-mahali
Hapa ni mahali pazuri pa kupumzika. | This is a good place to relax. | nc-mahali
Nyumbani kwangu ni karibu na shule. | My place is near the school. | nc-mahali
Ndani ya duka kuna watu wengi. | There are many people inside the shop. | nc-mahali
Nenda moja kwa moja, halafu ugeuke kulia. | Go straight, then turn right. | nc-mahali
`,
  choices: C`
"Have you eaten?" — "Not yet." | Bado, sijala ; Bado, sikula ; Hapana, sili ; Bado, nimekula | "Not yet" = si-ja-: sijala (from kula). | perfect-me
mahali ___ (a nice place) | pazuri ; mzuri ; nzuri ; kizuri | mahali takes pa-: mahali pazuri. | nc-mahali
"Turn left." | Geuka kushoto ; Geuka kulia ; Nenda moja kwa moja ; Rudi nyuma | kushoto = left, kulia = right. | nc-mahali
"I arrived, and then I slept." | Nilifika, nikalala ; Nilifika, ninalala ; Nimefika, nitalala ; Nilifika, nitalala | In a story, the next action takes -ka-. | ka-narrative
"He hasn't arrived yet." | Hajafika bado ; Hakufika bado ; Hafiki bado ; Amefika bado | not yet = ha-ja-fika. | perfect-me
`,
  quick: Q`
Umefika wapi? | Where have you got to? | Nimefika Westlands, niko karibu. | I'm in Westlands, I'm close.
Benki iko wapi? | Where is the bank? | Iko mbele, karibu na duka la dawa. | It's ahead, near the pharmacy.
Umeshakula? | Have you eaten yet? | Bado, sijala. Twende tukale! | Not yet. Let's go eat!
Ni mbali? | Is it far? | Si mbali, ni dakika tano kwa miguu. | Not far, it's five minutes on foot.
`,
});

export const A8 = unit({
  id: 'A8',
  track: 'A',
  num: 8,
  title: 'At the market',
  titleSw: 'Sokoni',
  scene: 'buying and bargaining at the market and kiosk',
  icon: 'market',
  ref: 'Textbook Ⅱ, Lesson 8 (8.0 market p.37; 8.1–8.2 applicative p.40–55; 8.3 -ka- p.56)',
  grammar: [
    {
      tag: 'applicative',
      title: 'Applicative -ia / -ea: doing something FOR / TO someone',
      body: [
        'Add -i- or -e- before the final -a to mean "for / to / at": nunua → nunulia (buy for), pika → pikia (cook for), leta → letea (bring to).',
        'Vowel harmony: if the stem has a, i, u → -ia; if it has e, o → -ea. Stems ending in a vowel add -l-: nunua → nunulia.',
        'This is THE market grammar: Niuzie (sell me), Nipunguzie bei (lower the price for me), Niongezee (add one for me).',
      ],
      table: [
        ['uza → Niuzie', 'sell → sell me'],
        ['punguza → Nipunguzie', 'reduce → reduce for me'],
        ['ongeza → Niongezee', 'add → add for me'],
        ['andika → Mwandikie', 'write → write to him'],
        ['soma → somea', 'read → read to'],
      ],
      examples: [
        { sw: 'Nipunguzie bei kidogo, tafadhali.', en: 'Lower the price a little for me, please.' },
        { sw: 'Mama alinipikia chapati.', en: 'Mum cooked chapati for me.' },
      ],
      listenFor: 'When a verb ends in "-ie", "-ee", "-lia", "-lea", someone is doing something FOR somebody.',
    },
    {
      tag: 'ka-purpose',
      title: '-ka- + subjunctive: "go and do"',
      body: [
        'After verbs of motion, -ka- + -e means "go (somewhere) and do": Nenda ukanunue mkate (Go and buy bread). Twende tukale (Let’s go and eat).',
      ],
      examples: [
        { sw: 'Nenda ukanunue mkate dukani.', en: 'Go and buy bread at the shop.' },
        { sw: 'Twende tukaangalie bei.', en: 'Let’s go and check the prices.' },
      ],
    },
  ],
  vocab: V`
soko | market | Soko la Gikomba ni kubwa sana. | Gikomba market is very big. | JI-MA
Bei gani? | How much? | Hii bei gani? | How much is this?
Ni pesa ngapi? | How much money is it? | Nyanya ni pesa ngapi? | How much are the tomatoes?
ghali | expensive | Ni ghali sana! | It's very expensive!
rahisi | cheap; easy | Bei hii ni rahisi. | This price is cheap.
Nipunguzie | lower (the price) for me | Nipunguzie kidogo, rafiki. | Give me a discount, friend.
Bei ya mwisho? | (Your) final price? | Bei ya mwisho ni ngapi? | What's the final price?
Niuzie | sell me | Niuzie embe tatu. | Sell me three mangoes.
Niongezee | add (one) for me | Niongezee moja bure. | Add one for free. | | Common way to ask for a little extra.
fungu | pile, heap (for sale) | Fungu moja ni hamsini. | One pile is fifty. | JI-MA
nyanya | tomato(es) | Nyanya zimeiva vizuri. | The tomatoes are nicely ripe. | N-N
vitunguu | onions | Nipe vitunguu vitatu. | Give me three onions. | KI-VI
viazi | potatoes | Kilo ya viazi ni ngapi? | How much is a kilo of potatoes? | KI-VI
ndizi | banana(s) | Ndizi mbivu au mbichi? | Ripe or unripe bananas? | N-N
embe | mango (pl. maembe) | Maembe haya ni matamu. | These mangoes are sweet. | JI-MA
parachichi | avocado | Parachichi moja ni ishirini. | One avocado is twenty. | JI-MA
machungwa | oranges | Machungwa ni ya bei rahisi leo. | Oranges are cheap today. | JI-MA
kilo | kilo | Nusu kilo ya nyama. | Half a kilo of meat. | N-N
chenji | change (money) | Sina chenji ya elfu moja. | I don't have change for a thousand. | N-N
Nitalipa kwa M-Pesa | I'll pay by M-Pesa | Nitalipa kwa M-Pesa, nipe namba. | I'll pay by M-Pesa, give me the number.
Nitachukua | I'll take (it) | Sawa, nitachukua hizi mbili. | OK, I'll take these two.
mfuko | bag | Una mfuko? | Do you have a bag? | M-MI
dukani | at the shop | Ninaenda dukani kununua maziwa. | I'm going to the shop to buy milk.
mama mboga | vegetable seller (woman) | Mama mboga ana sukuma safi. | The vegetable lady has fresh sukuma. | | Kenyan street term.
Unanunua? | Are you buying? | Unanunua nini leo? | What are you buying today?
Twende tukale | let's go and eat | Twende tukale chakula cha mchana. | Let's go and have lunch.
`,
  sentences: S`
Nipunguzie bei kidogo, tafadhali. | Lower the price a little for me, please. | applicative
Niuzie embe tatu. | Sell me three mangoes. | applicative
Mama alinipikia chapati. | Mum cooked chapati for me. | applicative
Nitakununulia soda. | I'll buy you a soda. | applicative
Niongezee nyanya moja. | Add one more tomato for me. | applicative
Mwandikie ujumbe. | Write him a message. | applicative
Nenda ukanunue mkate dukani. | Go and buy bread at the shop. | ka-purpose
Twende tukaangalie bei. | Let's go and check the prices. | ka-purpose
Tulienda sokoni tukanunua matunda. | We went to the market and bought fruit. | ka-narrative
Sina chenji, nitalipa kwa M-Pesa. | I don't have change, I'll pay by M-Pesa. | general
Hii ni ghali sana! | This is very expensive! | general
`,
  choices: C`
"Sell me two kilos." | Niuzie kilo mbili ; Niuza kilo mbili ; Uniuza kilo mbili ; Niuzwa kilo mbili | uza → uzia (for me) → Ni-uz-ie. | applicative
"Give me a discount." | Nipunguzie bei ; Punguza bei yangu ; Nipunguza bei ; Nipunguzwe bei | punguza + -ia + subjunctive -e → Nipunguzie. | applicative
pika (cook) → "cook FOR" | pikia ; pikea ; pikiwa ; pikisha | Stem with i → -ia. | applicative
soma (read) → "read TO" | somea ; somia ; somewa ; someshea | Stem with o → -ea. | applicative
"Go and buy bread." | Nenda ukanunue mkate ; Nenda ulinunua mkate ; Nenda utanunua mkate ; Nenda umenunua mkate | "go and do" = -ka- + subjunctive. | ka-purpose
`,
  quick: Q`
Unataka nini, mama? | What do you want, madam? | Nataka nyanya na vitunguu. Bei gani? | I want tomatoes and onions. How much?
Ni shilingi mia mbili. | It's two hundred shillings. | Ni ghali sana! Nipunguzie, nitakupa mia moja na hamsini. | Too expensive! Lower it, I'll give you 150.
Utalipa vipi? | How will you pay? | Nitalipa kwa M-Pesa. | I'll pay by M-Pesa.
Unataka ngapi? | How many do you want? | Nipe kilo moja tu. | Just give me one kilo.
`,
});
