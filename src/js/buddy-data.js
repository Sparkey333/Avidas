/* ============================================================
   Avidas Buddy — demo briefing and 100-question discovery bank
   ============================================================ */
const BuddyData = {
  generated: '2026-08-05',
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
    dailySubject: 'Avidas Morning Buddy · August 5 daily briefing',
    privacyNote: 'Do not reply with passwords, API keys, account numbers, medical records, or another person’s private information.'
  },
  today: {
    greeting: 'Good morning. Turn direction into one native proof.',
    date: 'Wednesday · August 5',
    runtime: 'Email-ready demo · answers stay in this browser',
    priorities: [
      {
        icon: '01',
        title: 'Send the first 100-question briefing, then answer 12',
        detail: 'The complete discovery bank belongs in the first Gmail draft for reference. The starred 12 remain the practical reply path.',
        source: 'Discovery bank · questions 1–100',
        action: 'Open email loop'
      },
      {
        icon: '02',
        title: 'Prototype brief + capture, not general agency',
        detail: 'Generate a typed three-item brief, capture one note for tomorrow, and show the source and memory status for each item.',
        source: 'FoundationChat · Prysm · Palvia',
        action: 'Review inspiration'
      },
      {
        icon: '03',
        title: 'Run the native availability spike on a real iPhone',
        detail: 'Prove Foundation Models availability, structured generation, local persistence, and the deterministic fallback before adding connectors.',
        source: 'Apple Foundation Models · SwiftData',
        action: 'Open architecture'
      }
    ],
    yesterday: [
      'No Avidas briefing update was recorded on August 4; the last archived build was July 30.',
      'That baseline already included the 100-question bank, 12-question quick start, and first 3D buddy study.',
      'The open decision remained SwiftUI versus Tauri and which single native capability should lead.'
    ],
    todaySummary: [
      'Added an email loop that prepares Gmail drafts and previews numbered reply answers before local import.',
      'Expanded the research set with FoundationChat, Prysm, Palvia, and Ba-Chan, while rejecting an unverifiable reference.',
      'Generated a second 3D study that makes consent, sourced memory, and bounded action visible.'
    ]
  },
  research: [
    {
      name: 'Apple Foundation Models · 2026',
      pattern: 'On-device generation and tools today; token inspection, Dynamic Profiles, and broader model routing are evolving.',
      lesson: 'Target stable APIs first, retrieve a small context, and feature-detect newer orchestration capabilities.',
      url: 'https://developer.apple.com/wwdc26/guides/apple-intelligence/'
    },
    {
      name: 'Lumen',
      pattern: 'Open-source SwiftUI assistant with Foundation Models, SwiftData, voice, tools, and optional Ollama.',
      lesson: 'Strong reference for a no-backend architecture, typed local persistence, Keychain secrets, and graceful provider choice.',
      url: 'https://github.com/eulicesl/lumen'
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
      pattern: 'Searchable daily memory, summaries, and action extraction.',
      lesson: 'Proven recall value, but passive capture creates bystander and product-continuity risk.',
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
