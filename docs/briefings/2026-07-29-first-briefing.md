# Avidas Morning Buddy — first briefing

**Wednesday, July 29, 2026 · email-ready archive**

Good morning. The first useful version of your personal AI buddy should not begin with a model or an avatar. It should begin with a clear job, a bounded daily ritual, honest privacy promises, and rules for what it may remember or do.

Today’s direction:

1. Answer the 12 quick-start questions marked **★** first. That is enough to shape a useful prototype.
2. Use the remaining questions as optional modules, not a 100-field onboarding wall.
3. Reply in any format: question numbers, section headings, voice-note transcript, or plain prose. Blank means “not answered,” never permission to infer.
4. Do not include passwords, API keys, financial account numbers, medical records, or another person’s private data.

## Yesterday → today

Yesterday’s baseline:

- Avidas already had a Tauri 2 shell with an iOS target, a BYOK vault, a design system, and local browser persistence.
- It did not have a morning buddy, personal discovery flow, mobile shell, or secure on-device model integration.
- The existing key store uses localStorage. That is acceptable for a visual prototype, not for production secrets.

Today’s build:

- An iPhone-first Morning Buddy demo is now part of Avidas.
- The app includes a bounded daily briefing, 100-question discovery bank, research patterns, architecture view, and generated 3D hero art.
- The product path is local-first: Apple’s on-device system model where available, a consent gate for every source, retrieved memory with provenance, and confirmation before consequential actions.

## The 12-question quick start

1. **★** What is the main reason you want a daily briefing?
4. **★** What are your three highest priorities right now?
6. **★** What must you never miss?
10. **★** Which areas should it ignore unless you ask?
17. **★** Do work and personal context need separate profiles?
22. **★** When should the briefing arrive?
23. **★** Should weekends use a different schedule?
50. **★** Must every external message require approval before sending?
81. **★** How long should the default brief be?
91. **★** May explicit answers be stored as memory?
93. **★** Must inferred memories be approved before use?
99. **★** Which actions always require confirmation?

## The complete 100-question discovery bank

### 1–10 · Outcomes and priorities

1. What is the main reason you want a daily briefing?
2. What would make it useful within the first week?
3. What would success look like after 30 days?
4. What are your three highest priorities right now?
5. Which recurring problem consumes the most attention?
6. What must you never miss?
7. What should the buddy help you do less often?
8. What should it help you do more consistently?
9. Which decisions would benefit from better preparation?
10. Which areas should it ignore unless you ask?

### 11–20 · Roles and context

11. Which roles currently matter most in your life?
12. Which role should the morning brief prioritize?
13. What kind of work do you do?
14. What responsibilities recur every week?
15. Which personal responsibilities affect your schedule?
16. Which locations or time zones shape your day?
17. Do work and personal context need separate profiles?
18. Which active projects define your current season?
19. Which upcoming transition should the buddy know about?
20. Which contextual facts are temporary, and when do they expire?

### 21–30 · Time, schedule, and energy

21. What time does your day usually begin?
22. When should the briefing arrive?
23. Should weekends use a different schedule?
24. When are your usual focus periods?
25. When are interruptions especially costly?
26. Which calendar events require preparation?
27. How much transition time do you need between events?
28. When should the buddy warn about overbooking?
29. At what time is a reminder too late to help?
30. Should low-energy periods change task recommendations?

### 31–40 · Work, projects, and execution

31. What projects are active?
32. Which project is most important this week?
33. What deadlines are fixed?
34. Which deadlines are flexible?
35. Where are tasks currently managed?
36. What qualifies as an overdue item?
37. Which blockers should be surfaced immediately?
38. Which meetings require briefs or follow-ups?
39. How should competing priorities be ranked?
40. What work may the buddy summarize but never retain?

### 41–50 · People and communication

41. Which people or groups are highest priority?
42. Which senders should always be surfaced?
43. Which senders are usually low priority?
44. How quickly do you aim to respond to important messages?
45. What constitutes an unanswered follow-up?
46. Which relationships need regular check-ins?
47. Should personal and professional contacts remain separated?
48. May the buddy infer relationship importance from behavior?
49. May it draft replies, and for which contacts?
50. Must every external message require approval before sending?

