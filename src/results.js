import { readFileSync } from 'node:fs';
import { readFinishes } from './finishes.js';
import { buildResults } from './rank.js';
import { renderSheet } from './sheet.js';
import { checkEntries } from './entries.js';
import { renderTeams } from './teams.js';
import { toCsv } from './csv.js';
import { renderCategories } from './categories.js';
import { parseDate } from './date.js';

const [entriesFile, finishesFile, format] = process.argv.slice(2);

if (!entriesFile || !finishesFile) {
  console.error('usage: node src/results.js <entries.json> <finishes.csv> [--csv]');
  process.exit(2);
}

const { race, date, runners } = JSON.parse(readFileSync(entriesFile, 'utf8'));
parseDate(date); // category ages need the race day, so check it before printing anything
const finishes = readFinishes(readFileSync(finishesFile, 'utf8'));

const results = buildResults(checkEntries(runners), finishes);

if (format === '--csv') {
  console.log(toCsv(results));
} else {
  console.log(renderSheet(results, `${race}, ${date}`));
  console.log(renderCategories(results.placed, date));
  console.log(renderTeams(results.placed));
}
