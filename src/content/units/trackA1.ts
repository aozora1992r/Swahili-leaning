import { C, Q, S, V, unit } from '../helpers';

export const A1 = unit({
  id: 'A1',
  track: 'A',
  num: 1,
  title: 'Greetings & introductions',
  titleSw: 'Salamu',
  scene: 'meeting neighbours, colleagues and new friends',
  icon: 'hand',
  ref: 'Textbook Ⅰ, Lesson 1 (1.0–1.4, p.2–10); ni/si: Ⅰ 3.1.1',
  grammar: [
    {
      tag: 'greetings',
      title: 'Greetings that people really use',
      body: [
        'Swahili greetings are a small conversation. People ask about your news, your day, your work, your family — and you ask back.',
        '"Habari?" literally means "News?". The answer is almost always positive: "Nzuri", "Salama", "Njema". Even on a bad day you say "Nzuri" first, then explain.',
        'In Nairobi you will hear casual greetings a lot: "Mambo?" → "Poa!", "Sasa?" → "Poa / Fiti!", "Niaje?" (Sheng) → "Poa!". Use them with friends and young people; use "Habari yako?" with elders and at work.',
      ],
      table: [
        ['Habari yako? / Habari gani?', 'How are you? → Nzuri / Salama'],
        ['Habari za asubuhi? (… za kazi, za jioni)', 'How is your morning (work, evening)?'],
        ['Hujambo? → Sijambo', 'Are you well? → I am well (one person)'],
        ['Hamjambo? → Hatujambo', 'Are you (all) well? → We are well'],
        ['Mambo? / Sasa? → Poa!', 'casual: What’s up? → Cool!'],
      ],
      examples: [
        { sw: 'Habari za kazi? — Nzuri tu, asante.', en: 'How’s work? — Just fine, thanks.' },
        { sw: 'Mambo, Kevo? — Poa sana!', en: 'What’s up, Kevo? — Really good!' },
        { sw: 'Hujambo, mama? — Sijambo, mwanangu.', en: 'Are you well, ma’am? — I’m well, my child.' },
      ],
      listenFor: 'People often answer fast with just "Poa", "Fiti", "Safi" or "Salama". Listen for the question word first: Habari / Mambo / Sasa.',
    },
    {
      tag: 'copula-ni-si',
      title: '"ni" = is/am/are, "si" = is not',
      body: [
        '"ni" links two things: Mimi ni mwalimu (I am a teacher). It never changes for person or time (present).',
        'The negative is "si": Mimi si mwalimu (I am not a teacher).',
        'You can drop "mimi/wewe/yeye" when it is clear: "Ni Mjapani" (She is Japanese).',
      ],
      table: [
        ['Mimi ni …', 'I am …'],
        ['Wewe ni …?', 'Are you …?'],
        ['Yeye si …', 'He/She is not …'],
        ['Sisi ni … / Wao si …', 'We are … / They are not …'],
      ],
      examples: [
        { sw: 'Mimi ni Mjapani, lakini ninaishi Kenya.', en: 'I am Japanese, but I live in Kenya.' },
        { sw: 'Yeye si dereva, ni fundi.', en: 'He is not a driver, he is a mechanic.' },
        { sw: 'Hii ni nyumba yangu.', en: 'This is my house.' },
      ],
      listenFor: '"ni" is short and unstressed — it often sounds glued to the next word: "ni-mwalimu".',
    },
  ],
  vocab: V`
Habari yako? | How are you? (lit. your news?) | Habari yako, Wanjiku? — Nzuri sana. | How are you, Wanjiku? — Very well.
Nzuri | fine, good (reply) | Nzuri tu, asante. | Just fine, thanks.
Salama | fine, peaceful (reply) | Habari za nyumbani? — Salama. | How is home? — Fine.
Mambo? | What's up? (casual) | Mambo, rafiki? — Poa! | What's up, friend? — Cool!
Poa | cool, fine (reply to Mambo/Sasa) | Niko poa, wewe je? | I'm fine, and you? | | Very common in Kenya; also "Fiti".
Sasa? | Hi / What's new? (casual) | Sasa, Kevo? — Fiti! | Hi Kevo? — Fine! | | Nairobi casual greeting.
Hujambo? | Are you well? (to one person) | Hujambo, mzee? — Sijambo. | Are you well, sir? — I'm well.
Sijambo | I am well | Sijambo, asante. Na wewe? | I'm well, thanks. And you?
Karibu | welcome; you're welcome | Karibu nyumbani! | Welcome home!
Asante sana | thank you very much | Asante sana kwa msaada. | Thanks a lot for the help.
Tafadhali | please | Tafadhali, sema polepole. | Please speak slowly.
Samahani | excuse me; sorry | Samahani, stage iko wapi? | Excuse me, where is the bus stop?
Pole | sorry (sympathy) | Pole sana kwa safari ndefu. | Sorry about the long trip. | | Said when someone is tired, sick or had bad luck — not an apology.
Kwaheri | goodbye | Kwaheri, tutaonana kesho. | Bye, see you tomorrow.
Tutaonana | see you (later) | Haya, tutaonana! | OK, see you!
Siku njema | have a good day | Asante, siku njema! | Thanks, have a good day!
Usiku mwema | good night | Lala salama, usiku mwema. | Sleep well, good night.
Unaitwa nani? | What's your name? (lit. you are called who?) | Unaitwa nani, dada? | What's your name, miss?
Ninaitwa … | My name is … | Ninaitwa Aiko. | My name is Aiko.
Unatoka wapi? | Where are you from? | Unatoka wapi? — Ninatoka Japani. | Where are you from? — From Japan.
Ninaishi … | I live in … | Ninaishi Nairobi, Kilimani. | I live in Kilimani, Nairobi.
Nimefurahi kukutana nawe | nice to meet you | Nimefurahi kukutana nawe, Otieno. | Nice to meet you, Otieno.
Sielewi | I don't understand | Samahani, sielewi. | Sorry, I don't understand.
Sema polepole | speak slowly | Tafadhali sema polepole. | Please speak slowly.
Rudia tena | say it again | Rudia tena, tafadhali. | Say it again, please.
Kwa Kiswahili tunasemaje …? | How do we say … in Swahili? | Kwa Kiswahili tunasemaje "receipt"? | How do we say "receipt" in Swahili?
Hongera | congratulations | Hongera kwa kazi mpya! | Congratulations on the new job!
Haya | OK, alright | Haya, twende. | OK, let's go.
Sawa | OK, fine, same | Sawa sawa, nimeelewa. | OK, I've understood.
`,
  sentences: S`
Mimi ni Mjapani. | I am Japanese. | copula-ni-si
Yeye si mwalimu, ni daktari. | She is not a teacher, she is a doctor. | copula-ni-si
Mimi si Mkenya, lakini ninaishi Kenya. | I am not Kenyan, but I live in Kenya. | copula-ni-si
Wewe ni mwanafunzi? | Are you a student? | copula-ni-si
Wao ni marafiki zangu. | They are my friends. | copula-ni-si
Hii ni nyumba yangu. | This is my house. | copula-ni-si
Habari za asubuhi? | Good morning, how are you? | greetings
Jina langu ni Aiko. | My name is Aiko. | greetings
Ninatoka Tokyo, Japani. | I come from Tokyo, Japan. | greetings
Nimefurahi kukutana nawe. | Nice to meet you. | greetings
Sielewi, sema polepole tafadhali. | I don't understand, please speak slowly. | greetings
Pole sana, upone haraka. | So sorry, get well soon. | greetings
`,
  choices: C`
Your friend says "Mambo?". You reply: | Poa! ; Sijambo! ; Hatujambo! ; Karibu! | "Mambo?" is casual → "Poa!". "Sijambo" answers "Hujambo?". | greetings
An elder asks "Hujambo?". You reply: | Sijambo ; Poa sana ; Hatujambo ; Asante | Hujambo? (are you well?) → Sijambo (I am well). Hatujambo is "we are well". | greetings
"I am not a teacher." | Mimi si mwalimu ; Mimi ni mwalimu ; Mimi hapana mwalimu ; Sina mwalimu | Negative of "ni" is "si". "Sina" means "I don't have". | copula-ni-si
Someone says "Asante sana!". You reply: | Karibu! ; Pole! ; Samahani! ; Kwaheri! | "Karibu" also means "you're welcome". | greetings
A colleague tells you they are sick. You say: | Pole! ; Karibu! ; Hongera! ; Poa! | "Pole" shows sympathy — it is not an apology. | greetings
`,
  quick: Q`
Unaitwa nani? | What's your name? | Ninaitwa Aiko. | My name is Aiko.
Unatoka wapi? | Where are you from? | Ninatoka Japani. | I'm from Japan.
Unaishi wapi? | Where do you live? | Ninaishi Nairobi, Kilimani. | I live in Kilimani, Nairobi.
Unafanya kazi gani? | What work do you do? | Mimi ni mhandisi. | I'm an engineer.
Habari za leo? | How is today going? | Nzuri sana, asante. Na wewe? | Very good, thanks. And you?
`,
});

