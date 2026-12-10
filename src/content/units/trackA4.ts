import { C, Q, S, V, unit } from '../helpers';

export const A9 = unit({
  id: 'A9',
  track: 'A',
  num: 9,
  title: 'Matatu, bus & travel',
  titleSw: 'Stejini',
  scene: 'taking matatus and buses, travelling upcountry',
  icon: 'bus',
  ref: 'Textbook Ⅱ, Lesson 9 (9.0 bus station p.67; 9.1 N-N p.71; 9.2 future p.89; 9.3 passive p.93)',
  grammar: [
    {
      tag: 'future-ta',
      title: 'Future -ta- (and "won’t")',
      body: [
        'Subject prefix + ta + verb: ni-ta-enda (I will go), a-ta-kuja (he will come), tu-ta-onana (we’ll see each other).',
        'Negative: negative prefix + ta: si-ta-chelewa (I won’t be late), ha-ta-kuja (he won’t come).',
        'Short verbs keep ku-: nitakula, atakuja, tutakunywa. (Nitakwenda / nitaenda are both used.)',
      ],
      table: [
        ['nitafika / sitafika', 'I will / won’t arrive'],
        ['atakuja / hatakuja', 's/he will / won’t come'],
        ['tutaonana', 'we’ll see each other'],
      ],
      examples: [
        { sw: 'Nitasafiri kwenda Mombasa kesho.', en: 'I’ll travel to Mombasa tomorrow.' },
        { sw: 'Hatutachelewa, usijali.', en: 'We won’t be late, don’t worry.' },
      ],
    },
    {
      tag: 'nc-n-n',
      title: 'N-N class: same word for one and many',
      body: [
        'Many nouns (often loanwords) do not change in the plural: nyumba (house/houses), simu, barabara, matatu, nyanya.',
        'Agreement shows the number: nyumba yangu iko (my house is), nyumba zangu ziko (my houses are).',
        'Adjectives get n-/m- or nothing: nyumba nzuri, nyumba mpya, barabara ndefu, nyumba kubwa.',
      ],
      table: [
        ['simu yangu iko wapi?', 'where is my phone?'],
        ['simu zangu ziko wapi?', 'where are my phones?'],
        ['barabara ndefu', 'a long road (n + refu)'],
      ],
      examples: [
        { sw: 'Nyumba yangu mpya iko Kilimani.', en: 'My new house is in Kilimani.' },
        { sw: 'Matatu imejaa, tusubiri nyingine.', en: 'The matatu is full, let’s wait for another.' },
      ],
      listenFor: 'In Kenya "gari" is often treated like JI-MA: "gari limeharibika" (the car broke down), plural "magari".',
    },
    {
      tag: 'passive',
      title: 'Passive -wa: "was done (by)"',
      body: [
        'Put -w- before the final -a: piga → pigwa (be hit), lipa → lipwa (be paid), funga → fungwa (be closed). "by" = na.',
        'Verbs ending in two vowels add -liwa/-lewa: nunua → nunuliwa, kula → liwa.',
        'Very useful: Nimeibiwa! (I’ve been robbed!), Imefungwa (it’s closed).',
      ],
      examples: [
        { sw: 'Simu yangu imeibiwa!', en: 'My phone has been stolen!' },
        { sw: 'Nauli inalipwa kwa M-Pesa.', en: 'The fare is paid by M-Pesa.' },
      ],
    },
  ],
  vocab: V`
matatu | minibus taxi | Matatu hii inaenda tao? | Does this matatu go to town? | N-N
stage | bus stop / matatu stage | Nisubiri stage ya Kenol. | Wait for me at the Kenol stage. | N-N | Kenyans say "stage" (stejini = at the stage).
kondakta | conductor | Kondakta, nauli ni ngapi? | Conductor, how much is the fare? | N-N (animate) | Also called "makanga" in Kenya.
nauli | fare | Nauli imepanda leo. | The fare has gone up today. | N-N
basi | bus (pl. mabasi) | Basi la Mombasa litaondoka saa tatu. | The Mombasa bus will leave at nine. | JI-MA
abiria | passenger | Abiria wote washuke! | All passengers get off! | N-N (animate)
Nishukishe hapa | let me off here | Nishukishe hapa, tafadhali. | Let me off here, please.
shuka | get off, alight | Nitashuka stage inayofuata. | I'll get off at the next stage.
panda | get on, board; climb | Panda haraka, tunaondoka! | Get on quickly, we're leaving!
imejaa | it's full | Matatu imejaa, tusubiri nyingine. | The matatu is full, let's wait for another.
msongamano | traffic jam | Kuna msongamano mkubwa Thika Road. | There's a big jam on Thika Road. | M-MI | Kenyans often just say "jam".
boda boda | motorbike taxi | Tuchukue boda boda, ni haraka. | Let's take a boda, it's faster. | N-N
teksi | taxi | Nitaita teksi kwa simu. | I'll call a taxi on my phone. | N-N
safari | journey, trip | Safari njema! | Have a good trip! | N-N
tiketi | ticket | Nimenunua tiketi ya basi. | I've bought a bus ticket. | N-N
mjini / tao | in town / town (slang) | Ninaenda mjini. | I'm going to town. | | "Tao" = town in Nairobi slang.
nitasafiri | I will travel | Nitasafiri Ijumaa. | I'll travel on Friday.
sitachelewa | I won't be late | Usijali, sitachelewa. | Don't worry, I won't be late.
tutaonana | we'll see each other | Tutaonana Jumatatu. | See you Monday.
nyumba | house (same in plural) | Nyumba hii ni nzuri. | This house is nice. | N-N
simu | phone | Simu yangu imezima. | My phone has died. | N-N
barabara ndefu | a long road | Barabara ya Mombasa ni ndefu. | The Mombasa road is long. | N-N
nimeibiwa | I've been robbed | Nimeibiwa pochi! | My wallet's been stolen!
imefungwa | it's closed | Barabara imefungwa. | The road is closed.
polepole, dereva! | slow down, driver! | Polepole, dereva, kuna watoto! | Slow down, driver, there are children!
`,
  sentences: S`
Nitasafiri kwenda Mombasa kesho. | I'll travel to Mombasa tomorrow. | future-ta
Basi litaondoka saa tatu. | The bus will leave at nine. | future-ta
Hatutachelewa, usijali. | We won't be late, don't worry. | future-ta
Nitakupigia simu nikifika. | I'll call you when I arrive. | future-ta
Ndege itatua saa nane. | The plane will land at two. | future-ta
Nyumba yangu mpya iko Kilimani. | My new house is in Kilimani. | nc-n-n
Barabara hii ni ndefu sana. | This road is very long. | nc-n-n
Matatu imejaa, tusubiri nyingine. | The matatu is full, let's wait for another. | nc-n-n
Simu zangu ziko wapi? | Where are my phones? | nc-n-n
Simu yangu imeibiwa! | My phone has been stolen! | passive
Mlango ulifungwa na askari. | The door was locked by the guard. | passive
Nauli inalipwa kwa M-Pesa. | The fare is paid by M-Pesa. | passive
`,
  choices: C`
"I won't be late." | Sitachelewa ; Hatachelewa ; Sichelewi ; Nitachelewa | Future negative: si-ta-. | future-ta
nyumba ___ (my houses) | zangu ; yangu ; vyangu ; wangu | N-N plural agreement uses z-. | nc-n-n
"My phone has been stolen." | Simu yangu imeibiwa ; Simu yangu imeiba ; Simu yangu ameibiwa ; Simu yangu iliiba | Passive -w-: iba → ibiwa; simu (N class) → i-me-. | passive
barabara ___ (long) | ndefu ; refu ; mrefu ; kirefu | N class: n + refu → ndefu. | nc-n-n
The passive of "piga" (hit) is… | pigwa ; pigiwa ; pigana ; pigisha | Passive = -w- before final -a. | passive
`,
  quick: Q`
Unaenda wapi? | Where are you going? | Ninaenda mjini. Nauli ni ngapi? | I'm going to town. How much is the fare?
Utashuka wapi? | Where will you get off? | Nitashuka stage ya Yaya. | I'll get off at the Yaya stage.
Utasafiri lini? | When will you travel? | Nitasafiri Ijumaa asubuhi. | I'll travel on Friday morning.
Utarudi saa ngapi? | What time will you be back? | Nitarudi saa mbili usiku. | I'll be back at 8 pm.
`,
});