### 51–60 · Information and learning

51. Which topics should be monitored?
52. Which sources do you trust most?
53. Which sources should be excluded?
54. Do you prefer primary sources, summaries, or both?
55. How recent must information be?
56. What change is significant enough to report?
57. Which topics need balanced viewpoints?
58. How should uncertainty or disagreement be displayed?
59. What are you currently learning?
60. Should recurring items be suppressed when nothing changed?

### 61–70 · Routines and wellbeing (optional and sensitive)

61. Which routines support a good day?
62. Which habits are you actively building?
63. Which habits should never appear in notifications?
64. Are there accessibility needs affecting delivery or format?
65. Are there times when notifications should be completely silent?
66. May the buddy use sleep or activity information?
67. If so, for which exact purpose?
68. What wellbeing suggestions feel supportive rather than intrusive?
69. Which health-related topics should never be inferred?
70. When should the buddy recommend professional help instead of advice?

### 71–80 · Home, travel, money, and administration (optional and sensitive)

71. Which household responsibilities should be tracked?
72. Which recurring bills or renewals matter?
73. What spending information, if any, may be summarized?
74. What financial information must never be retained?
75. Which travel confirmations should be recognized?
76. How early should travel disruptions be surfaced?
77. Which documents or renewals have deadlines?
78. Which purchases may be suggested but never executed?
79. Which family information may appear in a brief?
80. Whose information must be excluded without their consent?

### 81–90 · Brief format and interaction

81. How long should the default brief be?
82. Do you prefer bullets, narrative, timeline, or cards?
83. How many top priorities should appear?
84. Should completed items disappear or remain visible?
85. Do you want a “why this matters” explanation?
86. Should every item show its source?
87. What should trigger an immediate alert instead of waiting?
88. Which channel should receive the brief?
89. What are your quiet hours?
90. How should feedback alter the next brief?

### 91–100 · Memory, consent, and autonomy

91. May explicit answers be stored as memory?
92. May the system infer preferences from behavior?
93. Must inferred memories be approved before use?
94. Which topics must never become durable memory?
95. Which memories should expire automatically?
96. Should personal, work, and project memories be isolated?
97. May connected-source data be used only for retrieval, or also for memory?
98. Which actions may happen automatically?
99. Which actions always require confirmation?
100. How should you review, correct, export, pause, or delete everything?

## Recommended first architecture

1. **Experience:** an on-demand morning brief, capture inbox, and visible memory review.
2. **Policy:** connectors read the minimum required data; writes, sends, purchases, deletions, and sharing always pass deterministic confirmation rules.
3. **Inference:** Apple Foundation Models on eligible iPhones, with an availability-aware deterministic fallback. A cloud model is a separate, visible opt-in.
4. **Memory:** encrypted local records with source, scope, confidence, learned date, last-used date, and expiry.
5. **Proactivity:** scheduled local notifications. iOS does not permit a normal app to stay continuously awake or run exact background inference.
6. **Security:** Keychain for keys, file protection plus application-level encryption for sensitive records, and one-tap export/delete.

## Inspiration worth borrowing

- [Apple Foundation Models](https://developer.apple.com/documentation/foundationmodels): private on-device generation without bundling model weights.
- [Apple Journal privacy](https://www.apple.com/legal/privacy/data/en/journaling-suggestions/): user-selected context rather than silent collection.
- [Pi Journeys](https://inflection.ai/labs/pi-journeys): editable notes and draft-before-send behavior.
- [Personal AI Memory Stack](https://docs.personal.ai/documentation/training/memory-stack): visible, editable memory.
- [Khoj](https://github.com/khoj-ai/khoj): open-source personal knowledge and scheduled briefing patterns.
- [Limitless](https://www.limitless.ai/): the value—and privacy/continuity risk—of passive lifelogging.

The differentiator is not “an AI that knows everything.” It is **a private companion that helps you enter the day prepared, can show why it said something, and never confuses access with permission.**
