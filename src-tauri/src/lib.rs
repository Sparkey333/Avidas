// ============================================================
// Avidas native command layer — v0.2
//   - resolve_paths:   project / docs / home without hardcoding
//   - test_key:        live BYOK key check (OpenAI / Gemini / Anthropic)
//   - gen_image:       Studio image generation (OpenAI / Gemini)
//   - run_stage:       safe local Handoff (setup / test / inspect / deliver)
//   - run_install:     run an Armory install command (allowlisted shells)
//   - vault_sync:      mirror keys to keys.local.json (gitignored)
//   - claude_research: refresh catalog via local `claude` CLI + write JSON
//   - os_open:         LaunchServices connector (Drydock / docs)
// No secrets are ever bundled — keys arrive per-call from the local Vault.
// ============================================================
use serde_json::{json, Value};
use std::fs;
use std::path::{Path, PathBuf};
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

fn home_dir() -> PathBuf {
    std::env::var_os("HOME")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("/"))
}

/// Walk up from `start` looking for a directory that looks like the Avidas repo.
fn find_project_root(start: &Path) -> Option<PathBuf> {
    let mut cur = start.to_path_buf();
    for _ in 0..12 {
        let marker = cur.join("src").join("data").join("catalog.json");
        let mission = cur.join("MISSION.md");
        let pkg = cur.join("package.json");
        if marker.exists() || (mission.exists() && pkg.exists()) {
            return Some(cur);
        }
        if !cur.pop() {
            break;
        }
    }
    None
}

fn discover_project() -> Option<PathBuf> {
    if let Ok(cwd) = std::env::current_dir() {
        if let Some(p) = find_project_root(&cwd) {
            return Some(p);
        }
    }
    let home = home_dir();
    for candidate in [
        home.join("Avidas"),
        home.join("avidas"),
        home.join("Projects").join("Avidas"),
        home.join("Developer").join("Avidas"),
    ] {
        if candidate.join("src").join("data").join("catalog.json").exists()
            || candidate.join("MISSION.md").exists()
        {
            return Some(candidate);
        }
    }
    None
}

#[tauri::command]
async fn resolve_paths() -> Value {
    let home = home_dir();
    let project = discover_project();
    let docs = project.as_ref().map(|p| p.join("docs"));
    json!({
        "ok": true,
        "home": home.to_string_lossy(),
        "project": project.as_ref().map(|p| p.to_string_lossy().to_string()),
        "docs": docs.as_ref().map(|p| p.to_string_lossy().to_string()),
    })
}

