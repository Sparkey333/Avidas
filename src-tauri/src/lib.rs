// ============================================================
// Avidas native command layer
//   - test_key:        live BYOK key check (OpenAI / Gemini / Anthropic)
//   - gen_image:       Studio image generation (OpenAI gpt-image-1 / Gemini)
//   - run_stage:       safe, local pipeline (setup / test / notarize / ship)
//   - claude_research: refresh the catalog via the local `claude` CLI
// No secrets are ever stored here — keys arrive per-call from the local Vault.
// ============================================================
use serde_json::{json, Value};
use std::process::Command;

fn err(msg: impl Into<String>) -> Value {
    json!({ "ok": false, "message": msg.into() })
}

fn map_openai_size(size: &str) -> &'static str {
    match size {
        "1408x768" => "1536x1024",
        "768x1408" => "1024x1536",
        _ => "1024x1024",
    }
}

#[tauri::command]
async fn test_key(provider: String, api_key: String) -> Value {
    let client = reqwest::Client::new();
    let res = match provider.as_str() {
        "openai" => {
            client
                .get("https://api.openai.com/v1/models")
                .header("Authorization", format!("Bearer {}", api_key))
                .send()
                .await
        }
        "gemini" => {
            client
                .get(format!(
                    "https://generativelanguage.googleapis.com/v1beta/models?key={}",
                    api_key
                ))
                .send()
                .await
        }
        "anthropic" => {
            client
                .get("https://api.anthropic.com/v1/models")
                .header("x-api-key", api_key.clone())
                .header("anthropic-version", "2023-06-01")
                .send()
                .await
        }
        other => return err(format!("No live test wired for {}", other)),
    };
    match res {
        Ok(r) => {
            let ok = r.status().is_success();
            json!({
                "ok": ok,
                "message": if ok { "key works".to_string() } else { format!("HTTP {}", r.status()) }
            })
        }
        Err(e) => err(format!("request failed: {}", e)),
    }
}

#[tauri::command]
async fn gen_image(provider: String, prompt: String, api_key: String, size: String) -> Value {
    let client = reqwest::Client::new();
    match provider.as_str() {
        "openai" => {
            let body = json!({
                "model": "gpt-image-1",
                "prompt": prompt,
                "size": map_openai_size(&size),
                "n": 1
            });
            let r = client
                .post("https://api.openai.com/v1/images/generations")
                .header("Authorization", format!("Bearer {}", api_key))
                .json(&body)
                .send()
                .await;
            match r {
                Ok(resp) => {
                    let status = resp.status();
                    let j: Value = match resp.json().await {
                        Ok(v) => v,
                        Err(e) => return err(format!("bad json: {}", e)),
                    };
                    if !status.is_success() {
                        return err(j["error"]["message"]
                            .as_str()
                            .unwrap_or("OpenAI error")
                            .to_string());
                    }
                    match j["data"][0]["b64_json"].as_str() {
                        Some(b) => json!({ "ok": true, "b64": b }),
                        None => err("no image in OpenAI response"),
                    }
                }
                Err(e) => err(format!("request failed: {}", e)),
            }
        }
        "gemini" => {
            let hint = match size.as_str() {
                "1408x768" => " (wide 16:9 aspect)",
                "768x1408" => " (tall 9:16 aspect)",
                _ => " (square 1:1 aspect)",
            };
            let body = json!({
                "contents": [{ "parts": [{ "text": format!("{}{}", prompt, hint) }] }]
            });
            let url = format!(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key={}",
                api_key
            );
            let r = client.post(url).json(&body).send().await;
            match r {
                Ok(resp) => {
                    let status = resp.status();
                    let j: Value = match resp.json().await {
                        Ok(v) => v,
                        Err(e) => return err(format!("bad json: {}", e)),
                    };
                    if !status.is_success() {
                        return err(j["error"]["message"]
                            .as_str()
                            .unwrap_or("Gemini error")
                            .to_string());
                    }
                    if let Some(parts) = j["candidates"][0]["content"]["parts"].as_array() {
                        for p in parts {
                            if let Some(b) = p["inlineData"]["data"].as_str() {
                                return json!({ "ok": true, "b64": b });
                            }
                            if let Some(b) = p["inline_data"]["data"].as_str() {
                                return json!({ "ok": true, "b64": b });
                            }
                        }
                    }
                    err("no image in Gemini response")
                }
                Err(e) => err(format!("request failed: {}", e)),
            }
        }
        other => err(format!(
            "Image gen for {} routes through Replicate/fal — not wired in v0.1",
            other
        )),
    }
}

