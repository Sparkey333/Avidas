---
name: ship-notarized
description: Build, Developer-ID sign, notarize, and staple a Tauri macOS dmg until Gatekeeper accepts it. Use when shipping any DarkHearts Mac app as a double-clickable dmg. Always targets this local Mac for now.
---

# Ship & Notarized

## Origin

- Playbook: https://github.com/Sparkey333/Avidas/blob/main/docs/CASE-STUDY-ship-notarize.md
- Mac automation: `/Users/ansom/.claude/skills/ship-notarized/scripts/ship.sh`
- Doctor: `/Users/ansom/.claude/skills/ship-notarized/scripts/doctor.sh`
- Fleet runner: Drydock on this Mac

## Focus

Tauri build → Developer-ID codesign → notarytool (`darkhearts-notary`) → staple → open DMG on Desktop

## Steps (this Mac)

1. Preflight:
   ```bash
   /Users/ansom/.claude/skills/ship-notarized/scripts/doctor.sh
   ```
2. Ship:
   ```bash
   /Users/ansom/.claude/skills/ship-notarized/scripts/ship.sh /Users/ansom/Avidas
   ```
3. Copy newest DMG to Desktop and open it (also: Avidas → Skillmaster → **Open latest DMG**):
   ```bash
   DMG=$(ls -t /Users/ansom/Avidas/src-tauri/target/release/bundle/dmg/*.dmg | head -1)
   cp -f "$DMG" /Users/ansom/Desktop/ && open "/Users/ansom/Desktop/$(basename "$DMG")"
   ```
4. Verify Gatekeeper accepts the Desktop copy.

## Sites

- Case study: https://github.com/Sparkey333/Avidas/blob/main/docs/CASE-STUDY-ship-notarize.md
- Apple notarizing: https://developer.apple.com/documentation/security/notarizing_macos_software_before_distribution
- Tauri macOS bundle: https://v2.tauri.app/distribute/macos-application-bundle/
- Apple Developer Program: https://developer.apple.com/programs/

## Guardrails

- Credentials only in Keychain profile `darkhearts-notary` — never in Avidas or git.
- Avidas Pipeline Ship = copy + open on this Mac Desktop; real notarize is this skill / Drydock.
