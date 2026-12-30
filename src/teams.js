export const TEAM_SIZE = 3;

/**
 * Club team race: add up the overall positions of each club's first three
 * finishers, lowest wins. Men's and women's teams are separate. Clubs with
 * fewer than three finishers don't score, and unattached runners never do.
 */
export function teamScores(placed, sex) {
  const clubs = new Map();
  // placed is already in finishing order
  for (const runner of placed) {
    if (runner.sex !== sex || !runner.club) continue;
    const counters = clubs.get(runner.club) ?? [];
    if (counters.length < TEAM_SIZE) counters.push(runner);
    clubs.set(runner.club, counters);
  }

  return [...clubs]
    .filter(([, counters]) => counters.length === TEAM_SIZE)
    .map(([club, counters]) => ({
      club,
      points: counters.reduce((sum, r) => sum + r.position, 0),
      last: counters.at(-1).position,
    }))
    // level on points: the club whose third runner finished first
    .sort((a, b) => a.points - b.points || a.last - b.last);
}

export function renderTeams(placed) {
  const lines = [];
  for (const [sex, title] of [['F', "Women's teams"], ['M', "Men's teams"]]) {
    const scores = teamScores(placed, sex);
    if (scores.length === 0) continue;
    lines.push('', title, ...scores.map((t, i) => `  ${i + 1}. ${t.club} (${t.points})`));
  }
  return lines.join('\n');
}
