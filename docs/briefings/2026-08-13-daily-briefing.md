# Avidas Morning Buddy — daily briefing

**Thursday, August 13, 2026 · email-ready archive**

Good morning. Turn your answers into tests before adding more AI. The next useful build is a deterministic, measurable three-item brief on your actual iPhone—not a wider agent with unclear success criteria.

## Yesterday → today

Yesterday:

- The August 12 review made model downloads, RAM and storage eligibility, cancellation, bounded context, network visibility, and physical-device profiling explicit requirements.
- The product loop stayed narrow: three sourced brief items, one explicit capture, then correct, expire, forget, and “why was this used?” controls.
- Gmail remained a user-controlled compose-and-paste handoff. This automation still has no mail or inbox authorization.

Today:

- Apple’s [WWDC26 Machine Learning & AI Group Lab](https://developer.apple.com/videos/play/wwdc2026/8016/) sharpened the evaluation contract: 4K on-device context versus 32K Private Cloud Compute, OS-version evaluation gates, prewarming, and best-effort background retries.
- [DailyMind](https://github.com/egeoguzz/local-intelligence) supplied the strongest first-tool pattern: compute calendar facts and date logic deterministically, then use a small local model only as a language layer.
- [Chatz](https://github.com/OGSarah/Apple-Foundation-Models-Practice) showed why availability, readiness, request success, partial streaming, cancellation, and retry are separate states.
- [Wax](https://github.com/christopherkarani/Wax) and [MLX Outil](https://github.com/rudrankriyam/MLX-Outil) clarified the boundaries for portable local memory and native tools: lifecycle-aware records first, then one narrowly permissioned capability.

## Your three decisions

1. **Turn the 12 starred answers into an acceptance sheet.** For each answer, define one observable pass condition: what appears, what stays out, when it appears, its source, and whether action still requires confirmation.
2. **Build the deterministic spine first.** A Swift `BriefComposer` should rank a fixed fixture into three typed `BriefItem` records. That result is both the no-model fallback and the oracle for model-assisted tests.
3. **Make your actual iPhone the release gate.** Run the same fixture against deterministic, Foundation Models, and later custom-local modes. Record OS version, readiness, context use, prewarm, first token, completion, rate limits, memory, thermal state, battery, cancellation, and source fidelity.

## What today’s builds teach

- **Apple ML & AI Group Lab:** choose models by evaluated task, not novelty. The on-device model is the default for bounded private work; PCC is a separately labeled server path. Re-run evaluations when the OS model changes.
- **DailyMind:** deterministic Swift handles temporal intent, EventKit retrieval, filtering, and ground truth. The model phrases already-computed facts. Its performance and accuracy claims still need independent testing on your phone.
- **Chatz:** model code sits behind protocols and deterministic stubs. Accessible unavailable states and tests for partial-stream failures, retries, persistence recovery, and clear-mid-stream behavior are more valuable than another polished chat shell.
- **Wax:** a portable single-file index can simplify local retrieval and export, but retrieval is not consent. Every durable item still needs source, scope, status, expiry, correction, and deletion.
- **MLX Outil:** broad native tools quickly multiply entitlements and mutation risk. Keep the first capability read-only or approval-gated, split reads from writes, and request access only when used.

## Recommended native proof

```text
approved static fixture
  → deterministic date math, filtering, and ranking
  → three typed BriefItem records
  → optional on-device phrasing within a measured budget
  → visible source + provider badge
  → explicit “remember for tomorrow”
  → review / correct / expire / forget
```

Build:

1. `BriefItem`, `MemoryRecord`, `ProviderMode`, and `GenerationAudit` value types.
2. A deterministic `BriefComposer` with versioned fixtures and expected outputs.
3. A Foundation Models adapter with availability, readiness, prewarm, cancellation, context, refusal, and rate-limit states.
4. A deterministic fallback that remains fully useful with Apple Intelligence off.
5. Tests for ranking, source fidelity, expired-memory exclusion, unconfirmed-memory exclusion, clear-mid-stream, retry, and provider disclosure.
6. One local notification that opens the foreground brief.

Do not add Gmail OAuth, Calendar write access, Contacts, Health, background listening, code execution, or autonomous agents before this loop passes on the physical target.

## Reply format

Reply with numbered answers to **1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99**, plus:

- first capability: `capture` (recommended), `reminders read-only`, or `calendar read-only`;
- shell: `SwiftUI` (recommended) or `Tauri`;
- iPhone model, iOS version, free storage, and whether Apple Intelligence is enabled;
- target brief length and one example of a perfect three-item morning brief.

Do not include passwords, API keys, account numbers, medical records, or another person’s private information.

## Integrated visual direction

![A translucent 3D buddy orb surrounded by consent, memory, and action rings](../../src/assets/buddy-memory-rings.png)

The demo keeps two local visual studies:

- `src/assets/buddy-orb.png` — calm companion presence;
- `src/assets/buddy-memory-rings.png` — consent, sourced memory, and bounded action.

They are integrated repository assets and in-app studies, not generated fresh each morning and not Gmail attachments. A future image or 3D generation pipeline needs an explicit provider, rights and provenance metadata, storage limits, and a reviewed attachment path. Visual generation must not block the useful text brief.

## Delivery boundary

This automation has no Gmail action, recipient, or inbox authorization. The app can open a prefilled Gmail compose window and review pasted numbered reply text locally; it cannot send, receive, or archive replies automatically.
