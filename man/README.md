# LLI5 — Learn Like I'm 5

Calm, one-idea-at-a-time visual learning and gentle mini-games, built for focus and neurodivergent learners at **Gemini Hack Day Minna** (*Best Use of the Google Gemini API*).

## The Problem
Dense walls of study text cause cognitive overload. LLI5 turns pasted notes, textbook photos, or PDFs into bite-sized animated visual scenes and low-stress mini-games—with no countdown timers or harsh buzzers.

## How Gemini Is Used
- **Multimodal Input (`POST /api/lesson/transform`):** Accepts text, images, or PDFs plus a selected Vibe (*Explain like I'm 10*, *Gaming/Food Analogy*, *Visual Steps Only*) and returns structured JSON (`scenes` + 3 mini-games) via `responseSchema`.
- **Personalized Clarification (`POST /api/lesson/clarify`):** Powers *Explain Simpler* and *Give Example* with calm, 2-sentence responses.
- **Hackday Pitch (`POST /api/hackday/pitch`):** Generates a structured demo pitch.

## Run Locally
1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
2. Add your `GEMINI_API_KEY` to `.env.local`:
   ```env
   GEMINI_API_KEY=your_key_here
   ```
3. Start the app (Express + Vite on port 3000):
   ```bash
   npm run dev
   ```
