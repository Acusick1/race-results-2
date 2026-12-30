/** Give each finisher a position, sharing it on equal times. */
export function rank(finishers) {
  const sorted = [...finishers].sort((a, b) => a.seconds - b.seconds || a.name.localeCompare(b.name));
  let position = 0;
  return sorted.map((runner, index) => {
    if (index === 0 || runner.seconds !== sorted[index - 1].seconds) position = index + 1;
    return { ...runner, position };
  });
}

export function buildResults(entries, finishes) {
  const unknown = [...finishes.keys()].filter((bib) => !entries.some((e) => e.bib === bib));
  const finished = entries
    .filter((e) => finishes.has(e.bib))
    .map((e) => ({ ...e, seconds: finishes.get(e.bib) }));
  const dnf = entries.filter((e) => !finishes.has(e.bib));
  return { placed: rank(finished), dnf, unknown };
}
