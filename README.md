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
- **Creative keys (BYOK)** — manage your own API keys locally. Keys are stored **per-machine
  and never committed** (`src/data/keys.local.json` is gitignored). Nothing works from a
  bundled key.
- **Ship pipeline** — the build → Developer-ID sign → notarize → dmg lane, surfaced in-app.
- **Morning Buddy demo** — an iPhone-first daily briefing concept, 100-question
  discovery bank, Gmail compose/reply-review loop, comparable-product research, and
  an honest local-first architecture. Answers stay in browser storage in this prototype.

## Stack

- **Tauri 2 shell** — static frontend (`src/`) + Rust backend (`src-tauri/`).
- **Design tokens** — three-layer token system (`src/css/tokens.css`, mirrored in
  `src/data/tokens.json`); deep jewel-tone-on-dark theme. See [`DESIGN-TOKENS.md`](DESIGN-TOKENS.md).
- **BYOK** — creative keys live in the local key store, never bundled or committed.

## Layout

```
src/          static webview frontend (UI, css tokens, data catalog)
src-tauri/    Tauri 2 Rust backend + config
scripts/      build / ship helpers
DESIGN-TOKENS.md   the token architecture
```

## Develop

```bash
npm install
npm run dev     # live dev window (tauri dev)
npm test        # validate the Buddy discovery bank and assets
npm run build   # → src-tauri/target/release/bundle/dmg/
```

The first email-ready briefing is archived at
[`docs/briefings/2026-07-29-first-briefing.md`](docs/briefings/2026-07-29-first-briefing.md).
The July 30 follow-up is at
[`docs/briefings/2026-07-30-daily-briefing.md`](docs/briefings/2026-07-30-daily-briefing.md).
The August 5 research and email-loop update is at
[`docs/briefings/2026-08-05-daily-briefing.md`](docs/briefings/2026-08-05-daily-briefing.md).
The August 11 provider-boundary and current landscape update is at
[`docs/briefings/2026-08-11-daily-briefing.md`](docs/briefings/2026-08-11-daily-briefing.md).
The August 12 model-runtime and continuity update is at
[`docs/briefings/2026-08-12-daily-briefing.md`](docs/briefings/2026-08-12-daily-briefing.md).
The August 13 deterministic-spine and evaluation update is at
[`docs/briefings/2026-08-13-daily-briefing.md`](docs/briefings/2026-08-13-daily-briefing.md).
The August 14 evaluation-contract and run-evidence update is at
[`docs/briefings/2026-08-14-daily-briefing.md`](docs/briefings/2026-08-14-daily-briefing.md).
The August 20 deterministic-composer and current-build review is at
[`docs/briefings/2026-08-20-daily-briefing.md`](docs/briefings/2026-08-20-daily-briefing.md).
The supporting technical and product research is in
[`docs/PERSONAL-AI-BUDDY-RESEARCH.md`](docs/PERSONAL-AI-BUDDY-RESEARCH.md).

> The Morning Buddy is currently a UX prototype. It does not yet run an on-device
> model, read Apple data, send email automatically, read Gmail replies, or provide
> production-grade secret storage.

For a sellable, notarized build, use the `ship-notarized` skill.

---

*DarkHearts fleet · BYOK, never bundle a key · local & private. 🤖 Built with Claude Code.*
