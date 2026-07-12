# Avidas

**Forge pillar · Claude Code power-up command center.**

Avidas is a local, private macOS (Apple Silicon) cockpit for three jobs: **find and install the best Claude Code power-ups**, **hold your own creative/research keys**, and **keep the catalog fresh** — then hand notarize-and-sell work to Drydock.

Part of the **DarkHearts** fleet · `com.darkhearts.avidas` · **local & private.**

See [`MISSION.md`](MISSION.md) for the sharpened scope.

---

## Pillars

1. **Armory** — curated catalog of Claude Code plugins, skills, MCP servers, hooks (`src/data/catalog.json`). Search, filter, copy or run install commands, mark what’s installed.
2. **Key Vault (BYOK)** — manage API keys on this Mac only. Never bundled, never committed (`src/data/keys.local.json` is gitignored).
3. **Research** — refresh the Armory via the local `claude` CLI into a verified catalog.

## Amplifiers

- **Studio** — generate icons / art with Vault keys.
- **Handoff** — inspect setup → test → build state for a target app; open Drydock for real notarize / ship / sell.
- **Playbooks** — worked process logs (repo-setup, ship/notarize) with copy buttons.
- **Design** — three-layer token system (see [`DESIGN-TOKENS.md`](DESIGN-TOKENS.md)).

## Stack

- **Tauri 2** — static frontend (`src/`) + Rust backend (`src-tauri/`).
- **Design tokens** — `src/css/tokens.css` + `src/data/tokens.json`.
- **BYOK** — local key store only.

## Layout

```
MISSION.md         scope & altitude (Forge vs Drydock)
src/               webview UI, CSS tokens, catalog
src-tauri/         Tauri 2 Rust commands
docs/              playbook case studies
DESIGN-TOKENS.md   token architecture
```

## Develop

```bash
npm install
npm run dev     # live native window (tauri dev)
npm run build   # → src-tauri/target/release/bundle/dmg/
```

For a sellable, notarized build, hand off to **Drydock** / the `ship-notarized` skill — Avidas does not run `notarytool`.

---

*DarkHearts fleet · BYOK, never bundle a key · local & private.*
