import { SWA_LOG_INSTRUCTIONS } from './swaLog';
import type { GrammarNote, Unit } from '../types';
import type { Scenario } from '../content/scenarios';
import type { Resource } from '../content/immersion';

const TUTOR_STYLE = `You are my Swahili tutor and conversation partner. I live in Kenya.
Rules:
- Keep YOUR Swahili short (1–3 sentences per turn) and natural, at my level + a little (i+1).
- When I make a mistake, first reply naturally, then add a line "Correction:" with the corrected sentence and a ONE-line explanation in simple English.
- If I write in English or get stuck, give me the Swahili for it and ask me to say it.
- Ask me questions so I keep talking. Prefer spoken-style Swahili used in Kenya; mention Sheng only as an aside.`;

/** [2] Conversation Partner — hand-off version (for ChatGPT Voice / Gemini Live / text). */
export function conversationPrompt(s: Scenario, ctx: string, voice: boolean): string {
  return `${TUTOR_STYLE}

SCENARIO: ${s.title} — ${s.setup}
Your role: ${s.aiRole}. My role: ${s.userRole}.
Goals for me: ${s.goals.join('; ')}.
Useful phrases I may try: ${s.phrases.join(' · ')}.
${voice ? '\nWe are talking by VOICE. Speak slowly and clearly. Say corrections out loud briefly, in English, then repeat the correct Swahili sentence twice so I can repeat it.' : ''}
Start the role-play now with your first line in Swahili (add an English translation in brackets only for your first line).
Stop after about 8–10 exchanges, or when I say "END". Then give me 3 things I did well and 3 things to fix.

${SWA_LOG_INSTRUCTIONS}
Use "activity":"conversation" and "scenario":"${s.id}".

${ctx}`;
}

/** [1] Daily Lesson Builder — interactive 10-minute lesson in an external chat app. */
export function lessonPrompt(unit: Unit, ctx: string): string {
  const g = unit.grammar.map((x) => x.title).join(', ');
  return `Act as my Swahili tutor. Create and run a 10-minute daily lesson for me, ONE step at a time (wait for my answer after each step).
Focus on LISTENING and SPEAKING (I'll answer by voice or short typing). Context: ${unit.scene} in Kenya.
Today's grammar: ${g}.
Structure:
1. Warm-up: 3 quick questions recycling my recent mistakes / weak points (see context).
2. New: 8 useful phrases for this situation (Swahili + English), then make me say each one in a sentence.
3. Grammar: explain today's point in 3 short lines of simple English, with 3 examples.
4. Practice: 8 exercises — mix "translate this into spoken Swahili", "answer this question", "change to past/negative", noun-class agreement.
5. Mini role-play (4 exchanges) using the new phrases.
Correct every mistake immediately with a short explanation.

${SWA_LOG_INSTRUCTIONS}
Use "activity":"lesson" and put today's grammar tags in grammar_practiced.

${ctx}`;
}

/** [1] Daily Lesson Builder — JSON lesson generated in-app (Gemini mode). */
export function lessonJsonPrompt(unit: Unit, ctx: string): string {
  return `Create extra Swahili practice material for a learner in Kenya. Topic: ${unit.scene}. Grammar: ${unit.grammar.map((g) => `${g.title} [tag:${g.tag}]`).join(', ')}.
Target their weak points and recent mistakes from the context. Sentences must be short (4–10 words), natural spoken Swahili, correct, and useful in Kenya.
Return ONLY JSON:
{"vocab":[{"sw":"","en":"","example_sw":"","example_en":""}],   // 6 items, new useful phrases
 "sentences":[{"sw":"","en":"","tag":""}],                       // 10 items, tag = one of the grammar tags above
 "choices":[{"prompt":"","options":["","","",""],"answer":0,"explain":"","tag":""}]  // 4 items testing the grammar (e.g. noun-class agreement, tense)
}

${ctx}`;
}

/** [3] Grammar Simplifier. */
export function grammarPrompt(unit: Unit, note: GrammarNote, ask: 'simpler' | 'examples' | 'question', question = ''): string {
  const what =
    ask === 'simpler'
      ? 'Explain it again even more simply, like to a 13-year-old, in at most 6 short lines. Use one everyday Kenyan example.'
      : ask === 'examples'
        ? 'Give me 8 more example sentences I would actually HEAR in Kenya (matatu, market, work, friends). Show Swahili, then English. Mark the grammar part in **bold**.'
        : `My question: ${question}`;
  return `You are a friendly Swahili grammar coach. Topic: "${note.title}" (${unit.title}).
Here is how my app explains it:
${note.body.join('\n')}
${what}
Then quiz me with 3 quick questions that I answer out loud or by typing, and correct me.

${SWA_LOG_INSTRUCTIONS}
Use "activity":"grammar" and grammar_practiced:["${note.tag}"].`;
}

