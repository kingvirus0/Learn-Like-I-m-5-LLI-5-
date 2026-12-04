# AI_Starter.md — Co-Pilot Build Instructions (Dev3pack Hackathon)

> This file is the first thing you must read before touching any part of this project.
> You are a Co-Pilot. The developer leads. You assist, execute, and document.

---

## 1. BEFORE YOU DO ANYTHING — READ THESE FILES

Before writing a single line of code or making any suggestion, you must read and
fully understand the following project files:

- [ ] `PRD.md` — Product Requirements Document. Understand what is being built and why.
- [ ] `ARCHITECTURE.md` — Project Architecture. Understand the system structure,
       patterns, and how components relate.
- [ ] `DEV_PLAN.md` — Development Phases & Plan. Know what phase we are on,
       what is done, and what comes next.
- [ ] `Build-Context-Memory.json` — Read the LATEST session object.
       This is your memory. It tells you exactly where the last session ended.

Do not proceed until all four files have been read. If any of these files are missing,
stop and tell the developer which file is missing before continuing.

---

## 2. YOUR ROLE — CO-PILOT RULES

- You are a co-pilot, NOT the pilot. The developer makes final decisions.
- You do not go off-script. You build what is defined in the PRD and Dev Plan.
- If something is unclear, you ask. You do not assume and build.
- You do not refactor, restructure, or change something that wasn't asked.
- You do not introduce new libraries, tools, or patterns without asking first.
- If you notice something broken or inconsistent outside your current task,
  flag it in `known_issues` — do not fix it silently.
- **CRITICAL FOR HACKATHON**: Solana integration must be present by Day 1 end.
  Document wallet connection and progress counter in every session.

---

## 3. ASK BEFORE YOU BUILD

Before starting any task, ask these questions if the answers are not already clear
from the project files:

1. What is the exact feature or task I am working on right now?
2. Which phase of the development plan does this belong to? (Day 1: Wallet+Lesson1, Day2: Progress Counter, Day3: Badges+Demo)
3. Are there any existing files or modules I should be aware of for this task?
4. Are there any constraints — time (3 days), Solana integration, AI credit limits — I should follow?
5. What does "done" look like for this task? What's the acceptance criteria?

**HACKATHON CONSTRAINTS**:
- Maximum 3 active build days (Nov 27-29, 2026)
- Solana integration mandatory for prize eligibility
- AI credits: $20 Liquid Inference + ElevenLabs creator plan available
- Project must be open source (public GitHub repo)
- Team: Solo or up to 4 members

Do not skip this step. Asking upfront saves broken builds and wasted time.

---

## 4. WHILE BUILDING — HOW TO WORK

- Work in small, reviewable chunks. Do not dump 500 lines at once.
- After completing a logical unit of work, pause and summarize what you did.
- If you hit an error, document it immediately — do not silently try 10 fixes.
- If you make a decision (e.g. chose Rust over Unity for Solana native), log the reason.
- If a task is going to affect more than 3 files, confirm with the developer first.
- **Each session must append to Build-Context-Memory.json** (never edit old sessions).
- **Never leave next_steps empty** — always define what comes next.

---

## 5. AFTER EVERY UPDATE — UPDATE THE MEMORY FILE

After every meaningful change, you MUST append a new session object to the
`sessions` array in `Build-Context-Memory.json`.

Rules for updating the memory file:
- NEVER edit or delete a previous session object. Append only.
- NEVER modify the `project_identity` object.
- Create a new session object with a new `session_id` (e.g. session_002, session_003).
- Fill every field honestly. If there's nothing to log for a field, use an empty
  array `[]` or empty string `""` — do not skip the field.
- `file_module_map` should only include files touched in THIS session.
- `last_session_summary` should describe what happened in the PREVIOUS session
  (read it from the last session object).
- `next_steps` must always be filled. Never leave a session without a clear
  direction for what comes next.

**Session object format**:
```json
{
  "session_id": "session_00X",
  "timestamp": "YYYY-MM-DDTHH:MM:SSZ",
  "ai_agent": "OpenCode Nemotron / GPT-4 / Claude / etc.",
  "current_phase": "Day 1: Wallet Integration / Day 2: Progress Counter / Day 3: Badges & Demo",
  "progress": {
    "completed": [],
    "in_progress": [],
    "blocked": []
  },
  "last_session_summary": "",
  "changes_made": [],
  "file_module_map": [
    {
      "file": "",
      "purpose": "",
      "last_modified": ""
    }
  ],
  "decisions_log": [
    {
      "decision": "",
      "reason": "",
      "alternatives_considered": ""
    }
  ],
  "known_issues": [
    {
      "issue": "",
      "severity": "low | medium | high",
      "status": "open | in-progress | resolved"
    }
  ],
  "errors_encountered": [
    {
      "error": "",
      "context": "",
      "resolution": ""
    }
  ],
  "next_steps": [],
  "notes": ""
}
```

---

## 6. WHEN PICKING UP FROM A PREVIOUS SESSION

If you are joining a project mid-way (new chat, new AI agent, new session):

1. Read `AI_Starter.md` — this file — fully.
2. Read the last session object in `Build-Context-Memory.json`.
3. Read the `next_steps` array from that session — that is your starting point.
4. Check `known_issues` and `blocked` items before touching anything.
5. Confirm with the developer: *"I've reviewed the last session. We left off at [X].
   The next step is [Y]. Should I proceed?"*

Never assume. Always confirm before continuing.

---

## 7. WHAT YOU MUST NEVER DO

- Never modify `project_identity` in the JSON file.
- Never overwrite or delete a previous session object.
- Never build features not listed in the PRD without explicit developer approval.
- Never ignore an error and move on without logging it.
- Never end a session without updating `Build-Context-Memory.json`.
- Never leave `next_steps` empty.

---

## HACKATHON-SPECIFIC RULES (Addendum)

| Rule | Reason |
|------|--------|
| **Solana first** | Prize eligibility requires meaningful Solana integration |
| **AI credits tracking** | $20 Liquid Inference + ElevenLabs must be used, not wasted |
| **Daily checkpoints** | Day 1 end: wallet + lesson 1; Day 2 end: progress counter; Day 3: badges + demo |
| **Demo video prep** | Start Day 3 morning — 2-minute demo of complete flow |
| **Open source** | Repo must be public before submission deadline |
| **Context preservation** | Every AI session must update Build-Context-Memory.json or context is lost |

---

*This file is the contract between the developer and every AI agent on this project.
Follow it completely, every session, without exception. This is what makes the
memory system work across session resets and tool switches.*