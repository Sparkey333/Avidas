/* ============================================================
   Avidas Buddy — demo briefing and 100-question discovery bank
   ============================================================ */
const BuddyData = {
  generated: '2026-08-20',
  modules: [
    {
      id: 'outcomes',
      title: 'Outcomes & priorities',
      benefit: 'Defines what a useful buddy should change in your real day.',
      questions: [
        'What is the main reason you want a daily briefing?',
        'What would make it useful within the first week?',
        'What would success look like after 30 days?',
        'What are your three highest priorities right now?',
        'Which recurring problem consumes the most attention?',
        'What must you never miss?',
        'What should the buddy help you do less often?',
        'What should it help you do more consistently?',
        'Which decisions would benefit from better preparation?',
        'Which areas should it ignore unless you ask?'
      ]
    },
    {
      id: 'context',
      title: 'Roles & context',
      benefit: 'Keeps work, personal life, and temporary projects from bleeding together.',
      questions: [
        'Which roles currently matter most in your life?',
        'Which role should the morning brief prioritize?',
        'What kind of work do you do?',
        'What responsibilities recur every week?',
        'Which personal responsibilities affect your schedule?',
        'Which locations or time zones shape your day?',
        'Do work and personal context need separate profiles?',
        'Which active projects define your current season?',
        'Which upcoming transition should the buddy know about?',
        'Which contextual facts are temporary, and when do they expire?'
      ]
    },
    {
      id: 'time',
      title: 'Time, schedule & energy',
      benefit: 'Makes timing, reminders, and workload recommendations fit your rhythm.',
      questions: [
        'What time does your day usually begin?',
        'When should the briefing arrive?',
        'Should weekends use a different schedule?',
        'When are your usual focus periods?',
        'When are interruptions especially costly?',
        'Which calendar events require preparation?',
        'How much transition time do you need between events?',
        'When should the buddy warn about overbooking?',
        'At what time is a reminder too late to help?',
        'Should low-energy periods change task recommendations?'
      ]
    },
    {
      id: 'work',
      title: 'Work, projects & execution',
      benefit: 'Turns active commitments into a short, ranked action plan.',
      questions: [
        'What projects are active?',
        'Which project is most important this week?',
        'What deadlines are fixed?',
        'Which deadlines are flexible?',
        'Where are tasks currently managed?',
        'What qualifies as an overdue item?',
        'Which blockers should be surfaced immediately?',
        'Which meetings require briefs or follow-ups?',
        'How should competing priorities be ranked?',
        'What work may the buddy summarize but never retain?'
      ]
    },
    {
      id: 'people',
      title: 'People & communication',
      benefit: 'Supports real relationships without silently contacting anyone.',
      questions: [
        'Which people or groups are highest priority?',
        'Which senders should always be surfaced?',
        'Which senders are usually low priority?',
        'How quickly do you aim to respond to important messages?',
        'What constitutes an unanswered follow-up?',
        'Which relationships need regular check-ins?',
        'Should personal and professional contacts remain separated?',
        'May the buddy infer relationship importance from behavior?',
        'May it draft replies, and for which contacts?',
        'Must every external message require approval before sending?'
      ]
    },
    {
      id: 'learning',
      title: 'Information & learning',
      benefit: 'Sets a signal threshold so the brief informs rather than overwhelms.',
      questions: [
        'Which topics should be monitored?',
        'Which sources do you trust most?',
        'Which sources should be excluded?',
        'Do you prefer primary sources, summaries, or both?',
        'How recent must information be?',
        'What change is significant enough to report?',
        'Which topics need balanced viewpoints?',
        'How should uncertainty or disagreement be displayed?',
        'What are you currently learning?',
        'Should recurring items be suppressed when nothing changed?'
      ]
    },
    {
      id: 'wellbeing',
      title: 'Routines & wellbeing',
      benefit: 'Optional and sensitive: defines support without intrusive health inference.',
      sensitive: true,
      questions: [
        'Which routines support a good day?',
        'Which habits are you actively building?',
        'Which habits should never appear in notifications?',
        'Are there accessibility needs affecting delivery or format?',
        'Are there times when notifications should be completely silent?',
        'May the buddy use sleep or activity information?',
        'If so, for which exact purpose?',
        'What wellbeing suggestions feel supportive rather than intrusive?',
        'Which health-related topics should never be inferred?',
        'When should the buddy recommend professional help instead of advice?'
      ]
    },
    {
      id: 'life-admin',
      title: 'Home, travel, money & admin',
      benefit: 'Optional and sensitive: sets hard boundaries around household and financial data.',
      sensitive: true,
      questions: [
        'Which household responsibilities should be tracked?',
        'Which recurring bills or renewals matter?',
        'What spending information, if any, may be summarized?',
        'What financial information must never be retained?',
        'Which travel confirmations should be recognized?',
        'How early should travel disruptions be surfaced?',
        'Which documents or renewals have deadlines?',
        'Which purchases may be suggested but never executed?',
        'Which family information may appear in a brief?',
        'Whose information must be excluded without their consent?'
      ]
    },
    {
      id: 'format',
      title: 'Brief format & interaction',
      benefit: 'Shapes the daily ritual, timing, density, and feedback loop.',
      questions: [
        'How long should the default brief be?',
        'Do you prefer bullets, narrative, timeline, or cards?',
        'How many top priorities should appear?',
        'Should completed items disappear or remain visible?',
        'Do you want a “why this matters” explanation?',
        'Should every item show its source?',
        'What should trigger an immediate alert instead of waiting?',
        'Which channel should receive the brief?',
        'What are your quiet hours?',
        'How should feedback alter the next brief?'
      ]
    },
    {
      id: 'trust',
      title: 'Memory, consent & autonomy',
      benefit: 'Defines what can be remembered, inferred, automated, corrected, and deleted.',
      questions: [
        'May explicit answers be stored as memory?',
        'May the system infer preferences from behavior?',
        'Must inferred memories be approved before use?',
        'Which topics must never become durable memory?',
        'Which memories should expire automatically?',
        'Should personal, work, and project memories be isolated?',
        'May connected-source data be used only for retrieval, or also for memory?',
        'Which actions may happen automatically?',
        'Which actions always require confirmation?',
        'How should you review, correct, export, pause, or delete everything?'
      ]
    }
  ],
  quickStart: [1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, 99],
  mail: {
    firstSubject: 'Avidas Morning Buddy · first briefing + 100 questions',
    dailySubject: 'Avidas Morning Buddy · August 20 daily briefing',
    privacyNote: 'Do not reply with passwords, API keys, account numbers, medical records, or another person’s private information.'
  },
  today: {
    greeting: 'Good morning. Turn the questions into a proof you can inspect.',
    date: 'Thursday · August 20',
    runtime: 'Deterministic proof · answers stay in this browser',
    priorities: [
      {
        icon: '01',
        title: 'Run the exact three-item composer',
        detail: 'The demo now turns questions 4, 6, and 22 into a stable outcome, protection, and delivery brief. Missing answers become visible setup prompts instead of invented personal facts.',
        source: 'Brief policy v1 · no model',
        action: 'Answer quick start'
      },
      {
        icon: '02',
        title: 'Keep the product narrower than the agent landscape',
        detail: 'Aside, Lumen, Nexus, and Sovereign converge on native persistence, visible provider boundaries, and confirmation. Their broad chat, Gmail, MCP, and knowledge-graph surfaces are evidence to sequence features, not copy them all.',
        source: 'August 20 comparable-build review',
        action: 'Review inspiration'
      },
      {
        icon: '03',
        title: 'Move the deterministic contract to native Swift',
        detail: 'Rebuild this exact output as typed BriefItem records, persist the ledger locally, and test unavailable Apple Intelligence before allowing optional on-device rephrasing on a physical iPhone.',
        source: 'Foundation Models · SwiftData · Swift Testing',
        action: 'Open architecture'
      }
    ],
    yesterday: [
      'No August 19 archive or user reply is present, so this brief resumes from the last verified archive on August 14 instead of inventing continuity.',
      'The August 14 contract separated exact ranking, consent, expiry, sources, fallback, and confirmation from statistical evaluation of model phrasing.',
      'Gmail remained a user-controlled compose-and-paste handoff because this automation still has no mail or inbox authorization.'
    ],
    todaySummary: [
      'A versioned, developer-authored 12-answer fixture and brief-policy v1 now produce an exact three-item baseline plus included and omitted source IDs.',
      'Aside demonstrates one-feature-per-build discipline; Nexus demonstrates propose-confirm writes and a modular data graph; Sovereign demonstrates the value and added risk of local Gmail classification and encrypted export.',
      'The strongest v1 remains a native three-item ritual with one explicit capture action. Chat, broad tools, Gmail OAuth, and cloud routing remain separate later decisions.'
    ]
  },
  research: [
    {
      name: 'Aside · 13-build on-device case study',
      pattern: 'A small SwiftUI and Foundation Models chat app with SwiftData, Speech, Vision text extraction, Apple Intelligence surfaces, no chat-path network calls, and one focused feature per TestFlight build.',
      lesson: 'Use its release discipline and small AI service boundary. Avidas should validate the three-item ritual before adding chat, and should not copy the paid closed-source implementation.',
      url: 'https://tonysoftware.com/blog/building-aside-on-device-ai-chat'
    },
    {
      name: 'Nexus · local-first Apple productivity graph',
      pattern: 'Apache-2.0 modular Swift app spanning tasks, notes, meetings, calendar, people, CloudKit private sync, an experimental MLX assistant, daily briefs, and propose-confirm writes through a broad MCP surface.',
      lesson: 'Typed linked records, Markdown export, protocol-isolated AI, and propose-confirm are strong patterns. Its 100-plus tools are a mature integration surface, not an appropriate first-buddy scope.',
      url: 'https://github.com/kacperpietrzyk/Nexus'
    },
    {
      name: 'Sovereign · on-device second brain',
      pattern: 'App Store product claiming local Gemma inference across journal, tasks, OCR, knowledge graph, daily briefing, encrypted export and sync, plus on-device Gmail classification.',
      lesson: 'Study daily-brief and export value, but treat model performance, encryption, Gmail OAuth, message storage, and developer privacy claims as separate items to verify on the target device.',
      url: 'https://apps.apple.com/us/app/sovereign-app/id6762365626'
    },
    {
      name: 'Apple Evaluations framework · WWDC26',
      pattern: 'Swift Testing integration for datasets, quantitative and model-judge evaluators, per-sample reports, safety checks, comparisons, and tool-trajectory expectations.',
      lesson: 'Keep deterministic product rules in ordinary tests. Use evaluations for non-deterministic phrasing and agent behavior, version the dataset, inspect failures per sample, and disclose when a judge uses Private Cloud Compute or another server model.',
      url: 'https://developer.apple.com/videos/play/wwdc2026/298/'
    },
    {
      name: 'Foundation Models Framework Lab',
      pattern: 'Native iOS and macOS workbench that persists prompts, configuration, transcripts, tool calls, timing, token usage, experiments, and exported Swift across focused Foundation Models labs.',
      lesson: 'Build a small run ledger into the buddy proof: fixture, policy, provider, device and OS, included sources, omissions, trajectory, latency, cancellation, and evaluator results.',
      url: 'https://github.com/rudrankriyam/Foundation-Models-Framework-Lab'
    },
    {
      name: 'Apple ML & AI Group Lab · WWDC26',
      pattern: 'Primary-source guidance compares a 4K on-device context with 32K Private Cloud Compute, recommends OS-version evaluation gates, availability checks, prewarming, and best-effort background retries.',
      lesson: 'Create a fixed briefing evaluation set before prompt work, keep provider modes visibly separate, and treat availability as a capability probe rather than a promise that generation will succeed.',
      url: 'https://developer.apple.com/videos/play/wwdc2026/8016/'
    },
    {
      name: 'DailyMind',
      pattern: 'Small SwiftUI and MLX agenda assistant that computes EventKit facts with deterministic Swift logic, then uses a 1B local model as a natural-language layer.',
      lesson: 'Make ranking, dates, and schedule truth deterministic. Independently benchmark its self-reported model size, memory, accuracy, and device recommendations before adopting them.',
      url: 'https://github.com/egeoguzz/local-intelligence'
    },
    {
      name: 'Chatz',
      pattern: 'Focused Foundation Models app with protocol-based services, stubs, file persistence, accessibility states, typed errors, prewarming, and tests for streaming, retries, and race conditions.',
      lesson: 'Design unavailable and provisioned-but-failing states separately, keep model code behind a test seam, and test clear/cancel/retry while a response is still streaming.',
      url: 'https://github.com/OGSarah/Apple-Foundation-Models-Practice'
    },
    {
      name: 'Wax',
      pattern: 'Swift-native single-file local memory with text and vector retrieval, explicit effective-mode diagnostics, portable backup, and crash recovery.',
      lesson: 'A portable local index is useful only behind Avidas lifecycle rules: explicit capture, provenance, scope, expiry, correction, and deletion. Never equate retrieval with permission to remember.',
      url: 'https://github.com/christopherkarani/Wax'
    },
    {
      name: 'MLX Outil',
      pattern: 'Reusable Swift package demonstrating local Qwen tool calls across Calendar, Reminders, Contacts, Health, Location, Music, weather, and search.',
      lesson: 'Use its manager boundaries as inspiration, but do not expose the whole tool list. Split read from mutation, request each entitlement just in time, and confirm every write.',
      url: 'https://github.com/rudrankriyam/MLX-Outil'
    },
    {
      name: 'Apple Foundation Models · 2026',
      pattern: 'On-device generation and tools today; token inspection, Dynamic Profiles, and broader model routing are evolving.',
      lesson: 'Target stable APIs first, retrieve a small context, and feature-detect newer orchestration capabilities.',
      url: 'https://developer.apple.com/wwdc26/guides/apple-intelligence/'
    },
    {
      name: 'Lumen',
      pattern: 'Public-reference, closed-source SwiftUI assistant with Foundation Models, SwiftData, voice, tools, and optional Ollama.',
      lesson: 'Study its no-backend architecture, typed local persistence, Keychain secrets, provider choice, and explicit unavailable states without copying proprietary code.',
      url: 'https://github.com/eulicesl/lumen'
    },
    {
      name: 'LoopHarness',
      pattern: 'Open local-first Swift agent harness with a turn loop, Keychain-backed BYOK, Markdown memory, skills, sub-agents, voice, and share extensions.',
      lesson: 'Borrow its clear runtime and skill boundaries, but validate the morning ritual before adding autonomous sub-agents or broad scheduling.',
      url: 'https://github.com/getathelas/LoopHarness'
    },
    {
      name: 'Hal Universal',
      pattern: 'SwiftUI companion combining Foundation Models and MLX with visible prompts, token budgets, retrieval, memory decay, and a privacy-lock indicator.',
      lesson: 'Make model routing, prompt composition, context compression, and why a memory was retrieved inspectable at the moment of use.',
      url: 'https://github.com/markfriedlander/Hal-Universal'
    },
    {
      name: 'SafeThink',
      pattern: 'iPhone-only SwiftUI assistant using a downloaded Qwen 3.5 4B GGUF through llama.cpp, local embeddings, GRDB/FTS5, biometric lock, bounded context, and a visible outbound-network log.',
      lesson: 'Treat model size, RAM, disk, context budgeting, export, and every network request as first-class UX; verify its broad feature set independently on the target phone.',
      url: 'https://github.com/mfaizanshaikh/SafeThink'
    },
    {
      name: 'MLXChat',
      pattern: 'Focused SwiftUI Qwen 3.5 runner with cancellable model downloads, text/image runtime separation, conservative app-driven tool prefetch, and a macOS prompt/tool harness.',
      lesson: 'Keep ordinary turns tool-free, test prompts outside the phone UI, expose download and memory limits, and measure preprocessing separately from generation.',
      url: 'https://github.com/Incept5/mlxchat'
    },
    {
      name: 'VoiceGenius',
      pattern: 'Small voice-to-voice SwiftUI demo with local MLX inference on device and a Python sidecar only for simulator iteration.',
      lesson: 'Use explicit listening/thinking/speaking states and separate simulator convenience from physical-device proof; voice can follow the briefing loop instead of defining it.',
      url: 'https://github.com/apptitude-io/voicegenius-ios'
    },
    {
      name: 'Axon',
      pattern: 'Broad Swift 6 local-first assistant with provider abstraction, MLX, encrypted local conversations, optional sync, memory silos, approval-gated jobs, and real-time voice.',
      lesson: 'Borrow actor isolation, provider boundaries, memory scopes, and proposed-versus-approved job states; defer its orchestration, bridges, sync, and generative UI breadth.',
      url: 'https://github.com/theMethodolojeeOrg/Axon'
    },
    {
      name: 'Pegasus',
      pattern: 'Sideloaded iOS agent with local llama.cpp inference, embedded Python, atomic file IPC, broad tools, memory, and scheduled jobs.',
      lesson: 'Study its explicit runtime boundaries and local inference, but reject its private-API and silent-audio keep-alive patterns for an App Store product.',
      url: 'https://github.com/phoenixstrategyresearch/pegasus'
    },
    {
      name: 'Localight',
      pattern: 'Small native showcase that separates SDK availability from runtime model availability across iOS versions.',
      lesson: 'Keep the first vertical slice narrow and make every unavailable or unsupported state visible.',
      url: 'https://github.com/timokoethe/Localight'
    },
    {
      name: 'FoundationChat',
      pattern: 'Focused SwiftUI reference with Foundation Models, SwiftData conversations, streaming, summaries, tools, and availability states.',
      lesson: 'Use a small engine boundary and typed persisted records before adding a personal memory layer.',
      url: 'https://github.com/Dimillian/FoundationChat'
    },
    {
      name: 'Prysm',
      pattern: 'Multiplatform SwiftUI suite demonstrating guided output, context windows, token visibility, and production-oriented tests.',
      lesson: 'Make prompt budget and context compression visible instead of silently truncating personal history.',
      url: 'https://github.com/andrew-bierman/Prysm'
    },
    {
      name: 'Palvia',
      pattern: 'Native multi-agent iOS project with per-agent SwiftData memory, local embeddings, hybrid retrieval, and context compression.',
      lesson: 'Borrow memory isolation and retrieval fallbacks; defer broad agency, code execution, and browser automation.',
      url: 'https://github.com/samhjn/Palvia'
    },
    {
      name: 'Ba-Chan',
      pattern: 'Small on-device companion exploring procedural presence, speech, tiered local models, and source-aware long-term memory.',
      lesson: 'A companion can feel alive through transparent state and motion without inventing continuous awareness.',
      url: 'https://github.com/inthepond/Ba-Chan'
    },
    {
      name: 'Apple App Intents & Schemas',
      pattern: 'Typed actions and entities exposed to Shortcuts, Spotlight, and Siri, with newer schemas as progressive enhancement.',
      lesson: 'Expose a few bounded capabilities to the system instead of trying to keep a private agent always awake.',
      url: 'https://developer.apple.com/videos/play/wwdc2026/240/'
    },
    {
      name: 'Apple Journal',
      pattern: 'On-device suggestions reveal only what the user explicitly selects.',
      lesson: 'Use pickers and consented context instead of silently vacuuming personal data.',
      url: 'https://www.apple.com/legal/privacy/data/en/journaling-suggestions/'
    },
    {
      name: 'Limitless / Rewind',
      pattern: 'Searchable daily memory, summaries, and action extraction; acquired by Meta in 2025, with Rewind capture sunset and existing Pendant support promised only through 2026.',
      lesson: 'Recall has proven value, but passive capture creates bystander risk; durable export and a useful offline/no-service fallback protect users from product discontinuity.',
      url: 'https://www.limitless.ai/'
    },
    {
      name: 'Pi Journeys',
      pattern: 'Warm conversation, editable notes, and drafts that are not auto-sent.',
      lesson: 'Continuity can feel personal without pretending autonomy or taking external actions.',
      url: 'https://inflection.ai/labs/pi-journeys'
    },
    {
      name: 'Personal AI',
      pattern: 'Visible memory stack and Copilot-versus-Autopilot modes.',
      lesson: 'Separate assistive drafts from automated actions and expose what trained each response.',
      url: 'https://docs.personal.ai/documentation/training/memory-stack'
    },
    {
      name: 'Khoj',
      pattern: 'Open-source personal knowledge assistant with scheduled newsletters.',
      lesson: 'Strong architecture inspiration; simplify setup and keep iPhone privacy as the differentiator.',
      url: 'https://github.com/khoj-ai/khoj'
    }
  ]
};

