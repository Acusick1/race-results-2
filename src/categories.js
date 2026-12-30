import { rank } from './rank.js';
import { formatTime } from './time.js';

const ymd = (text) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
  if (!match) throw new Error(`bad date "${text}", expected YYYY-MM-DD`);
  return match.slice(1).map(Number);
};

/** Age in whole years on the given day. A birthday on that day counts. */
export function ageOn(dob, day) {
  const [by, bm, bd] = ymd(dob);
  const [y, m, d] = ymd(day);
  const hadBirthday = m > bm || (m === bm && d >= bd);
  return y - by - (hadBirthday ? 0 : 1);
}

const BANDS = [
  { category: 'V60', from: 60 },
  { category: 'V50', from: 50 },
  { category: 'V40', from: 40 },
  { category: 'Senior', from: 0 },
];
const ORDER = ['Senior', 'V40', 'V50', 'V60'];
export const PRIZES = 3;

export function categoryOf(runner, raceDay) {
  const age = ageOn(runner.dob, raceDay);
  return BANDS.find((band) => age >= band.from).category;
}

/**
 * Category results for each sex, in category order, skipping categories with
 * no finishers, listing the top three. Anyone tied for third is listed too.
 * Category positions are shared on equal times, as overall.
 */
export function categoryResults(placed, raceDay) {
  const results = [];
  for (const sex of ['F', 'M']) {
    for (const category of ORDER) {
      const members = placed.filter((r) => r.sex === sex && categoryOf(r, raceDay) === category);
      if (members.length === 0) continue;
      const runners = rank(members.map((r) => ({ ...r, overall: r.position }))).map(
        ({ position, overall, ...r }) => ({ ...r, position: overall, categoryPosition: position }),
      ).filter((r) => r.categoryPosition <= PRIZES);
      results.push({ sex, category, runners });
    }
  }
  return results;
}

const SEX_TITLES = { F: 'Women', M: 'Men' };

export function renderCategories(placed, raceDay) {
  const lines = ['', 'Category results'];
  for (const { sex, category, runners } of categoryResults(placed, raceDay)) {
    lines.push('', `${SEX_TITLES[sex]} ${category}`);
    for (const r of runners) {
      lines.push(`${String(r.categoryPosition).padStart(3)}. ${r.name.padEnd(18)} ${formatTime(r.seconds).padStart(5)}  overall ${r.position}`);
    }
  }
  return lines.join('\n');
}
