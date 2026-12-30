import test from 'node:test';
import assert from 'node:assert/strict';
import { toCsv } from '../src/csv.js';

test('lists finishers then DNFs, quoting commas', () => {
  const csv = toCsv({
    placed: [{ position: 1, bib: 4, name: 'Lee, Jo', club: 'Vale AC', seconds: 2400 }],
    dnf: [{ bib: 9, name: 'Al Moss' }],
  });
  assert.deepEqual(csv.split('\n').slice(1), ['1,4,"Lee, Jo",Vale AC,40:00', 'DNF,9,Al Moss,,']);
});
