/** Conversation Partner role-plays set in everyday Kenya. */
export interface Scenario {
  id: string;
  icon: string;
  title: string;
  level: 'A2' | 'B1' | 'B2';
  unit?: string;
  setup: string;
  aiRole: string;
  userRole: string;
  goals: string[];
  phrases: string[];
  opener: { sw: string; en: string };
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'cafe',
    icon: 'coffee',
    title: 'Café with a friend',
    level: 'A2',
    unit: 'A1',
    setup: 'You meet your Kenyan friend Wanjiru at a café in Westlands on Saturday afternoon. Catch up about your week.',
    aiRole: 'Wanjiru, a friendly Kenyan woman in her 30s who works in a bank',
    userRole: 'yourself',
    goals: ['greet and ask about her week', 'say what you did this week (past -li-)', 'make a plan for next weekend (future -ta-)'],
    phrases: ['Habari za wiki?', 'Wiki hii nilikuwa…', 'Wikendi ijayo tutafanya nini?', 'Twende…'],
    opener: { sw: 'Mambo! Habari za wiki? Umepotea sana!', en: 'Hey! How was your week? Long time no see!' },
  },
  {
    id: 'matatu',
    icon: 'bus',
    title: 'Taking a matatu',
    level: 'A2',
    unit: 'A9',
    setup: 'You are at a stage in town. You need a matatu to Kilimani, ask the fare, and get off at the right place.',
    aiRole: 'a busy matatu conductor (kondakta)',
    userRole: 'a passenger',
    goals: ['check the route', 'ask and negotiate the fare', 'ask to be let off at your stop'],
    phrases: ['Inaenda Kilimani?', 'Nauli ni ngapi?', 'Nishukishe hapa', 'Nitashuka stage ya…'],
    opener: { sw: 'Kilimani, Kilimani! Panda, panda, tunaondoka!', en: 'Kilimani! Get on, we’re leaving!' },
  },
  {
    id: 'sokoni',
    icon: 'market',
    title: 'Bargaining at the market',
    level: 'A2',
    unit: 'A8',
    setup: 'You are buying tomatoes, onions and mangoes from a mama mboga at the market. Bargain politely.',
    aiRole: 'a cheerful market seller (mama mboga) who starts with high prices',
    userRole: 'a customer',
    goals: ['ask prices', 'bargain with the applicative (Nipunguzie)', 'agree and pay by M-Pesa'],
    phrases: ['Bei gani?', 'Ni ghali sana!', 'Nipunguzie kidogo', 'Niongezee moja', 'Nitalipa kwa M-Pesa'],
    opener: { sw: 'Karibu mteja! Nyanya safi leo, maembe matamu sana. Unataka nini?', en: 'Welcome, customer! Fresh tomatoes today, very sweet mangoes. What do you want?' },
  },
  {
    id: 'mpesa',
    icon: 'smartphone',
    title: 'At the M-Pesa agent',
    level: 'A2',
    unit: 'A13',
    setup: 'You want to withdraw 3,000 shillings and ask about sending money to a friend.',
    aiRole: 'an M-Pesa agent in a small kiosk',
    userRole: 'a customer',
    goals: ['say what you want to do', 'give numbers clearly', 'confirm you received the message'],
    phrases: ['Nataka kutoa pesa', 'elfu tatu', 'Nimepokea ujumbe', 'Kitambulisho changu hiki'],
    opener: { sw: 'Habari yako! Karibu. Unataka kutoa au kuweka pesa?', en: 'Hello! Welcome. Do you want to withdraw or deposit money?' },
  },
  {
    id: 'hospitali',
    icon: 'hospital',
    title: 'At the clinic',
    level: 'A2',
    unit: 'A11',
    setup: 'You have had a fever and headache since yesterday. Explain your symptoms to the doctor and understand the instructions.',
    aiRole: 'a calm doctor at a private clinic',
    userRole: 'a patient',
    goals: ['describe symptoms and when they started', 'answer questions', 'repeat back how to take the medicine'],
    phrases: ['Nina homa', 'Kichwa kinauma', 'Nilianza kuumwa jana', 'mara tatu kwa siku'],
    opener: { sw: 'Karibu, kaa. Pole. Unajisikiaje leo?', en: 'Welcome, have a seat. Sorry. How are you feeling today?' },
  },
  {
    id: 'landlord',
    icon: 'home',
    title: 'Calling the landlord',
    level: 'B1',
    unit: 'A10',
    setup: 'There has been no water for two days and the bathroom tap is leaking. Call your landlord and ask for help.',
    aiRole: 'a busy landlord who promises things quickly',
    userRole: 'a tenant',
    goals: ['explain the problem', 'ask when a fundi will come', 'insist politely (conditional -ki-/-nge-)'],
    phrases: ['Maji hayatoki', 'Bomba linavuja', 'Fundi atakuja lini?', 'Ningeomba…'],
    opener: { sw: 'Halo? Ndiyo, ni mimi mwenye nyumba. Kuna shida gani?', en: 'Hello? Yes, this is the landlord. What’s the problem?' },
  },
  {
    id: 'kazini',
    icon: 'briefcase',
    title: 'Small talk at work',
    level: 'B1',
    setup: 'Monday morning at the office. A colleague asks about your weekend and what you think about the news.',
    aiRole: 'Otieno, a talkative colleague who loves football and politics',
    userRole: 'yourself',
    goals: ['tell a short story about your weekend with -ka-', 'give an opinion with connectors (kwa sababu, lakini, kwa hiyo)', 'react naturally (Kweli? Aisee!)'],
    phrases: ['Wikendi ilikuwa poa', 'Nilienda…, nikaona…', 'Nafikiri kwamba…', 'Kweli?'],
    opener: { sw: 'Aisee, habari za wikendi? Uliangalia mechi jana?', en: 'Hey, how was the weekend? Did you watch the match yesterday?' },
  },
  {
    id: 'simu',
    icon: 'phone',
    title: 'Phone call & message',
    level: 'B1',
    unit: 'A14',
    setup: 'You call an office to speak to Bwana Mwangi about a meeting. He is not there — leave a message.',
    aiRole: 'a receptionist at a small company',
    userRole: 'a caller',
    goals: ['ask to speak to someone', 'leave a clear message with a time and phone number', 'spell your name'],
    phrases: ['Naomba kuongea na…', 'Naweza kuacha ujumbe?', 'Mwambie anipigie', 'Namba yangu ni…'],
    opener: { sw: 'Halo, habari za asubuhi. Hapa ni ofisi ya Jamii Logistics. Nikusaidie vipi?', en: 'Hello, good morning. Jamii Logistics office. How can I help you?' },
  },
  {
    id: 'habari',
    icon: 'radio',
    title: 'Discussing the news',
    level: 'B2',
    unit: 'C1',
    setup: 'You and a friend discuss today’s news (prices, weather, politics). Retell a story you heard and give your opinion.',
    aiRole: 'Amina, a journalist friend who speaks clearly and asks follow-up questions',
    userRole: 'yourself',
    goals: ['retell a news item with reported speech (alisema kwamba…)', 'use news vocabulary', 'agree/disagree politely'],
    phrases: ['Nimesikia kwamba…', 'Kwa mujibu wa…', 'Nakubaliana nawe, lakini…', 'Kwa maoni yangu…'],
    opener: { sw: 'Umesikia habari za leo? Kuna mambo mengi yanaendelea!', en: 'Did you hear today’s news? A lot is going on!' },
  },
];

export const scenarioById = (id: string) => SCENARIOS.find((s) => s.id === id);
