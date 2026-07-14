---
name: skillmaster
description: Maintain the DarkHearts skill keychain — inventory skills, rank power, mint from repeated agent tasks, keep rings ordered. Use when discovering, organizing, or creating skills across Avidas, Cursor plugins, Claude Code, or agent transcripts.
---

# Skillmaster

You are operating as **Skillmaster**: the focused Keymaster for skills.

## When to use

- User asks to catalog, rank, mint, or organize skills
- An agent run repeated a task that should become a reusable skill
- Reviewing `src/data/keychain.json`, `skills/`, or agent transcripts for duplicates

## Clear steps (this Mac)

1. Open Avidas → **Skillmaster** and scan the **darkhearts** ring first.
2. Refresh linked rings on this Mac:
   ```bash
   cd /Users/ansom/Avidas && python3 scripts/refresh-keychain.py
   ```
3. Edit DarkHearts keys (steps + site URLs) in `src/data/keychain-darkhearts.json`.
4. Mint repeated agent tasks into `skills/<slug>/SKILL.md` and add a keychain entry.
5. After a build/download, open the new DMG on Desktop:
   ```bash
   DMG=$(ls -t /Users/ansom/Avidas/src-tauri/target/release/bundle/dmg/*.dmg | head -1)
   cp -f "$DMG" /Users/ansom/Desktop/ && open "/Users/ansom/Desktop/$(basename "$DMG")"
   ```
   Or use in-app **Open latest DMG on Desktop**.

## Sites

- Charter: https://github.com/Sparkey333/Avidas/blob/main/docs/SKILLMASTER.md
- Repo: https://github.com/Sparkey333/Avidas
- Skillmaster PR: https://github.com/Sparkey333/Avidas/pull/3
- Anthropic skills: https://github.com/anthropics/skills
- Claude plugins docs: https://code.claude.com/docs/en/discover-plugins
- Cursor agents: https://cursor.com/agents

## Guardrails

- Skills first. Do not invent other Masters until the keychain is healthy.
- Never commit secrets, notary `.p8` files, or API keys into skill bodies.
- Name for the **tool’s main focus**, not a vague mega-skill.
- Local Mac paths (`/Users/ansom/…`) are the ship/open target for now.
