import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as fs from '../src/index.js';

const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)));

test('sprints that fit before leaving match the app', () => {
  // Printed by the app's own leave_time.dart on 26 Nov 2026.
  const cases = read('./app-leave-time-fixtures.json');
  assert.equal(cases.length, 75);
  for (const c of cases) {
    assert.equal(fs.sprintsThatFit({ minutesUntilLeave: c.minutesUntilLeave, sprintMinutes: c.sprint, breakMinutes: c.break }), c.fit, JSON.stringify(c));
  }
});

test('energy picks the sprint', () => {
  assert.deepEqual(fs.presetForEnergy('low'), { id: 'just5', minutes: 5, breakMinutes: 2 });
  assert.equal(fs.presetForEnergy('okay').minutes, 25);
  assert.equal(fs.presetForEnergy('high').minutes, 50);
  assert.throws(() => fs.presetForEnergy('meh'), RangeError);
  assert.deepEqual([5, 10, 25, 45, 90].map(fs.breakFor), [2, 2, 5, 9, 15]);
});

test('time guess multiplier', () => {
  assert.equal(fs.guessRatio(45, 15), 3);
  assert.equal(fs.guessRatio(0, 15), null);
  const m = fs.guessMultiplier([
    { guessMinutes: 10, actualMinutes: 30 },
    { guessMinutes: 15, actualMinutes: 30 },
    { guessMinutes: 10, actualMinutes: 240 }, // the wild day
    { guessMinutes: 20, actualMinutes: 0 }, // never worked on: ignored
  ]);
  assert.deepEqual(m, { factor: 3, count: 3 });
  assert.equal(fs.planFor(20, 3), 60);
  assert.equal(fs.planFor(10, 1.6), 15);
  assert.equal(fs.planFor(5, 0.2), 5);
  assert.equal(fs.guessMultiplier([]), null);
});

test('hyperfocus guard', () => {
  const at = (h, m) => new Date(2026, 10, 26, h, m);
  const history = [
    { startedAt: at(9, 0), endedAt: at(9, 50), focusedMinutes: 50 },
    { startedAt: at(9, 55), endedAt: at(10, 45), focusedMinutes: 50 }, // 5-minute gap: same run
  ];
  assert.equal(fs.focusRunBefore(history, at(10, 50)), 100);
  assert.equal(fs.needsLongBreak(history, at(10, 50)), true);
  assert.equal(fs.focusRunBefore(history, at(11, 0)), 0); // a 15-minute rest resets it
  assert.equal(fs.needsLongBreak(history.slice(1), at(10, 50)), false);
});

test('a card is never drawn twice in a row', () => {
  for (let last = 0; last < 30; last++) {
    for (const r of [0, 0.3, 0.999]) assert.notEqual(fs.drawCard(30, () => r, last), last);
  }
  assert.equal(fs.drawCard(1), 0);
});

test('the data is complete in every language', () => {
  const cards = read('../data/stuck-cards.json');
  const steps = read('../data/task-steps.json');
  const langs = Object.keys(cards.languages);
  assert.equal(langs.length, 12);
  for (const l of langs) {
    assert.equal(cards.cards[l].length, 30, `cards ${l}`);
    assert.equal(steps.tasks[l].length, 10, `tasks ${l}`);
    for (const t of steps.tasks[l]) assert.equal(t.steps.length, 5, `${l} ${t.id}`);
  }
});
