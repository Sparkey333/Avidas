---
name: darkhearts-mission-altitude
description: Keep DarkHearts app copy and docs at the correct fleet altitude — Avidas/Forge for power-ups vs Drydock for notarize/ship/sell. Use when rewriting README, MISSION, Pipeline/Handoff, or playbook connectors.
---

# DarkHearts Mission Altitude

## Origin

- Minted from Avidas refine agent `bc-38d8039c…`: enforced Forge (Avidas) vs Drydock altitude across README, playbooks, Pipeline hand-off, and UI.

## Focus

One app, one altitude — no stealing Drydock’s ship/sell job into Avidas

## Rules of thumb

| Altitude | App | Owns |
|----------|-----|------|
| Forge / power-ups | **Avidas** | Armory, Key Vault, Studio, Research, Skillmaster, developer Pipeline inspect |
| Ship & sell | **Drydock** | Real notarize, landing, storefront, revenue |
| Example ship subject | **Vacuum** | Case-study app that went through ship-notarized |

## Procedure

1. State what the app does and explicitly what it hands off.
2. Pipeline Notarize/Ship in Avidas = inspect / copy only — never store Apple creds.
3. Point playbooks at `~/.claude/skills/…` and Drydock connector paths.
4. Prefer configurable project roots over hardcoded `/Users/…` paths when editing native code.
