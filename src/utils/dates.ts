const pad = (n: number) => String(n).padStart(2, '0');

export const toISODate = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const todayStr = (): string => toISODate(new Date());

export const isValidDateStr = (s: unknown): s is string =>
  typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(parseDate(s).getTime());

/** Parses YYYY-MM-DD as local midnight (avoids UTC shifts). */
export function parseDate(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(s: string, n: number): string {
  const d = parseDate(s);
  d.setDate(d.getDate() + n);
  return toISODate(d);
}

/** Whole days from a to b (b - a). */
export function diffDays(a: string, b: string): number {
  const ms = parseDate(b).getTime() - parseDate(a).getTime();
  return Math.round(ms / 86400000);
}

export const dayNumberFor = (startDate: string, date: string): number => diffDays(startDate, date) + 1;
export const dateForDay = (startDate: string, day: number): string => addDays(startDate, day - 1);
export const weekOfDay = (day: number): number => Math.ceil(day / 7);

/** Monday of the week containing the given date. */
export function startOfWeek(s: string): string {
  const d = parseDate(s);
  const dow = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - dow);
  return toISODate(d);
}

export function formatDate(s: string): string {
  if (!isValidDateStr(s)) return '—';
  return parseDate(s).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatShort(s: string): string {
  return parseDate(s).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function formatWeekday(s: string): string {
  return parseDate(s).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

/** Last n dates, oldest first, ending today. */
export function lastNDays(n: number, today = todayStr()): string[] {
  return Array.from({ length: n }, (_, i) => addDays(today, i - (n - 1)));
}
