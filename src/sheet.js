import { formatTime } from './time.js';

const row = (pos, r, time) =>
  `${String(pos).padStart(3)}  ${String(r.bib).padStart(3)}  ${r.name.padEnd(18)} ${(r.club ?? 'Unattached').padEnd(18)} ${time}`;

export function renderSheet({ placed, dnf, unknown }, title = 'Results') {
  const lines = [title, '', ...placed.map((r) => row(r.position, r, formatTime(r.seconds)))];
  if (dnf.length) lines.push(...dnf.map((r) => row('-', r, 'DNF')));
  if (unknown.length) lines.push('', `Check these bibs, no entry found: ${unknown.join(', ')}`);
  return lines.join('\n');
}