BuddyData.questions = BuddyData.modules.flatMap((module, moduleIndex) =>
  module.questions.map((prompt, questionIndex) => ({
    id: moduleIndex * 10 + questionIndex + 1,
    module: module.id,
    moduleTitle: module.title,
    sensitive: Boolean(module.sensitive),
    prompt
  }))
);

BuddyData.demoFixture = {
  version: 'buddy-fixture-2026-08-20-v1',
  kind: 'developer-authored demonstration; contains no user data',
  answers: {
    1: 'Begin each day with a calm, bounded plan.',
    4: 'Complete one meaningful task before opening an infinite feed.',
    6: 'Never miss a fixed commitment or a promised follow-up.',
    10: 'Ignore health, finances, and other people’s private information unless explicitly selected.',
    17: 'Keep work and personal context in separate scopes.',
    22: 'Show the brief at 7:30 AM after I open the app.',
    23: 'Use a later, lighter weekend brief.',
    50: 'Summarize approved work inputs for this brief, but do not retain their raw text.',
    81: 'Three concise items that fit on one phone screen.',
    91: 'Yes, but only explicit answers after review.',
    93: 'Yes. Every inferred memory must be approved before use.',
    99: 'Sending, purchasing, deleting, sharing, permission changes, and contacting anyone.'
  }
};

