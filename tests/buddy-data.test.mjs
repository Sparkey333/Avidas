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
  assert.equal(data.generated, '2026-07-30');
  assert.ok(data.research.length >= 9);
  assert.ok(data.research.every(item=>item.url.startsWith('https://')));
  assert.ok(data.research.some(item=>item.name === 'Lumen'));
  assert.ok(data.research.some(item=>item.name === 'Localight'));
});

test('generated visual is present in the frontend assets', async () => {
  const image = await readFile(new URL('../src/assets/buddy-orb.png', import.meta.url));
  assert.ok(image.byteLength > 10_000);
});
