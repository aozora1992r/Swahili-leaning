import { C, Q, S, V, unit } from '../helpers';

export const A12 = unit({
  id: 'A12',
  track: 'A',
  num: 12,
  title: 'Emergencies',
  titleSw: 'Dharura',
  scene: 'accidents, theft, getting help fast',
  icon: 'siren',
  ref: 'Textbook Ⅱ, Lesson 12 (12.0 emergency p.165; 12.1 M-MI p.172; 12.2 causative p.192)',
  grammar: [
    {
      tag: 'nc-m-mi',
      title: 'M-MI class: mti/miti (trees, body parts, many objects)',
      body: [
        'm-/mw- (one) → mi- (many): mti/miti, mlango/milango, mkono/mikono, mguu/miguu, mji/miji, mwezi/miezi.',
        'Agreement: singular u-, plural i-: mti mrefu uko pale; miti mirefu iko pale. mlango wangu / milango yangu.',
        'Same m- as people! But people take a-/wa- on verbs; M-MI nouns take u-/i-. Mtoto anaanguka (child falls) vs Mti unaanguka (tree falls).',
      ],
      table: [
        ['mti mrefu umeanguka', 'a tall tree has fallen'],
        ['miti mirefu imeanguka', 'tall trees have fallen'],
        ['mkono wangu unauma', 'my arm hurts'],
      ],
      examples: [
        { sw: 'Mguu wangu umevunjika.', en: 'My leg is broken.' },
        { sw: 'Moto umewaka jikoni!', en: 'A fire has started in the kitchen!' },
      ],
    },
    {
      tag: 'causative',
      title: 'Causative -isha / -esha / -za: make someone/something do',
      body: [
        'Add -ish-/-esh- (vowel harmony like the applicative): safi → safisha (clean), chemka → chemsha (boil), simama → simamisha (stop something).',
        'Some use -z-/-sh-: shuka → shusha / shukisha (let someone off), ogopa → ogofya (frighten), lala → laza (put to bed).',
      ],
      examples: [
        { sw: 'Simamisha gari!', en: 'Stop the car!' },
        { sw: 'Chemsha maji kabla ya kunywa.', en: 'Boil the water before drinking.' },
      ],
      listenFor: '"-sha / -za" endings = someone is MAKING something happen.',
    },
  ],
  vocab: V`
Saidia! | Help! | Saidia! Saidia! | Help! Help!
Mwizi! | Thief! | Mwizi! Mkamate! | Thief! Catch him! | M-WA
Moto! | Fire! | Moto! Tokeni nje! | Fire! Get out! | M-MI
ajali | accident | Kumetokea ajali barabarani. | There's been an accident on the road. | N-N
polisi | police | Piga simu polisi! | Call the police! | N-N
ambulensi | ambulance | Tunahitaji ambulensi haraka. | We need an ambulance quickly. | N-N
999 / 112 | emergency numbers (Kenya) | Piga 999 au 112. | Call 999 or 112.
hatari | danger | Hatari! Usikaribie! | Danger! Don't come close! | N-N
Nimeibiwa | I've been robbed | Nimeibiwa simu stejini. | My phone was stolen at the stage.
Nimepoteza | I've lost | Nimepoteza pochi yangu. | I've lost my wallet.
damu | blood | Anatoka damu nyingi. | He's bleeding a lot. | N-N
Uko salama? | Are you safe / OK? | Uko salama? Umeumia? | Are you OK? Are you hurt?
Usiogope | don't be afraid | Usiogope, tuko hapa. | Don't be afraid, we're here.
Tulia | calm down, stay still | Tulia, msaada unakuja. | Calm down, help is coming.
kituo cha polisi | police station | Kituo cha polisi kiko wapi? | Where's the police station? | KI-VI
Nipeleke hospitali | take me to hospital | Tafadhali nipeleke hospitali. | Please take me to hospital.
mti | tree (pl. miti) | Mti umeanguka barabarani. | A tree has fallen on the road. | M-MI
mlango | door (pl. milango) | Mlango uko wazi. | The door is open. | M-MI
mkono | hand, arm (pl. mikono) | Mkono wangu unauma. | My arm hurts. | M-MI
mguu | leg, foot (pl. miguu) | Mguu wangu umevunjika. | My leg is broken. | M-MI
moshi | smoke | Kuna moshi mwingi. | There's a lot of smoke. | M-MI
safisha | clean | Safisha kidonda. | Clean the wound.
chemsha | boil | Chemsha maji kwanza. | Boil the water first.
simamisha | stop (something) | Simamisha gari hapa! | Stop the car here!
`,
  sentences: S`
Mguu wangu umevunjika. | My leg is broken. | nc-m-mi
Mkono wake unatoka damu. | His arm is bleeding. | nc-m-mi
Moto umewaka jikoni! | A fire has started in the kitchen! | nc-m-mi
Milango yote imefungwa. | All the doors are locked. | nc-m-mi
Mti mkubwa ulianguka barabarani. | A big tree fell on the road. | nc-m-mi
Tafadhali nipeleke hospitali haraka. | Please take me to hospital quickly. | causative
Simamisha gari! | Stop the car! | causative
Chemsha maji kabla ya kunywa. | Boil the water before drinking. | causative
Safisha kidonda kwa maji safi. | Clean the wound with clean water. | causative
Usiogope, ambulensi inakuja. | Don't be afraid, the ambulance is coming. | subjunctive
Nimeibiwa pochi yangu sokoni. | My wallet was stolen at the market. | passive
Piga simu polisi sasa hivi! | Call the police right now! | imperative
`,
  choices: C`
mti ___ (a tall tree) | mrefu ; ndefu ; kirefu ; refu | M-MI singular: m-refu. | nc-m-mi
miti ___ (tall trees) | mirefu ; mrefu ; virefu ; marefu | M-MI plural: mi-refu. | nc-m-mi
"clean" (make clean) from "safi" | safisha ; safia ; safiwa ; safiana | Causative -isha. | causative
The emergency numbers in Kenya are… | 999 or 112 ; 911 ; 110 or 119 ; 000 | Kenya: 999 or 112. | general
"The door is open." | Mlango uko wazi ; Mlango iko wazi ; Mlango yuko wazi ; Mlango kiko wazi | mlango (M-MI sg.) → u-ko. | nc-m-mi
`,
  quick: Q`
Kuna nini? Uko salama? | What's happening? Are you OK? | Hapana! Nimeibiwa simu! | No! My phone has been stolen!
Unahitaji msaada? | Do you need help? | Ndiyo, tafadhali piga simu ambulensi. | Yes, please call an ambulance.
Imetokea wapi? | Where did it happen? | Imetokea karibu na stage. | It happened near the stage.
Umeumia wapi? | Where are you hurt? | Nimeumia mkono. | I've hurt my arm.
`,
});