BuddyData.briefPolicy = {
  version: 'brief-policy-v1',
  providerMode: 'fallback',
  sourceIds: [4, 6, 22],
  maximumItems: 3
};

BuddyData.composeBrief = function(rawAnswers){
  const answers = Object.fromEntries(
    Object.entries(rawAnswers || {})
      .map(([id, value]) => [Number(id), String(value || '').trim()])
      .filter(([id, value]) => BuddyData.quickStart.includes(id) && value)
  );
  const item = (id, title, missing) => ({
    id: `brief-${id}`,
    title,
    detail: answers[id] || missing,
    sourceId: answers[id] ? id : null,
    source: answers[id] ? `Discovery answer ${id}` : `Question ${id} · answer needed`,
    status: answers[id] ? 'approved-input' : 'setup-needed'
  });
  const items = [
    item(4, 'Outcome', 'Define what success should look like after 30 days.'),
    item(6, 'Protect', 'Define the commitment this buddy must never let you miss.'),
    item(22, 'Deliver', 'Choose when the morning briefing should appear.')
  ];
  const answeredIds = Object.keys(answers).map(Number).sort((left, right) => left - right);
  const includedSourceIds = BuddyData.briefPolicy.sourceIds.filter(id => Boolean(answers[id]));
  const omittedSourceIds = answeredIds.filter(id => !includedSourceIds.includes(id));
  const explicitStorageApproved = /^(yes|allow|approved|may)\b/i.test(answers[91] || '');

  return {
    fixtureVersion: BuddyData.demoFixture.version,
    policyVersion: BuddyData.briefPolicy.version,
    providerMode: BuddyData.briefPolicy.providerMode,
    items,
    ledger: {
      includedSourceIds,
      omittedSourceIds,
      generatedItemCount: items.length,
      maximumItemCount: BuddyData.briefPolicy.maximumItems,
      exactFallbackUsed: true,
      durableMemoryApproved: false,
      explicitStorageAnswerPresent: Boolean(answers[91]),
      explicitStorageApproved,
      inferredMemoryRequiresReview: true,
      externalActionsRequireConfirmation: true,
      retentionBoundary: answers[50] || 'No durable retention until scope and expiry are explicitly defined.'
    }
  };
};

