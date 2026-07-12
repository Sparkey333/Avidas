---
name: repo-setup
description: Put a project under git and back it up to a private Sparkey333 GitHub repo with a secret-safety scan. Use for every new DarkHearts project (apps and non-apps) before packaging.
---

# Repo Setup

## Origin

- **Playbook log:** `docs/CASE-STUDY-repo-setup.md`
- **Mac automation (when present):** `~/.claude/skills/repo-setup/`
- **First verified run:** Avidas, 2026-06-30
- **Calls observed:** fleet standard — every new project

## Focus

git init → secret scan → commit → `gh repo create --private --push`

## Guardrails

- Private by default. Ask before public / gist / third-party.
- Private GitHub push to the project’s own `Sparkey333/<name>` is pre-authorized.
- No real `.env`, keys, `*.pem`, or ROM/BIOS bytes in emulator projects.

## Steps

See the case study for the full 7-step procedure. In Avidas: **Playbooks → Repo Setup**.
