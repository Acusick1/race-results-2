import test from 'node:test';
import assert from 'node:assert/strict';
import { rank, buildResults } from '../src/rank.js';
import { readFinishes } from '../src/finishes.js';
import { parseTime, formatTime } from '../src/time.js';
import { renderSheet } from '../src/sheet.js';

test('equal times share a position', () => {
  const placed = rank([
    { name: 'c', seconds: 120 },
    { name: 'a', seconds: 100 },
    { name: 'd', seconds: 130 },
    { name: 'b', seconds: 120 },
  ]);
  assert.deepEqual(placed.map((r) => r.position), [1, 2, 2, 4]);
});

test('times round trip', () => {
  assert.equal(parseTime('1:02:03'), 3723);
  assert.equal(formatTime(3723), '1:02:03');
  assert.equal(formatTime(65), '1:05');
});

test('first crossing counts', () => {
  assert.equal(readFinishes('bib,time\n7,10:00\n7,10:01\n').get(7), 600);
});

test('DNF and unknown bibs are reported', () => {
  const result = buildResults([{ bib: 1, name: 'A' }], new Map([[9, 60]]));
  assert.equal(result.dnf.length, 1);
  assert.deepEqual(result.unknown, [9]);
  assert.match(renderSheet(result), /DNF[\s\S]*no entry found: 9/);
});
