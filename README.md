# Avidas

**The in-app command center for Claude Code power-ups, creative keys, and the ship pipeline.**

Avidas is a local, private macOS (Apple Silicon) cockpit that brings the tools you actually
use — Claude Code plugins & skills, creative API keys, and the build → sign → ship pipeline —
into one native window, so you're not juggling a terminal and ten browser tabs.

Part of the **DarkHearts** fleet · `com.darkhearts.avidas` · **local & private.**

---

## What it does

- **Power-ups catalog** — a curated, browsable catalog of Claude Code plugins, skills, MCP
  servers, and marketplaces (`src/data/catalog.json`), so the good stuff is one click away.
- **Skillmaster** — the skills **keychain**: DarkHearts minted skills (with steps + site
  links), catalog links, and Cursor plugin skills, ranked with a gamified power system
  (`src/data/keychain.json`, `src/data/keychain-darkhearts.json`, `skills/`,
  `docs/SKILLMASTER.md`). On this Mac: refresh keychain → build → **Open latest DMG on Desktop**.
- **Creative keys (BYOK)** — manage your own API keys locally. Keys are stored **per-machine
  and never committed** (`src/data/keys.local.json` is gitignored). Nothing works from a
  bundled key.
- **Ship pipeline** — the build → Developer-ID sign → notarize → dmg lane, surfaced in-app.

## Stack

- **Tauri 2 shell** — static frontend (`src/`) + Rust backend (`src-tauri/`).
- **Design tokens** — three-layer token system (`src/css/tokens.css`, mirrored in
  `src/data/tokens.json`); deep jewel-tone-on-dark theme. See [`DESIGN-TOKENS.md`](DESIGN-TOKENS.md).
- **BYOK** — creative keys live in the local key store, never bundled or committed.

## Layout

```
src/          static webview frontend (UI, css tokens, data catalog + keychain)
src-tauri/    Tauri 2 Rust backend + config
skills/       DarkHearts minted Agent Skills (Skillmaster ring)
scripts/      build / ship / keychain refresh helpers
docs/         playbook case studies + Skillmaster charter
DESIGN-TOKENS.md   the token architecture
```

Refresh the Skillmaster linked rings (catalog + Cursor plugin cache) without wiping
DarkHearts keys:

```bash
python3 scripts/refresh-keychain.py
```

## Develop

```bash
npm install
npm run dev     # live dev window (tauri dev)
npm run build   # → src-tauri/target/release/bundle/dmg/
```

For a sellable, notarized build, use the `ship-notarized` skill.

---

*DarkHearts fleet · BYOK, never bundle a key · local & private. 🤖 Built with Claude Code.*
