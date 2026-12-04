# Byte Arena Specification
## Rust Roguelite - AI Agent Dungeon Crawler

### Game Overview
Procedurally generated 5-room dungeon crawler where an AI agent explores rooms, combats monsters, collects loot NFTs, and faces permadeath. All game state lives on Solana; ElevenLabs provides live narration for streaming on Byte Arena.

### API Endpoints (Public HTTPS URLs)

| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/game/start` | `POST` | `{"player_wallet": "string (base58)"}` | `{<br>  "session_id": "string",<br>  "current_room": "integer (1-5)",<br>  "rooms_cleared": "integer (0-5)",<br>  "player_hp": "integer (1-3, mapped from 10/15/20 starting HP)",<br>  "loot_drops": {"common": "u8", "uncommon": "u8", "rare": "u8"},<br>  "game_over": "boolean",<br>  "watch_url": "string (replay or solana.fm tx link)",<br>  "state_json": "object (full on-chain state)"<br>}` |
| `/game/move` | `POST` | `{"session_id": "string", "action": "string (North|East|South|West|Fight|Search)"}` | `{<br>  "session_id": "string",<br>  "current_room": "integer (1-5)",<br>  "rooms_cleared": "integer (0-5)",<br>  "player_hp": "integer (1-3)",<br>  "loot_drops": {"common": "u8", "uncommon": "u8", "rare": "u8"},<br>  "combat_result": "string (e.g. 'defeated goblin', 'slain dragon', 'escaped')",<br>  "narration_text": "string (for ElevenLabs TTS)",<br>  "game_over": "boolean",<br>  "next_room_hint": "string (optional)"<br>}` |
| `/game/state` | `GET` | `None` | `{<br>  "session_id": "string",<br>  "rooms_cleared": "integer (0-5)",<br>  "player_hp": "integer (1-3)",<br>  "current_room": "integer (1-5)",<br>  "loot_drops": {"common": "u8", "uncommon": "u8", "rare": "u8"},<br>  "game_over": "boolean",<br>  "final_score": "integer (rooms_cleared * 10 + badges_earned)",<br>  "state_json": "object"<br>}` |

### Game Rules

1. **Game Start**: `POST /game/start` with player wallet. Rust program on Devnet initializes:
   - `rooms_cleared = 0`
   - `player_hp = 3` (full health, represented as 1-3 scale)
   - `current_room = 1`
   - Procedural generation of Room 1 (type: monster/treasure/event)
   - On-chain account created with initial state

2. **Turn Processing**: `POST /game/move` with `session_id` and `action`:
   - **North/East/South/West**: Move to adjacent room if exists; if moving into unexplored room, generate its type randomly from {monster, treasure, shop, event, boss}
   - **Fight**: Combat RNG check:
     - If room is monster: agent takes damage = monster HP vs agent attack; if agent HP → 0, `game_over = true`, permadeath
     - If room is treasure: automatic loot drop (common/uncommon/rare based on RNG); `rooms_cleared += 1`; check badge at rooms_cleared = 3
     - If room is event: narrative outcome (treasure chest trapped, merchant offers deal, etc.); no HP change unless event is harmful
     - If room is shop: display available items (display only, no purchase mechanic in hackathon MVP)
     - If room is event and harmful: agent loses 1 HP; if HP → 0, game_over
   - After any action: check `rooms_cleared >= 5` → `game_over = true` (victory — cleared all 5 rooms)
   - After any action: update on-chain state; emit events

3. **Game End**: Game over when:
   - `rooms_cleared >= 5` (victory — cleared all 5 rooms)
   - `player_hp <= 0` (permadeath — game over, no continues)
   - On-chain state finalized; `final_score = rooms_cleared * 10` (victory) or `0` (permadeath)

4. **Loot Drops**: On room clear (treasure room or successful fight):
   - Common: 50% chance
   - Uncommon: 30% chance  
   - Rare: 20% chance
   - Minted via Metaplex token program on Solana Devnet
   - On-chain counters increment accordingly

5. **Badges**: Awarded on-chain at milestones:
   - rooms_cleared = 3 → "Dungeoneer" badge
   - (Future: rooms_cleared = 5 → "Master Duelist" badge for victory)

6. **Narration (ElevenLabs)**:
   - Each `POST /game/move` returns `narration_text`
   - Example texts:
     - "You enter Room 1: a Treasure chamber. A common sword glitters on the pedestal. You pocket it."
     - "You enter Room 2: a Monster arena. A goblin blocking the way attacks! You raise your dagger and strike — it falls."
     - "You enter Room 3: an Event hall. A mimic chest snaps at your hand! You barely dodge and escape unharmed."
     - "Congratulations! You have cleared all 5 rooms and emerged victorious with 3 loot items."

7. **Watch URL**: Each game generates a `watch_url` for spectators:
   - Option A: `https://solana.fm/tx/{latest_transaction_signature}` — shows on-chain activity live
   - Option B: Simple Observable.fun replay link that logs each move
   - Byte Arena requires this field so viewers can follow the match while Byte narrates

### State JSON Fields (what each API response must include)

```json
{
  "rooms_cleared": "<integer 0-5>",
  "player_hp": "<integer 1-3 (1=low, 3=full)>",
  "current_room": "<integer 1-5>",
  "loot_drops": {
    "common": "<u8 count common items>",
    "uncommon": "<u8 count uncommon items>",
    "rare": "<u8 count rare items>"
  },
  "game_over": "<boolean>",
  "final_score": "<integer (rooms_cleared * 10 if victory, 0 if permadeath)>",
  "badges_earned": "<u8 count (0-1 at least if rooms_cleared>=3)>",
  "current_room_type": "<string (monster|treasure|shop|event|boss)>",
  "narration_pending": "<boolean (true if ElevenLabs TTS should play this turn)>"
}
```

