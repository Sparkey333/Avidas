---
name: tauri-linux-cloud-dev
description: Bootstrap a Tauri 2 app on a Cursor Cloud Linux VM — system deps, rustup for edition-2024 lockfiles, DISPLAY=:1 tauri dev, AGENTS.md handoff notes. Use when setting up or proving a Tauri desktop app in cloud agents.
---

# Tauri Linux Cloud Dev

## Origin

- Minted from Avidas setup agent `bc-25132250…` (“Development environment setup”):
  apt WebKitGTK deps → rustup upgrade (1.83→1.97 for edition-2024) → `DISPLAY=:1 npm run dev` → Pipeline/Key Vault proof → `AGENTS.md`.

## Focus

Linux Tauri bootstrap + durable cloud agent notes (not macOS notarize)

## Procedure

1. Install WebKitGTK / Tauri Linux build deps via apt.
2. Ensure Rust toolchain meets `Cargo.lock` edition requirements (`rustup update stable`).
3. `npm install` then `npm run dev` / `tauri dev` with `DISPLAY=:1` on XFCE VMs.
4. Prove native IPC (e.g. Pipeline setup stage writing `.git`, Key Vault BYOK).
5. Write `AGENTS.md` caveats: Linux vs macOS stages, no fake notarization on Linux.
6. Keep `setup_vm_environment` install/update commands minimal (`npm install`); bake system/Rust into the snapshot when possible.

## Explicit non-goals

- Do not claim notarize/ship succeeded on Linux.
- Hand macOS ship lane to `ship-notarized` / Drydock.
