import { parseTime } from './time.js';

export function readFinishes(text) {
  const finishes = new Map();
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.startsWith('bib')) continue;
    const [bib, time] = line.split(',');
    // The clock can double-fire. The first crossing counts.
    if (!finishes.has(Number(bib))) finishes.set(Number(bib), parseTime(time));
  }
  return finishes;
}
