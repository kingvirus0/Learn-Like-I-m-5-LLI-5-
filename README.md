# FocusQuest

**FocusQuest** — an autism- and ADHD-friendly animated & gamified learning web app powered by the Google Gemini API.

Instead of forcing users to read long, overwhelming walls of text, FocusQuest transforms any dense text or uploaded textbook/notes photo into **bite-sized animated visual scenes** and **low-stress interactive mini-games**.

## Problem
Dense text overwhelms many learners, particularly those who are neurodivergent (autism, ADHD, etc.). Reading itself becomes a barrier when faced with textbooks, PDFs, or complex explanations.

## Solution
FocusQuest takes any input — pasted text, a photo of a textbook page, or a PDF — and uses Gemini's multimodal understanding to turn it into calm, one-idea-at-a-time visual lessons and gentle games.

## Features

### Input Methods
- **Paste text** — paste any long-form notes or textbook content
- **Upload photo** — take a picture of a textbook page or notes
- **Upload PDF** — select a PDF file for processing
- **Sample presets** — 1-click demos like "How Photosynthesis Works", "How HTTP Requests Work"

### Lesson Transformation
- Gemini transforms input into **short scene cards**, one at a time
- Each scene includes:
  - A short headline
  - 1-2 simple sentences with **color-coded anchor words** highlighted
  - An expressive icon/visual
  - **Read-Aloud** functionality via browser speech synthesis
- **No anxiety timers** — self-paced navigation, zero countdowns or loud buzzers

### Vibe Switcher
Re-explain the same lesson in different styles:
- **"Explain like I'm 10"** — age-appropriate language
- **Gaming / Food analogy** — relatable concepts using gaming or food themes
- **Visual steps only** — minimal text, maximum diagrams

### Mini-Games (No Timers, No "Game Over")
1. **Order the Steps** — Tap cards into the right sequence
2. **Real-World Match** — Match a concept to an everyday example
3. **Predict Next** — A quick "What happens next?" choice

Features:
- Gentle XP bar and streak counter
- Optional soft sound effects
- Encouraging micro-animations
- Absolutely no punishing "Game Over" screens

### Sensory Controls
- **Calm Motion Toggle** — Switch between playful animations and calm/minimal motion (respects `prefers-reduced-motion`)
- **Multi-theme system** — Light, Dark, and Adire color themes
- **Cursor options** — Intro page-building animation and interactive cursor crew

### API Endpoints
- `POST /api/lesson/transform` — Transform text/image into bite-sized scenes and mini-game challenges using Gemini
- `POST /api/lesson/clarify` — Get a 2-sentence personalized clarification for any scene
- `POST /api/hackday/pitch` — Generate a hackathon demo pitch from the current lesson

## Tech Stack
- **Frontend:** React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + lucide-react
- **Backend:** Express server with @google/genai API
- **AI Model:** gemini-2.5-flash for structured JSON output
- **Deployment:** Ready for Vercel deployment

## Getting Started

### Prerequisites
- `GEMINI_API_KEY` in `.env.local`
- Node.js 18+

### Installation
```bash
npm install
npm run dev
```

### API Routes
- `POST /api/lesson/transform` - Accepts `{ text, image, vibe }` and returns structured JSON scenes
- `POST /api/lesson/clarify` - Accepts `{ scene, question }` and returns a 2-sentence clarification
- `POST /api/hackday/pitch` - Generates hackathon demo pitch

## Demo
1. **Preset** — Load a sample lesson (e.g., "How Photosynthesis Works")
2. **Photo upload** — Upload a textbook page photo
3. **Vibe switch** — Try different explanation styles
4. **Explain Simpler** — Get a 2-sentence clarification
5. **Play a game** — Try Order the Steps, Real-World Match, or Predict Next

## License
MIT