export const A13 = unit({
  id: 'A13',
  track: 'A',
  num: 13,
  title: 'M-Pesa, post & "-able"',
  titleSw: 'M-Pesa na Posta',
  scene: 'sending money, parcels, dealing with phones and agents',
  icon: 'smartphone',
  ref: 'Textbook Ⅱ, Lesson 13 (13.0 post office p.207; 13.1 JI-MA p.210; 13.2 stative p.231)',
  grammar: [
    {
      tag: 'nc-ji-ma',
      title: 'JI-MA class: jina/majina, duka/maduka',
      body: [
        'Singular often has no prefix (or ji-), plural ma-: jina/majina, duka/maduka, swali/maswali, embe/maembe, yai/mayai.',
        'Agreement: singular li-, plural ya-: jina langu / majina yetu; duka liko wapi? / maduka yako wapi?',
        'Adjectives: duka kubwa (sg. no prefix), maduka makubwa.',
        'Classic mistake: "jina yako" → correct is "jina lako".',
      ],
      table: [
        ['jina lako ni nani?', 'what’s your name?'],
        ['duka hili / maduka haya', 'this shop / these shops'],
        ['swali moja / maswali mawili', 'one question / two questions'],
      ],
      examples: [
        { sw: 'Maduka mengi yamefungwa leo.', en: 'Many shops are closed today.' },
        { sw: 'Nina swali moja.', en: 'I have one question.' },
      ],
    },
    {
      tag: 'stative',
      title: 'Stative -ika / -eka: "-able", or "it got…"',
      body: [
        '-ik-/-ek- = it can be done, or it happened by itself: vunja → vunjika (break / get broken), weza → wezekana (be possible), pata → patikana (be obtainable/reachable).',
        'Safaricom’s famous message: "Simu ya mteja haipatikani" — the customer’s phone is unreachable.',
        'Haiwezekani = impossible. Inawezekana = possible.',
      ],
      examples: [
        { sw: 'Simu yake haipatikani.', en: 'His phone is unreachable.' },
        { sw: 'Kikombe kimevunjika.', en: 'The cup is broken.' },
      ],
    },
  ],
  vocab: V`
kutuma pesa | to send money | Nitakutumia pesa jioni. | I'll send you money in the evening.
kutoa pesa | to withdraw money | Ninaenda kutoa pesa kwa wakala. | I'm going to withdraw cash at an agent.
wakala | (M-Pesa) agent | Wakala yuko karibu na stage. | The agent is near the stage. | N-N (animate) | Kenyans often say "agent".
salio | balance | Salio lako halitoshi. | Your balance isn't enough. | JI-MA
Nimekutumia | I've sent you (it) | Nimekutumia elfu mbili. | I've sent you two thousand.
Umepokea? | Have you received (it)? | Umepokea pesa? | Did you receive the money?
Nimepokea | I've received (it) | Nimepokea, asante sana. | Got it, thanks a lot.
Lipa na M-Pesa | Pay with M-Pesa (till/paybill) | Lipa na M-Pesa, till namba ni hii. | Pay with M-Pesa, this is the till number.
ujumbe | message | Nimekutumia ujumbe. | I've sent you a message. | U
namba ya simu | phone number | Nipe namba yako ya simu. | Give me your phone number. | N-N
Haipatikani | (the phone) is unreachable | Simu yake haipatikani. | Her phone is unreachable.
Haiwezekani | it's impossible | Haiwezekani kufika saa tatu. | It's impossible to arrive by nine.
Inawezekana | it's possible | Inawezekana kulipa baadaye? | Is it possible to pay later?
chaji | (phone) charge | Simu yangu haina chaji. | My phone has no charge. | N-N
posta | post office | Posta inafunga saa ngapi? | What time does the post office close? | N-N
kifurushi | parcel | Ninataka kutuma kifurushi Japani. | I want to send a parcel to Japan. | KI-VI
barua | letter | Nimepata barua leo. | I received a letter today. | N-N
anwani | address | Anwani yako ni ipi? | What's your address? | N-N
risiti | receipt | Naomba risiti, tafadhali. | A receipt, please. | N-N
jina | name (pl. majina) | Jina lako ni nani? | What's your name? | JI-MA
duka | shop (pl. maduka) | Duka hili linafunga mapema. | This shop closes early. | JI-MA
swali | question (pl. maswali) | Nina swali moja. | I have one question. | JI-MA
jibu | answer (pl. majibu) | Sijapata jibu bado. | I haven't got an answer yet. | JI-MA
yai | egg (pl. mayai) | Nipe mayai sita. | Give me six eggs. | JI-MA
imevunjika | it's broken | Skrini imevunjika. | The screen is broken.
`,
  sentences: S`
Nimekutumia elfu mbili kwa M-Pesa. | I've sent you two thousand by M-Pesa. | applicative
Umepokea pesa? | Have you received the money? | perfect-me
Simu yake haipatikani. | His phone is unreachable. | stative
Haiwezekani kufika saa tatu kwa sababu ya jam. | It's impossible to arrive by nine because of the jam. | stative
Kikombe kimevunjika. | The cup is broken. | stative
Mlango haufunguki. | The door won't open. | stative
Duka hili ni kubwa. | This shop is big. | nc-ji-ma
Maduka mengi yamefungwa leo. | Many shops are closed today. | nc-ji-ma
Jina lako ni nani? | What's your name? | nc-ji-ma
Nina swali moja. | I have one question. | nc-ji-ma
Maembe haya ni matamu. | These mangoes are sweet. | nc-ji-ma
Ninataka kutuma kifurushi hiki Japani. | I want to send this parcel to Japan. | general
`,
  choices: C`
jina ___ (your name) | lako ; yako ; wako ; chako | jina is JI-MA → li-: jina lako. | nc-ji-ma
maduka ___ (big shops) | makubwa ; kubwa ; vikubwa ; mikubwa | JI-MA plural → ma-kubwa. | nc-ji-ma
Safaricom says "Simu haipatikani". It means… | The phone is unreachable ; The phone is broken ; You have no balance ; The phone is ringing | patikana = be obtainable/reachable. | stative
"It's impossible." | Haiwezekani ; Hawezi ; Siwezi ; Haiwezi | weza → wezekana (stative) → haiwezekani. | stative
swali ___ (this question) | hili ; hii ; huyu ; hiki | JI-MA singular "this" = hili. | nc-ji-ma
`,
  quick: Q`
Umepokea pesa niliyokutumia? | Did you get the money I sent you? | Ndiyo, nimepokea, asante sana. | Yes, I got it, thanks a lot.
Unataka kutuma kifurushi wapi? | Where do you want to send the parcel? | Ninataka kukituma Japani kwa ndege. | I want to send it to Japan by air.
Mbona simu yako haipatikani? | Why is your phone unreachable? | Samahani, chaji iliisha. | Sorry, the battery died.
Utalipa vipi? | How will you pay? | Nitalipa na M-Pesa. Till namba ni ngapi? | I'll pay with M-Pesa. What's the till number?
`,
});

