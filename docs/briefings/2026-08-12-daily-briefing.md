# Avidas Morning Buddy — daily briefing

**Wednesday, August 12, 2026 · email-ready archive**

Good morning. Build the memory review before broadening the agent. The first buddy should prove that a short brief can be useful, sourced, correctable, and private on the actual iPhone.

## Yesterday → today

Yesterday:

- The August 11 archive defined four visibly different provider modes: deterministic fallback, on-device system model, private cloud, and custom local.
- It recommended a native SwiftUI `brief + capture + review` proof and rejected always-awake or silent-audio background claims.
- Gmail remained a user-controlled compose-and-paste handoff. This automation still has no mail or inbox authorization.

Today:

- Primary-source review added [SafeThink](https://github.com/mfaizanshaikh/SafeThink), [MLXChat](https://github.com/Incept5/mlxchat), [VoiceGenius](https://github.com/apptitude-io/voicegenius-ios), and [Axon](https://github.com/theMethodolojeeOrg/Axon).
- The new engineering focus is model-download UX, memory and disk eligibility, cancellable inference, bounded context, network visibility, and physical-device profiling.
- [Limitless’s Meta acquisition and Rewind sunset](https://www.limitless.ai/) make structured export and a usable no-service fallback part of the core product contract.

## Your three decisions

1. **Answer the 12 starred questions first.** The first archived email contains all 100; answer 1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99 to define the initial job and boundaries.
2. **Make memory review the second screen.** After three sourced brief items, capture one explicit note and prove correct, expire, forget, and “why was this used?”.
3. **Benchmark two honest inference paths.** Compare Apple Foundation Models where available with one small MLX or llama.cpp model on the actual phone. Record storage, model warm-up, first-token latency, total latency, peak memory, thermal behavior, battery, cancellation, and resume behavior.

## What today’s builds teach

- **SafeThink:** the README describes a 4-bit Qwen 3.5 4B model via llama.cpp, local embeddings, SQLite/FTS5, biometrics, bounded prompt assembly, export, and a visible network log. Its stated 6 GB RAM and roughly 3 GB storage floor shows why device eligibility belongs in onboarding.
- **MLXChat:** model downloads have progress, retry, cancellation, and configurable limits. It keeps tool schemas out of ordinary turns, prefetches obvious current-info tasks in app code, and separates text from image paths.
- **VoiceGenius:** explicit listening, thinking, and speaking states are useful, but its simulator uses a Python sidecar. Performance claims still require a physical iPhone.
- **Axon:** Swift 6 actor isolation, provider boundaries, memory silos, encrypted local storage, and approval-gated jobs are strong seams. Sub-agents, bridges, sync, and generative UI remain too broad for the first proof.

## Recommended native proof

```text
local notification
  → foreground three-item brief
  → source + provider badge
  → one explicit “remember for tomorrow” capture
  → review / correct / expire / forget
```

Implement:

1. SwiftUI shell and deterministic static fixture.
2. Typed `BriefItem` and `MemoryRecord` models in SwiftData.
3. Availability-aware Foundation Models adapter with measured context.
4. One custom-local experiment behind the same provider protocol.
5. Model diagnostics and download/delete controls.
6. Tests for ranking, fallback, expiry, provider disclosure, unconfirmed-memory rejection, and cancellation.

Do not add Calendar, Contacts, Gmail OAuth, background listening, code execution, or autonomous agents before this loop passes on the physical target.

## Reply format

Reply with numbered answers to **1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99**, plus:

- first tool: `capture` (recommended), `reminders`, or `calendar`;
- shell: `SwiftUI` (recommended) or `Tauri`;
- iPhone model, iOS version, free storage, and whether Apple Intelligence is enabled.

Do not include passwords, API keys, account numbers, medical records, or another person’s private information.

## Integrated 3D direction

![A translucent 3D buddy orb surrounded by consent, memory, and action rings](../../src/assets/buddy-memory-rings.png)

The demo includes two repository assets:

- `src/assets/buddy-orb.png` — calm companion presence;
- `src/assets/buddy-memory-rings.png` — consent, sourced memory, and bounded action.

They are local demo assets, not Gmail attachments. Reliable email embedding still needs an approved attachment or hosted-asset path.

## Delivery boundary

This automation has no Gmail action, recipient, or inbox authorization. The app can open a prefilled Gmail compose window and review pasted numbered reply text locally; it cannot send, receive, or archive replies automatically.
