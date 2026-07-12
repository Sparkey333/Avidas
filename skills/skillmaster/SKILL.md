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

## Procedure

1. **Scan rings** — read `src/data/keychain.json`; verify every `darkhearts` key has a `skills/<slug>/SKILL.md` (or a documented `~/.claude/skills/` path).
2. **Archaeology** — list cloud agents / local logs / temp transcripts; note any task done **more than once**.
3. **Mint** — for each repeated pattern, create `skills/<slug>/SKILL.md` with clear unique focus; add a keychain entry (`ring: darkhearts`, `status: minted`, origin + evidence).
4. **Rank** — recompute `power` / `tier` / `xp` / `calls` per `docs/SKILLMASTER.md`.
5. **Refresh links** — run `scripts/refresh-keychain.py` to resync `catalog` and `cursor-plugins` rings without wiping DarkHearts keys.
6. **Keep order** — no duplicate slugs across rings; prefer `darkhearts` over catalog mirrors for fleet standards.

## Guardrails

- Skills first. Do not invent other Masters until the keychain is healthy.
- Never commit secrets, notary `.p8` files, or API keys into skill bodies.
- Name for the **tool’s main focus**, not a vague mega-skill.
- Avidas Armory stays the wide discovery surface; Skillmaster is the curated chain.
