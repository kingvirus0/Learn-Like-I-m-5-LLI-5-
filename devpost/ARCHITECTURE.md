# ARCHITECTURE.md — System Architecture
## RustDuo: Duolingo for Code on Solana

### System Overview
A 3-part system delivering Duolingo-style Rust learning with Solana on-chain
progress tracking and AI-powered audio:

```
┌─────────────────┐      ┌─────────────────────┐      ┌─────────────────────┐
│   Frontend      │      │   Rust Backend      │      │   AI Services       │
│ (Next.js + TS)  │◀────▶│ (BPF program +       │◀────▶│ (ElevenLabs,       │
│ • Lesson UI     │      │   solana-program)   │      │   NoahAI API)       │
• Lesson flow     │      • Increment counter│      • TTS audio gen│
• Code editor     │      • Badge award      │      • Question gen │
• Wallet connect  │      • State read       │      • Hints        │
└─────────────────┘      └─────────────────────┘      └─────────────────────┘
               ▲                          ▲                          ▲
               │                          │                          │
               └──────────────────────────┘─────────────────────────┘
                            Solana Devnet
                             (On-Chain State)
```

### Components

#### 1. Frontend (Next.js + TypeScript + shadcn/ui)
- **Lesson flow**: 5-step wizard (intro → code exercise → submit → feedback → progress)
- **Wallet connection**: solana-wallet-adapter + Phantom extension
- **Code editor**: Monaco Rust mode (or simple textarea with hints)
- **TTS button**: Calls ElevenLabs API to read current lesson
- **Progress display**: Reads from on-chain account (via RPC)
- **Badge gallery**: Shows earned badges (lessons 3, 10, 25)

#### 2. Rust Backend (solana-program)
- **Program ID**: Deployed to Devnet during hackathon
- **Account structure**:
  - `progress_account` (32 bytes): `lessons_completed: u32`, `badges_earned: u32`
  - `user` (signer): Connects wallet to on-chain state
  - `system_program`: Creates/initializes progress account on first lesson
- **Instructions** (4 max):
  - `0` = `increment_lessons` — +1 to lessons_completed
  - `1` = `award_badge` — check milestones, +1 to badges_earned
  - `2` = `get_progress` — read-only, return current state (for UI)
  - `3` = `reset_for_demo` — only for hackathon, resets counter (optional)

- **Key functions**:
  - `process_instruction(program_id, accounts, data)` — entrypoint
  - `increment_lessons` — deserializes, +1, serializes, emits event
  - `award_badge` — checks if lessons_completed >= 3/10/25, updates badges
  - `get_progress` — returns current lessons/badges (read-only)

#### 3. AI Services
- **ElevenLabs**: Creator plan (available to all hackathon participants)
  - Input: lesson text + code snippet
  - Output: MP3 audio file (2-5 seconds)
  - Use: "Listen to this Rust problem aloud" button
- **NoahAI**: Hackathon participant credits
  - Input: "Generate a hint for this Rust code exercise"
  - Output: Natural language hint (50-100 tokens)
- **Liquid Inference (Architect)**: $20 per team credits
  - Use: Cheapest model routing for question generation
  - Switch base URL + API key to use competing providers

### Data Flow

#### Lesson Completion Flow:
```
User clicks "Submit Answer"
    ↓
Frontend sends transaction to Rust program: instruction=0 (increment)
    ↓
Rust program deserializes progress_account
    ↓
lessons_completed += 1
    ↓
if lessons_completed == 3: award_badge instruction=1
    ↓
if lessons_completed == 10: award_badge instruction=1
    ↓
if lessons_completed == 25: award_badge instruction=1
    ↓
On-chain state updated
    ↓
Frontend reads new state via RPC
    ↓
UI: "Lesson 1 complete! Progress: 1/5"
    ↓
if lessons_completed == 3: show "Rust Beginner Badge!" + play TTS
```

#### Wallet Connection Flow:
```
User clicks "Connect Wallet"
    ↓
Phantom/extension prompts signature
    ↓
PublicKey sent to frontend
    ↓
Frontend calls: get_progress (instruction=2, read-only)
    ↓
Rust program returns current lessons_completed, badges_earned
    ↓
UI: "Welcome! You have 0 lessons completed"
    ↓
User begins first lesson
```

#### AI TTS Flow:
```
User clicks "Listen Lesson"
    ↓
Frontend collects: lesson_title + code_question
    ↓
Calls ElevenLabs API: voice = "Rachel" or "Dominiq"
    ↓
Returns MP3 audio URL
    ↓
Frontend: <audio controls src={mp3_url} />
    ↓
User listens to lesson being read aloud
```

### Key Decisions & Rationale

| Decision | Rationale |
|----------|-----------|
| **Rust program (not JS)** | Solana native = prize eligibility differentiator; fewer runtime bugs during demo |
| **Simple progress account (32 bytes)** | Minimal on-chain state = faster deployment, less gas, hackathon-feasible |
| **3 badge milestones (3/10/25)** | Clear goals for user; easy to implement; judges understand immediate value |
| **ElevenLabs TTS** | Available to all participants; adds "polish" factor that judges notice; low latency |
| **No real SOL transfers** | Avoids banking regulations, keeps hackathon simple; "SOL earned" display from project treasury |
| **Devnet over mainnet** | No SOL needed to participate; faucet available; mainnet would require real money |
| **Next.js + TS frontend** | Fast UI development; familiar stack; can complete in 3 days; WebGL export built-in |

### Constraints

| Constraint | Detail |
|------------|--------|
| **Time** | 3 active build days (Nov 27-29, 2026) |
| **Solana** | Must have meaningful on-chain state (not just wallet connect) |
| **Budget** | $0 + $20 Liquid Inference + ElevenLabs creator (included) |
| **Team** | Solo or up to 4 members |
| **Open source** | GitHub repo public, MIT/Apache license |
| **Technical** | Rust program ≤ 500 lines; Frontend ≤ 10 components; Demo ≤ 2 minutes |

### Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| **Rust compilation errors** | Use stable Rust version; stick to solana-program crates only; test on Devnet early (Day 1) |
| **Ran out of time** | Scope to: wallet connect + 1 lesson + progress counter + 1 badge = MVP. Everything else is stretch.
| **AI credits exhausted** | $20 Liquid Inference covers ~500 questions; use sparingly; fallback to manual lesson text |
| **Wallet connection bugs** | Test with Phantom sandbox mode first; use devnet faucet wallet addresses |
| **Demo video not ready** | Start recording Day 2 evening; 2-minute script prepared by Day 3 morning |
| **Solana transaction fails** | Use `solana transaction simulate`; have fallback: off-counter progress display |

### Unknowns (To Be Clarified)

- [ ] Which AI service priorities: ElevenLabs TTS vs NoahAI hints vs Liquid Inference question gen?
- [ ] Final color scheme / branding (keep simple: Rust orange + Solana blue)
- [ ] Whether to include leaderboard (adds complexity; may skip for MVP)
- [ ] Exact badge artwork (simple text badges vs custom graphics; skip for hackathon)

### Architecture Summary (One Sentence)
RustDuo combines a minimal Solana on-chain progress tracker with a Next.js lesson frontend and ElevenLabs TTS, all orchestrated by a lean Rust program — designed for 3-day hackathon completion and Solana track prize eligibility.