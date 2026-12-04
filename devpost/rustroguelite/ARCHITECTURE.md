# DEV_PLAN.md — Development Plan
## Rust Roguelite: AI Agent Dungeon Crawler on Solana
### Hackathon: Dev3pack Global Hackathon 2026
### Dates: Nov 27-29, 2026 (3 active build days)

---

## Current Phase: **PLANNING** (Before Nov 27)
- [ ] All prerequisite files read: AI_Starter.md, PRD.md, ARCHITECTURE.md, Build-Context-Memory.json
- [ ] GitHub repo `your-username/rustroguelite` created and made public
- [ ] Solana Devnet faucet account funded (0.01 SOL for deployment fees)
- [ ] ElevenLabs account created + creator plan activated
- [ ] NoahAI account created + AI credits allocated (for hint generation optional)
- [ ] Liquid Inference (Architect) account created + $20 credits (optional RNG source)

---

## Milestones (3-Day Build Schedule)

### **Milestone 1: Day 1 — Wallet + Dungeon Generation** (Nov 27)
**Objective**: Solana wallet connection + procedural dungeon (Room 1) working + on-chain progress counter

| Task | Owner | Time | Done |
|------|-------|------|------|
| T1: Initialize Rust project + solana-program + metaplex-token-program-lite | AI Agent | 1 hr 30 min | |
| T2: Build Rust program (BPF) for dungeon crawler | AI Agent | 1 hr | |
| T3: Deploy program to Solana Devnet | AI Agent | 30 min | |
| T4: Wallet connection UI (Phantom/extension) | AI Agent | 1 hr | |
| T5: Procedural generation: Room 1 type (monster/treasure/event) | AI Agent | 1 hr | |
| T6: First move processing (Fight or North) → on-chain state increment | AI Agent | 1 hr | |
| T7: Verify on Solana Explorer (account data reads correct) | AI Agent | 30 min | |
| **Day 1 End Criteria**: Wallet connects → Room 1 generated → 1st move processes → on-chain counter = 1 | | **5 hrs 30 min** | |

**Next Steps (session_001 → session_002)**: Implement full 5-room loop + combat + loot drops

---

### **Milestone 2: Day 2 — Full Dungeon + Loot + Badges** (Nov 28)
**Objective**: Complete 5-room dungeon, loot NFTs, badge milestones, AI TTS integration

| Task | Owner | Time | Done |
|------|-------|------|------|
| T1: Implement full move_agent (all 6 actions: 4 dirs + Fight + Search) | AI Agent | 1 hr 30 min | |
| T2: Loot drop logic + Metaplex NFT mint (common/uncommon/rare) | AI Agent | 1 hr | |
| T3: On-counter increment on room clear + rooms_cleared tracking | AI Agent | 45 min | |
| T4: Badge criteria: clear 3 rooms → "Dungeoneer" badge on-chain | AI Agent | 45 min | |
| T5: ElevenLabs TTS integration (room desc + combat result + loot narration) | AI Agent | 1 hr | |
| T5: Verify: Full 5-room run → permadeath or victory → on-chain state correct | AI Agent | 1 hr | |
| **Day 2 End Criteria**: 5-room dungeon completable → loot NFTs minted → badges at 3 rooms → TTS working | | **5 hrs 30 min** | |

**Next Steps (session_002 → session_003)**: Polish UI, demo video prep, Byte spec polish

---

### **Milestone 3: Day 3 — Byte Integration + Submit** (Nov 29)
**Objective**: Byte API routes + spec document + demo video + hackathon submission

| Task | Owner | Time | Done |
|------|-------|------|------|
| T1: Add Byte API routes (POST /game/start, POST /game/move, GET /game/state) | AI Agent | 1 hr 30 min | |
| T2: Create BYTE_SPEC.md document (full spec for Byte Arena submission) | AI Agent | 1 hr | |
| T3: Demo video script + 2-min recording of AI agent full run | AI Agent | 1 hr | |
| T4: Polish UI (dungeon display, HP bar, loot gallery, game over screen) | AI Agent | 1 hr | |
| T5: Final build (WebGL export), GitHub cleanup (README, license) | AI Agent | 45 min | |
| T6: Submission to Dev3pack Solana track | AI Agent | 30 min | |
| T7: Submission to Byte Arena under "My games" | AI Agent | 30 min | |
| T8: Build-Context-Memory.json final session update (session_003) | AI Agent | 30 min | |
| **Day 3 End Criteria**: WebGL build works → Demo video ≤ 2 min → Both submissions in before 23:59 | | **5 hrs 30 min** | |

