# Avidas mission

**Avidas is the Forge pillar of DarkHearts** — a local, private macOS cockpit that keeps Claude Code sharp.

It is not a second ship-and-sell app. It is the developer power-up command center: discover what to install, hold your own keys, refresh the catalog, mint creative assets, then hand the signed build lane to **Drydock**.

---

## Pillars (core)

| Pillar | Job |
|--------|-----|
| **Armory** | Browse a verified catalog of Claude Code skills, plugins, MCP servers, hooks, and subagents — copy or run install commands, track what you already run. |
| **Key Vault** | BYOK only. Keys live on this machine; they are never bundled, committed, or shipped. Core features work with zero keys; creative & research unlock as you add them. |
| **Research** | Refresh the Armory catalog via the local `claude` CLI — adversarially fact-checked, written to `src/data/catalog.json`. |

## Amplifiers (supporting)

| Surface | Job |
|---------|-----|
| **Studio** | Generate icons and art with Vault keys so fleet apps look finished without leaving Avidas. |
| **Handoff** | Inspect setup / test / build state for a target app folder, then open **Drydock** for real Developer-ID notarize → staple → sell. Avidas never stores Apple credentials or runs `notarytool`. |
| **Playbooks** | Verified process logs (repo-setup, ship/notarize) with copyable commands and Drydock connectors. |
| **Design** | Live design-token laboratory — the Forge visual language other DarkHearts apps can mirror. |

## Standing rules

- **Local & private** — `com.darkhearts.avidas`. Personal / pre-release work stays private by default.
- **BYOK, never bundle a key** — Vault is the only key surface; Keychain is the hardening path.
- **Altitude split** — Avidas = power-ups + keys + research + inspect. Drydock = notarize + launch + revenue. Connector, not merge.
- **Catalog is content, not credentials** — `catalog.json` and `tokens.json` are safe to commit; `keys.local.json` is not.

## Out of scope

- Running notarization or holding Apple notary credentials
- Storefront, landing pages, or payments
- Being a general Claude Code IDE replacement

---

*DarkHearts · Forge · local & private.*
