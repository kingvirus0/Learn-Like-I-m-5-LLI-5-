# PRD.md — Product Requirements Document
## Rust Roguelite: AI Agent Dungeon Crawler on Solana

### Purpose
Procedurally generated dungeon crawler where an AI agent explores rooms, combats monsters, collects loot NFTs, and faces permadeath — with onchain progress tracking and ElevenLabs narration for live streaming.

### Problem Statement
AI-assisted game builds often lack clear endpoints and meaningful onchain state. Existing roguelikes are complex to build from scratch in 3 days. We need a focused, playable loop that demonstrates Solana integration while being fun to watch on Byte Arena.

### Goals (Measurable Outcomes)
- [ ] **Procedural dungeon**: 5+ room types (monster, treasure, shop, event, boss) generated per game
- [ ] **Onchain progress**: Each room cleared records on Solana (badges, NFT drops, counter)
- [ ] **Permadeath**: Game ends on first death; state visible on-chain for analysis
- [ ] **Loot NFTs**: 3 rarity levels (common/uncommon/rare) minted via Metaplex on room clear
- [ ] **AI narration**: ElevenLabs reads each room description + combat outcome aloud
- [ ] **Byte Arena eligibility**: Discrete moves, state JSON, one API call starts/ends game
- [ ] **Prize eligibility**: Solana track + Byte Arena dual submission

### Non-Goals (Out of Scope for 3-Day Hackathon)
- [ ] Multiplayer (keep single-agent for MVP)
- [ ] Complex RPG stats (HP/attack scaled to 3 values only)
- [ ] Mobile app (WebGL demo sufficient)
- [ ] Full soundtrack (SFX only via ElevenLabs if time permits)

### Users and Use Cases
- **Primary**: Byte Arena viewers + Solana hackathon participants
- **Secondary**: Roguelike fans who want quick 5-10 minute runs
- **Use case**: "I want to watch an AI agent play a roguelike on live stream with SOL loot at stake"

### Functional Requirements
1. **Wallet Connection**: User connects Solana wallet (Phantom/extension) on Game Start
2. **Procedural Generation**: On `POST /game/start`, 5-room dungeon generated with random monster/treasure layout
3. **Room Discovery**: Agent calls `POST /game/move` with direction (North/East/South/West) or action (Fight/Run/Search)
4. **Combat System**: Simple RNG-based: agent damage vs monster HP; agent HP (3 values: 10/15/20 based on starting class)
5. **Loot Drops**: On room clear → Metaplex NFT mint (common/uncommon/rare based on RNG); on-chain counter increments
6. **Permadeath**: Agent HP reaches 0 → game_over = true → on-chain final state recorded
7. **AI Narration**: ElevenLabs TTS reads: "You enter the Treasure Room. You found a Common Sword!" etc.
8. **SOL Display**: Tiny amount from project treasury awarded for each room cleared (display only, no real wallet debits)
9. **Full State API**: `GET /game/state` returns complete JSON for spectators

### Success Criteria (Hackathon)
- [ ] Rust program deployed to Solana Devnet
- [ ] Wallet connects successfully (tested with 2 mock users)
- [ ] Procedural dungeon generates 5 rooms with valid layout
- [ ] Agent can move + combat + survive first room
- [ ] Loot NFT minted on room clear (verified via Metaplex explorer)
- [ ] Permadeath triggers correctly at HP = 0
- [ ] ElevenLabs TTS plays room descriptions + combat results
- [ ] WebGL build works; demo video ≤ 2 minutes recorded
- [ ] GitHub repo public with open source license
- [ ] Submission meets Nov 29 23:59 deadline

### Success Criteria (Post-Hackathon / Prize Eligibility)
- [ ] Project qualifies for Solana track prizes ($5,000 split top 3)
- [ ] Project qualifies for Byte Arena (API surface + run completed + spec doc)
- [ ] On-chain state proves meaningful Solana usage (not just wallet connect)
- [ ] Bridge Accelerator invitation considered if top teams
- [ ] "Standalone + Byte-integrated" qualifies for bonus points criterion