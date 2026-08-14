# Avidas Morning Buddy — daily briefing

**Friday, August 14, 2026 · email-ready archive**

Good morning. Make the briefing measurable before making it intelligent. The next useful build is one versioned 12-answer fixture, an exact no-model three-item brief, and evidence that shows whether an on-device model improved or damaged it.

## Yesterday → today

Yesterday:

- The August 13 review changed the next artifact from another chat demo into a deterministic `BriefComposer`, a fixed three-item fixture, and an OS-versioned physical-device evaluation gate.
- DailyMind, Chatz, Wax, and MLX Outil reinforced deterministic date logic, protocol seams, lifecycle-aware memory, and one narrowly permissioned capability.
- Gmail remained a user-controlled compose-and-paste handoff. This automation still has no mail or inbox authorization.

Today:

- Apple’s [Evaluations framework](https://developer.apple.com/videos/play/wwdc2026/298/) provides a native way to measure variable model behavior through Swift Testing, per-sample reports, custom metrics, model judges, comparisons, safety checks, and later tool-trajectory expectations.
- [Foundation Models Framework Lab](https://github.com/rudrankriyam/Foundation-Models-Framework-Lab) demonstrates the evidence worth preserving: configuration, transcript events, tool calls, timing, token usage, experiments, and exports.
- These patterns do not replace the deterministic spine. Exact ranking, consent, expiry, source inclusion, fallback output, and confirmation rules still belong in ordinary tests that run without a model.
- A model judge may use Private Cloud Compute or another server model. That is a separate privacy boundary; personal fixtures must not leave the phone by default.

## Your three decisions

1. **Freeze a versioned fixture from the 12 starred answers.** Turn each answer into approved input, expected inclusion or exclusion, source evidence, and an action-confirmation rule.
2. **Create two test lanes.** Keep product invariants in exact Swift tests; evaluate only the variable phrasing, safety, source fidelity, and eventual tool trajectory statistically.
3. **Preserve run evidence on the actual iPhone.** Record fixture and policy versions, provider mode, device and OS, prompt budget, included and omitted sources, trajectory, latency, cancellation, thermal state, and evaluator results.

## What today’s builds teach

- **Apple Evaluations framework:** generative features break the same-input/same-output assumption. Measure distributions over a reviewed dataset, inspect every failed sample, and compare one controlled change at a time.
- **Tool trajectory evaluation:** a plausible final sentence can still be wrong if the model used an unapproved tool, incorrect argument, or unsafe order. Evaluate how the answer was reached, not only how it reads.
- **Model judges:** qualitative scoring can help with relevance and usefulness, but the judge needs a versioned rubric and an explicit provider label. Prefer redacted synthetic or developer-authored fixtures before any user-derived sample.
- **Foundation Models Framework Lab:** a polished chat screen is weak proof. Persist enough run evidence to reproduce an outcome, while excluding unrelated personal context and supporting deletion.

## Recommended evaluation contract

```text
12 approved answers
  → versioned fixture + expected three-item output
  → deterministic BriefComposer tests
  → optional on-device phrasing
  → quantitative + reviewed qualitative evaluation
  → physical-device run ledger
```

The first ledger can stay small:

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

Do not add Gmail OAuth, Calendar write access, Contacts, Health, background listening, code execution, or autonomous agents before this contract passes with Apple Intelligence unavailable and available.

## Reply format

Reply with numbered answers to **1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99**, plus:

- first capability: `capture` (recommended), `reminders read-only`, or `calendar read-only`;
- shell: `SwiftUI` (recommended) or `Tauri`;
- iPhone model, iOS version, free storage, and whether Apple Intelligence is enabled;
- target brief length and one example of a perfect three-item morning brief.

The complete 100-question direction bank remains in [`2026-07-29-first-briefing.md`](2026-07-29-first-briefing.md). Do not include passwords, API keys, account numbers, medical records, or another person’s private information.

## Integrated visual direction

![A translucent 3D buddy orb with a twelve-node evaluation lattice](../../src/assets/buddy-evaluation-lattice.png)

Today’s `src/assets/buddy-evaluation-lattice.png` turns the 12 starred answers into a visual system: the orb is the bounded companion, the nodes are versioned acceptance points, and the rings are the deterministic baseline. It joins the two prior local 3D studies and is integrated into the in-app hero and reply workbench.

The image is a repository asset, not a Gmail attachment. Any future image or 3D generation pipeline still needs provider and rights provenance, reviewed prompts, storage limits, and a user-approved attachment path. Visual generation must never block the useful text brief.

## Delivery boundary

This automation has no Gmail action, recipient, or inbox authorization. The app can open a prefilled Gmail compose window and review pasted numbered reply text locally; it cannot send, receive, or archive replies automatically.
