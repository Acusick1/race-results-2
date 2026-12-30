const SEXES = ['F', 'M'];

/** Catch entry mistakes before they turn into wrong results. */
export function checkEntries(runners) {
  const problems = [];
  const bibs = new Set();

  for (const runner of runners) {
    const who = runner.name || `bib ${runner.bib}`;
    if (!Number.isInteger(runner.bib)) problems.push(`${who}: bib must be a number`);
    else if (bibs.has(runner.bib)) problems.push(`${who}: bib ${runner.bib} is used twice`);
    bibs.add(runner.bib);

    if (!runner.name) problems.push(`bib ${runner.bib}: no name`);
    if (!SEXES.includes(runner.sex)) problems.push(`${who}: sex must be F or M`);
    if (Number.isNaN(Date.parse(runner.dob))) problems.push(`${who}: bad date of birth`);
  }

  if (problems.length) throw new Error(problems.join('\n'));
  return runners;
}
