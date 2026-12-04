# FocusQuest — Complete Build Prompt

Use this single unified prompt to build **FocusQuest** for **Gemini Hack Day Minna** (**Best Use of the Google Gemini API**).

---

Build **FocusQuest**, an autism- and ADHD-friendly animated & gamified learning web app powered by the Google Gemini API (`@google/genai`). Instead of forcing users to read long, overwhelming walls of text, FocusQuest transforms any dense text or uploaded textbook/notes photo into **bite-sized animated visual scenes** and **low-stress interactive mini-games**.

### 1. Tech Stack & Architecture
- **Frontend:** React 19 + Vite + TypeScript + Tailwind CSS v4 + `motion` (Framer Motion) + `lucide-react`
- **Backend:** Express (`server.ts`) using `@google/genai` (with `GEMINI_API_KEY` in `.env.local`)
- **API Endpoints:**
  - `POST /api/lesson/transform` — Accepts text or an uploaded image + selected **Vibe** (*"Explain like I'm 10"*, *"Gaming / Food Analogy"*, *"Visual Steps Only"*). Uses Gemini (`gemini-2.5-flash`) with structured JSON output to return bite-sized visual scenes and mini-game challenges.
  - `POST /api/lesson/clarify` — Accepts a scene and user question (e.g., *"Explain Simpler"*, *"Give Example"*) and returns a calm, 2-sentence personalized explanation.
  - `POST /api/hackday/pitch` — Generates a hackathon demo pitch/summary from the current lesson for **HackdayStudio**.

### 2. Core Features
1. **Zero-Wall-of-Text Intake (`IntakePanel.tsx` + `presets.ts`):**
   - Paste any long text/notes or upload a photo of a textbook page.
   - Include 1-click sample presets (e.g., *"How Photosynthesis Works"*, *"How HTTP Requests Work"*) for instant live demos.
   - **Vibe / Level Switcher** that re-generates scenes on the fly in the chosen tone.
2. **Animated Scene Player (`SceneStage.tsx`):**
   - **One Thing at a Time:** Display 1 short scene card at a time with a calm progress bar (no scrolling walls of text).
   - Each scene has a short headline, 1–2 simple sentences with **color-coded anchor words** highlighted, an expressive icon/visual, and **One-Tap Read-Aloud** via `window.speechSynthesis`.
   - **No Anxiety Timers:** Self-paced Back/Next navigation with zero countdowns or loud buzzers.
   - **Explain Simpler Helper:** 1-tap button on any scene for a short, personalized clarification.
3. **Low-Stress Mini-Game Mode (`MiniGameDeck.tsx` + `sound.ts`):**
   - **Order the Steps:** Tap cards into the right sequence.
   - **Real-World Match:** Match a concept to an everyday example.
   - **Predict Next:** A quick "What happens next?" choice.
   - Gentle XP bar, streak counter, optional soft sound effects, and encouraging micro-animations (no punishing "Game Over" screens).
4. **Hackday Studio (`HackdayStudio.tsx`):**
   - Built-in hackathon pitch & demo helper powered by `/api/hackday/pitch`.

### 3. Sensory-Friendly Controls, Themes & Cursors
- **Calm Motion Toggle:** Switch between *Playful Animations* and *Calm / Minimal Motion* (respecting `prefers-reduced-motion`).
- **Multi-Theme System (`html[data-theme="..."]` in `index.css`):**
  - **Light:** Warm low-glare paper `#fbfaf7`, deep ink `#0f1b2d`, emerald `#0e7c5a`
  - **Dark:** Soft navy `#0a1220` (no harsh pure black), mint `#2bb685`
  - **Adire:** Indigo `#101a4a`, cream `#f4ecd8`, gold `#e0a526`
- **Cursor Layer (`CursorLayer.tsx`):**
  - **Intro Page-Building Animation:** 6 unlabeled SVG builder cursors that sketch/reveal the UI on load, with a **"Replay the build"** button.
  - **Interactive Cursor Crew:** 10 unlabeled SVG cursors that smoothly trail the mouse, with a **"Toggle cursor crew"** button and `Escape` shortcut.

---