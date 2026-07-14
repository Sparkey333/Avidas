---
name: reconstruct-product-brief
description: Rebuild a product's original purpose and mission from repo artifacts when chat history or the original prompt is missing. Use for imported apps, orphaned cloud agents, or mission-altitude rewrites.
---

# Reconstruct Product Brief

## Origin

- Minted from Avidas agent `bc-38d8039c…` (“Avidas repo purpose improvements”), turn 0:
  recovered intent from README, `tauri.conf.json`, commits, case studies, and in-app copy when Cursor history lacked the original prompt.

## Focus

Artifact archaeology → mission statement → README/UI altitude alignment

## Procedure

1. Read README, package/app metadata, design tokens, case studies, playbooks.
2. Diff early commits vs current copy for drift.
3. Optionally run `cursor-cloud-archaeology` for prior agent goals.
4. Write or update `MISSION.md` (or equivalent) with altitude rules (what this app does / does *not* do).
5. Propagate into README + in-app nav/copy only after the brief is clear.

## Pair with

- `darkhearts-mission-altitude` when the fleet Forge vs Drydock split applies.
