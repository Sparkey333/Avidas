# Avidas Morning Buddy — daily briefing

**Thursday, July 30, 2026 · email-ready archive**

Good morning. The demo now has a complete first briefing, all 100 discovery questions, a 12-question quick start, generated 3D concept art, and a current local-first architecture. Today’s goal is not to add more surface area. It is to collect enough direction to choose the first native iPhone vertical slice.

## Yesterday → today

Yesterday:

- Added the iPhone-first Morning Buddy shell and a bounded “top of mind” daily ritual.
- Archived the complete 100-question discovery bank and made 12 questions the low-friction starting point.
- Added generated 3D buddy art at `src/assets/buddy-orb.png`.
- Documented consented connectors, provenance-aware local memory, confirmation rules, and honest iOS background limits.

Today:

- Rechecked the plan against Apple’s current Foundation Models, App Intents, and WWDC26 guidance.
- Added [Lumen](https://github.com/eulicesl/lumen) and [Localight](https://github.com/timokoethe/Localight) as concrete native Swift references.
- Set a compatibility rule: build the stable iOS 26 path first; feature-detect iOS 27 Dynamic Profiles and App Schemas.
- Preserved a deterministic fallback so the brief still works when Apple’s model is unavailable.

## Your three decisions

1. **Answer the 12 quick-start questions.** These define the job, timing, boundaries, memory consent, and confirmation policy.
2. **Pick one first tool.** Choose approved reminders, selected calendar context, or capture-to-memory. Do not start with all three.
3. **Choose the shell.** SwiftUI is the lower-risk path for a standalone iPhone app. Tauri is reasonable only if sharing the existing Avidas interface outweighs the native plugin and accessibility work.

## Recommended first build

A native SwiftUI vertical slice:

1. A static morning brief generated from local demo records.
2. `SystemLanguageModel` availability handling with a deterministic template fallback.
3. SwiftData records for brief items and explicit memories, each carrying source and expiry.
4. One repeating local notification that opens the brief; no promise of exact background inference.
5. One App Intent for a bounded action such as “capture this for tomorrow.”
6. Keychain and file protection before adding any secret or sensitive connector.

The model should initially summarize and rank. It should not send, purchase, delete, share, or silently create durable memories.

## Current research signal

- [Apple Foundation Models](https://developer.apple.com/documentation/foundationmodels) remains the best default for private, on-device generation on eligible hardware.
- [Apple’s WWDC26 guide](https://developer.apple.com/wwdc26/guides/apple-intelligence/) points toward token-aware context management, Dynamic Profiles, multimodality, and broader model routing.
- [Lumen](https://github.com/eulicesl/lumen) demonstrates a no-backend SwiftUI + SwiftData + Foundation Models architecture with optional user-owned Ollama.
- [Localight](https://github.com/timokoethe/Localight) demonstrates the important split between SDK support, OS support, and runtime model availability.
- [Apple local notifications](https://developer.apple.com/documentation/usernotifications/scheduling-a-notification-locally-from-your-app) are appropriate for the morning alert. `BGAppRefreshTask` is opportunistic and cannot guarantee exact-time generation.

## Reply format

Reply with answers to questions **1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99**, plus:

- first tool: `reminders`, `calendar`, or `capture`;
- shell: `SwiftUI` or `Tauri`;
- your iPhone model and iOS version.

Do not include passwords, API keys, financial account numbers, medical records, or another person’s private information.

## Delivery note

This is an email-ready archive, not a sent Gmail message. The current automation has no Gmail action and the app does not yet implement email delivery or reply ingestion. Replies should only become proposed structured answers and memories; sensitive storage and every external action must still require confirmation.