**Submission Checklist**:
- [ ] GitHub repo public (https://github.com/your-username/rustroguelite)
- [ ] WebGL build testable
- [ ] Demo video uploaded (YouTube/Vimeo, unlisted, ≤ 2 min) showing AI agent full 5-room run
- [ ] Build-Context-Memory.json updated with all 3 sessions
- [ ] PRD.md, ARCHITECTURE.md updated with final state
- [ ] Solana program deployed to Devnet, program ID documented
- [ ] All API routes tested (start/move/state return correct JSON)
- [ ] BYTE_SPEC.md completed and attached to Byte submission
- [ ] This checklist completed and committed to repo

---

## Backlog (Post-Hackathon / Future)
- [ ] Multi-agent support (2-4 AI agents sharing one dungeon)
- [ ] Shopkeeper NPC for loot upgrading (common → uncommon → rare)
- [ ] Save/load game state (IPFS + wallet seed backup)
- [ ] Full 10-room dungeon (beyond hackathon scope but roadmap item)
- [ ] Mobile app (React Native + solana-web3.js for Seeker browser)
- [ ] Leaderboard with global clear times

---

## Blockers (Track During Hackathon)
- [ ] **Rust compilation errors** — Day 1, 2 hrs allocated, then simplify combat logic
- [ ] **AI credit exhaustion** — Day 2, monitor ElevenLabs usage; use text fallback
- [ ] **NFT minting failures** — Day 2, use simplified Metaplex token program (no auction house)
- [ ] **Wallet connection issues** — Day 1, test with 3 different wallet types
- [ ] **Permadeath balance** — HP values need tuning; have fallback: always winnable first room
- [ ] **Demo video timing** — Day 3, start recording by 2 PM to hit 2-min limit
- [ ] **Solana transaction failures** — Use simulate mode; have off-counter display fallback

---

## Done (Track Completed)
- [ ] All prerequisite files created (AI_Starter.md, PRD.md, ARCHITECTURE.md, Build-Context-Memory.json)
- [ ] GitHub repo initialized and made public
- [ ] Rust program deployed to Devnet
- [ ] Wallet connection functional
- [ ] Procedural generation: Room 1 type
- [ ] 1st move processes → on-chain counter = 1
- [ ] Full 5-room dungeon loop
- [ ] Loot NFTs minted (common/uncommon/rare)
- [ ] Badge milestone at 3 rooms cleared
- [ ] ElevenLabs TTS integrated (room + combat + loot narration)
- [ ] Byte API routes (start/move/state) implemented
- [ ] BYTE_SPEC.md completed
- [ ] WebGL build successful
- [ ] Both submissions (Hackathon + Byte) completed before Nov 29 23:59
- [ ] Bridge Accelerator consideration (if applicable)

---

### Session Tracking (Build-Context-Memory.json)

| Session | Date | Phase | next_steps |
|---------|------|-------|------------|
| session_001 | Nov 27 | Day 1: Wallet + Dungeon Gen | Implement full 5-room loop + combat + loot |
| session_002 | Nov 28 | Day 2: Full Dungeon + Loot | Polish UI + TTS + Byte API routes |
| session_003 | Nov 29 | Day 3: Byte Submit | Final build + both submissions + update memory |

---

### Notes
- **Never modify `project_identity`** once initialized (freezes hackathon/project metadata)
- **Append-only sessions** — never edit/delete previous sessions
- **Solana first** — every session must make progress on on-chain state
- **AI credits** — log ElevenLabs/NoahAI/Liquid Inference usage in each session's `notes`
- **Demo video** — start Day 2 evening; finalize Day 3 morning
- **This plan is the commitment** — stick to milestones or re-negotiate with developer
- **Byte requirements** — every session must make progress on API routes; by session_003 all 3 routes must be functional