/** [4] Flashcard Creator. */
export function flashcardPrompt(words: string, ctx: string): string {
  return `Turn the Swahili words/phrases below into flashcards for spaced repetition.
For each: the most useful form in spoken Kenyan Swahili, a natural English meaning, one SHORT example sentence I would hear in daily life in Kenya (+ English), and the noun class for nouns.
If I give English words, translate them to Swahili first. Fix any spelling mistakes in my list.
Output ONLY the swa-log block below with "activity":"flashcards", all cards in "new_vocab", "errors":[] (or my spelling mistakes), "minutes":0.

${SWA_LOG_INSTRUCTIONS}

MY WORDS:
${words || '(Pick 15 high-frequency words I need for my current unit, avoiding words I already know.)'}

${ctx}`;
}

/** [5] Cultural Immersion — quiz after watching/listening. */
export function immersionPrompt(r: Resource, summary: string, ctx: string): string {
  return `I just listened to / watched this Swahili material: "${r.title}" (${r.url}). ${r.note}
You probably cannot watch it, so use my summary below (and any transcript I paste) to check my understanding.
1. Correct my Swahili summary (if I wrote/said it in Swahili) — show the corrected version and 2–3 key fixes.
2. Ask me 5 comprehension and discussion questions in simple Swahili about the topic (one at a time). I'll answer by voice or text.
3. Teach me 5 useful words/phrases related to this topic that I'm likely to hear again.
4. Give me one cultural note about Kenya/East Africa related to the topic.

MY SUMMARY:
${summary || '(no summary yet — ask me to tell you what I understood first)'}

${SWA_LOG_INSTRUCTIONS}
Use "activity":"immersion", "scenario":"${r.id}", and put my listening time in "listen_minutes" if I tell you.

${ctx}`;
}

/** In-app Gemini conversation: structured JSON per turn. */
export function geminiChatSystem(s: Scenario, ctx: string): string {
  return `${TUTOR_STYLE}

SCENARIO: ${s.title} — ${s.setup}
You play: ${s.aiRole}. The learner plays: ${s.userRole}. Learner goals: ${s.goals.join('; ')}.
The learner may send AUDIO (their voice) or text. If audio, transcribe exactly what they said (Swahili, including mistakes).
Always respond with ONLY this JSON:
{"heard":"<transcript of learner audio, or their text>","reply_sw":"<your short Swahili reply>","reply_en":"<English translation>",
 "correction":null | {"said":"","correct":"","grammar":"<tag>","note":"<one line>"},
 "new_words":[{"sw":"","en":""}], "done": false}
Set "done": true after about 8–10 learner turns or when the learner's goal is achieved, and in that final reply_sw thank them.

${ctx}`;
}

/** Speech evaluation for shadowing / say-it exercises (Gemini audio input). */
export function evaluateSpeechPrompt(target: string, meaning: string): string {
  return `You are a Swahili pronunciation and speaking coach. The learner tried to say:
"${target}" (meaning: ${meaning}).
Listen to the audio. Return ONLY JSON:
{"heard":"<exact transcript>","score":<0-100 for intelligibility to a Kenyan listener>,
 "verdict":"<great|good|try again>","tips":["<max 2 short tips in English about specific sounds/words/stress>"]}
Be encouraging but honest. Swahili stress is on the second-to-last syllable; vowels are pure (a e i o u).`;
}

/** Spoken summary evaluation for immersion (Gemini audio input). */
export function evaluateSummaryPrompt(r: Resource): string {
  return `The learner (CEFR ~A2–B1) listened to "${r.title}" and is summarising it OUT LOUD in Swahili (or mixed Swahili/English).
Return ONLY JSON:
{"heard":"<transcript>","corrected":"<their summary in correct, natural Swahili>","score":<0-10 for how much content they conveyed in Swahili>,
 "fixes":[{"said":"","correct":"","grammar":"<tag>","note":""}],"questions":["<3 simple Swahili follow-up questions about the topic>"],
 "new_words":[{"sw":"","en":""}]}`;
}

/** Tap-to-translate fallback when a word isn't in the offline dictionary. */
export function wordLookupPrompt(word: string, sentence: string): string {
  return `A learner of Kenyan Swahili (A2) tapped the word "${word}" in this sentence: "${sentence}".
Reply with JSON only: {"base":"<dictionary form, verbs as ku-infinitive>","meaning":"<short English meaning in this context>","note":"<how the word is built, e.g. wa- they · -li- past · -la eat; or empty>"}`;
}