export const A2 = unit({
  id: 'A2',
  track: 'A',
  num: 2,
  title: 'Requests & instructions',
  titleSw: 'Maombi na Maagizo',
  scene: 'asking for help, giving simple instructions at home and work',
  icon: 'thanks',
  ref: 'Textbook Ⅰ, Lesson 2 (2.1–2.7, p.11–27)',
  grammar: [
    {
      tag: 'imperative',
      title: 'Commands: "Come!", "Wait!"',
      body: [
        'To tell ONE person to do something, use the bare verb stem: kusoma → Soma! (Read!), kungoja → Ngoja! (Wait!).',
        'For MORE than one person, change the final -a to -e and add -ni: Someni! Ngojeni! Kaeni!',
        'A few short verbs are special: kuja → Njoo! (Njooni!), kwenda → Nenda! (Nendeni!), kula → Kula!, kunywa → Kunywa!',
        'Add "tafadhali" or use "Naomba…" (I request…) to sound polite — Kenyans use "Naomba" all the time.',
      ],
      table: [
        ['Ngoja! → Ngojeni!', 'Wait! (1 → many)'],
        ['Kaa! → Kaeni!', 'Sit/Stay!'],
        ['Njoo! → Njooni!', 'Come!'],
        ['Nenda! → Nendeni!', 'Go!'],
      ],
      examples: [
        { sw: 'Ngoja kidogo, ninakuja.', en: 'Wait a bit, I’m coming.' },
        { sw: 'Kaeni chini, watoto.', en: 'Sit down, children.' },
        { sw: 'Naomba maji, tafadhali.', en: 'May I have some water, please.' },
      ],
      listenFor: 'Plural commands end in "-eni": "Ingieni!", "Karibuni!". If you hear "-ni" at the end, they are talking to a group.',
    },
    {
      tag: 'subjunctive',
      title: 'Subjunctive -e: "let me…", "let’s…", "don’t…"',
      body: [
        'The subjunctive = subject prefix + verb with final -a changed to -e: ni-saidi-e → Nisaidie (help me / let me help?).',
        '"Let’s…" = tu- + -e: Tuende → Twende! (Let’s go!), Tule! (Let’s eat!).',
        '"Don’t…" = u-si- + -e: Usiende! (Don’t go!), Usijali! (Don’t worry!). Plural: Msiende!',
        'It also follows words like lazima, bora, afadhali, -taka: Lazima niende (I must go). Unataka nifanye nini? (What do you want me to do?)',
      ],
      table: [
        ['Nisaidie', 'Help me'],
        ['Twende / Tule', 'Let’s go / Let’s eat'],
        ['Usijali / Usiende', 'Don’t worry / Don’t go'],
        ['Nikusaidie?', 'Shall I help you?'],
      ],
      examples: [
        { sw: 'Twende sokoni pamoja.', en: 'Let’s go to the market together.' },
        { sw: 'Usiende peke yako usiku.', en: 'Don’t go alone at night.' },
        { sw: 'Nikuletee chai?', en: 'Shall I bring you tea?' },
      ],
      listenFor: 'A sentence ending in "-e" after a person-prefix is usually a suggestion or polite request: "Tuonane kesho" (let’s meet tomorrow).',
    },
    {
      tag: 'lazima-bora',
      title: 'lazima / bora / afadhali + subjunctive',
      body: [
        'lazima = must; bora / afadhali = it’s better to; inabidi = it’s necessary. All are followed by the subjunctive (-e).',
        'Lazima nifike saa mbili. (I must arrive at 8.) Bora tuondoke sasa. (Better we leave now.)',
      ],
      examples: [
        { sw: 'Lazima nilipe kodi leo.', en: 'I must pay the rent today.' },
        { sw: 'Afadhali tuchukue teksi.', en: 'We’d better take a taxi.' },
      ],
    },
  ],
  vocab: V`
Njoo | come! (pl. Njooni) | Njoo hapa, tafadhali. | Come here, please.
Nenda | go! | Nenda moja kwa moja. | Go straight.
Ngoja | wait! | Ngoja kidogo. | Wait a bit.
Kaa | sit, stay | Kaa hapa, karibu. | Sit here, welcome.
Simama | stop! stand up! | Simama hapa, dereva! | Stop here, driver!
Sema | say, speak | Sema tena, sikusikia. | Say it again, I didn't hear.
Leta | bring! | Leta kiti kingine. | Bring another chair.
Nipe | give me | Nipe maji, tafadhali. | Give me water, please.
Naomba | may I have (polite) | Naomba bili. | May I have the bill. | | The standard polite request in Kenya.
Nisaidie | help me | Tafadhali nisaidie kubeba mzigo. | Please help me carry the luggage.
Twende | let's go | Twende sasa, tumechelewa. | Let's go now, we're late.
Usijali | don't worry | Usijali, nitakusaidia. | Don't worry, I'll help you.
Usiende | don't go | Usiende peke yako. | Don't go alone.
Pole pole | slowly; take it easy | Endesha pole pole! | Drive slowly!
Haraka | quickly, hurry | Njoo haraka! | Come quickly!
Lazima | must | Lazima niende kazini. | I must go to work.
Bora | it's better (to) | Bora tuondoke mapema. | Better we leave early.
Afadhali | preferably, better | Afadhali tuchukue teksi. | We'd better take a taxi.
Inabidi | it is necessary | Inabidi nilipe kodi leo. | I have to pay rent today.
Nisubiri | wait for me | Nisubiri stage, nakuja. | Wait for me at the stage, I'm coming.
Fungua mlango | open the door | Fungua mlango, tafadhali. | Open the door, please.
Funga dirisha | close the window | Funga dirisha, kuna baridi. | Close the window, it's cold.
Zima taa | turn off the light | Zima taa ukitoka. | Turn off the light when you leave.
Washa | switch on, light | Washa redio, tusikie habari. | Turn on the radio so we hear the news.
Kuwa mwangalifu | be careful | Kuwa mwangalifu barabarani. | Be careful on the road.
Hodi! | May I come in? (at the door) | Hodi! — Karibu! | Anyone home? — Come in!
Karibu ndani | come inside | Karibu ndani, kaa. | Come in, sit down.
`,
  sentences: S`
Njoo hapa, tafadhali. | Come here, please. | imperative
Kaeni chini, watoto. | Sit down, children. | imperative
Ngoja kidogo, ninakuja. | Wait a little, I'm coming. | imperative
Nipe dakika tano. | Give me five minutes. | imperative
Usijali, kila kitu ni sawa. | Don't worry, everything is fine. | subjunctive
Twende sokoni pamoja. | Let's go to the market together. | subjunctive
Niletee chai bila sukari. | Bring me tea without sugar. | subjunctive
Usiende peke yako usiku. | Don't go alone at night. | subjunctive
Unataka nifanye nini? | What do you want me to do? | subjunctive
Lazima nifike kazini saa mbili. | I must get to work at eight. | lazima-bora
Bora tuondoke sasa. | We'd better leave now. | lazima-bora
Afadhali tuchukue matatu. | We'd better take a matatu. | lazima-bora
`,
  choices: C`
"Let's go!" | Twende! ; Tunaenda! ; Nenda! ; Tulienda! | tu- + -ende → Twende (subjunctive = "let's"). | subjunctive
"Don't worry." | Usijali ; Hujali ; Sijali ; Usijalii | Negative command = u-si- + verb: Usijali. | subjunctive
Tell the driver: "Stop here!" | Simama hapa! ; Simameni hapa! ; Anasimama hapa ; Usisimame hapa | One person → bare stem: Simama! (-eni is plural). | imperative
"I must go." | Lazima niende ; Lazima ninaenda ; Lazima nenda ; Lazima nilienda | lazima + subjunctive (ni-end-e). | lazima-bora
"Come in!" (to a group) | Ingieni! ; Ingia! ; Mnaingia ; Ingie | Plural command: final -a → -e + ni: ingia → Ingieni. | imperative
`,
  quick: Q`
Nikusaidie? | Shall I help you? | Ndiyo, tafadhali nisaidie kubeba mzigo. | Yes, please help me carry the luggage.
Unataka chai au kahawa? | Do you want tea or coffee? | Naomba chai, tafadhali. | Tea, please.
Twende sasa? | Shall we go now? | Ngoja kidogo, bado ninavaa. | Wait a bit, I'm still getting dressed.
Nifanye nini? | What should I do? | Funga mlango, tafadhali. | Close the door, please.
`,
});
