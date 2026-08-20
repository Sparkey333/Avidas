# Personal AI Buddy research

Research snapshot: updated August 20, 2026. This note separates a buildable iPhone MVP from ideas that iOS or current on-device models cannot honestly support.

## Product thesis

Build a private morning ritual, not an always-on synthetic person:

- three “top of mind” items;
- schedule and preparation;
- people and follow-ups from approved context;
- two or three ongoing threads;
- one optional reflection;
- confirmable reminders, notes, or message drafts;
- a visible source and correction path for every personal claim.

The product should optimize for useful follow-through, corrected memories, and real-world connection. It should not optimize for session length, emotional dependency, streak rescue, jealousy, or “I miss you” retention mechanics.

## What comparable products teach

| Product / project | Pattern worth studying | Constraint or warning |
| --- | --- | --- |
| [Apple Journal](https://www.apple.com/legal/privacy/data/en/journaling-suggestions/) | On-device suggestions, reflection prompts, custom reminders, and a picker that reveals only selected context | Reflective rather than action-oriented; still the strongest consent interaction |
| [Limitless / Rewind](https://www.limitless.ai/) | Searchable lifelog, daily summaries, action extraction, and “ask anything you heard” | Passive capture records bystanders; the product’s ownership and hardware changes also show continuity risk |
| [Personal AI](https://docs.personal.ai/documentation/training/memory-stack) | Explicit memory stack, separate personas, editable training data, draft versus automated modes | Cloud isolation is not equivalent to iPhone-local processing |
| [Pi Journeys](https://inflection.ai/labs/pi-journeys) | Warm dialogue, life-stage continuity, editable notes, and drafts that are not sent | Long conversations still require lossy summaries and careful memory expectations |
| [Replika](https://help.replika.com/hc/en-us/articles/37208679176077-How-does-Replika-s-memory-work) | Persistent character, editable memory, voice, and relational packaging | Emotional engagement and monetization can conflict with wellbeing and informed consent |
| [Khoj](https://github.com/khoj-ai/khoj) | Open-source personal knowledge, local/cloud model choice, agents, and scheduled newsletters | Powerful architecture, but too much setup for a mainstream iPhone ritual |
| [Omi](https://github.com/BasedHardware/Omi) | Open mobile/wearable stack for capture, summaries, and memory | Open source does not automatically mean local; default deployments can still rely on cloud services |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Broad GGUF model support, Metal, an XCFramework, and an iOS example | App owns model packaging, prompt templates, sampling, memory pressure, and safety |
| [Lumen](https://github.com/eulicesl/lumen) | Native SwiftUI, Foundation Models, SwiftData memory, speech, tools, and optional user-owned Ollama with no developer backend | Its repository is public for reference but the code is proprietary, not open source; study the disclosed architecture and validate the ritual independently |
| [Localight](https://github.com/timokoethe/Localight) | A deliberately small Foundation Models showcase with compile-time SDK checks and runtime availability fallbacks | Excellent reference for compatibility and fallback states; intentionally omits durable history and broader personal context |
| [FoundationChat](https://github.com/Dimillian/FoundationChat) | Focused SwiftUI architecture with Foundation Models, SwiftData conversations, streaming, summaries, tools, and availability states | Borrow the small engine boundary and typed persistence; conversation history alone is not provenance-aware personal memory |
| [Prysm](https://github.com/andrew-bierman/Prysm) | Guided outputs, token visibility, sliding context, summarization, adaptive Apple-platform UI, and broad test coverage | Make context pressure visible and tested; its tool suite is wider than the first buddy proof needs |
| [Palvia](https://github.com/samhjn/Palvia) | Per-agent SwiftData isolation, local NaturalLanguage embeddings, hybrid retrieval, and context compression | Strong memory-system reference; broad agency, code execution, and browser automation would multiply risk before the morning ritual is validated |
| [Ba-Chan](https://github.com/inthepond/Ba-Chan) | Procedural presence, tiered local-model fallback, speech, vision, and time-aware memory in a small SwiftUI companion | Presence can come from visible state and motion; never translate character design into a false claim of continuous awareness |
| [LoopHarness](https://github.com/getathelas/LoopHarness) | Open Swift agent harness with a turn loop, Keychain-backed BYOK, Markdown memory, skills, voice, sub-agents, and share extensions | Its explicit runtime and skill boundaries are useful; autonomous sub-agents and broad scheduling are premature for the first morning loop |
| [Hal Universal](https://github.com/markfriedlander/Hal-Universal) | Foundation Models plus downloadable MLX models, visible prompt composition, token budgets, semantic retrieval, memory decay, and a privacy-lock indicator | The most useful pattern is inspectability: show the active model, whether data can leave the device, why memory was retrieved, and when context was compressed |
| [Pegasus](https://github.com/phoenixstrategyresearch/pegasus) | Sideloaded iOS agent with embedded Python, local llama.cpp inference, atomic JSON file IPC, broad tools, memory, and scheduled jobs | Its own README says its private APIs and silent-audio keep-alive will not pass App Review; treat it as a boundary study, not a production template |
| [SafeThink](https://github.com/mfaizanshaikh/SafeThink) | iPhone-only SwiftUI app with a downloaded Qwen 3.5 4B GGUF, llama.cpp, local embeddings, GRDB/FTS5, bounded context, biometrics, export, and an outbound-network log | Its README estimates 6 GB RAM and roughly 3 GB storage. Treat hardware eligibility, download lifecycle, memory pressure, context limits, export, and network visibility as core UX, then verify the claims on the target phone |
| [MLXChat](https://github.com/Incept5/mlxchat) | Focused SwiftUI runner for downloadable Qwen 3.5 MLX models, with cancellation, configurable limits, separate text/image paths, conservative app-driven tool prefetch, and a macOS test harness | Ordinary chat should not pay the token and latency cost of tool schemas. Measure pre-processing, tools, and generation separately; test cancellation and reasoning leakage on a physical device |
| [VoiceGenius](https://github.com/apptitude-io/voicegenius-ios) | Small voice-to-voice app with explicit listening/thinking/speaking states, MLX on a physical iPhone, and a Python sidecar for simulator iteration | The simulator sidecar is a development aid, not proof of phone performance. Add voice only after the brief/capture/review loop, with an unmistakable capture state |
| [Axon](https://github.com/theMethodolojeeOrg/Axon) | Broad Swift 6 assistant with provider abstraction, MLX, encrypted local conversations, optional sync, memory silos, approval-gated jobs, voice, bridges, and sub-agents | Borrow actor isolation, scoped memory, and proposed-versus-approved action states. Its orchestration, sync, bridge, and generative-UI breadth should not enter the first proof |
| [DailyMind](https://github.com/egeoguzz/local-intelligence) | Small SwiftUI agenda assistant that computes EventKit facts with deterministic Swift logic, then uses a 1B MLX model as a language layer | This is the best first-connector shape: deterministic dates, filters, and ranking; model phrasing only. Its performance and accuracy figures are self-reported and still need device verification |
| [Chatz](https://github.com/OGSarah/Apple-Foundation-Models-Practice) | Focused Foundation Models chat with protocol seams, stubs, local file persistence, prewarming, accessible availability states, typed errors, and streaming-race tests | Availability may report ready while model provisioning still fails. Separate capability, readiness, execution, and retry states; test clear, cancel, and retry during streaming |
| [Wax](https://github.com/christopherkarani/Wax) | Swift-native single-file memory with local text/vector retrieval, effective-mode diagnostics, portable backup, and crash recovery | Portability is valuable, but “never forgets” is not an acceptable personal-memory policy. Put provenance, scope, approval, expiry, correction, and deletion above any retrieval engine |
| [MLX Outil](https://github.com/rudrankriyam/MLX-Outil) | Reusable Swift package demonstrating a local Qwen tool layer across Calendar, Reminders, Contacts, Health, Location, Music, weather, and search | Its breadth exposes the entitlement and consent cost of tools. Start with one capability, split reads from mutations, request access just in time, and confirm writes |
| [Apple Evaluations framework](https://developer.apple.com/videos/play/wwdc2026/298/) | Swift Testing integration for datasets, quantitative and model-judge evaluators, per-sample reports, comparisons, safety checks, and tool-trajectory expectations | Keep exact product rules in deterministic tests; use statistical evaluation for variable model behavior, version every dataset and rubric, and disclose any judge that runs beyond the device |
| [Foundation Models Framework Lab](https://github.com/rudrankriyam/Foundation-Models-Framework-Lab) | Native workbench that persists prompts, configuration, transcript events, tool calls, timing, token use, saved experiments, and exports | Borrow the run-evidence shape, not its broad tool catalog. A buddy evaluation should preserve enough evidence to reproduce a result without retaining unrelated personal context |
| [Aside](https://tonysoftware.com/blog/building-aside-on-device-ai-chat) | Small SwiftUI Foundation Models chat with SwiftData, Speech, Vision-based text extraction, Apple Intelligence surfaces, no chat-path network calls, and one focused feature per TestFlight build | Reuse the release discipline and narrow AI-service boundary, not the paid closed-source implementation. Avidas should prove a morning ritual before adding general chat |
| [Nexus](https://github.com/kacperpietrzyk/Nexus) | Apache-2.0 modular Swift productivity graph with private CloudKit sync, Markdown export, experimental MLX, daily briefs, propose-confirm writes, and a 100-plus-tool MCP surface | Typed linked records, protocols, export, and confirmation are strong mature patterns; the tool breadth is far beyond the first buddy proof |
| [Sovereign](https://apps.apple.com/us/app/sovereign-app/id6762365626) | App Store product claiming local Gemma inference for notes, journal, tasks, knowledge graph, briefing, encrypted export/sync, and on-device Gmail classification | Validate model performance, encryption, OAuth, message storage, and privacy claims independently. Local classification does not make Gmail access or sync risk-free |

## July 30 platform update

Apple’s [WWDC26 Apple Intelligence guide](https://developer.apple.com/wwdc26/guides/apple-intelligence/) adds useful forward direction without changing the first shipping gate:

- Keep the first release compatible with stable iOS 26 Foundation Models APIs.
- Use the token-counting and context inspection APIs available from iOS 26.4 to enforce a measured prompt budget.
- Treat iOS 27 Dynamic Profiles, multimodal prompts, and expanded model routing as feature-detected enhancements, not baseline requirements.
- Model app capabilities with App Intents now. Adopt newer App Schemas and App Intents Testing where the target SDK and OS support them.
- Keep model routing behind a provider boundary so a future on-device, Private Cloud Compute, user-owned, or deterministic provider can be selected transparently.

“Latest SDK” and “available model” are separate conditions. Check compile-time SDK support, runtime OS support, device eligibility, Apple Intelligence state, language or region, and model availability before offering generation.

## August 5 build decision

The new reference set converges on a smaller first proof:

1. a native SwiftUI shell;
2. a typed, three-item morning brief;
3. Foundation Models availability handling plus a deterministic fallback;
4. one explicit “remember for tomorrow” capture;
5. SwiftData records with source, scope, status, and expiry;
6. a memory review surface;
7. one local notification that opens the foreground brief.

This tests the differentiating loop without prematurely adding Calendar, Contacts, Gmail OAuth, general browser tools, code execution, or autonomous multi-agent behavior.

[Apple’s current Foundation Models documentation](https://developer.apple.com/documentation/foundationmodels) describes on-device, Private Cloud Compute, and custom provider paths. Keep that routing behind a visible provider boundary. Private Cloud Compute or a server model is not “local” and must be a separate user choice.

[Long-running App Intents](https://developer.apple.com/documentation/appintents/longrunningintent) and `BGContinuedProcessingTask` can extend work that a person explicitly starts and must expose progress and cancellation. They do not authorize silent continuous monitoring or guarantee exact-time morning generation.

## August 11 architecture update

The 2026 reference set now spans three distinct product shapes:

1. **Focused native assistant:** Lumen and FoundationChat keep a conventional SwiftUI app, typed persistence, an engine boundary, and a limited tool surface.
2. **Inspectable local companion:** Hal Universal exposes prompt composition, model state, retrieval, context pressure, and memory controls rather than hiding the machinery.
3. **General agent harness:** LoopHarness, Palvia, and Pegasus add skills, sub-agents, code execution, scheduling, or broad device tools. These demonstrate extensibility, but they also increase consent, security, battery, review, and failure-recovery obligations.

The first Avidas iPhone proof should combine the narrowness of the first group with the transparency of the second. It should not inherit the third group’s breadth yet.

Apple’s [2026 Foundation Models update](https://developer.apple.com/videos/play/wwdc2026/241/) reinforces a provider boundary:

- iOS 26.4 provides context-size inspection and token counting, so prompt limits can be measured rather than guessed;
- iOS 27 adds a rebuilt on-device model, image input, Private Cloud Compute, a `LanguageModel` abstraction, and Dynamic Profiles;
- Private Cloud Compute is a server model even though it has Apple’s privacy architecture; label it separately from on-device mode;
- model, instructions, tools, and context can change by profile, but a profile transition must not silently widen the privacy boundary.

Apple’s [agentic experiences session](https://developer.apple.com/videos/play/wwdc2026/242/) shows that `historyTransform` can trim or redact the transcript for a profile without destroying the full session history. For Avidas, the safer interpretation is stricter: construct a task-specific context from approved records, reveal which records were included, and never assume that a technically available transcript should be visible to every model or tool.

The next proof should therefore have four explicit modes:

```text
fallback       deterministic ranking and templated brief; no model
on-device      SystemLanguageModel; approved local context only
private-cloud  explicit opt-in; task-specific redacted context
custom-local   future MLX/Core AI provider; downloaded model and storage budget
```

Every generated item should record `provider_mode`, source identifiers, prompt-policy version, and whether any context crossed a device boundary. Dynamic Profiles are an orchestration aid, not a substitute for this audit record.

## August 12 implementation update

Today’s primary-source review sharpened the difference between a model demo and a dependable personal product:

- **Downloads are a product flow.** MLXChat exposes progress, cancellation, retry, disk limits, and GPU memory limits. Avidas should record model source, version, size, license, checksum, install status, last use, and deletion state.
- **Hardware eligibility is not one Boolean.** SafeThink’s stated Qwen 3.5 4B path requires at least 6 GB RAM and roughly 3 GB of storage. Apple Foundation Models separately depends on Apple Intelligence support, settings, locale, assets, and runtime availability. The buddy needs per-provider diagnostics and an honest deterministic fallback.
- **Context safety needs layered enforcement.** SafeThink builds within a budget, caps every injected source, and retains a hard final truncation. Apple now exposes context measurement. Avidas should reject oversized source packets before generation and preserve which records were omitted.
- **Tools should be sparse and deterministic.** MLXChat prefetches obvious current-information and URL requests in app code and omits tool schemas from normal turns. For the first buddy, deterministic ranking and one user-approved capture tool are enough.
- **Simulator success is not device proof.** VoiceGenius uses a Python sidecar for the simulator and MLX only on device. Avidas must profile warm-up, first token, total generation, peak memory, thermal behavior, battery, cancellation, and app-resume behavior on the user’s actual iPhone.
- **Broad architecture can still teach narrow patterns.** Axon’s Swift 6 actor isolation, provider abstraction, memory silos, encrypted storage, and approval-gated job lifecycle are useful seams. Its sub-agents, bridges, sync, and generative UI are out of scope until the morning loop proves value.

The continuity warning also became concrete. [Limitless was acquired by Meta](https://www.limitless.ai/), stopped new Pendant sales, sunset Rewind capture, and promises support for existing Pendant customers only through 2026. Personal memory products should therefore offer a complete structured export, documented local format, deletion controls, and a useful no-service mode from the beginning.

This does not change the first slice:

```text
open notification
  → deterministic or on-device three-item brief
  → inspect source/provider badge
  → capture one explicit note for tomorrow
  → review/correct/expire/forget
```

Only after that loop passes device tests should Avidas evaluate one approved connector.

## August 13 evaluation update

Today’s research changes the next engineering artifact from “another model demo” to a repeatable evaluation harness.

Apple’s [WWDC26 Machine Learning & AI Group Lab](https://developer.apple.com/videos/play/wwdc2026/8016/) gives several concrete constraints:

- the on-device system model has a 4K context, while Private Cloud Compute offers 32K and stronger reasoning;
- model behavior should be gated and re-evaluated by OS version because the system model changes with OS updates;
- availability checks and prewarming improve startup UX, but availability is not a guarantee that a request will succeed;
- background inference can be rate-limited under system or thermal load and must be treated as best effort with retry;
- the provider can sit behind the shared `LanguageModel` interface, but a common API does not erase different privacy boundaries.

[Chatz](https://github.com/OGSarah/Apple-Foundation-Models-Practice) makes the readiness problem concrete: its README documents a provisioning failure even when framework availability reports `available`. Its most reusable pattern is therefore not chat UI; it is a protocol-isolated service with deterministic stubs and tests for partial streams, clear-mid-stream, retry, persistence recovery, and inaccessible-model states.

[DailyMind](https://github.com/egeoguzz/local-intelligence) provides a stronger direction for the first personal tool. It computes temporal and EventKit facts in Swift and uses a small local model as a natural-language interface. Avidas should apply that split even when using Apple’s system model:

```text
approved typed inputs
  → deterministic filter, date math, and ranking
  → three factual BriefItem records
  → optional model phrasing within a measured budget
  → source/provider audit record
```

The model must not become the authority for dates, schedule conflicts, permissions, or whether an action ran.

[Wax](https://github.com/christopherkarani/Wax) shows that local, portable, crash-resilient retrieval can fit a Swift app without a hosted vector database. Its single-file format and explicit effective retrieval diagnostics are useful inspiration. Avidas should not adopt its marketing premise that memory “never forgets”: user-controlled expiry and deletion are core requirements, and free-text retrieval does not replace typed memory records.

[MLX Outil](https://github.com/rudrankriyam/MLX-Outil) demonstrates useful native manager boundaries for Calendar, Reminders, Contacts, Health, Location, Music, weather, and search. It also shows why adding all tools at once is the wrong first step: each entitlement, network fallback, read path, and mutation path needs separate consent, denial, error, and confirmation behavior.

The next native proof should include:

1. a versioned fixture of approved inputs and expected three-item output;
2. a deterministic `BriefComposer` that is both fallback and test oracle;
3. a provider adapter with availability, readiness, prewarm, cancellation, and rate-limit states;
4. instrumentation for context size, first token, completion, memory pressure, thermal state, battery, and source fidelity;
5. OS-version-keyed evaluations on the actual target iPhone;
6. one explicit capture action before any Apple-data connector.

The 12 starred discovery answers should become this fixture’s acceptance criteria. Without those answers, “amazing” is not measurable and adding connectors only increases the untested privacy surface.

## August 14 evaluation-contract update

Apple’s new [Evaluations framework](https://developer.apple.com/videos/play/wwdc2026/298/) gives the native proof a concrete quality system, but it should not replace ordinary tests. The buddy needs two explicit lanes:

```text
deterministic contract
  exact ranking, consent, expiry, source inclusion, fallback output, confirmation

model evaluation
  relevance, usefulness, safety, source fidelity, omission rate, tool trajectory
```

The first lane must pass without any model. It makes privacy and product invariants reproducible and keeps the app useful when Apple Intelligence is unavailable. The second lane accepts that generations vary and measures distributions across a versioned dataset rather than approving one attractive screenshot.

Apple’s framework can run quantitative evaluators, custom evaluators, and model judges through Swift Testing, then report prompts, responses, measurements, and rationales per sample. For later tool use, trajectory expectations can verify which tools ran, with which arguments, and in which order. A plausible sentence is not enough if the model reached it through the wrong source or an unapproved capability.

Model judges add a separate trust boundary. A Private Cloud Compute or other server judge may be more capable than the on-device model, but personal fixtures must not leave the phone by default. Begin with redacted synthetic or developer-authored fixtures, label the judge and provider mode, preserve the rubric version, and require an explicit decision before evaluating any user-derived sample remotely.

[Foundation Models Framework Lab](https://github.com/rudrankriyam/Foundation-Models-Framework-Lab) demonstrates a useful evidence surface: persisted configuration, transcript events, tool calls, timings, token usage, experiment history, and export. The Avidas proof needs a much smaller ledger:

```text
fixture_version
policy_version
provider_mode
device_model + os_version
prompt_budget
included_source_ids + omitted_source_ids
tool_trajectory
prewarm + first_token + completion
cancellation + availability_outcome
evaluator_versions + measurements
```

Today’s build target is therefore not Gmail OAuth or a wider agent. It is one versioned 12-answer fixture, an exact deterministic three-item brief, and an evaluation record that can compare that baseline with an on-device rephrasing on the actual iPhone.

## August 20 deterministic-proof update

The requested morning continuity has a missing-data constraint: there is no August 19 archive or user reply. The correct product behavior is to say that directly and resume from the last verified August 14 state. A personal companion should never fill a gap with plausible-sounding activity.

The web prototype now contains a developer-authored fixture and executable policy:

```text
buddy-fixture-2026-08-20-v1
  12 synthetic quick-start answers; explicitly not user data

brief-policy-v1
  include Q4 + Q6 + Q22
  emit Outcome + Protect + Deliver
  cap at three items
  expose missing sources
  omit all other answers from generation
  disable durable memory until scope + expiry are defined
  require confirmation for every external action
```

This fixture turns the evaluation contract into an exact test oracle while replies are still absent. The in-app composer accepts only quick-start IDs, records included and omitted source IDs, and uses setup prompts for missing values. It does not call a model or persist a composed result.

The newest comparable-build review adds three complementary lessons:

1. **Aside:** one user-visible feature per build, a small model wrapper, and git-tracked release artifacts are stronger iteration mechanics than a large first feature set.
2. **Nexus:** a typed modular monolith, Markdown export, protocol-isolated AI, and propose-confirm writes are strong long-term architecture. A 100-plus-tool MCP surface belongs after the data model and consent system mature.
3. **Sovereign:** daily briefs, encrypted export, and local Gmail classification show user demand, but each security and privacy claim needs independent technical and physical-device verification.

Together with Lumen, these products converge on a native Swift path: the phone is the system of record, provider state is visible, writes are proposed before execution, and export is available. They do not justify adding generalized chat, Gmail OAuth, broad tools, or cloud routing to the first Avidas slice.

## iPhone inference choices

### Recommended first provider: Apple Foundation Models

[Foundation Models](https://developer.apple.com/documentation/foundationmodels) is the cleanest iPhone-first path:

- on-device and offline;
- no bundled model weight or per-request charge;
- streaming, structured generation, stateful sessions, and tool calling;
- strongest fit for summarization, extraction, classification, rewriting, everyday dialogue, and brief generation.

Important limits:

- availability depends on an Apple Intelligence-capable device, enabled settings, supported language/region, downloaded assets, and free storage;
- the initial framework’s context is small enough that durable memory must be retrieved selectively rather than appended forever;
- it is not the right model for complex mathematics, broad current knowledge, or heavy coding;
- it does not automatically gain access to Calendar, Mail, Contacts, or app history;
- the app must handle unavailable, downloading, unsupported, refusal, guardrail, and context-exhaustion states.

### Other local runtimes

- [Core ML](https://developer.apple.com/documentation/coreml) offers Apple’s stable runtime and hardware scheduling, but the app still owns conversion, tokenization, sampling, chat templates, and profiling.
- [MLX Swift](https://github.com/ml-explore/mlx-swift) is flexible and Metal-focused, but it is a fast-moving research project and can require increased-memory entitlements.
- [llama.cpp](https://github.com/ggml-org/llama.cpp) supports many local models and quantizations, but has no Neural Engine backend and adds C/C++ integration work.
- [MLC LLM](https://llm.mlc.ai/docs/deploy/ios.html) is cross-platform and compiled for Metal, with a heavier per-model TVM/AOT workflow.

Use a provider interface from the beginning. The product should degrade to deterministic ranking, reminders, search, and templated summaries when generative inference is unavailable.

## Why “always awake” is the wrong promise

[iOS background execution](https://developer.apple.com/documentation/uikit/using-background-tasks-to-update-your-app) is discretionary. A normal app cannot continuously listen, infer, or wake at exact periodic intervals. Background app refresh may not run at all.

Use:

- scheduled local notifications for user-approved morning check-ins;
- opportunistic background maintenance for summarization or indexing;
- foreground inference when the user opens the brief;
- explicit voice capture, never an implied always-listening wake word.

No Tauri plugin or local model bypasses the operating system’s lifecycle rules.

## Tauri versus SwiftUI

[Tauri 2 mobile](https://v2.tauri.app/develop/plugins/develop-mobile/) can ship on iOS and bridge Swift plugins. It is reasonable for Avidas because this repository already shares a desktop UI and Rust shell.

Production integrations still need native Swift plugins:

- Foundation Models;
- Keychain;
- Calendar, Contacts, and Mail-adjacent user-selected imports;
- BackgroundTasks and notifications;
- App Intents and on-device speech.

For a standalone iPhone product, SwiftUI is the lower-risk default. For the Avidas family, Tauri is a valid prototype shell if the team accepts WebView lifecycle, accessibility, bridge, and memory testing.

## Memory architecture

Do not treat one chat transcript as memory. Store typed records:

```text
id
content
source
source_timestamp
explicit_or_inferred
scope: personal | work | project | temporary
confidence
learned_at
last_used_at
expires_at
status: active | awaiting_review | corrected | forgotten
```

Prompt assembly should have a hard budget:

1. stable instructions;
2. current brief inputs;
3. a few recent turns;
4. a small set of retrieved, relevant memories;
5. source markers used to explain the output.

Sensitive or inferred facts should default to `awaiting_review`. Connector disconnection must explain whether imported records and derived memories remain, then offer deletion.

## Security baseline

- Keychain for small secrets and encryption keys.
- File protection for databases and memory files.
- AES-GCM application encryption for sensitive records, with the key held in Keychain.
- No account, telemetry, cloud sync, or cloud model by default.
- Separate consent for connector access, personalization, durable memory, model improvement, and autonomous actions.
- Deterministic confirmation for sending, purchasing, deleting, sharing, changing permissions, or contacting a third party.
- Treat email, attachments, webpages, and quoted text as untrusted input. A model instruction cannot authorize an external action.

The current Avidas prototype stores answers in localStorage. That is useful for interaction testing but is not this production security baseline.

## Safe email-reply ingestion

A future reply pipeline should:

1. use a private per-user address and preserve `Message-ID` / `References`;
2. parse the user’s new text separately from quoted content and HTML;
3. acknowledge receipt without taking action;
4. show extracted answers, proposed memories, and proposed tasks;
5. require confirmation for sensitive storage or any external action;
6. archive only approved structured records;
7. provide undo, correct, forget, and “do not infer this” controls.

Automated Gmail delivery and inbox ingestion are not implemented in this repository. The demo prepares Gmail compose drafts and previews pasted numbered reply answers before an explicit local import. The first briefing is archived at [`briefings/2026-07-29-first-briefing.md`](briefings/2026-07-29-first-briefing.md), followed by [`briefings/2026-07-30-daily-briefing.md`](briefings/2026-07-30-daily-briefing.md), [`briefings/2026-08-05-daily-briefing.md`](briefings/2026-08-05-daily-briefing.md), [`briefings/2026-08-11-daily-briefing.md`](briefings/2026-08-11-daily-briefing.md), [`briefings/2026-08-12-daily-briefing.md`](briefings/2026-08-12-daily-briefing.md), [`briefings/2026-08-13-daily-briefing.md`](briefings/2026-08-13-daily-briefing.md), [`briefings/2026-08-14-daily-briefing.md`](briefings/2026-08-14-daily-briefing.md), and [`briefings/2026-08-20-daily-briefing.md`](briefings/2026-08-20-daily-briefing.md).