fn shell_escape(s: &str) -> String {
    format!("'{}'", s.replace('\'', "'\\''"))
}

fn shell_for(stage: &str, dir: &str) -> Option<String> {
    let d = shell_escape(dir);
    Some(match stage {
        "setup" => format!(
            "cd {d} && (test -d .git || git init -q) && git add -A 2>/dev/null; echo '— git status —'; git status --short; echo; echo 'Local git ready. Run the repo-setup skill to create the PRIVATE GitHub remote — Avidas never auto-pushes.'"
        ),
        "test" => format!(
            "cd {d} && if [ -f package.json ]; then npm run typecheck 2>/dev/null; npm test 2>&1 || echo '(no npm test script)'; elif [ -f Cargo.toml ]; then cargo test; else echo 'No recognized test setup (package.json / Cargo.toml).'; fi"
        ),
        "notarize" => format!(
            "cd {d} && APP=$(ls -dt src-tauri/target/release/bundle/macos/*.app 2>/dev/null | head -1); echo \"app: ${{APP:-none built}}\"; if [ -n \"$APP\" ]; then codesign -dv --verbose=2 \"$APP\" 2>&1; echo '— gatekeeper —'; spctl -a -vvv \"$APP\" 2>&1; fi; echo; echo 'For real Developer-ID notarize + staple, run the ship-notarized skill (Keychain notarytool profile; no creds stored in Avidas).'"
        ),
        "ship" => format!(
            "cd {d} && DMG=$(ls -t src-tauri/target/release/bundle/dmg/*.dmg 2>/dev/null | head -1); if [ -n \"$DMG\" ]; then cp -f \"$DMG\" \"$HOME/Desktop/\" && echo \"Copied $(basename \"$DMG\") to Desktop\" && open \"$HOME/Desktop/$(basename \"$DMG\")\" && echo \"Opened on this Mac Desktop\"; else echo 'No .dmg yet. On this Mac: npm run build (or ship-notarized), then re-run Ship / Open latest DMG.'; fi"
        ),
        _ => return None,
    })
}

#[tauri::command]
async fn run_stage(stage: String, dir: String) -> Value {
    let cmd = match shell_for(&stage, &dir) {
        Some(c) => c,
        None => return json!({ "ok": false, "output": format!("unknown stage: {}", stage) }),
    };
    let joined =
        tauri::async_runtime::spawn_blocking(move || Command::new("sh").arg("-lc").arg(&cmd).output())
            .await;
    match joined {
        Ok(Ok(out)) => {
            let mut s = String::from_utf8_lossy(&out.stdout).to_string();
            let e = String::from_utf8_lossy(&out.stderr);
            if !e.trim().is_empty() {
                s.push('\n');
                s.push_str(&e);
            }
            json!({ "ok": out.status.success(), "output": s.trim().to_string() })
        }
        Ok(Err(e)) => json!({ "ok": false, "output": format!("spawn failed: {}", e) }),
        Err(e) => json!({ "ok": false, "output": format!("join failed: {}", e) }),
    }
}

/// Direct connector: open a sibling mac app by name (`open -a Drydock`) and/or a
/// local file/folder path. Tries the app first, then the path fallback. No creds,
/// no state — just LaunchServices. Used by the Pipeline hand-off + Playbooks.
#[tauri::command]
async fn os_open(app: Option<String>, path: Option<String>) -> Value {
    if let Some(a) = app {
        let r = tauri::async_runtime::spawn_blocking(move || {
            Command::new("open").arg("-a").arg(&a).output()
        })
        .await;
        if let Ok(Ok(o)) = r {
            if o.status.success() {
                return json!({ "ok": true });
            }
        }
    }
    if let Some(p) = path {
        let r = tauri::async_runtime::spawn_blocking(move || Command::new("open").arg(&p).output()).await;
        if let Ok(Ok(o)) = r {
            if o.status.success() {
                return json!({ "ok": true });
            }
        }
    }
    err("Could not open — is the app installed / the path valid?")
}

