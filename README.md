# BolEnglish — Zero-to-Fluent English Learning PWA (Roman Urdu)

A modern, **mobile-first Progressive Web App (PWA)** designed specifically for **complete beginners who do not understand English yet**, with every explanation, grammar formula, mistake warning, tip, and translation written in clear, natural **Roman Urdu**.

Built on **Second Language Acquisition (SLA)** research, **CEFR progression (A0 → B2)**, **Oxford 3000 / NGSL high-frequency vocabulary**, and targeted **Urdu-to-English interference correction**.

---

## Research-Backed Teaching Methodology

- **CEFR-Aligned Progression (A0 → B2):** Learners advance logically from alphabet/sounds and basic word order to all 12 tenses, polite real-world communication, and everyday fluency.
- **High-Frequency First:** Vocabulary and examples focus on spoken and written English people actually use every day (Daily Life, Home, Office, Shopping, Travel, Health, Feelings, Action Verbs).
- **Urdu / Roman Urdu Learner Interference Fixes:** Directly tackles high-frequency L1 transfer errors such as:
  - Urdu `SOV` vs. English `SVO` word order
  - *a / an / the* omission & vowel-sound rules (*an hour*, *a university*)
  - Gender-neutral *woh* → *he / she* confusion
  - *didn't went*, *does she likes?*, *I am knowing*, *I am studying since 2 hours*
  - Preposition mismatches (*discuss about*, *married with*, *good in English*)
  - Silent letters (*knife, honest, Wednesday, receipt, doubt*) & extra leading *"i"* (*school/station*)
- **Proven Memory & Fluency Techniques:**
  - **Spaced Repetition System (SRS):** Intervals `[0, 1, 3, 7, 14, 30 days]` stored locally so tricky words resurface automatically.
  - **Active Recall & Retrieval Practice:** Quizzes, helping-verb drills, dictation, missing-letter blanks, and unscramble games.
  - **Comprehensible Input:** Graded stories with instant tap-to-translate Roman Urdu popups and toggleable translations.
  - **Shadowing Technique:** Guided *Listen → Pause → Repeat Aloud* audio coaching.
