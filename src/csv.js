import { formatTime } from './time.js';

const quote = (value) => {
  const text = String(value ?? '');
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

// Layout the county website accepts for uploads.
export function toCsv({ placed, dnf }) {
  const rows = [
    ['position', 'bib', 'name', 'club', 'time'],
    ...placed.map((r) => [r.position, r.bib, r.name, r.club, formatTime(r.seconds)]),
    ...dnf.map((r) => ['DNF', r.bib, r.name, r.club, '']),
  ];
  return rows.map((row) => row.map(quote).join(',')).join('\n');
}
