# Case study & playbook — Ship & Notarize (Developer-ID → double-clickable dmg)

> **What this is.** A worked, reproducible log of how we turned a Tauri app into a
> **real, Gatekeeper-passing, Developer-ID-notarized `.dmg`** — using the **Vacuum**
> ship (v0.5.2, 2026‑06‑29) as the example. This is the fleet's #1 shipping gate.
>
> **Source of truth:** `~/.claude/skills/ship-notarized/scripts/ship.sh` — the script
> below *is* what runs; this doc is the readable log + "do it myself" manual.
> **The other app that runs this for you:** **Drydock** (`com.darkhearts.drydock`) →
> *Notarize Runbook* / *Ship Queue* tabs. Avidas hands off to it (see the connector).

---

## What "shipped" means (the honest gate)
A dmg is shippable **only** when Gatekeeper accepts it:
```bash
spctl -a -t open --context context:primary-signature -v "$DMG"
# → accepted   source=Notarized Developer ID
```
Ad-hoc-signed builds return `rejected` and need the (now-dead on macOS 26) right-click →
Open dance. Notarization removes that entirely — **double-click on any Mac.**

## Prerequisites (one-time)
| Thing | Value |
|---|---|
| Apple Developer Program | enrolled · **$99/yr** |
| **Team ID** | `WYUV6QMULK` |
| Signing identity | `Developer ID Application: Brandon Barkey (WYUV6QMULK)` |
| notarytool Keychain profile | **`darkhearts-notary`** (hardcoded in `ship.sh`) |
| API key id (in the profile) | `PWVJ6B6TXA` (the `.p8` + issuer UUID live in Keychain, never in code) |
| WWDR intermediate cert | installed in Keychain (from apple.com/certificateauthority) |
| CLI tools | `xcode-select --install` → `xcrun notarytool`, `xcrun stapler` |

Create the notarytool profile once (either form):
```bash
# App Store Connect API key (what Vacuum used):
xcrun notarytool store-credentials darkhearts-notary \
  --key /path/AuthKey_PWVJ6B6TXA.p8 --key-id PWVJ6B6TXA --issuer <ISSUER_UUID>

# …or an app-specific password:
xcrun notarytool store-credentials darkhearts-notary \
  --apple-id brandonlbarkey@gmail.com --team-id WYUV6QMULK --password <app-specific-pw>
```

Verify the cert is discoverable:
```bash
security find-identity -p codesigning -v | grep "Developer ID Application"
```

---

## The pipeline (what `ship.sh <app-root>` does, in order)

```bash
# 0. PREFLIGHT (read-only) — confirms cert + profile + tools before you burn a build:
~/.claude/skills/ship-notarized/scripts/doctor.sh          # → "READY" or "NEXT STEP → …"

# 1. RUN IT — one command per app:
~/.claude/skills/ship-notarized/scripts/ship.sh /Users/ansom/Vacuum
```

Inside, `ship.sh`:

```bash
# 1a. read name/version from tauri.conf.json
NAME=$(plutil -extract productName raw -o - src-tauri/tauri.conf.json)     # "Vacuum"
VER=$(grep -m1 '"version"' src-tauri/tauri.conf.json | sed 's/[^0-9.]//g') # "0.5.2"

# 1b. find the Developer-ID identity
ID=$(security find-identity -p codesigning -v | grep "Developer ID Application" | head -1 | sed 's/.*"\(.*\)".*/\1/')

# 1c. build with Tauri's built-in signing env
export APPLE_SIGNING_IDENTITY="$ID"
export APPLE_TEAM_ID="WYUV6QMULK"
npm run tauri build            # (falls back to `cargo tauri build`)

# 2. DMG — use Tauri's if present, else pack it ourselves (the reliable path):
APP=$(find src-tauri/target/release/bundle/macos -maxdepth 1 -name '*.app')
codesign --force --options runtime --timestamp --deep --sign "$ID" "$APP"   # idempotent
STAGE=$(mktemp -d)/"$NAME"; mkdir -p "$STAGE"; cp -R "$APP" "$STAGE/"; ln -s /Applications "$STAGE/Applications"
DMG="src-tauri/target/release/bundle/dmg/${NAME}_${VER}_aarch64.dmg"
hdiutil create -volname "$NAME $VER" -srcfolder "$STAGE" -ov -format UDZO "$DMG"

# 3. NOTARIZE — submit + block until Apple answers (~5–10 min, FOREGROUND):
xcrun notarytool submit "$DMG" --keychain-profile darkhearts-notary --wait

# 4. STAPLE the ticket into the dmg (so no online check at launch):
xcrun stapler staple "$DMG"

# 5. VERIFY (the honest gate):
spctl -a -t open --context context:primary-signature -v "$DMG"   # → accepted
xcrun stapler validate "$DMG"                                     # → worked!

# 6. DELIVER:
cp "$DMG" "$HOME/Desktop/${NAME}-${VER}-notarized.dmg"
```

