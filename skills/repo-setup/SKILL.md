---
name: repo-setup
description: Put a project under git and back it up to a private Sparkey333 GitHub repo with a secret-safety scan. Use for every new DarkHearts project (apps and non-apps) before packaging.
---

# Repo Setup

## Origin

- Playbook: https://github.com/Sparkey333/Avidas/blob/main/docs/CASE-STUDY-repo-setup.md
- Mac automation (when present): `/Users/ansom/.claude/skills/repo-setup/`
- First verified run: Avidas, 2026-06-30

## Focus

git init → secret scan → commit → `gh repo create --private --push`

## Steps (this Mac)

1. Init on main if needed:
   ```bash
   git -C "$APP" rev-parse --git-dir 2>/dev/null || git -C "$APP" init -b main
   ```
2. Stage, then scan EXACTLY what will commit.
3. Commit with co-author trailer.
4. Create PRIVATE repo + push:
   ```bash
   gh repo create "$NAME" --private --source="$APP" --remote=origin --push
   ```
5. Verify: `gh repo view "Sparkey333/$NAME" --json visibility,isPrivate,url`

## Sites

- Case study: https://github.com/Sparkey333/Avidas/blob/main/docs/CASE-STUDY-repo-setup.md
- gh repo create: https://cli.github.com/manual/gh_repo_create
- Sparkey333: https://github.com/Sparkey333
- gh auth login: https://cli.github.com/manual/gh_auth_login

## Guardrails

- Private by default. Ask before public / gist / third-party.
- No real `.env`, keys, `*.pem`, or ROM/BIOS bytes in emulator projects.
