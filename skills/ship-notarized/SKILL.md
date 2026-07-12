---
name: ship-notarized
description: Build, Developer-ID sign, notarize, and staple a Tauri macOS dmg until Gatekeeper accepts it. Use when shipping any DarkHearts Mac app as a double-clickable dmg.
---

# Ship & Notarized

## Origin

- **Playbook log:** `docs/CASE-STUDY-ship-notarize.md`
- **Mac automation (source of truth):** `~/.claude/skills/ship-notarized/scripts/ship.sh`
- **Doctor:** `~/.claude/skills/ship-notarized/scripts/doctor.sh`
- **First verified run:** Vacuum v0.5.2, 2026-06-29
- **Fleet runner:** Drydock (`com.darkhearts.drydock`)

## Focus

Tauri build → Developer-ID codesign → notarytool (Keychain profile `darkhearts-notary`) → staple → `spctl` gate

## Guardrails

- Credentials live only in the Keychain profile — never in Avidas or this repo.
- Avidas Pipeline Notarize/Ship stages only *inspect*; real notarize is Drydock / this skill.
- Honest gate: `spctl -a -t open --context context:primary-signature -v "$DMG"` → `accepted`.

## Steps

See the case study. In Avidas: **Playbooks → Ship & Notarize**.
