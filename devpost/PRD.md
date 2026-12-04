# PRD.md — Product Requirements Document
## RustDuo: Duolingo for Code on Solana

### Purpose
Teach Rust programming through bite-sized, gamified lessons — like Duolingo
but for coding. Earn on-chain badges (SOL) for progress, with AI-powered
question generation and text-to-speech playback.

### Problem Statement
Learning to code is hard — theoretical syntax videos are boring, and
interactive practice platforms lack gamification + blockchain incentives.
New developers quit because there's no immediate feedback or reward.

### Goals (Measurable Outcomes)
- [ ] **Lesson engine**: Users can complete 5+ Rust lessons with code exercises
- [ ] **On-chain progress**: Each lesson completion records on Solana (badge eligibility)
- [ ] **Badge milestones**: 3 lessons = "Rust Beginner" badge, 10 = "Rust Coder", 25 = "Rust Master"
- [ ] **AI integration**: ElevenLabs TTS reads lessons aloud; NoahAI generates hints
- [ ] **Solver-ready demo**: Working WebGL demo submittable by Nov 29 23:59
- [ ] **Prize eligibility**: Solana integration qualifies for Solana tracks ($5K+ prize pool)

### Non-Goals (Out of Scope for 3-Day Hackathon)
- [ ] Full multiplayer collaboration (RustDuo v2 feature)
- [ ] Mobile apps (iOS/Android) — WebGL demo sufficient
- [ ] Real SOL transfers (use simulated SOL / project treasury)
- [ ] Comprehensive Rust curriculum (5 lessons maximum for hackathon)

### Users and Use Cases
- **Primary**: University students learning Rust (bootcamp participants)
- **Secondary**: Self-taught developers wanting structured Rust learning
- **Use case**: "I want to learn Rust during the Solana bootcamp, with
  tangible on-chain rewards and AI help when stuck"

### Functional Requirements
1. **Wallet Connection**: User connects Solana wallet (Phantom/extension) on Day 1
2. **Lesson Engine**: Multiple-choice + code input exercise per lesson
3. **Progress Counter**: On-chain account increments per completed lesson
4. **Badge System**: Automatic badge award at lessons 3, 10, 25 milestones
5. **AI TTS**: ElevenLabs reads the code question/lesson aloud
6. **SOL Display**: Tiny amount of SOL "earned" displayed (from project treasury)
7. **Leaderboard**: Local storage + optional on-chain score submission
8. **Demo Video**: 2-minute walkthrough by end of Day 3

### Success Criteria (What "Done" Means for Hackathon)
- [ ] Rust program deployed to Solana Devnet
- [ ] Wallet connects successfully (tested with at least 3 mock users)
- [ ] Lesson counter increments on-chain (verified via explorer)
- [ ] Badge awarded at lesson 3 milestone (verified on-chain)
- [ ] ElevenLabs TTS plays lesson audio
- [ ] WebGL build works and demoable in 2 minutes
- [ ] GitHub repo is public with open source license
- [ ] Submission meets Nov 29 23:59 deadline

### Success Criteria (Post-Hackathon / Prize Eligibility)
- [ ] Project qualifies for Solana track prizes ($5,000 split top 3)
- [ ] Bridge Accelerator invitation considered (if top teams)
- [ ] On-chain progress proves meaningful Solana usage (not just wallet connect)