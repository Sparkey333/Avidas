# Avidas Morning Buddy — daily briefing

**Wednesday, August 5, 2026 · email-ready archive**

Good morning. The direction is now specific enough to stop expanding the concept and prove one native loop: generate a sourced three-item morning brief, capture one explicit note for tomorrow, and let you review what will be remembered.

## Yesterday → today

Yesterday:

- No Avidas briefing update was recorded on August 4. The last archived build was July 30.
- That baseline already included the complete 100-question bank, a 12-question quick start, the first 3D orb study, and an honest local-first architecture.
- The unresolved choices were the shell and first native capability.

Today:

- Added an **Email loop** in the demo. It prepares either the complete first Gmail draft or today’s brief, but leaves sending to you.
- Added a review-before-import path for pasted Gmail replies. Only explicit numbered answers are proposed; nothing saves until **Confirm local import** is selected.
- Expanded the reference set with [FoundationChat](https://github.com/Dimillian/FoundationChat), [Prysm](https://github.com/andrew-bierman/Prysm), [Palvia](https://github.com/samhjn/Palvia), and [Ba-Chan](https://github.com/inthepond/Ba-Chan).
- Added a second generated 3D study at `src/assets/buddy-memory-rings.png`, visualizing consent, sourced memory, and bounded action.

## Your three decisions

1. **Reply to the 12 starred questions first.** The full 100 belong in the first email as a reference bank, not as a forced onboarding form.
2. **Use `brief + capture` as the first vertical slice.** It proves generation, source display, explicit memory, correction, and tomorrow continuity without needing Calendar or Mail access.
3. **Choose SwiftUI unless shared Avidas UI is a hard requirement.** Every high-signal iPhone reference found today is native SwiftUI, and the first proof depends on Foundation Models, SwiftData, notifications, Keychain, and App Intents.

## Research signal

- [Apple Foundation Models](https://developer.apple.com/documentation/foundationmodels) now describes on-device, Private Cloud Compute, and custom provider paths behind the same framework. The first build should still use an availability-aware provider boundary and a deterministic fallback.
- [FoundationChat](https://github.com/Dimillian/FoundationChat) is a focused example of Foundation Models plus SwiftData, streaming, summaries, tools, and availability handling. Borrow the small engine boundary and typed persistence.
- [Prysm](https://github.com/andrew-bierman/Prysm) makes context windows, token visibility, guided output, and tests explicit. Borrow the visible context budget; do not silently truncate personal history.
- [Palvia](https://github.com/samhjn/Palvia) shows per-agent SwiftData isolation, local embeddings, hybrid retrieval, and context compression. Borrow isolation and fallback retrieval, not its broad agency surface.
- [Ba-Chan](https://github.com/inthepond/Ba-Chan) explores procedural presence, tiered local models, and time-aware memory. Borrow transparent state and gentle motion, not a claim of continuous awareness.
- [Apple App Intents](https://developer.apple.com/videos/play/wwdc2026/345/) can extend user-started long work with visible progress, but this does not make an app continuously awake or guarantee an exact morning generation time.

One search candidate that appeared in aggregated results could not be resolved on GitHub and was excluded rather than presented as a verified reference.

## Recommended native proof

1. SwiftUI screen with a static fallback brief.
2. Foundation Models availability state with explicit unavailable reasons.
3. `@Generable` three-item brief output carrying title, reason, source identifier, and suggested next step.
4. SwiftData records for approved source items and explicit “remember for tomorrow” captures.
5. A memory review screen with correct, expire, and forget actions.
6. One scheduled local notification that opens the brief.
7. Unit tests for ranking, fallback output, memory expiry, and refusal to persist unconfirmed content.

Do not add Calendar, Contacts, Gmail OAuth, autonomous actions, or a general chat transcript until this loop works on a physical iPhone.

## Reply format

Reply with numbered answers to **1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99**, plus:

- first tool: `capture` (recommended), `reminders`, or `calendar`;
- shell: `SwiftUI` (recommended) or `Tauri`;
- your iPhone model and iOS version.

Do not include passwords, API keys, account numbers, medical records, or another person’s private information.

## Delivery and asset note

The repository still cannot send Gmail or monitor replies because this automation has no Gmail action or credentials. The app now prepares Gmail drafts and can review pasted reply text locally. A production connector still needs OAuth, thread-aware parsing, quoted-content isolation, prompt-injection defenses, and a review queue.

The generated 3D art is integrated into the app and archived in the repository. It is not embedded in the Gmail draft because a local file cannot become a reliable email image without an approved attachment or hosted-asset delivery path.
