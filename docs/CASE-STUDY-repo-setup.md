# Case study & playbook — Repo Setup (git + private GitHub backup)

> **What this is.** A worked, reproducible log of how we put a DarkHearts project
> under version control and backed it up to a **private** GitHub repo — using the real
> **Avidas** run (2026‑06‑30) as the example. Follow this by hand any time, or drive the
> safe local half from Avidas → **Pipeline → Setup** and **Playbooks → Repo Setup**.
>
> Pairs with the `repo-setup` skill (`~/.claude/skills/repo-setup/`). The skill is the
> automation; this doc is the human-readable log + the "do it myself" manual.

---

## When to use it
Every new project — apps **and** non-apps (research corpora, games, docs) — should be
under git and backed up early. This is **independent of and earlier than** app packaging
(that's the `ship-notarized` playbook).

## Guardrails (standing rules — do not relax)
- **Private by default.** Personal / pre-release / esoteric work → never a public repo
  unless Brandon explicitly says "publish."
- **Private-GitHub push is pre-authorized.** Pushing a project to *its own private*
  `Sparkey333/<name>` repo is the standing default — no per-push ask. Still **ask** for
  public repos, gists, releases, or any non-GitHub / third-party destination.
- **Secret-safety precondition** (before the first push): no real `.env`, keys, `*.pem`,
  or credentials get committed. `.env.local.example` (blank template) is safe.
- **Emulator projects:** own-dump only — the scan must also prove **no ROM/BIOS/disc
  bytes** are staged.

## Prerequisites
- `gh` authenticated as **Sparkey333** (`gh auth status` → "Logged in").
- Git identity set. Commit trailer: `Co-Authored-By: Claude …`.

---

## The procedure (7 steps)

```bash
APP=/Users/ansom/<AppFolder>          # the project you're backing up
NAME=<RepoName>                       # the GitHub repo name (usually the folder name)

# 1. Is it already a repo? If not, init on main.
git -C "$APP" rev-parse --git-dir 2>/dev/null || git -C "$APP" init -b main

# 2. Ensure a solid .gitignore (node_modules, src-tauri/target, gen, dist/out,
#    .env*, *.local, key stores, .DS_Store, build artifacts; for emulators also
#    *.gb/gba/nes/iso/state/sav + a vault dir). Most apps already ship one — verify it.

# 3. Ensure a README exists (create one if missing).

# 4. SECRET-SAFETY SCAN — stage, then look at EXACTLY what will be committed.
git -C "$APP" add -A
git -C "$APP" status --short
#   4a. filename scan for secrets / ROM-BIOS
git -C "$APP" ls-files --cached | grep -iE \
  '(^|/)\.env($|\.local$)|secret.*key|credential|\.pem$|id_rsa|config\.json|\.(gb|gbc|gba|sfc|smc|nes|n64|z64|iso|state|sav|key)$|bios' \
  || echo "CLEAN — nothing sensitive staged"
#   4b. content scan for embedded keys in source
grep -rInE 'sk-ant-[A-Za-z0-9_-]{20}|sk-[A-Za-z0-9]{20}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20}|BEGIN (RSA|OPENSSH|EC|PRIVATE) |xox[baprs]-' \
  "$APP/src" 2>/dev/null | grep -v node_modules || echo "no embedded secrets"
#   >>> RESOLVE anything real before continuing. A committed secret must be
#       ROTATED + history-scrubbed, not just deleted.

# 5. Commit (with the co-author trailer).
git -C "$APP" commit -q -m "$NAME v0.1.0 — initial import

Short description of what it is.

Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>"

# 6. Create the PRIVATE repo + push in one shot (adds origin, pushes, tracks main).
gh repo create "$NAME" --private --source="$APP" --remote=origin --push

# 7. Verify it's private and in sync.
gh repo view "Sparkey333/$NAME" --json name,visibility,isPrivate,url
git -C "$APP" status -sb | head -1
```

---

## Worked example — Avidas (2026‑06‑30, verbatim)

**Target:** `/Users/ansom/Avidas` — Tauri 2 app, `com.darkhearts.avidas`, 1.6 GB on disk
(all `target/` + `node_modules`, gitignored). Not under git.

1. **Inspected identity** — `productName: Avidas`, `identifier: com.darkhearts.avidas`,
   v0.1.0. `.gitignore` already excluded `node_modules/`, `src-tauri/target/`, `gen/`,
   `.env*`, `*.local`, and the BYOK store `src/data/keys.local.json`.
2. **Secret scan (this app is literally *about* keys, so scanned hard):**
   - No physical `.env` / `keys.local.json` / `*.pem` present.
   - `src/data/` held only `catalog.json` (137-item power-up catalog) + `tokens.json`
     (design-token mirror) — content, not credentials.
   - No embedded `sk-ant-…` / AWS / GitHub tokens in source.
3. **Created README** (it had none); fixed the dev commands to match real scripts
   (`npm run dev` / `npm run build`).
4. **`git init -b main` → `git add -A`** → staged set = **38 files**; confirmed the grep
   found **no** `node_modules` / `target` / `.dmg` / keys staged (the 1.6 GB stayed local).
5. **Commit** `f899e90` — "Avidas v0.1.0 — Claude Code power-up command center (initial import)".
6. **Push:**
   ```bash
   gh repo create Avidas --private --source=/Users/ansom/Avidas --remote=origin --push
   # → https://github.com/Sparkey333/Avidas   [new branch] HEAD -> main
   ```
7. **Verify:** `gh repo view Sparkey333/Avidas` → `visibility=PRIVATE  isPrivate=True`;
   local `main` in sync with `origin/main`; **39 files** pushed (38 + README), source only.

**Result:** `https://github.com/Sparkey333/Avidas` — **PRIVATE**, clean, in sync.

> Same-session note: the two freshest builds, **SoSketch** and **Wisp**, were auto-set-up
> by a parallel process (each: init → README → commit → private push) while Avidas was in
> flight — which is why Avidas (next-freshest, still no git) was the one we drove by hand.

---

## Common outcomes / gotchas
- **`gh repo create … --source=<dir> --push`** is the one-shot for a *local-only* repo:
  it creates the remote, adds `origin`, pushes, and sets upstream. For an existing repo
  that only lacks a remote, same command (it just adds origin + pushes).
- **Big folders are fine** — `target/` + `node_modules` are gitignored, so a 1.6 GB
  working tree pushes as a few hundred KB of source. Always eyeball the *staged* list, not
  the folder size.
- **`git init` on an existing repo** prints "Reinitialized… ignored --initial-branch" —
  harmless; it won't clobber history.
- **Don't fabricate** — if the secret scan is ambiguous (a filename contains "secret" but
  it's a *content* doc), open it and look; only real credentials block the push.

## References
- Skill: `~/.claude/skills/repo-setup/SKILL.md`
- Standing rule: memory `feedback_github_push_default` (private push = default, no ask).
- In Avidas: **Pipeline → Setup** (safe local half) · **Playbooks → Repo Setup** (this log).
- GitHub account: **Sparkey333** (`repo` + `workflow` scopes).

*DarkHearts · local & private. 🤖 Built with Claude Code.*