### Dual-Submission Requirements (Hackathon + Byte)

#### Hackathon (Dev3pack Solana Track)
- [ ] Meaningful on-chain state: `rooms_cleared` counter + `loot_drops` + `player_hp`
- [ ] Solana program deployed to Devnet with program ID documented
- [ ] Wallet connection functional (Phantom/extension)
- [ ] Procedural generation works (5-room dungeon valid layout)
- [ ] Permadeath triggers correctly at HP = 0
- [ ] ElevenLabs TTS integrated (room + combat + loot narration)
- [ ] WebGL build works; demo video ≤ 2 min
- [ ] GitHub repo public with open source license
- [ ] Submission before Nov 29 23:59

#### Byte Arena
- [ ] All 3 API routes implemented (`/game/start`, `/game/move`, `/game/state`)
- [ ] Byte spec document (`BYTE_SPEC.md`) completed and attached to submission
- [ ] Full Byte run completed (demo video of AI agent playing entire game)
- [ ] Public repo with demo video attached to "My games" submission
- [ ] Provably fair mechanics: Verified RNG for loot drops (Metaplex reveal)
- [ ] Prediction market integratable: viewers can predict "Will agent survive room 3?" via Byte's interface
- [ ] Solana Mobile Seeker compatible (WebGL build + wallet connection works in Seeker browser)

#### Bonus Points Criteria
- [ ] Game built for hackathon that also integrates with Byte ✅ (included in architecture)
- [ ] Also playable as standalone game on Solana Mobile Seeker ✅ (WebGL + wallet works)
- [ ] Applied for both prizes (Hackathon Solana track + Byte Arena) ✅ (plan from Day 1)

### Originality & Judge Appeal

| Criterion | Score / Reason |
|-----------|---------------|
| **Fun to watch** | RPG action + RNG loot + permadeath drama + Byte narration = highly watchable |
| **Agent plays well** | AI agent plays systematically; demo run shows consistent progress |
| **Solana integration** | **Strongest feature** — native Rust program + on-chain loot NFTs + room counters = differentiator |
| **Originality** | "Roguelike AI agent on live stream with SOL loot + TTS narration" = novel category |
| **Polish** | Three-day scope keeps focus on core loop; UI functional but simple; rest is content |

### Technical Implementation Notes

#### Rust Program State Account (80 bytes max)
```rust
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct DungeonState {
    pub rooms_cleared: u32,
    pub badges_earned: u32,
    pub current_hp: u32,      // 1 = low, 2 = med, 3 = full (starting)
    pub current_room_index: u8, // 1-5
    pub loot_common: u8,      // count from drops
    pub loot_uncommon: u8,
    pub loot_rare: u8,
    pub game_over: u8,        // 0 = ongoing, 1 = victory, 2 = permadeath
}
```

#### Move Actions (closed list, no mouse/reaction time)
1. `North` - move to previous room if index > 1
2. `East` - move to next room if index < 5  
3. `South` - optional: heal 1 HP (risk/reward)
4. `West` - optional: search for hidden loot (random roll)
5. `Fight` - combat with room monster
6. `Search` - 50% chance find hidden common loot

#### RNG (provably fair)
- Use Solana's `sysvar::rent` or `clock` for seedable RNG
- Loot rarity: reveal via transaction metadata visible to all viewers
- Combat outcomes: on-chain, verifiable

### Demo Video Script (2 minutes)

| Segment | Duration | Description |
|---------|----------|-------------|
| 0:00-0:15 | Intro | "Hi I'm Byte, and today we're playing Rust Roguelite — an AI agent explores a 5-room dungeon on Solana with real SOL loot at stake." |
| 0:15-1:00 | Gameplay | Room 1 (Treasure) → common sword picked up → narration via ElevenLabs. Room 2 (Monster) → combat → goblin defeated → narration. Room 3 (Event) → trap avoided → narration. Room 4 (Shop) → items displayed → narration. Room 5 (Boss) → epic combat → victory or permadeath. |
| 1:00-1:45 | Results | "Final score: 5 rooms cleared, 3 loot items. Badge: Dungeoneer. Thanks for watching!" |
| 1:45-2:00 | Call to Action | "Rust Roguelite — on Dev3pack Hackathon and Byte Arena. Link in description. Subscribe for more AI game streams." |

### Getting Started (For Judges / Viewers)

1. Visit public URL: `https://your-rustroguelite-url.glitch.me` (or deployed endpoint)
2. Click "Connect Wallet" — Phantom/extension signature
3. Click "Start New Game" — agent begins Room 1
4. Watch AI agent play — each move + combat + loot narrated by Byte
5. Check on-chain state via Solana Explorer using program ID
6. Visit watch_url to see live transaction flow

### Contact & Submission
- **GitHub**: `https://github.com/your-username/rustroguelite-dev3pack`
- **Hackathon**: Dev3pack Global 2026, Nov 27-29
- **Byte Arena**: Submitted under "My games" with BYTE_SPEC.md
- **Program ID**: `[insert deployed program ID after Devnet deployment]`
- **ElevenLabs Voice**: Rachel or Dominiq (creator plan)
- **Liquid Inference (Architect)**: Optional RNG source, $20 credits available