export const A14 = unit({
  id: 'A14',
  track: 'A',
  num: 14,
  title: 'On the phone',
  titleSw: 'Kwenye Simu',
  scene: 'phone calls, messages, keeping in touch',
  icon: 'phone',
  ref: 'Textbook Ⅱ, Lesson 14 (14.0 phone p.243; 14.1 reciprocal p.245; 14.2 U-N p.251)',
  grammar: [
    {
      tag: 'reciprocal',
      title: 'Reciprocal -ana: each other',
      body: [
        '-an- before the final -a = each other: penda → pendana (love each other), ona → onana (see each other), saidia → saidiana.',
        'Everyday words: Tutaonana (see you), tukutane (let’s meet), tuwasiliane (let’s keep in touch), wanaelewana (they get along).',
      ],
      examples: [
        { sw: 'Tutaonana kesho kazini.', en: 'See you tomorrow at work.' },
        { sw: 'Majirani wetu wanasaidiana sana.', en: 'Our neighbours help each other a lot.' },
      ],
    },
    {
      tag: 'nc-u-n',
      title: 'U-N class: ufunguo/funguo, wimbo/nyimbo',
      body: [
        'Singular u-/w-, plural like N class: ufunguo/funguo, ukuta/kuta, wimbo/nyimbo, uso/nyuso.',
        'Agreement: singular u- (like mti), plural zi- (like nyumba): ufunguo wangu uko wapi? / funguo zangu ziko wapi?',
        'Abstract nouns with u- have no plural: upendo (love), uhuru (freedom), usalama (security), ugonjwa (illness).',
      ],
      examples: [
        { sw: 'Ufunguo wangu uko wapi?', en: 'Where is my key?' },
        { sw: 'Funguo zangu zimepotea.', en: 'My keys are lost.' },
      ],
    },
  ],
  vocab: V`
kupiga simu | to make a call | Nitakupigia simu jioni. | I'll call you in the evening.
Halo? | Hello? (on the phone) | Halo, ni nani? | Hello, who is it?
Nani anaongea? | Who's speaking? | Halo, nani anaongea? | Hello, who's speaking?
Ni mimi | It's me | Ni mimi, Aiko. | It's me, Aiko.
Naomba kuongea na … | May I speak to … | Naomba kuongea na Bwana Otieno. | May I speak to Mr Otieno.
Hayupo kwa sasa | s/he's not here right now | Samahani, hayupo kwa sasa. | Sorry, he's not here right now.
Naweza kuacha ujumbe? | Can I leave a message? | Naweza kuacha ujumbe kwake? | Can I leave a message for him?
Mwambie anipigie | tell him/her to call me | Mwambie anipigie baadaye. | Tell her to call me later.
Sikusikii vizuri | I can't hear you well | Sikusikii vizuri, sema kwa sauti. | I can't hear you well, speak up.
Mtandao ni mbaya | the network is bad | Mtandao ni mbaya hapa. | The network is bad here. | M-MI
Nitakupigia baadaye | I'll call you later | Niko kwenye mkutano, nitakupigia baadaye. | I'm in a meeting, I'll call you later.
Nibip | flash/beep me (missed call) | Ukifika, nibip. | When you arrive, beep me. | | Kenyan: a missed call meaning "call me back".
Tuwasiliane | let's keep in touch | Tuwasiliane kwa WhatsApp. | Let's keep in touch on WhatsApp.
Tukutane | let's meet | Tukutane stage saa kumi. | Let's meet at the stage at four.
Tutaonana | see you | Haya, tutaonana kesho. | OK, see you tomorrow.
sauti | voice; sound | Sauti yako inakatika. | Your voice is breaking up. | N-N
ufunguo | key (pl. funguo) | Ufunguo wangu uko wapi? | Where's my key? | U-N
wimbo | song (pl. nyimbo) | Wimbo huu ni mzuri sana. | This song is really nice. | U-N
ukuta | wall (pl. kuta) | Ukuta umepakwa rangi mpya. | The wall has been newly painted. | U-N
usalama | security, safety | Usalama ni muhimu. | Security is important. | U
upendo | love | Asante kwa upendo wenu. | Thank you for your love. | U
wanasaidiana | they help each other | Majirani wanasaidiana. | The neighbours help each other.
`,
  sentences: S`
Tutaonana kesho kazini. | See you tomorrow at work. | reciprocal
Tulikutana Nairobi mwaka jana. | We met in Nairobi last year. | reciprocal
Majirani wetu wanasaidiana sana. | Our neighbours help each other a lot. | reciprocal
Tuwasiliane kwa WhatsApp. | Let's keep in touch on WhatsApp. | reciprocal
Hawaelewani vizuri. | They don't get along well. | reciprocal
Ufunguo wangu uko wapi? | Where's my key? | nc-u-n
Funguo zangu zimepotea. | My keys are lost. | nc-u-n
Wimbo huu ni mzuri sana. | This song is really nice. | nc-u-n
Usalama ni muhimu. | Security is important. | nc-u-n
Halo, naomba kuongea na Bwana Otieno. | Hello, may I speak to Mr Otieno. | general
Hayupo sasa, unataka kuacha ujumbe? | He's not here now, do you want to leave a message? | general
Sikusikii vizuri, mtandao ni mbaya. | I can't hear you well, the network is bad. | general
`,
  choices: C`
"We'll see each other tomorrow." | Tutaonana kesho ; Tutaona kesho ; Tutakuona kesho ; Tuliona kesho | ona + -an- → onana (each other). | reciprocal
ufunguo ___ (my key) | wangu ; yangu ; langu ; changu | U-N singular takes w-/u-: ufunguo wangu. | nc-u-n
funguo ___ (my keys) | zangu ; yangu ; wangu ; vyangu | U-N plural behaves like N-N plural: z-. | nc-u-n
"Tell him to call me." | Mwambie anipigie ; Mwambie ninampigia ; Mwambie unipigie ; Mwambia anipige | mwambie (tell him) + a-ni-pig-i-e (that he call me). | applicative
"help each other" from saidia | saidiana ; saidiwa ; saidisha ; saidiliana | -an- = reciprocal. | reciprocal
`,
  quick: Q`
Halo? Nani anaongea? | Hello? Who's speaking? | Ni mimi, Aiko. Naomba kuongea na Wanjiru. | It's me, Aiko. May I speak to Wanjiru.
Wanjiru hayupo. Nimwambie nini? | Wanjiru isn't here. What shall I tell her? | Mwambie anipigie simu baadaye, tafadhali. | Tell her to call me later, please.
Unanisikia? | Can you hear me? | Sikusikii vizuri, mtandao ni mbaya. Nitakupigia tena. | Not well, the network is bad. I'll call you again.
Mlikutana wapi? | Where did you meet? | Tulikutana kazini mwaka jana. | We met at work last year.
`,
});
