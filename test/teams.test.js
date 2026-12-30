import test from 'node:test';
import assert from 'node:assert/strict';
import { teamScores } from '../src/teams.js';
import { checkEntries } from '../src/entries.js';

const at = (position, club, sex = 'F') => ({ position, club, sex });

test('first three per club count, fewest points wins', () => {
  const placed = [at(1, 'Vale'), at(2, 'Ridge'), at(3, 'Ridge'), at(4, 'Ridge'), at(5, 'Vale'), at(6, 'Vale'), at(7, 'Vale')];
  assert.deepEqual(teamScores(placed, 'F').map((t) => [t.club, t.points]), [['Ridge', 9], ['Vale', 12]]);
});

test('short teams do not score', () => {
  assert.deepEqual(teamScores([at(1, 'Vale', 'M'), at(2, 'Vale', 'M')], 'M'), []);
});

test('duplicate bibs are rejected', () => {
  const runner = { bib: 1, name: 'A', sex: 'F', dob: '1990-01-01' };
  assert.throws(() => checkEntries([runner, { ...runner, name: 'B' }]), /used twice/);
});

test('dates of birth must be real YYYY-MM-DD dates', () => {
  const runner = { bib: 1, name: 'A', sex: 'F' };
  for (const dob of ['1987/03/14', '03/14/1987', '1987-3-14', '1987-02-30']) {
    assert.throws(() => checkEntries([{ ...runner, dob }]), /date of birth/, dob);
  }
  assert.doesNotThrow(() => checkEntries([{ ...runner, dob: '1988-02-29' }]));
});
