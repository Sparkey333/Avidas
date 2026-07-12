---
name: sibling-fleet-locator
description: Find and hand off to sibling DarkHearts apps (Drydock, Vacuum, etc.) via filesystem search, GitHub repo list, and known connector paths. Use when an agent is asked to open or boot another fleet app.
---

# Sibling Fleet Locator

## Origin

- Minted from Avidas setup agent follow-ups searching for Drydock on the VM / GitHub (`gh repo list`, filesystem `find`); connector path documented in Playbooks.

## Focus

Locate sibling apps honestly — report missing/private remotes instead of inventing them

## Procedure

1. Check in-app connectors (Playbooks Drydock button / `os_open`).
2. Search local filesystem for `*.app` / project folders matching fleet names.
3. `gh repo list Sparkey333 --limit 100` for private remotes.
4. If absent on the current machine (common on Linux cloud VMs), document the Mac path and refuse fake launches.
5. Known connectors (Mac): `/Users/ansom/Drydock/.../Drydock.app` (configurable; do not hardcode new ones without resolve_paths).

## Pair with

- `darkhearts-mission-altitude` for correct hand-off language
- `ship-notarized` when the sibling is the ship lane