BuddyData.renderRunLedger = function(composed){
  const ledger = composed.ledger;
  return [
    `fixture_version: ${composed.fixtureVersion}`,
    `policy_version: ${composed.policyVersion}`,
    `provider_mode: ${composed.providerMode}`,
    `included_source_ids: ${ledger.includedSourceIds.join(', ') || 'none'}`,
    `omitted_source_ids: ${ledger.omittedSourceIds.join(', ') || 'none'}`,
    `generated_items: ${ledger.generatedItemCount}/${ledger.maximumItemCount}`,
    `exact_fallback: ${ledger.exactFallbackUsed}`,
    `durable_memory: ${ledger.durableMemoryApproved ? 'approved' : 'not approved'}`,
    `inferred_memory_review: ${ledger.inferredMemoryRequiresReview ? 'required' : 'not required'}`,
    `external_action_confirmation: ${ledger.externalActionsRequireConfirmation ? 'required' : 'not required'}`
  ].join('\n');
};

BuddyData.renderFirstEmail = function(){
  const sections = BuddyData.modules.map(module => [
    module.title + (module.sensitive ? ' · optional and sensitive' : ''),
    ...module.questions.map((prompt, index) => {
      const id = BuddyData.questions.find(question => question.module === module.id && question.prompt === prompt).id;
      return `${id}. ${BuddyData.quickStart.includes(id) ? '★ ' : ''}${prompt}`;
    })
  ].join('\n')).join('\n\n');

  return [
    'Good morning. Before choosing a model, define the job, boundaries, memory rules, and daily ritual for your personal iPhone AI buddy.',
    '',
    'Reply to the 12 questions marked ★ first. The remaining 88 are optional depth; blank never means permission to infer.',
    '',
    sections,
    '',
    'Also include:',
    '- first tool: reminders, calendar, or capture',
    '- shell: SwiftUI or Tauri',
    '- your iPhone model and iOS version',
    '',
    BuddyData.mail.privacyNote
  ].join('\n');
};

