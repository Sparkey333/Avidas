import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = await readFile(new URL('../src/js/buddy-data.js', import.meta.url), 'utf8');
const context = vm.createContext({});
vm.runInContext(`${source}\nthis.__buddyData = BuddyData;`, context);
const data = context.__buddyData;

test('discovery bank contains ten complete modules', () => {
  assert.equal(data.modules.length, 10);
  assert.deepEqual(Array.from(data.modules, module=>module.questions.length), Array(10).fill(10));
  assert.equal(data.questions.length, 100);
});

test('question identifiers are unique and sequential', () => {
  const ids = Array.from(data.questions, question=>question.id);
  assert.deepEqual(ids, Array.from({ length: 100 }, (_, index)=>index + 1));
  assert.equal(new Set(ids).size, 100);
});

test('quick start is a valid twelve-question subset', () => {
  assert.equal(data.quickStart.length, 12);
  assert.equal(new Set(data.quickStart).size, 12);
  assert.ok(data.quickStart.every(id=>data.questions.some(question=>question.id===id)));
  assert.ok(data.quickStart.includes(91), 'quick start includes explicit memory consent');
  assert.ok(data.quickStart.includes(99), 'quick start includes action confirmation');
});

test('sensitive modules are explicitly marked', () => {
  const sensitive = data.modules.filter(module=>module.sensitive).map(module=>module.id);
  assert.deepEqual(Array.from(sensitive), ['wellbeing', 'life-admin']);
  assert.equal(data.questions.filter(question=>question.sensitive).length, 20);
});

test('research references use secure source URLs', () => {
  assert.equal(data.generated, '2026-08-20');
  assert.ok(data.research.length >= 30);
  assert.ok(data.research.every(item=>item.url.startsWith('https://')));
  assert.ok(data.research.some(item=>item.name === 'Aside · 13-build on-device case study'));
  assert.ok(data.research.some(item=>item.name === 'Nexus · local-first Apple productivity graph'));
  assert.ok(data.research.some(item=>item.name === 'Sovereign · on-device second brain'));
  assert.ok(data.research.some(item=>item.name === 'Apple Evaluations framework · WWDC26'));
  assert.ok(data.research.some(item=>item.name === 'Foundation Models Framework Lab'));
  assert.ok(data.research.some(item=>item.name === 'Apple ML & AI Group Lab · WWDC26'));
  assert.ok(data.research.some(item=>item.name === 'DailyMind'));
  assert.ok(data.research.some(item=>item.name === 'Chatz'));
  assert.ok(data.research.some(item=>item.name === 'Wax'));
  assert.ok(data.research.some(item=>item.name === 'MLX Outil'));
  assert.ok(data.research.some(item=>item.name === 'Lumen'));
  assert.ok(data.research.some(item=>item.name === 'Localight'));
  assert.ok(data.research.some(item=>item.name === 'FoundationChat'));
  assert.ok(data.research.some(item=>item.name === 'Palvia'));
  assert.ok(data.research.some(item=>item.name === 'LoopHarness'));
  assert.ok(data.research.some(item=>item.name === 'Hal Universal'));
  assert.ok(data.research.some(item=>item.name === 'Pegasus'));
  assert.ok(data.research.some(item=>item.name === 'SafeThink'));
  assert.ok(data.research.some(item=>item.name === 'MLXChat'));
  assert.ok(data.research.some(item=>item.name === 'VoiceGenius'));
  assert.ok(data.research.some(item=>item.name === 'Axon'));
});

test('email renderers include the complete bank and bounded daily brief', () => {
  const first = data.renderFirstEmail();
  const daily = data.renderDailyEmail();
  assert.match(first, /1\. ★ What is the main reason/);
  assert.match(first, /100\. How should you review/);
  assert.equal((first.match(/^\d+\. ★ /gm) || []).length, 12);
  assert.match(daily, /Yesterday:/);
  assert.match(daily, /Today:/);
  assert.match(data.mail.dailySubject, /August 20/);
  assert.match(daily, /Run the exact three-item composer/);
  assert.match(daily, /versioned, developer-authored 12-answer fixture/);
  assert.match(daily, /Do not reply with passwords/);
});

test('deterministic fixture produces an exact three-item sourced brief', () => {
  const composed = data.composeBrief(data.demoFixture.answers);
  assert.equal(composed.fixtureVersion, 'buddy-fixture-2026-08-20-v1');
  assert.equal(composed.policyVersion, 'brief-policy-v1');
  assert.equal(composed.providerMode, 'fallback');
  assert.deepEqual(Array.from(composed.items, item=>item.title), ['Outcome', 'Protect', 'Deliver']);
  assert.deepEqual(Array.from(composed.ledger.includedSourceIds), [4, 6, 22]);
  assert.equal(composed.ledger.generatedItemCount, 3);
  assert.equal(composed.ledger.maximumItemCount, 3);
  assert.equal(composed.ledger.exactFallbackUsed, true);
  assert.equal(composed.ledger.durableMemoryApproved, false, 'expiry is not defined, so no durable memory is approved');
  assert.equal(composed.ledger.externalActionsRequireConfirmation, true);
});

test('composer ignores non-quick-start input and exposes missing sources', () => {
  const composed = data.composeBrief({
    4: 'Ship one tested vertical slice.',
    5: 'This non-quick-start answer must not enter the proof.',
    91: 'No durable memory.'
  });
  assert.deepEqual(Array.from(composed.ledger.includedSourceIds), [4]);
  assert.deepEqual(Array.from(composed.ledger.omittedSourceIds), [91]);
  assert.equal(composed.items[0].detail, 'Ship one tested vertical slice.');
  assert.equal(composed.items[1].status, 'setup-needed');
  assert.equal(composed.items[2].status, 'setup-needed');
  assert.doesNotMatch(data.renderRunLedger(composed), /\b5\b/);
});

test('reply parser extracts explicit answers and ignores quoted content', () => {
  const parsed = Array.from(data.parseReply([
    '1: A calm plan for the day',
    'with no noisy feed',
    'Q4) Ship the first native proof',
    '> 6. What must you never miss?',
    'On Wed, Aug 5, 2026 at 8:00 AM Avidas wrote:',
    '6: This quoted answer must not import'
  ].join('\n')), item=>({ ...item }));
  assert.deepEqual(parsed, [
    { id: 1, answer: 'A calm plan for the day\nwith no noisy feed' },
    { id: 4, answer: 'Ship the first native proof' }
  ]);
});

test('reply parser rejects question text mistaken for an answer', () => {
  assert.deepEqual(Array.from(data.parseReply('1. What is the main reason you want a daily briefing?')), []);
});

test('generated visuals are present in the frontend assets', async () => {
  const [orb, rings, lattice] = await Promise.all([
    readFile(new URL('../src/assets/buddy-orb.png', import.meta.url)),
    readFile(new URL('../src/assets/buddy-memory-rings.png', import.meta.url)),
    readFile(new URL('../src/assets/buddy-evaluation-lattice.png', import.meta.url))
  ]);
  assert.ok(orb.byteLength > 10_000);
  assert.ok(rings.byteLength > 10_000);
  assert.ok(lattice.byteLength > 10_000);
});