---

## Worked example — Vacuum v0.5.2 (verified end-state)

**App:** `/Users/ansom/Vacuum` — safety-first storage command center, `com.darkhearts.vacuum`.
**Artifact:** `/Users/ansom/Desktop/Vacuum-0.5.2-notarized.dmg` (4.4 M).

Verified on the shipped dmg (`codesign -dv --verbose=4` / `spctl`):
```
/Users/ansom/Desktop/Vacuum-0.5.2-notarized.dmg: accepted
source=Notarized Developer ID
Authority=Developer ID Application: Brandon Barkey (WYUV6QMULK)
Authority=Developer ID Certification Authority
Authority=Apple Root CA
Notarization Ticket=stapled
TeamIdentifier=WYUV6QMULK
```
→ opens with a double-click on any Mac. **First notarized build of the fleet.**

---

## Gotchas / hard-won lessons
1. **Tauri's dmg bundler fails headlessly** (AppleScript/Finder errors) — *expected.* Don't
   fix it; let the **`hdiutil create` fallback** pack the dmg. This was the whole unlock.
2. **`--wait` runs in the FOREGROUND** (~5–10 min). Don't background it / don't let CI time
   out. (Sibling rule from the fleet audit: run `ship.sh` in the foreground.)
3. **`codesign --force` is idempotent** and safe to re-run — it does **not** reset TCC grants.
4. **Do NOT re-sign after stapling** — it drops the ticket. Once `spctl` says `accepted`, ship as-is.
5. **No App Sandbox entitlements** for direct-distribution apps (Vacuum needs Full Disk Access,
   which the App Store forbids) — Developer-ID direct is the lane, notarization is the only gate.
6. **`spctl` is truth** — if it says `rejected`, it is NOT shippable, regardless of anything else.
7. **Secret boundary = the Keychain profile.** The profile *name* (`darkhearts-notary`) is in the
   public script; the API key / password lives only in Keychain. Never hardcode creds.
8. **macOS 26 killed right-click → Open** — notarization isn't optional anymore for a clean UX.

---

## Where this lives in the apps
- **Avidas → Playbooks → Ship & Notarize** = this log + a **Copy ship command** button +
  **Open Drydock →** connector. Avidas' *Handoff → Inspect/Deliver* stages only *inspect &
  deliver* (they never store creds or run notarytool) — they point here.
- **Drydock → Notarize Runbook / Ship Queue** = the app that actually **runs** `ship.sh`
  in-app across the fleet, then takes over for landing page → launch → revenue.

## References
- `~/.claude/skills/ship-notarized/SKILL.md` · `scripts/ship.sh` · `scripts/doctor.sh`
- `reference_ship_to_testers` (the WHY / distribution tiers) · `reference_fleet_shipping_audit`
- Vacuum: `MARKET.md` (why direct-distribution), `SAFETY.md`.

*DarkHearts · Developer-ID, notarized, stapled. 🤖 Built with Claude Code.*