export const A10 = unit({
  id: 'A10',
  track: 'A',
  num: 10,
  title: 'Housing & "if"',
  titleSw: 'Nyumba',
  scene: 'renting a house or room, talking to the landlord, "if" sentences',
  icon: 'home',
  ref: 'Textbook Ⅱ, Lesson 10 (10.1 verb forms p.116; 10.2 -ki- p.124; 10.3 -nge- p.136)',
  grammar: [
    {
      tag: 'conditional-ki',
      title: '-ki-: "if / when" (real possibilities)',
      body: [
        'Subject prefix + ki + verb = if/when…: Ukifika, nipigie (When you arrive, call me). Nikipata pesa, nitanunua (If I get money, I’ll buy).',
        'The other half of the sentence is usually future or a command.',
        'Negative "if not" = -sipo-: Usipokuja, nitaondoka (If you don’t come, I’ll leave).',
      ],
      examples: [
        { sw: 'Ukipata chumba, niambie.', en: 'If you find a room, tell me.' },
        { sw: 'Mvua ikinyesha, hatutaenda.', en: 'If it rains, we won’t go.' },
      ],
    },
    {
      tag: 'conditional-nge',
      title: '-nge-: "would" (imaginary situations)',
      body: [
        '-nge- = would: Ningenunua (I would buy). Use it in both halves: Ningekuwa na pesa, ningenunua gari (If I had money, I would buy a car).',
        'Super common polite form: Ningependa… (I would like…), Ungeweza…? (Could you…?)',
      ],
      examples: [
        { sw: 'Ningependa kuona chumba kwanza.', en: 'I’d like to see the room first.' },
        { sw: 'Ungeniambia mapema, ningekusaidia.', en: 'If you had told me earlier, I would have helped you.' },
      ],
    },
    {
      tag: 'applied-passive',
      title: '-iwa / -ewa: something was done FOR/TO me',
      body: [
        'Applicative + passive: tuma → tumia → tumiwa. Nimetumiwa pesa (Money has been sent to me).',
        'Others: Nililetewa chai (I was brought tea), Ulipigiwa simu (You got a call).',
      ],
      examples: [
        { sw: 'Nimetumiwa pesa kwa M-Pesa.', en: 'I’ve been sent money by M-Pesa.' },
        { sw: 'Ulipigiwa simu na daktari.', en: 'The doctor called you.' },
      ],
      listenFor: '"-iwa / -ewa" at the end = someone did something FOR or TO the subject.',
    },
  ],
  vocab: V`
kupanga nyumba | to rent a house | Ninataka kupanga nyumba Kilimani. | I want to rent a house in Kilimani.
kodi | rent; tax | Kodi ni kiasi gani kwa mwezi? | How much is the rent per month? | N-N
mwenye nyumba | landlord | Mwenye nyumba atakuja kesho. | The landlord will come tomorrow. | M-WA | Kenyans also say "landlord".
bedsitter | studio room | Ninatafuta bedsitter karibu na stage. | I'm looking for a bedsitter near the stage. | N-N | Kenyan housing term.
amana | deposit | Amana ni kodi ya mwezi mmoja. | The deposit is one month's rent. | N-N
stima | electricity (Kenya) | Stima imepotea tena! | The power has gone again! | N-N | Tanzania: umeme.
maji hayatoki | there's no running water | Maji hayatoki tangu jana. | No water has come out since yesterday.
bafu | bathroom | Chumba kina bafu ndani. | The room has an en-suite bathroom. | JI-MA
jiko | kitchen; stove | Jiko ni dogo lakini safi. | The kitchen is small but clean. | JI-MA
usalama | security, safety | Usalama ni mzuri hapa? | Is the security good here? | U
bomba | pipe, tap | Bomba linavuja. | The tap is leaking. | JI-MA
rekebisha | repair, fix | Tafadhali rekebisha bomba. | Please fix the tap.
ufunguo | key (pl. funguo) | Ufunguo wa chumba uko wapi? | Where is the room key? | U-N
Ningependa kuona | I'd like to see | Ningependa kuona chumba kwanza. | I'd like to see the room first.
Inapatikana lini? | When is it available? | Nyumba inapatikana lini? | When is the house available?
Ukifika | when/if you arrive | Ukifika, nipigie simu. | When you arrive, call me.
Nikipata | if I get | Nikipata nafasi, nitakuja. | If I get a chance, I'll come.
Usipokuja | if you don't come | Usipokuja, nitaondoka. | If you don't come, I'll leave.
Ningekuwa na | if I had | Ningekuwa na gari, ningekuchukua. | If I had a car, I'd pick you up.
Ungeweza …? | could you …? | Ungeweza kunisaidia? | Could you help me?
nimetumiwa | (it) was sent to me | Nimetumiwa ujumbe. | I've been sent a message.
nililetewa | I was brought | Nililetewa chai. | I was brought tea.
`,
  sentences: S`
Ukipata chumba, niambie. | If you find a room, tell me. | conditional-ki
Nikifika nyumbani, nitakutumia ujumbe. | When I get home, I'll send you a message. | conditional-ki
Mvua ikinyesha, hatutaenda. | If it rains, we won't go. | conditional-ki
Usipolipa kodi, utafukuzwa. | If you don't pay the rent, you'll be evicted. | conditional-ki
Ningekuwa na pesa, ningepanga nyumba kubwa. | If I had money, I'd rent a big house. | conditional-nge
Ungeniambia mapema, ningekusaidia. | If you'd told me earlier, I'd have helped you. | conditional-nge
Ningependa kuona chumba kwanza. | I'd like to see the room first. | conditional-nge
Nimetumiwa pesa kwa M-Pesa. | I've been sent money via M-Pesa. | applied-passive
Nililetewa chai na mwenye nyumba. | The landlord brought me tea. | applied-passive
Ulipigiwa simu na daktari. | The doctor called you. | applied-passive
Stima imepotea tena! | The power is out again! | general
Kodi inalipwa kila mwanzo wa mwezi. | Rent is paid at the start of every month. | passive
`,
  choices: C`
"When you arrive, call me." | Ukifika, nipigie simu ; Ulifika, nipigie simu ; Utafika, nipigie simu ; Ungefika, nipigie simu | Real "if/when" = -ki-. | conditional-ki
"If I had money, I would buy a car." | Ningekuwa na pesa, ningenunua gari ; Nikiwa na pesa, nitanunua gari ; Nilikuwa na pesa, nilinunua gari ; Nina pesa, ninanunua gari | Imaginary = -nge- in both halves. -ki- is for real possibilities. | conditional-nge
"Money was sent to me." | Nimetumiwa pesa ; Nimetuma pesa ; Nimetumwa pesa ; Nimetumia pesa | tuma → tumia (to) → tumiwa (be sent to). "Nimetumwa" = I was sent (on an errand). | applied-passive
The Kenyan word for electricity is… | stima ; maji ; jiko ; bafu | Kenya: stima. Tanzania: umeme. | general
"If you don't come, I'll leave." | Usipokuja, nitaondoka ; Usikuja, nitaondoka ; Hukuja, nitaondoka ; Ukija, nitaondoka | "if not" = -sipo-. | conditional-ki
`,
  quick: Q`
Unatafuta nyumba ya aina gani? | What kind of house are you looking for? | Ninatafuta bedsitter yenye maji na stima, karibu na stage. | A bedsitter with water and power, near the stage.
Kodi ni elfu kumi na tano kwa mwezi. | Rent is 15,000 a month. | Ni ghali kidogo. Ningependa kuona chumba kwanza. | It's a bit expensive. I'd like to see the room first.
Ungefanya nini kama ungekuwa na milioni moja? | What would you do if you had a million? | Ningesafiri Afrika Mashariki yote! | I'd travel all over East Africa!
Ukimaliza kazi mapema, utafanya nini? | If you finish work early, what will you do? | Nikimaliza mapema, nitaenda kufanya mazoezi. | If I finish early, I'll go and exercise.
`,
});

