import { rank } from './rank.js';
import { formatTime } from './time.js';
import { parseDate } from './date.js';

/**
 * Age in whole years on the given day. A birthday on that day counts, and
 * someone born on 29 February turns a year older on 1 March in other years.
 */
export function ageOn(dob, day) {
  const [birthYear, birthMonth, birthDay] = parseDate(dob);
  const [year, month, date] = parseDate(day);
  const hadBirthday = month > birthMonth || (month === birthMonth && date >= birthDay);
  return year - birthYear - (hadBirthday ? 0 : 1);
}

// Youngest first, which is also the order they are printed in.
const CATEGORIES = [
  { category: 'Senior', from: 0 },
  { category: 'V40', from: 40 },
  { category: 'V50', from: 50 },
  { category: 'V60', from: 60 },
];
export const PRIZE_PLACES = 3;

const categoryOf = (runner, raceDay) => {
  const age = ageOn(runner.dob, raceDay);
  return CATEGORIES.findLast((c) => age >= c.from).category;
};

/**
 * Category results for each sex, in category order, skipping categories with
 * no finishers. Each lists its top three; anyone tied for third is listed too.
 * Category positions are shared on equal times, as overall.
 */
export function categoryResults(placed, raceDay) {
  const results = [];
  for (const sex of ['F', 'M']) {
    for (const { category } of CATEGORIES) {
      const members = placed.filter((r) => r.sex === sex && categoryOf(r, raceDay) === category);
      if (members.length === 0) continue;
      // rank() writes its result to `position`, so keep the overall one aside.
      const runners = rank(members.map((r) => ({ ...r, overall: r.position })))
        .map(({ position, overall, ...r }) => ({ ...r, position: overall, categoryPosition: position }))
        .filter((r) => r.categoryPosition <= PRIZE_PLACES);
      results.push({ sex, category, runners });
    }
  }
  return results;
}

const SEX_TITLES = { F: 'Women', M: 'Men' };

export function renderCategories(placed, raceDay) {
  const categories = categoryResults(placed, raceDay);
  if (categories.length === 0) return '';
  const lines = ['', 'Category results'];
  for (const { sex, category, runners } of categories) {
    lines.push('', `${SEX_TITLES[sex]} ${category}`);
    for (const r of runners) {
      lines.push(`${String(r.categoryPosition).padStart(3)}. ${r.name.padEnd(18)} ${formatTime(r.seconds).padStart(5)}  overall ${r.position}`);
    }
  }
  return lines.join('\n');
}
