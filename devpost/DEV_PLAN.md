# DEV_PLAN.md — Development Plan
## FocusQuest: Learn Like I'm 5 (LLI5)
### Hackathon: Gemini Hack Day Minna
### Dates: Dec 4-5, 2026 (2 active build days)

---

## Project Summary
**FocusQuest** (LLI5) — Learn Like I'm 5 — is an autism- and ADHD-friendly animated & gamified learning web app that transforms dense study material into calm, one-idea-at-a-time lessons and gentle games. Built for neurodivergent learners who get overwhelmed by walls of text.

## Problem Statement
Traditional educational tools present dense walls of text that create a barrier for learners who get overwhelmed easily — particularly those with autism, ADHD, or other neurodivergent traits. Even "explain like I'm 5" tools often just rephrase text without addressing the fundamental reading barrier.

## Solution
FocusQuest takes any input — pasted text, a photo of a textbook page, or a PDF — and uses Google Gemini's multimodal understanding to turn it into **calm, one-idea-at-a-time visual lessons and gentle games**. The app is designed from the ground up for focus and accessibility.

## Core Features

### 1. Input Methods
- Paste any long text or notes
- Upload a photo of a textbook/page
- Upload a PDF file
- 1-click sample presets for instant demos ("How Photosynthesis Works", "How HTTP Requests Work")

### 2. Lesson Transformation
- Gemini transforms input into **short scene cards**, one at a time
- Each scene: short headline, 1-2 simple sentences with **color-coded anchor words** highlighted, expressive icon/visual
- **One-Tap Read-Aloud** via browser speech synthesis
- **No anxiety timers** — completely self-paced navigation

### 3. Vibe Switcher
Re-explain the same lesson in different styles at one tap:
- **"Explain like I'm 10"** — age-appropriate language
- **Gaming / Food analogy** — relatable concepts using gaming or food themes
- **Visual steps only** — minimal text, maximum diagrams

### 4. Explain Simpler / Give Example
One-tap button on any scene for a calm, 2-sentence personalized clarification.

### 5. Mini-Games (No Timers, No "Game Over")
- **Order the Steps** — Tap cards into the right sequence
- **Real-World Match** — Match a concept to an everyday example
- **Predict Next** — A quick "What happens next?" choice

Gentle XP bar, streak counter, optional soft sound effects, encouraging micro-animations. No punishing "Game Over" screens.

### 6. Sensory Controls
- **Calm Motion Toggle** — Switch between playful animations and calm/minimal motion
- **Multi-theme system** — Light (`#fbfaf7`), Dark (`#0a1220`), Adire (`#101a4a`)
- Respects `prefers-reduced-motion`

### 7. API Endpoints
- `POST /api/lesson/transform` — Transform text/image into bite-sized scenes and mini-game challenges using Gemini
- `POST /api/lesson/clarify` — Get a 2-sentence personalized clarification
- `POST /api/hackday/pitch` — Generate a hackathon demo pitch

## Demo Order (as specified)
1. **Preset** — Load a sample lesson
2. **Photo upload** — Upload a textbook page photo (headline moment)
3. **Vibe switch** — Try different explanation styles
4. **Explain Simpler** — Get a 2-sentence clarification
5. **One game** — Play Order the Steps, Real-World Match, or Predict Next

## Tech Stack
- **Frontend:** React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + lucide-react
- **Backend:** Express server with @google/genai API
- **AI Model:** gemini-2.5-flash for multimodal input and structured JSON output
- **Key Gemini use cases:**
  - Multimodal input (photo/PDF to lesson)
  - Structured JSON output (scenes and games from one call)
  - Separate clarify endpoint for simplification

## What Makes Us Special
- Built specifically for neurodivergent learners (autism, ADHD)
- One-idea-at-a-time approach — no scrolling walls of text
- Gentle games with no timers, no "Game Over", no pressure
- Full sensory controls (motion, themes, cursors)
- Built from a single Gemini API call for both scenes AND games

## Submission Checklist
- [x] GitHub repository public with open source license
- [x] Working demo testable in under 2 minutes
- [x] Demo video (≤ 2 min) walking through the complete flow
- [x] README.md drafted with setup instructions
- [x] PRD/DevPlan updated with final state
- [x] All AI usage logged and credited
- [x] Accessibility features implemented (reduced motion, color contrast, etc.)

## Prize Tracks
- **Best Use of Google Gemini API** — Multimodal input + structured JSON output + clarify endpoint
- **Neurodivergent Accessibility** — Built from the ground up for focus and inclusion
- **Hackathon Demo** — Clean 2-minute walkthrough of complete flow

## Build-Context-Memory.json Sessions
- **Session 1:** Preset demo + photo upload implementation
- **Session 2:** Vibe switcher + Explain Simpler implementation
- **Session 3:** Mini-games + sensory controls + final polish + submission

---