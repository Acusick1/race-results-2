/** Read a YYYY-MM-DD date as [year, month, day], rejecting days that don't exist. */
export function parseDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text ?? ''));
  const [year, month, day] = match ? match.slice(1).map(Number) : [];
  const real = match && new Date(Date.UTC(year, month - 1, day)).getUTCDate() === day && month >= 1 && month <= 12;
  if (!real) throw new Error(`bad date "${text}", expected YYYY-MM-DD`);
  return [year, month, day];
}
