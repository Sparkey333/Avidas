# Avidas — Roadmap: notarize → ship → revenue, and the evolutions that make it valuable

> Status snapshot (this branch): app **builds and runs** in dev on Linux and macOS;
> all views, Armory search, theme switching, BYOK Key Vault, and the native command
> layer (`run_stage`, `test_key`, `gen_image`) are working. What remains before it can
> *make money* is a macOS-only signing/shipping chain plus a storefront — see below.

---

## Part 1 — The critical path to "notarized, shipped, making money"

Everything in this section that touches `codesign` / `xcrun` / `hdiutil` / `spctl`
**must run on macOS (Apple Silicon)**. It cannot run on the Linux cloud VM. The heavy
lifting is already scripted (`~/.claude/skills/ship-notarized/scripts/ship.sh`,
`docs/CASE-STUDY-ship-notarize.md`) and run in-app by the sibling **Drydock** app.

### Stage A — Notarize (macOS, one command)
Prereqs (one-time, per `docs/CASE-STUDY-ship-notarize.md`):
- Apple Developer Program enrolled (Team ID `WYUV6QMULK`).
- `Developer ID Application` cert in the Mac Keychain + WWDR intermediate.
- notarytool Keychain profile `darkhearts-notary` (`.p8` / issuer stays in Keychain).

Run on the Mac:
```bash
~/.claude/skills/ship-notarized/scripts/doctor.sh          # preflight → READY
~/.claude/skills/ship-notarized/scripts/ship.sh /path/to/Avidas
# builds (Tauri) → codesign --options runtime → hdiutil dmg →
# notarytool submit --wait → stapler staple → spctl accepted
```
Done-definition (the honest gate):
```bash
spctl -a -t open --context context:primary-signature -v "$DMG"   # → accepted, Notarized Developer ID
```

### Stage B — Distribution channel (pick the lane)
Avidas needs **Full Disk / shell access** for the Pipeline + `os_open` connectors, which
the Mac **App Store sandbox forbids** (same finding as Vacuum). So the realistic lane is:
1. **Developer-ID direct distribution** (recommended): notarized `.dmg` on a landing page.
   - Payments: Paddle / Lemon Squeezy / Stripe (Paddle & Lemon Squeezy act as Merchant of
     Record → they handle VAT/sales tax + licensing keys). This is the fastest path to revenue.
   - License gate: add a lightweight license-key check on launch (see Part 2, item 4).
2. **Mac App Store** (only if the Pipeline/`os_open` features are gated behind a separate,
   sandbox-safe build) — more reach, but requires re-architecting the privileged commands.

### Stage C — Storefront + launch (handed off to Drydock)
Per the repo, landing page → checkout → license delivery → launch lives in **Drydock**
(`com.darkhearts.drydock`), not in this repo. To progress this, the Drydock repo must be
made available and its "Ship Queue / Notarize Runbook" run against the notarized dmg.

### What I need from you to unblock A–C
| Blocker | Why | Where |
|---|---|---|
| A macOS Apple-Silicon runner | `codesign`/`notarytool`/`stapler`/`hdiutil`/`spctl` are macOS-only | can't run on this Linux VM |
| notarytool credentials (`darkhearts-notary` profile) | to submit for notarization | Mac Keychain (never in repo) |
| Merchant-of-Record account (Paddle / Lemon Squeezy) | to actually take payments + issue licenses | external dashboard |
| Access to the `Drydock` repo | storefront/launch lives there | separate GitHub repo |

---

## Part 2 — Next evolutions (prioritized to maximize value)

**P0 — revenue-enabling (do first)**
1. **CI that builds + notarizes on a macOS runner.** GitHub Actions `macos-14` job on tag
   push: run `ship.sh`, upload the notarized dmg as a release asset. Turns "ship" into one
   `git tag`. (Notarytool creds as encrypted repo secrets.)
2. **Auto-update.** Wire `tauri-plugin-updater` + a signed `latest.json` so shipped copies
   self-update — mandatory for a paid app you iterate on.
3. **Crash/telemetry opt-in already exists in Settings** — actually send anonymous counts
   (currently a no-op toggle) so you can measure activation/retention post-launch.
4. **License-key gate.** Small launch-time check (Paddle/Lemon Squeezy license API) with an
   offline grace period; store the validated token in the OS keychain, not `localStorage`.

**P1 — trust & polish (raises conversion)**
5. **Move BYOK keys from `localStorage` to the OS keychain** (`tauri-plugin-stronghold` or
   Keychain). README already flags "OS keychain next" — this is the credibility upgrade.
6. **Studio: save/export generated images to disk + history**, and wire the `npm run icon`
   hand-off it teases. Right now output only renders to a canvas.
7. **Real "Test key" coverage** for the providers currently `test:false` (fal, Replicate,
   etc.) so the Vault gives live green/red feedback for every key.
8. **First-run onboarding** (add a key → run Research → browse Armory) to drive activation.

**P2 — differentiation (makes it "really valuable")**
9. **Live Research engine** productized: schedule catalog refreshes, diff against the last
   run, and surface "new since you last looked" — the recurring reason to open the app.
10. **One-click power-up install** from the Armory (write skill/plugin/MCP config to the
    right `~/.claude` / MCP locations) instead of copy-paste commands.
11. **Fleet integration**: finish the Drydock connector both ways (Avidas inspects/builds →
    Drydock ships/sells) so the pipeline is truly end-to-end.
12. **Windows/Linux builds** of the non-macOS-specific features to widen the market (the
    Pipeline notarize/ship stages stay macOS-gated).

---

## Note on "hourly heartbeats until shipped"
A Cursor cloud agent runs **per session** — it can't stay resident emitting hourly updates
for days. To get recurring progress, use one of: a **Cursor scheduled/recurring agent**, a
**GitHub Actions cron** (for CI-style checks; the notarize step still needs a macOS runner),
or simply **re-invoke this agent** and it will pick up from this roadmap. I'll always leave
the repo in a known, documented state so any run can continue the chain.