export const A11 = unit({
  id: 'A11',
  track: 'A',
  num: 11,
  title: 'Health & routines',
  titleSw: 'Hospitali',
  scene: 'at the clinic and pharmacy; talking about habits',
  icon: 'hospital',
  ref: 'Textbook Ⅱ, Lesson 11 (11.0 hospital p.147; 11.1 hu- p.152; 11.2 -vyo- p.160)',
  grammar: [
    {
      tag: 'habitual-hu',
      title: 'hu-: things you usually do',
      body: [
        'hu- + verb = habitually / usually. The same form for every person: Mimi huamka mapema, Wao huamka mapema.',
        'Often with kwa kawaida (usually), kila siku, mara nyingi (often).',
        'Careful: "huenda" also means "maybe"!',
      ],
      examples: [
        { sw: 'Mimi hufanya mazoezi kila asubuhi.', en: 'I exercise every morning.' },
        { sw: 'Watu wengi hunywa chai asubuhi.', en: 'Many people drink tea in the morning.' },
      ],
      listenFor: 'A verb that starts with "hu-" and has no -na-/-li-/-ta- is a habit.',
    },
    {
      tag: 'relative-vyo',
      title: '-vyo-: "how / as"',
      body: [
        '-vyo- inside the verb = "the way / as": kama unavyojua (as you know), jinsi ninavyojisikia (how I feel), fanya kama alivyosema (do as he said).',
      ],
      examples: [
        { sw: 'Niambie unavyojisikia.', en: 'Tell me how you feel.' },
        { sw: 'Fanya kama daktari alivyosema.', en: 'Do as the doctor said.' },
      ],
    },
  ],
  vocab: V`
muuguzi | nurse | Muuguzi atakupima. | The nurse will check you. | M-WA | Kenyans also say "nesi".
mgonjwa | patient; sick person; sick | Mgonjwa anapumzika. | The patient is resting. | M-WA
dawa | medicine | Meza dawa hii baada ya kula. | Take this medicine after eating. | N-N
chemist | pharmacy | Kuna chemist karibu? | Is there a pharmacy nearby? | N-N | Kenyan usage; also "duka la dawa".
homa | fever | Nina homa tangu jana. | I've had a fever since yesterday. | N-N
Kichwa kinauma | I have a headache | Kichwa kinauma sana. | I have a bad headache. | KI-VI
Tumbo linauma | I have a stomach ache | Tumbo linaniuma. | My stomach hurts. | JI-MA
kikohozi | cough | Nina kikohozi kikavu. | I have a dry cough. | KI-VI
mafua | a cold, flu | Nimeshikwa na mafua. | I've caught a cold. | JI-MA
kuhara | diarrhoea | Mtoto anaharisha. | The child has diarrhoea.
kutapika | to vomit | Nimetapika mara mbili. | I've vomited twice.
Ninajisikia vibaya | I feel unwell | Leo ninajisikia vibaya. | I feel unwell today.
Nimepona | I've recovered | Asante, nimepona sasa. | Thanks, I've recovered now.
Pole, upone haraka | get well soon | Pole sana, upone haraka! | So sorry, get well soon!
vidonge | tablets | Meza vidonge viwili. | Swallow two tablets. | KI-VI
mara tatu kwa siku | three times a day | Kunywa mara tatu kwa siku. | Take it three times a day.
kabla ya kula | before eating | Meza kabla ya kula. | Take before eating.
bima | insurance | Una bima ya afya? | Do you have health insurance? | N-N
Nimeumia | I've got hurt | Nimeumia mguu. | I've hurt my leg.
Inauma wapi? | Where does it hurt? | Inauma wapi hasa? | Where exactly does it hurt?
kwa kawaida | usually | Kwa kawaida mimi huamka saa kumi na mbili. | I usually wake up at six.
hufanya | (I/you/they) usually do | Yeye hufanya kazi usiku. | She usually works at night.
kama unavyojua | as you know | Kama unavyojua, nimekuwa mgonjwa. | As you know, I've been sick.
`,
  sentences: S`
Mimi hufanya mazoezi kila asubuhi. | I exercise every morning. | habitual-hu
Watu wengi hunywa chai asubuhi. | Many people drink tea in the morning. | habitual-hu
Daktari huja saa tatu. | The doctor usually comes at nine. | habitual-hu
Watoto hucheza jioni. | The children usually play in the evening. | habitual-hu
Kama unavyojua, nimekuwa mgonjwa. | As you know, I've been sick. | relative-vyo
Niambie unavyojisikia. | Tell me how you feel. | relative-vyo
Fanya kama daktari alivyosema. | Do as the doctor said. | relative-vyo
Kichwa kinauma tangu jana. | I've had a headache since yesterday. | general
Meza vidonge viwili mara tatu kwa siku. | Take two tablets three times a day. | general
Nina homa na kikohozi. | I have a fever and a cough. | general
Tumbo linaniuma sana. | My stomach hurts a lot. | object-infix
`,
  choices: C`
"Children usually play in the evening." | Watoto hucheza jioni ; Watoto walicheza jioni ; Watoto watacheza jioni ; Watoto wamecheza jioni | Habit = hu- (same for all persons). | habitual-hu
"As you know…" | Kama unavyojua ; Kama unajua vyo ; Kama ulijua ; Unavyojua kama | -vyo- goes inside the verb: u-na-vyo-jua. | relative-vyo
Tell the doctor "I have a headache." | Kichwa kinauma ; Kichwa kimeuma mimi ; Nina kichwa ; Kichwa changu kizuri | Lit. "the head is hurting" (kichwa → ki-). | general
"three times a day" | mara tatu kwa siku ; siku tatu kwa mara ; mara ya tatu ; tatu kila siku mara | mara = times; kwa siku = per day. | general
In Kenya a pharmacy is often called a… | chemist ; soko ; ofisi ; hoteli | Kenyans say "chemist" or "duka la dawa". | general
`,
  quick: Q`
Unajisikiaje leo? | How do you feel today? | Ninajisikia vibaya kidogo, nina homa. | A bit unwell, I have a fever.
Inauma wapi? | Where does it hurt? | Tumbo linauma hapa. | My stomach hurts here.
Ulianza kuumwa lini? | When did you start feeling sick? | Nilianza kuumwa jana usiku. | I started feeling sick last night.
Kwa kawaida huamka saa ngapi? | What time do you usually wake up? | Kwa kawaida mimi huamka saa kumi na mbili. | I usually wake up at six.
`,
});
