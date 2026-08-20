# Avidas Morning Buddy — daily briefing

**Tuesday, August 11, 2026 · email-ready archive**

Good morning. The next useful decision is not which model feels most impressive. It is the memory contract: what the buddy may read, what it may retain, how every claim is sourced, and which actions always stop for confirmation.

## Yesterday → today

Yesterday:

- No Avidas briefing update was recorded on August 10. The previous archive is August 5.
- The prototype already contained the complete 100-question first briefing, a 12-question quick start, Gmail draft handoff, reply preview before local import, and two integrated 3D studies.
- The unresolved choices were the shell, the physical iPhone target, and the first approved data source.

Today:

- Revalidated the native 2026 landscape with [Lumen](https://github.com/eulicesl/lumen), [LoopHarness](https://github.com/getathelas/LoopHarness), [Hal Universal](https://github.com/markfriedlander/Hal-Universal), [Palvia](https://github.com/samhjn/Palvia), and [Pegasus](https://github.com/phoenixstrategyresearch/pegasus).
- Corrected the research record: Lumen’s repository is public for reference, but its code is proprietary rather than open source.
- Added the iOS 27 direction from Apple: measured context, a common `LanguageModel` boundary, Dynamic Profiles, on-device image input, and a distinct Private Cloud Compute mode.
- Kept Gmail as a user-controlled compose-and-paste handoff. This repository still cannot send mail or monitor an inbox.

## Your three decisions

1. **Answer the 12 starred questions first.** The full 100-question briefing is the design map; the starred subset defines the first job, boundaries, ritual, and confirmation rules.
2. **Build `brief + capture + review`.** Generate three sourced items, capture one explicit note for tomorrow, and show the source, scope, expiry, provider, and correction path for every remembered fact.
3. **Prove the provider boundary on a real iPhone.** Start with `SystemLanguageModel` plus a deterministic fallback. Treat Private Cloud Compute, MLX, and future providers as visibly different privacy modes.

## Research signal

- [Lumen](https://github.com/eulicesl/lumen) supports the narrow native path: SwiftUI, SwiftData, Foundation Models, availability handling, Keychain-backed optional providers, and no developer backend.
- [Hal Universal](https://github.com/markfriedlander/Hal-Universal) provides the strongest transparency pattern: visible model privacy state, prompt sections, token budgets, retrieval reasons, memory decay, and context-compression signals.
- [LoopHarness](https://github.com/getathelas/LoopHarness) separates its turn loop, skills, Keychain, local Markdown memory, voice, and share extensions. Borrow the boundaries, not the first-release breadth.
- [Pegasus](https://github.com/phoenixstrategyresearch/pegasus) demonstrates local llama.cpp inference and explicit Swift/Python file IPC, but its own README says private APIs and silent-audio keep-alive prevent App Store distribution. It is a cautionary boundary study.
- Apple’s [Foundation Models update](https://developer.apple.com/videos/play/wwdc2026/241/) and [agentic architecture session](https://developer.apple.com/videos/play/wwdc2026/242/) support task-specific context and model routing. Dynamic Profiles can organize those choices, but must not silently widen what data a model or tool can see.

## Recommended native proof

1. SwiftUI screen with one static fallback brief.
2. Availability-aware `SystemLanguageModel` adapter.
3. Typed three-item output with title, reason, source IDs, and suggested next step.
4. SwiftData records for approved source items and explicit captures.
5. Memory review with correct, expire, forget, and “why was this used?” actions.
6. Provider badge: `fallback`, `on-device`, `private-cloud`, or `custom-local`.
7. One local notification that opens the foreground brief.
8. Tests for ranking, fallback output, expiry, provider disclosure, and refusal to persist unconfirmed content.

Do not add Calendar, Contacts, Gmail OAuth, background listening, general code execution, or autonomous multi-agent behavior before this loop works on a physical iPhone.

## Reply format

Reply with numbered answers to **1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99**, plus:

- first tool: `capture` (recommended), `reminders`, or `calendar`;
- shell: `SwiftUI` (recommended) or `Tauri`;
- your iPhone model and iOS version.

Do not include passwords, API keys, account numbers, medical records, or another person’s private information.

## Integrated 3D direction

![A translucent 3D buddy orb surrounded by consent, memory, and action rings](../../src/assets/buddy-memory-rings.png)

The two generated studies remain integrated in the demo:

- `src/assets/buddy-orb.png` — calm companion presence;
- `src/assets/buddy-memory-rings.png` — consent, sourced memory, and bounded action.

They are repository assets, not email attachments. A Gmail draft cannot reliably embed a local file without an approved attachment or hosted-asset delivery path.

## Delivery boundary

This automation has no Gmail action, recipient, or inbox authorization. The demo can open a prefilled Gmail compose window and review pasted numbered reply text locally; it cannot send, receive, or archive replies automatically.
