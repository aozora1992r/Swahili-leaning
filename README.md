# Kiswahili Safari 🇰🇪

An iPhone-first PWA for learning Swahili from A2 to B2, focused on **listening and speaking** for everyday life in Kenya.

- Design document (Japanese): [`docs/DESIGN.md`](docs/DESIGN.md)
- Grammar sequence follows a standard two-volume Swahili textbook. The app shows lesson and page references only; every explanation, example and vocabulary item in the app is original.

| Today | Lesson (speak) | Review | Conversation | Grammar | Progress |
|---|---|---|---|---|---|
| ![](docs/screenshots/today-final.png) | ![](docs/screenshots/lesson-say.png) | ![](docs/screenshots/review.png) | ![](docs/screenshots/conversation-handoff.png) | ![](docs/screenshots/unit-grammar.png) | ![](docs/screenshots/me.png) |

## Features
- **Today's plan**: 4 rings (Review, Lesson, Listen, Speak), about 30 minutes a day, with XP, streak and streak freezes, daily quests and a chest, badges, a ghost league, and a CEFR meter.
- **Daily Lesson**: 20 units (Track A = textbook lessons 1–14, Track B = B1, Track C = news and proverbs). Exercises: listen-and-choose, listening gap-fill, dictation, sentence building, oral production, and timed quick response. Mistakes come back as drills on later days.
- **Flashcards**: FSRS spaced repetition, audio first (listen → meaning, English → say it, cloze). New cards per day are adjustable (default 15).
- **Conversation Partner**: 9 Kenyan scenarios (matatu, sokoni, M-Pesa, hospitali, …).
- **Shadowing**, and an **Immersion** list of NHK, BBC, DW, VOA, Easy Swahili and more, with spoken or written summaries.
- **All learning data stays on the device** (IndexedDB). It is summarised into every AI prompt, so the AI knows your level, weak grammar points and recent mistakes.

## AI modes (both free)
1. **Handoff (default, no key)**: the app copies a prompt that includes your learner context and opens ChatGPT, Claude or Gemini, where you can use their voice mode. At the end, paste the AI's ```` ```swa-log ```` block back into the app to import new words, mistakes and scores.
2. **Gemini API key (free tier)**: create a key at Google AI Studio and paste it into Settings → AI. This turns on in-app voice chat, Swahili TTS (cached for offline use) and pronunciation feedback. The key is stored only on this device and is never included in backups. Free-tier inputs may be used by Google to improve its products.

## Development
```bash
npm install
npm run dev      # local dev server
npm test         # vitest
npm run build    # type-check + production build (dist/)
```
`dist/` is a static site with relative paths and a hash router, so it can be hosted on GitHub Pages, Vercel, Netlify and similar.

## Install on iPhone
Live app: **https://aozora1992r.github.io/Swahili-leaning/**

Open it in Safari, then Share → **Add to Home Screen**. The app runs full-screen and works offline after the first visit.

## Deployment
Each push to the default branch runs `.github/workflows/deploy-pages.yml` (test → build → GitHub Pages). One-time setup: Settings → Pages → Source = **GitHub Actions**.