#[tauri::command]
async fn claude_research(prompt: String) -> Value {
    let home = std::env::var("HOME").unwrap_or_default();
    let proj = format!("{}/Avidas", home);
    let cwd = if std::path::Path::new(&proj).exists() { proj } else { home };
    let joined = tauri::async_runtime::spawn_blocking(move || {
        Command::new("claude")
            .arg("-p")
            .arg(&prompt)
            .current_dir(&cwd)
            .output()
    })
    .await;
    match joined {
        Ok(Ok(out)) => json!({
            "ok": out.status.success(),
            "message": if out.status.success() { "done".to_string() } else { String::from_utf8_lossy(&out.stderr).to_string() },
            "output": String::from_utf8_lossy(&out.stdout).to_string()
        }),
        Ok(Err(e)) => json!({ "ok": false, "message": format!("`claude` CLI not found or failed: {}", e) }),
        Err(e) => json!({ "ok": false, "message": format!("join failed: {}", e) }),
    }
}

/// Local-Mac Skillmaster lane: refresh keychain.json from darkhearts + catalog +
/// any Cursor plugin cache present on this machine.
#[tauri::command]
async fn refresh_keychain() -> Value {
    let home = std::env::var("HOME").unwrap_or_else(|_| "/Users/ansom".into());
    let proj = format!("{}/Avidas", home);
    let script = format!("{}/scripts/refresh-keychain.py", proj);
    if !std::path::Path::new(&script).exists() {
        return err(format!(
            "refresh script not found at {} — open Avidas on this Mac (/Users/ansom/Avidas)",
            script
        ));
    }
    let joined = tauri::async_runtime::spawn_blocking(move || {
        Command::new("python3")
            .arg(&script)
            .current_dir(&proj)
            .output()
    })
    .await;
    match joined {
        Ok(Ok(out)) => {
            let mut s = String::from_utf8_lossy(&out.stdout).to_string();
            let e = String::from_utf8_lossy(&out.stderr);
            if !e.trim().is_empty() {
                s.push('\n');
                s.push_str(&e);
            }
            json!({
                "ok": out.status.success(),
                "message": if out.status.success() { "keychain refreshed".to_string() } else { "refresh failed".to_string() },
                "output": s.trim().to_string()
            })
        }
        Ok(Err(e)) => err(format!("spawn failed: {}", e)),
        Err(e) => err(format!("join failed: {}", e)),
    }
}

/// Local-Mac ship lane: find newest .dmg under the target app (default ~/Avidas),
/// copy it to ~/Desktop, and `open` it. Always this Mac for now.
#[tauri::command]
async fn open_latest_dmg(dir: Option<String>) -> Value {
    let home = std::env::var("HOME").unwrap_or_else(|_| "/Users/ansom".into());
    let target = dir
        .filter(|d| !d.trim().is_empty())
        .unwrap_or_else(|| format!("{}/Avidas", home));
    let desktop = format!("{}/Desktop", home);
    let cmd = format!(
        "set -e; APP={}; DESK={}; \
DMG=$(ls -t \"$APP\"/src-tauri/target/release/bundle/dmg/*.dmg 2>/dev/null | head -1); \
if [ -z \"$DMG\" ]; then DMG=$(ls -t \"$DESK\"/*.dmg 2>/dev/null | head -1); fi; \
if [ -z \"$DMG\" ]; then echo \"No .dmg found under $APP/src-tauri/target/release/bundle/dmg or Desktop. Build/notarize on this Mac first.\"; exit 1; fi; \
mkdir -p \"$DESK\"; BASE=$(basename \"$DMG\"); cp -f \"$DMG\" \"$DESK/$BASE\"; \
echo \"Copied $BASE → $DESK/$BASE\"; open \"$DESK/$BASE\"; echo \"Opened $DESK/$BASE\"",
        shell_escape(&target),
        shell_escape(&desktop)
    );
    let joined =
        tauri::async_runtime::spawn_blocking(move || Command::new("sh").arg("-lc").arg(&cmd).output())
            .await;
    match joined {
        Ok(Ok(out)) => {
            let mut s = String::from_utf8_lossy(&out.stdout).to_string();
            let e = String::from_utf8_lossy(&out.stderr);
            if !e.trim().is_empty() {
                s.push('\n');
                s.push_str(&e);
            }
            json!({
                "ok": out.status.success(),
                "message": if out.status.success() { "opened DMG on Desktop".to_string() } else { "open DMG failed".to_string() },
                "output": s.trim().to_string()
            })
        }
        Ok(Err(e)) => err(format!("spawn failed: {}", e)),
        Err(e) => err(format!("join failed: {}", e)),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            test_key,
            gen_image,
            run_stage,
            os_open,
            claude_research,
            refresh_keychain,
            open_latest_dmg
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
