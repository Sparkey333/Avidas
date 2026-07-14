# Skillmaster

**The keychain for every skill that matters to the DarkHearts fleet.**

Avidas already browses the wider Claude Code Armory. Skillmaster is narrower and
stricter: it is the **Keymaster** for skills — collect them, rank them, prove they
work, mint new ones when an agent (or human) does the same job more than once, and
keep the chain in order.

Part of **Avidas** · Forge altitude · `com.darkhearts.avidas`.

---

## What a "key" is

A **key** is one skill (or skill-shaped playbook) on the keychain:

| Field | Meaning |
|-------|---------|
| `id` | Stable unique id (`dh/…`, `catalog/…`, `cursor/…`) |
| `slug` | Short name used as folder / install id |
| `ring` | Where it lives on the chain (`darkhearts`, `catalog`, `cursor-plugins`, …) |
| `tier` | Gamified power tier (see below) |
| `power` | 0–100 score used for ranking |
| `xp` | Experience from observed uses / agent runs |
| `calls` | How many times we’ve seen it invoked or referenced |
| `origin` | How/where it was made |
| `path` | On-disk or install path |
| `focus` | One-line main focus (the thing it is *for*) |
| `status` | `active` · `reference` · `minted` · `candidate` · `dormant` |

## Power tiers (gamified)

| Tier | Power | Meaning |
|------|------:|---------|
| **Spark** | 0–19 | Seen once, or only catalog-listed |
| **Ember** | 20–39 | Verified + referenced, light use |
| **Flame** | 40–59 | Repeated agent use or solid playbook |
| **Forge** | 60–79 | Fleet-standard, linked to a case study |
| **Masterwork** | 80–94 | Primary DarkHearts automation |
| **Mythic** | 95–100 | Meta / Skillmaster itself |

Score = base from provenance + XP bumps from calls + freshness + confidence.
Skillmaster recalculates when the keychain is refreshed.

## Rings on the chain

1. **`darkhearts`** — skills we own / mint (`skills/` in this repo, or `~/.claude/skills/…` on the Mac).
2. **`catalog`** — skills surfaced by the Armory research engine (`src/data/catalog.json`).
3. **`cursor-plugins`** — Cursor plugin skills discovered in the agent environment cache.
4. **`playbook`** — in-app playbooks that *pair* with a skill (Repo Setup, Ship & Notarize).

Future Masters (Keymaster siblings) may get their own rings. Skills first.

## Minting rule

> If any AI agent, subagent, or similar process does a task **more than once**,
> mint a skill: clear unique name, focused on the tool’s main job, linked from
> the keychain with origin + evidence.

Minted skills live under `skills/<slug>/SKILL.md` in this repo (portable) and may
be mirrored to `~/.claude/skills/<slug>/` on the Mac when ready to automate.

## Local Mac lane (for now)

All refresh / ship / open-DMG actions target Brandon’s Mac:

| Thing | Path |
|-------|------|
| Home | `/Users/ansom` |
| Avidas | `/Users/ansom/Avidas` |
| Desktop (DMGs) | `/Users/ansom/Desktop` |
| Claude skills | `/Users/ansom/.claude/skills` |
| Drydock.app | `/Users/ansom/Drydock/.../Drydock.app` |

### Refresh → build → open DMG

1. **Refresh keychain** (in-app Skillmaster button, or):
   ```bash
   cd /Users/ansom/Avidas && python3 scripts/refresh-keychain.py
   ```
2. **Build / notarize** on this Mac (`npm run build` or `ship-notarized`).
3. **Open the new DMG** (in-app **Open latest DMG on Desktop**, or Pipeline → Ship).

Every DarkHearts key in the keychain includes **Steps** and **Sites & docs** URLs
rendered in the Skillmaster HTML view.

## Source of truth files

| Path | Role |
|------|------|
| `src/data/keychain-darkhearts.json` | DarkHearts + playbook keys (steps, links, Mac paths) |
| `src/data/keychain.json` | Living keychain (refresh regenerates linked rings) |
| `skills/*/SKILL.md` | Minted / owned skill bodies |
| `docs/CASE-STUDY-*.md` | Human-readable playbook logs |
| `src/data/catalog.json` | Broader Armory research catalog |
| `scripts/refresh-keychain.py` | Rebuild catalog + cursor-plugins rings |

## In-app

Open Avidas → **Skillmaster**. Filter by ring / tier, inspect provenance, copy
paths, mark keys as inspected. Local checkmarks persist; the registry file is
the shared truth.