#[tauri::command]
async fn vault_sync(keys: Value) -> Value {
    let Some(project) = discover_project() else {
        return err("project root not found — cannot mirror keys.local.json");
    };
    let path = project.join("src").join("data").join("keys.local.json");
    if let Some(parent) = path.parent() {
        let _ = fs::create_dir_all(parent);
    }
    match fs::write(&path, format!("{}\n", keys)) {
        Ok(()) => json!({ "ok": true, "path": path.to_string_lossy() }),
        Err(e) => err(format!("vault_sync write failed: {}", e)),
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
            "Image gen for {} routes through Replicate/fal — not wired in v0.2",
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
            "cd {d} && (test -d .git || git init -q) && git add -A 2>/dev/null; echo '— git status —'; git status --short; echo; echo 'Local git ready. Run the repo-setup skill / Playbook to create the PRIVATE GitHub remote — Avidas never auto-pushes.'"
        ),
        "test" => format!(
            "cd {d} && if [ -f package.json ]; then npm run typecheck 2>/dev/null; npm test 2>&1 || echo '(no npm test script)'; elif [ -f Cargo.toml ]; then cargo test; else echo 'No recognized test setup (package.json / Cargo.toml).'; fi"
        ),
        "notarize" => format!(
            "cd {d} && APP=$(ls -dt src-tauri/target/release/bundle/macos/*.app 2>/dev/null | head -1); echo \"app: ${{APP:-none built}}\"; if [ -n \"$APP\" ]; then codesign -dv --verbose=2 \"$APP\" 2>&1; echo '— gatekeeper —'; spctl -a -vvv \"$APP\" 2>&1; fi; echo; echo 'For real Developer-ID notarize + staple, open Drydock (or ship-notarized skill). Avidas does not run notarytool.'"
        ),
        "ship" => format!(
            "cd {d} && DMG=$(ls -t src-tauri/target/release/bundle/dmg/*.dmg 2>/dev/null | head -1); if [ -n \"$DMG\" ]; then cp \"$DMG\" \"$HOME/Desktop/\" && echo \"Copied $(basename \"$DMG\") to Desktop\" && open \"$HOME/Desktop/$(basename \"$DMG\")\"; else echo 'No .dmg yet. Build first (npm run tauri build), then open Drydock for notarize.'; fi"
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

/// Run an Armory install command. Allowlist prefixes only — no arbitrary shell.
#[tauri::command]
async fn run_install(command: String) -> Value {
    let cmd = command.trim().to_string();
    if cmd.is_empty() {
        return err("empty install command");
    }
    if cmd.contains('\n') || cmd.contains(';') || cmd.contains('|') || cmd.contains('&') || cmd.contains('`') || cmd.contains('$') || cmd.contains('>') || cmd.contains('<') {
        return err("install command rejected — use Copy and run manually for complex shells");
    }
    let allowed = cmd.starts_with("claude ")
        || cmd.starts_with("/plugin ")
        || cmd.starts_with("npm ")
        || cmd.starts_with("npx ")
        || cmd.starts_with("pip ")
        || cmd.starts_with("uv ")
        || cmd.starts_with("brew ");
    if !allowed {
        return err("install command not allowlisted — Copy and run in your terminal");
    }
    // `/plugin …` is a Claude Code slash-command — wrap via claude CLI
    let shell = if cmd.starts_with("/plugin ") {
        format!("claude -p {}", shell_escape(&cmd))
    } else {
        cmd.clone()
    };
    let joined =
        tauri::async_runtime::spawn_blocking(move || Command::new("sh").arg("-lc").arg(&shell).output())
            .await;
    match joined {
        Ok(Ok(out)) => {
            let mut s = String::from_utf8_lossy(&out.stdout).to_string();
            let e = String::from_utf8_lossy(&out.stderr);
            if !e.trim().is_empty() {
                if !s.is_empty() {
                    s.push('\n');
                }
                s.push_str(&e);
            }
            json!({
                "ok": out.status.success(),
                "message": if out.status.success() { "ok".to_string() } else { "command failed".to_string() },
                "output": s.trim().to_string()
            })
        }
        Ok(Err(e)) => err(format!("spawn failed: {}", e)),
        Err(e) => err(format!("join failed: {}", e)),
    }
}

/// Direct connector: open a sibling mac app by name (`open -a Drydock`) and/or a
/// local file/folder path. Tries the app first, then the path fallback. No creds,
/// no state — just LaunchServices. Used by Handoff + Playbooks.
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

fn extract_json_object(text: &str) -> Option<Value> {
    let trimmed = text.trim();
    if let Ok(v) = serde_json::from_str::<Value>(trimmed) {
        if v.get("items").is_some() {
            return Some(v);
        }
    }
    // Fenced ```json … ```
    if let Some(start) = trimmed.find("```") {
        let after = &trimmed[start + 3..];
        let after = after.strip_prefix("json").unwrap_or(after).trim_start();
        if let Some(end) = after.find("```") {
            if let Ok(v) = serde_json::from_str::<Value>(after[..end].trim()) {
                if v.get("items").is_some() {
                    return Some(v);
                }
            }
        }
    }
    // First { … last }
    if let (Some(i), Some(j)) = (trimmed.find('{'), trimmed.rfind('}')) {
        if j > i {
            if let Ok(v) = serde_json::from_str::<Value>(&trimmed[i..=j]) {
                if v.get("items").is_some() {
                    return Some(v);
                }
            }
        }
    }
    None
}

#[tauri::command]
async fn claude_research(prompt: String, project: Option<String>) -> Value {
    let cwd = project
        .filter(|p| !p.trim().is_empty())
        .map(PathBuf::from)
        .or_else(discover_project)
        .unwrap_or_else(home_dir);

    let prompt_owned = prompt.clone();
    let cwd_for_cmd = cwd.clone();
    let joined = tauri::async_runtime::spawn_blocking(move || {
        Command::new("claude")
            .arg("-p")
            .arg(&prompt_owned)
            .current_dir(&cwd_for_cmd)
            .output()
    })
    .await;

    match joined {
        Ok(Ok(out)) => {
            let stdout = String::from_utf8_lossy(&out.stdout).to_string();
            let stderr = String::from_utf8_lossy(&out.stderr).to_string();
            if !out.status.success() {
                return json!({
                    "ok": false,
                    "message": if stderr.trim().is_empty() { "claude CLI failed".to_string() } else { stderr },
                    "output": stdout
                });
            }

            let mut wrote = false;
            let mut count = 0usize;
            if let Some(mut catalog) = extract_json_object(&stdout) {
                if let Some(items) = catalog.get("items").and_then(|i| i.as_array()) {
                    count = items.len();
                    if catalog.get("count").is_none() {
                        catalog["count"] = json!(count);
                    }
                }
                let dest = cwd.join("src").join("data").join("catalog.json");
                if let Some(parent) = dest.parent() {
                    let _ = fs::create_dir_all(parent);
                }
                match fs::write(&dest, format!("{}\n", serde_json::to_string_pretty(&catalog).unwrap_or_else(|_| "{}".into()))) {
                    Ok(()) => wrote = true,
                    Err(e) => {
                        return json!({
                            "ok": false,
                            "message": format!("parsed catalog but write failed: {}", e),
                            "output": stdout
                        });
                    }
                }
            }

            json!({
                "ok": true,
                "message": if wrote { "catalog written".to_string() } else { "done (no JSON catalog parsed — check output)".to_string() },
                "wrote": wrote,
                "count": count,
                "output": stdout
            })
        }
        Ok(Err(e)) => json!({ "ok": false, "message": format!("`claude` CLI not found or failed: {}", e) }),
        Err(e) => json!({ "ok": false, "message": format!("join failed: {}", e) }),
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
            resolve_paths,
            vault_sync,
            test_key,
            gen_image,
            run_stage,
            run_install,
            os_open,
            claude_research
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
