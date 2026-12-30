import test from 'node:test';
import assert from 'node:assert/strict';
import { ageOn, categoryResults, renderCategories } from '../src/categories.js';

const RACE_DAY = '2027-03-14';

test('a runner whose birthday is on race day has turned that age', () => {
  assert.equal(ageOn('1987-03-14', '2027-03-14'), 40);
  assert.equal(ageOn('1987-03-15', '2027-03-14'), 39);
  assert.equal(ageOn('1987-03-13', '2027-03-14'), 40);
});

test('a runner born on 29 February turns a year older on 1 March in other years', () => {
  assert.equal(ageOn('1988-02-29', '2028-02-29'), 40);
  assert.equal(ageOn('1987-02-28', '2027-02-28'), 40);
  assert.equal(ageOn('1988-02-29', '2027-02-28'), 38);
  assert.equal(ageOn('1988-02-29', '2027-03-01'), 39);
});

test('no finishers means no category section', () => {
  assert.equal(renderCategories([], RACE_DAY), '');
});

const runner = (name, sex, dob, position, seconds = position * 100) => ({ name, sex, dob, position, seconds });
const summary = (categories) =>
  categories.map((c) => [c.sex, c.category, c.runners.map((r) => [r.name, r.categoryPosition])]);

test('runners move up a category on the birthday that reaches it', () => {
  const placed = [
    runner('Senior 39', 'F', '1987-03-15', 1),
    runner('V40 today', 'F', '1987-03-14', 2),
    runner('V40 49', 'F', '1977-03-15', 3),
    runner('V50 today', 'F', '1977-03-14', 4),
    runner('V50 59', 'F', '1967-03-15', 5),
    runner('V60 today', 'F', '1967-03-14', 6),
  ];
  assert.deepEqual(summary(categoryResults(placed, RACE_DAY)), [
    ['F', 'Senior', [['Senior 39', 1]]],
    ['F', 'V40', [['V40 today', 1], ['V40 49', 2]]],
    ['F', 'V50', [['V50 today', 1], ['V50 59', 2]]],
    ['F', 'V60', [['V60 today', 1]]],
  ]);
});

test('each category lists its top three, sharing positions on equal times', () => {
  const placed = [
    runner('A', 'M', '1990-01-01', 1, 100),
    runner('Woman', 'F', '1990-01-01', 2, 110),
    runner('B', 'M', '1990-01-01', 3, 120),
    runner('C', 'M', '1990-01-01', 3, 120),
    runner('D', 'M', '1990-01-01', 5, 130),
  ];
  assert.deepEqual(summary(categoryResults(placed, RACE_DAY)), [
    ['F', 'Senior', [['Woman', 1]]],
    ['M', 'Senior', [['A', 1], ['B', 2], ['C', 2]]],
  ]);
});

test('runners tied for third place in a category are all listed', () => {
  const placed = [
    runner('A', 'M', '1990-01-01', 1, 100),
    runner('B', 'M', '1990-01-01', 2, 110),
    runner('C', 'M', '1990-01-01', 3, 120),
    runner('D', 'M', '1990-01-01', 3, 120),
    runner('E', 'M', '1990-01-01', 5, 130),
  ];
  assert.deepEqual(summary(categoryResults(placed, RACE_DAY)), [
    ['M', 'Senior', [['A', 1], ['B', 2], ['C', 3], ['D', 3]]],
  ]);
});

test('category results print with category and overall positions', () => {
  const placed = [runner('Nia Prosser', 'F', '1984-06-02', 2, 2465), runner('Owen Lathe', 'M', '1999-03-14', 1, 2292)];
  assert.equal(
    renderCategories(placed, RACE_DAY),
    [
      '',
      'Category results',
      '',
      'Women V40',
      '  1. Nia Prosser        41:05  overall 2',
      '',
      'Men Senior',
      '  1. Owen Lathe         38:12  overall 1',
    ].join('\n'),
  );
});