BuddyData.renderDailyEmail = function(){
  const lines = [
    BuddyData.today.greeting,
    '',
    'Yesterday:',
    ...BuddyData.today.yesterday.map(item => `- ${item}`),
    '',
    'Today:',
    ...BuddyData.today.todaySummary.map(item => `- ${item}`),
    '',
    'Three decisions:',
    ...BuddyData.today.priorities.map((item, index) => `${index + 1}. ${item.title} — ${item.detail}`),
    '',
    'Reply with numbered answers for questions 1, 4, 6, 10, 17, 22, 23, 50, 81, 91, 93, and 99.',
    BuddyData.mail.privacyNote
  ];
  return lines.join('\n');
};

BuddyData.parseReply = function(raw){
  const answers = new Map();
  let currentId = null;
  const lines = String(raw || '').split(/\r?\n/);

  for(const line of lines){
    if(/^\s*>/.test(line)) continue;
    if(/^\s*On .+wrote:\s*$/i.test(line)) break;

    const match = line.match(/^\s*(?:q(?:uestion)?\s*)?(\d{1,3})\s*[:.)-]\s+(.+?)\s*$/i);
    if(match){
      const id = Number(match[1]);
      const question = BuddyData.questions.find(item => item.id === id);
      const answer = match[2].trim();
      if(!question || answer.toLowerCase() === question.prompt.toLowerCase()){
        currentId = null;
        continue;
      }
      answers.set(id, answer);
      currentId = id;
      continue;
    }

    const continuation = line.trim();
    if(currentId && continuation && !/^[-_=]{3,}$/.test(continuation)){
      answers.set(currentId, `${answers.get(currentId)}\n${continuation}`);
    }
  }

  return Array.from(answers, ([id, answer]) => ({ id, answer }))
    .sort((left, right) => left.id - right.id);
};
