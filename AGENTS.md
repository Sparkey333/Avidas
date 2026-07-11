# AGENTS.md

## Cursor Cloud specific instructions

Avidas is a **Tauri 2 desktop app** (static HTML/CSS/JS frontend in `src/` + Rust backend in
`src-tauri/`). It ships for **macOS/Apple Silicon**, but it runs for development on this Linux VM.
Standard dev/build commands live in `README.md` and `package.json` (`npm run dev`, `npm run build`).
The notes below are the non-obvious caveats for running it here.

### Running the app
- Start dev with `npm run dev` (= `tauri dev`). The native window opens on the VM's XFCE desktop at
  **`DISPLAY=:1`**, so run it with that display exported (e.g. `DISPLAY=:1 npm run dev`). Use the
  computerUse tools to interact with / screenshot the window.
- `tauri dev` compiles the Rust backend on first run (~1 min cold) and serves the static `src/`
  frontend over Tauri's internal protocol — there is **no Vite/HTTP dev server or dev port**.
- Harmless on launch: `libEGL warning: DRI3 error ...` (software rendering fallback). Not an error.

### Rust toolchain (important)
- The committed `src-tauri/Cargo.lock` pulls a transitive crate that requires **Rust edition 2024**,
  so the build needs **Rust ≥ 1.85**. The default `stable` toolchain is used (installed via rustup);
  the pinned `rust-version = "1.77.2"` in `Cargo.toml` is too old to resolve the lockfile.

### Build
- `npm run build` (`tauri build`) targets a macOS `app`/`dmg` bundle (`tauri.conf.json`) and will
  **not fully bundle on Linux**. For dev verification, `cargo build` in `src-tauri/` (or `npm run dev`)
  compiles and runs the app fine on Linux.

### Native command layer (`src-tauri/src/lib.rs`)
- `run_stage("setup" | "test")` and `test_key` / `gen_image` work on Linux.
- `run_stage("notarize" | "ship")`, `os_open`, and `claude_research` rely on macOS/CLI tools
  (`codesign`, `spctl`, `open`, `claude`) and won't work here.
- All API calls are **BYOK** — keys are entered in-app (Key Vault → `localStorage`), never via env vars.

### Lint / test
- There is **no lint config and no test framework/tests** in this repo (no ESLint/Prettier/clippy
  config, no Jest/Vitest/Cargo tests). "Test" in the Pipeline UI runs against an *external* target
  directory, not this repo. Correctness is best shown by running the app (`npm run dev`).
