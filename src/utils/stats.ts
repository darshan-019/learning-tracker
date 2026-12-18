import type { AppData, Subject, SubjectStats, Topic } from '../types';
import { addDays, formatShort, lastNDays, startOfWeek, todayStr } from './dates';

export const pct = (done: number, total: number): number => (total === 0 ? 0 : Math.round((done / total) * 100));

/** Progress / status for every subject, computed in a single pass over topics. */
export function statsBySubject(data: AppData): Record<string, SubjectStats> {
  const acc: Record<string, { total: number; completed: number; est: number; done: number }> = {};
  for (const s of data.subjects) acc[s.id] = { total: 0, completed: 0, est: 0, done: 0 };
  for (const t of data.topics) {
    const a = acc[t.subjectId];
    if (!a) continue;
    a.total += 1;
    a.est += t.estimatedHours;
    if (t.completed) {
      a.completed += 1;
      a.done += t.estimatedHours;
    }
  }
  const studied = new Set(data.logs.map((l) => l.subjectId));
  const out: Record<string, SubjectStats> = {};
  for (const s of data.subjects) {
    const a = acc[s.id];
    let status: SubjectStats['status'] = 'Not Started';
    if (a.total > 0 && a.completed === a.total) status = 'Completed';
    else if (a.completed > 0 || studied.has(s.id)) status = 'In Progress';
    out[s.id] = {
      total: a.total,
      completed: a.completed,
      pending: a.total - a.completed,
      progress: pct(a.completed, a.total),
      status,
      estHours: a.est,
      remainingHours: a.est - a.done,
    };
  }
  return out;
}

export function overallStats(topics: Topic[], subjectCount: number) {
  const total = topics.length;
  const completed = topics.filter((t) => t.completed).length;
  return { subjects: subjectCount, total, completed, pending: total - completed, progress: pct(completed, total) };
}

/** Dates on which the user did something: logged a session or completed a topic. */
export function activityDates(data: AppData): Set<string> {
  const set = new Set<string>();
  for (const l of data.logs) if (l.minutes > 0 || l.topicIds.length || l.completedTasks.length) set.add(l.date);
  for (const t of data.topics) if (t.completedAt) set.add(t.completedAt);
  return set;
}

/** Consecutive active days ending today (or yesterday, so the streak isn't lost before you study today). */
export function computeStreak(dates: Set<string>, today = todayStr()): number {
  let cur = dates.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (dates.has(cur)) {
    n += 1;
    cur = addDays(cur, -1);
  }
  return n;
}

export const totalHours = (data: AppData): number => data.logs.reduce((s, l) => s + l.minutes, 0) / 60;

const round1 = (n: number) => Math.round(n * 10) / 10;

export interface SeriesPoint {
  label: string;
  topics: number;
  tasks: number;
  hours: number;
}

function bucket(data: AppData, from: string, to: string): Omit<SeriesPoint, 'label'> {
  let topics = 0;
  let tasks = 0;
  let minutes = 0;
  for (const t of data.topics) if (t.completedAt && t.completedAt >= from && t.completedAt <= to) topics += 1;
  for (const l of data.logs) {
    if (l.date >= from && l.date <= to) {
      minutes += l.minutes;
      tasks += l.completedTasks.length;
    }
  }
  return { topics, tasks, hours: round1(minutes / 60) };
}

export function dailySeries(data: AppData, days: number): SeriesPoint[] {
  return lastNDays(days).map((d) => ({ label: formatShort(d), ...bucket(data, d, d) }));
}

export function weeklySeries(data: AppData, weeks: number): SeriesPoint[] {
  const thisWeek = startOfWeek(todayStr());
  return Array.from({ length: weeks }, (_, i) => {
    const start = addDays(thisWeek, -7 * (weeks - 1 - i));
    return { label: formatShort(start), ...bucket(data, start, addDays(start, 6)) };
  });
}

export function monthlySeries(data: AppData, months: number): SeriesPoint[] {
  const now = new Date();
  return Array.from({ length: months }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (months - 1 - i), 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const last = new Date(y, d.getMonth() + 1, 0).getDate();
    return {
      label: d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' }),
      ...bucket(data, `${y}-${m}-01`, `${y}-${m}-${String(last).padStart(2, '0')}`),
    };
  });
}

export const subjectName = (subjects: Subject[], id: string): string =>
  subjects.find((s) => s.id === id)?.name ?? 'Deleted subject';