- **Real-World vs. Textbook English:** Highlights natural contractions (*I'm, don't, gonna, wanna*) and polite alternatives (*Could you...*, *I'd like...*, *Would you mind...*).

---

## Features — All 9 Interactive Learning Modules

1. **Grammar Mastery (21 Lessons, A0 → B2):** 9 foundation lessons + **all 12 tenses**, each with Roman Urdu explanation, SLA Research Tip, Formula Box (Affirmative/Negative/Question), 5+ audio-enabled examples, *Ghalti vs. Sahi* cards, Quick Summary Card, and interactive 3-question quiz.
2. **Dedicated Helping Verbs Guide:** Complete guide to **20 verbs** (*To Be, To Do, To Have, Modals & Future*) covering **Kab, Kese, aur Kahan**, an interactive **Subject-Verb Pairing Chart**, and a **20-question drill** with instant Roman Urdu feedback.
3. **Vocabulary Builder & SRS (80 Words):** 8 daily-life categories with Roman Urdu meanings, phonetic hints, part of speech, audio playback, bookmarks, Learned toggle, SRS scheduling, search/filters, and **3D Flashcard Mode**.
4. **Communication Skills Foundation:** 6 cheat sheets covering greetings, polite requests, agreeing/disagreeing, apologies/thanks, small talk, and formal vs. informal contractions + *Textbook vs. Real-Life* comparisons.
5. **Real-Life Speaking & Conversations (7 Scenarios):** Interactive chat-style dialogues (Shopkeeper, Doctor, Restaurant, Job Interview, Friend, Phone Call, Directions) with per-line audio, Play All mode, toggleable Roman Urdu, and *"What would you reply?"* checkpoints.
6. **Spelling Mastery Lab:** 4 core spelling rule guides + **24 tricky words** practiced across **Listen & Type (Dictation)** with letter-by-letter diff, **Fill in the Missing Letters**, and **Unscramble the Word** tile game.
7. **Guided Reading Practice (6 Graded Passages):** Level 0 (Very Easy) → Level 1 (Beginner) → Level 2 (Everyday Intermediate), featuring **tap-on-word Roman Urdu tooltips + audio**, Read Aloud (Slow / Normal), toggleable full Urdu translation, and comprehension MCQs.
8. **Listening & Reply Comprehension (10 Clips):** Realistic 3-step audio trainer with **Slow 0.7x / Clear 0.85x / Normal 1.0x** speed controls, hidden transcript toggle, *"What did the speaker say?"* check, and *"How should you answer?"* reply trainer.
9. **Pronunciation & Shadowing Coach (20 Tricky Words):** Roman Urdu syllable & stress breakdowns, Slow/Normal TTS, guided **Shadowing Mode**, and **live microphone speaking checks** via the Web Speech API (`SpeechRecognition`) with graceful browser fallback messaging.
10. **Dashboard, 14-Day Roadmap & Revision Center:** Daily streak counter, words learned, SRS due count, quiz accuracy, *Continue Learning* button, *Start Here* 14-day beginner roadmap, global search, bookmarks, and all-in-one Grammar Cheat Cards — persisted in `localStorage` with **no login required**.

---

## Tech Stack

- **Frontend:** React 18 + Vite 6 + Tailwind CSS v4
- **Icons:** Lucide React
- **Audio & Speech:** Web Speech API (`speechSynthesis` for TTS + `SpeechRecognition` / `webkitSpeechRecognition` for speaking evaluation)
- **Persistence:** `localStorage` (`bolenglish_progress_v1`)
- **PWA:** `manifest.json`, custom PNG/SVG app icons, and Service Worker (`public/sw.js`) for offline app-shell caching and home-screen install
- **Theme:** Light & Dark mode with thumb-friendly mobile bottom navigation

---

## Project Structure

```text
bolenglish/
├── public/
│   ├── icons/
│   │   ├── icon.svg
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   ├── manifest.json
│   └── sw.js
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.jsx
│   │   │   └── AudioButton.jsx
│   │   ├── modules/
│   │   │   ├── GrammarModule.jsx
│   │   │   ├── HelpingVerbsModule.jsx
│   │   │   ├── VocabModule.jsx
│   │   │   ├── CommunicationModule.jsx
│   │   │   ├── ConversationsModule.jsx
│   │   │   ├── SpellingModule.jsx
│   │   │   ├── ReadingModule.jsx
│   │   │   ├── ListeningModule.jsx
│   │   │   └── PronunciationModule.jsx
│   │   ├── Dashboard.jsx
│   │   └── RevisionCenter.jsx
│   ├── context/
│   │   └── ProgressContext.jsx
│   ├── data/
│   │   ├── grammarData.js
│   │   ├── helpingVerbsData.js
│   │   ├── vocabData.js
│   │   ├── communicationData.js
│   │   ├── conversationsData.js
│   │   ├── spellingData.js
│   │   ├── readingData.js
│   │   ├── listeningData.js
│   │   ├── pronunciationData.js
│   │   └── roadmapData.js
│   ├── utils/
│   │   ├── speech.js
│   │   └── srs.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

> **Windows PowerShell note:** If script execution policy blocks `npm`, use `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build`.

---

## Mobile Installation Guide (Add to Home Screen)

### Android (Chrome / Edge)
1. Open the deployed HTTPS URL in **Google Chrome**.
2. Tap the **three-dot menu (⋮)** in the top-right corner.
3. Tap **Add to Home screen** or **Install app**.
4. Confirm — **BolEnglish** now opens full-screen like a native app!

### iPhone / iPad (Safari)
1. Open the deployed HTTPS URL in **Safari**.
2. Tap the **Share** button (square with upward arrow).
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add** in the top-right corner.

> **Note:** Web Speech API microphone checking (`SpeechRecognition`) works best on **Android Chrome** and **Desktop Chrome/Edge**. On browsers without mic support, a clean fallback guide keeps Shadowing Mode and Slow Audio fully usable.

---

## Deployment Guides

### Deploy on Vercel (Recommended)
1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → select your repository.
3. Framework Preset: **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
4. Click **Deploy** — HTTPS and PWA install work out of the box!

### Deploy on Netlify
1. Push this repo to GitHub.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. Build command: `npm run build`, Publish directory: `dist`.
4. Click **Deploy site**.

### Deploy on GitHub Pages
This project already sets `base: './'` in `vite.config.js` so relative asset paths work smoothly on subpaths (`https://<username>.github.io/<repo>/`).
1. Build locally or use a GitHub Actions workflow (`actions/upload-pages-artifact` uploading `./dist` + `actions/deploy-pages`).
2. In your GitHub repo → **Settings → Pages → Source**, choose **GitHub Actions** (or publish the `dist/` folder via `gh-pages`).

---

## Exact Git Commands (Push to GitHub)

```bash
git init
git add .
git commit -m "Initial commit: BolEnglish Zero-to-Fluent English Learning PWA"
git branch -M main
git remote add origin https://github.com/ebadali007/bolenglish-pwa.git
git push -u origin main
```

*(Replace `YOUR_USERNAME` and repository name with your actual GitHub repo URL.)*

---

## Portfolio Project Description Snippet

Copy & paste into your resume, LinkedIn, or developer portfolio:

> **BolEnglish — Zero-to-Fluent English Learning PWA (React, Vite, Tailwind CSS, Web Speech API)**  
> Engineered a mobile-first, installable Progressive Web App that teaches English from CEFR A0 to B2 using natural Roman Urdu explanations grounded in Second Language Acquisition (SLA) research and L1 Urdu-to-English interference analysis. Built 9 interactive learning modules—including all 12 tenses, a 20-verb Helping Verbs Guide & drill, 80-word high-frequency vocabulary bank with a custom Spaced Repetition System (SRS), 7 branching real-life dialogues, spelling dictation/unscramble lab, tap-to-translate graded readers, multi-speed listening comprehension, and live microphone pronunciation evaluation via the Web Speech API—with offline-capable Service Worker caching and zero-login `localStorage` persistence.

---

## License

Built for educational and portfolio use. Feel free to customize, expand, and deploy!
