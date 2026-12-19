/**
 * All LocalStorage access lives here. Loading is defensive: anything missing, malformed or of the wrong type is
 * coerced to a safe default or dropped, and unreadable data is backed up instead of overwritten.
 */
import type { AppData, ChecklistItem, DayTask, StudyLog, Subject, Tool, Topic } from '../types';
import { DATA_VERSION, createSeedData } from '../data/seed';
import { isValidDateStr, todayStr } from '../utils/dates';
import { uid } from '../utils/text';

export const STORAGE_KEY = 'learning-tracker:v1';
const CORRUPT_KEY = `${STORAGE_KEY}:corrupt-backup`;

export interface LoadResult {
  data: AppData;
  warning: string | null;
  /** true when nothing was stored yet (first run) so the caller should persist the seed once. */
  fresh: boolean;
}

function refreshSeedData(previous: AppData, startDate: string): AppData {
  const updated = createSeedData(startDate);
  const keyOf = (topic: Topic) =>
    `${topic.subjectId}\u0000${topic.module}\u0000${topic.title.replace(/^project:\s*/i, '')}`;
  const previousTopics = new Map(previous.topics.map((topic) => [keyOf(topic), topic]));
  const topicIdMap = new Map<string, string>();
  const matchedIds = new Set<string>();

  updated.topics = updated.topics.map((topic) => {
    const old = previousTopics.get(keyOf(topic));
    if (old) {
      matchedIds.add(old.id);
      topicIdMap.set(old.id, topic.id);
    }
    const checklistItems = topic.checklistItems.map((item) => {
      const oldItem = previousTopics.get(`${topic.subjectId}\u0000${topic.module}\u0000${item.title}`);
      return oldItem ? { ...item, completed: oldItem.completed } : item;
    });
    const checklistDone = checklistItems.length > 0 && checklistItems.every((item) => item.completed);
    const completed = Boolean(old?.completed || checklistDone);
    return {
      ...topic,
      checklistItems,
      completed,
      completedAt: completed ? old?.completedAt ?? todayStr() : null,
      notes: old?.notes ?? topic.notes,
    };
  });

  const checklistKeys = new Set(
    updated.topics.flatMap((topic) =>
      topic.checklistItems.map((item) => `${topic.subjectId}\u0000${topic.module}\u0000${item.title}`),
    ),
  );
  const checklistParentId = updated.topics.find((topic) => topic.checklistItems.length > 0)?.id;
  for (const topic of previous.topics) {
    if (checklistKeys.has(`${topic.subjectId}\u0000${topic.module}\u0000${topic.title}`)) {
      matchedIds.add(topic.id);
      if (checklistParentId) topicIdMap.set(topic.id, checklistParentId);
    }
  }

  const seedSubjectIds = new Set(updated.subjects.map((subject) => subject.id));
  const seedTopicIds = new Set(updated.topics.map((topic) => topic.id));
  const extraSubjects = previous.subjects.filter((subject) => !seedSubjectIds.has(subject.id));
  const extraTopics = previous.topics.filter(
    (topic) =>
      topic.subjectId !== 'dsa-cpp' &&
      topic.subjectId !== 'english' &&
      !matchedIds.has(topic.id) &&
      !seedTopicIds.has(topic.id) &&
      !checklistKeys.has(`${topic.subjectId}\u0000${topic.module}\u0000${topic.title}`),
  );
  const seedToolIds = new Set(updated.tools.map((tool) => tool.id));
  const extraTools = previous.tools.filter((tool) => !seedToolIds.has(tool.id));

  return {
    ...updated,
    subjects: [...updated.subjects, ...extraSubjects],
    topics: [...updated.topics, ...extraTopics],
    tools: [...updated.tools, ...extraTools],
    dayTasks: previous.dayTasks.map((task) => ({
      ...task,
      topicId: topicIdMap.get(task.topicId) ?? task.topicId,
    })),
    logs: previous.logs.map((log) => ({
      ...log,
      topicIds: log.topicIds.map((id) => topicIdMap.get(id) ?? id),
    })),
    settings: { ...updated.settings, theme: previous.settings.theme },
  };
}

// ---------- coercion helpers ----------
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, d = ''): string => (typeof v === 'string' ? v : d);
const num = (v: unknown, d = 0): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const bool = (v: unknown): boolean => v === true;
const strArr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const dateOr = (v: unknown, d: string): string => (isValidDateStr(v) ? v : d);
const intOrNull = (v: unknown): number | null => {
  const n = typeof v === 'number' ? v : NaN;
  return Number.isInteger(n) && n >= 1 ? n : null;
};
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

function uniqueId(raw: unknown, seen: Set<string>, prefix: string): string {
  let id = str(raw).trim();
  if (!id || seen.has(id)) id = uid(prefix);
  seen.add(id);
  return id;
}

/** Validates arbitrary parsed JSON and returns clean AppData, or null if it is not recognisable. */
export function normalizeData(raw: unknown): AppData | null {
  if (!isObj(raw) || !Array.isArray(raw.subjects)) return null;
  const today = todayStr();

  const subjectIds = new Set<string>();
  const subjects: Subject[] = [];
  for (const r of arr(raw.subjects)) {
    if (!isObj(r) || !str(r.name).trim()) continue;
    subjects.push({
      id: uniqueId(r.id, subjectIds, 's-'),
      name: str(r.name).trim(),
      description: str(r.description),
      category: str(r.category, 'General'),
      startDate: dateOr(r.startDate, today),
      targetDate: dateOr(r.targetDate, today),
      createdAt: str(r.createdAt, new Date().toISOString()),
    });
  }

  const toolIds = new Set<string>();
  const tools: Tool[] = [];
  for (const r of arr(raw.tools)) {
    if (!isObj(r) || !str(r.name).trim()) continue;
    tools.push({
      id: uniqueId(r.id, toolIds, 'tool-'),
      name: str(r.name).trim(),
      category: str(r.category, 'Other'),
      description: str(r.description),
      url: str(r.url),
    });
  }

  const topicIds = new Set<string>();
  const topics: Topic[] = [];
  arr(raw.topics).forEach((r, i) => {
    if (!isObj(r) || !str(r.title).trim() || !subjectIds.has(str(r.subjectId))) return;
    const completed = bool(r.completed);
    const id = uniqueId(r.id, topicIds, 't-');
    const checklistItems: ChecklistItem[] = arr(r.checklistItems).flatMap((item, index) =>
      isObj(item) && str(item.title).trim()
        ? [{ id: str(item.id, `${id}-check-${index + 1}`), title: str(item.title).trim(), completed: bool(item.completed) }]
        : [],
    );
    topics.push({
      id,
      subjectId: str(r.subjectId),
      module: str(r.module),
      title: str(r.title).trim(),
      description: str(r.description),
      day: intOrNull(r.day),
      week: intOrNull(r.week),
      objectives: strArr(r.objectives),
      subtopics: strArr(r.subtopics),
      checklistItems,
      toolIds: strArr(r.toolIds).filter((id) => toolIds.has(id)),
      exercises: strArr(r.exercises),
      assignments: strArr(r.assignments),
      projects: strArr(r.projects),
      estimatedHours: Math.max(0, num(r.estimatedHours, 1)),
      completed,
      completedAt: completed ? dateOr(r.completedAt, today) : null,
      notes: str(r.notes),
      order: num(r.order, i + 1),
    });
  });

  const dayTasks: DayTask[] = [];
  const dtIds = new Set<string>();
  for (const r of arr(raw.dayTasks)) {
    const day = isObj(r) ? intOrNull(r.day) : null;
    if (!isObj(r) || !str(r.title).trim() || day === null) continue;
    dayTasks.push({
      id: uniqueId(r.id, dtIds, 'dt-'),
      day,
      title: str(r.title).trim(),
      subjectId: subjectIds.has(str(r.subjectId)) ? str(r.subjectId) : '',
      topicId: topicIds.has(str(r.topicId)) ? str(r.topicId) : '',
      slot: str(r.slot),
      notes: str(r.notes),
      done: bool(r.done),
    });
  }

  const logs: StudyLog[] = [];
  const logIds = new Set<string>();
  for (const r of arr(raw.logs)) {
    if (!isObj(r) || !isValidDateStr(r.date)) continue;
    logs.push({
      id: uniqueId(r.id, logIds, 'log-'),
      date: r.date,
      slot: str(r.slot),
      subjectId: subjectIds.has(str(r.subjectId)) ? str(r.subjectId) : '',
      topicIds: strArr(r.topicIds).filter((id) => topicIds.has(id)),
      minutes: Math.max(0, Math.round(num(r.minutes))),
      completedTasks: strArr(r.completedTasks),
      notes: str(r.notes),
    });
  }

  const s = isObj(raw.settings) ? raw.settings : {};
  return {
    version: DATA_VERSION,
    subjects,
    topics,
    tools,
    dayTasks,
    logs,
    settings: {
      theme: s.theme === 'dark' ? 'dark' : 'light',
      roadmapStartDate: dateOr(s.roadmapStartDate, today),
    },
  };
}

// ---------- persistence ----------
export function loadData(): LoadResult {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return {
      data: createSeedData(),
      warning: 'Browser storage is unavailable, so changes will not be saved. Export a JSON backup before closing.',
      fresh: false,
    };
  }
  if (raw === null) return { data: createSeedData(), warning: null, fresh: true };

  try {
    const parsed = JSON.parse(raw);
    if (isObj(parsed) && parsed.version !== DATA_VERSION) {
      const settings = isObj(parsed.settings) ? parsed.settings : {};
      const startDate = dateOr(settings.roadmapStartDate, todayStr());
      const previous = normalizeData(parsed);
      if (previous && parsed.version === DATA_VERSION - 1) {
        return {
          data: refreshSeedData(previous, startDate),
          warning: 'The roadmap was updated to the new 365-day learning plan. Your progress and custom items were kept.',
          fresh: false,
        };
      }
      return {
        data: createSeedData(startDate),
        warning: 'The roadmap was updated to the new 365-day learning plan. Your existing start date was kept.',
        fresh: false,
      };
    }
    const data = normalizeData(parsed);
    if (data) return { data, warning: null, fresh: false };
  } catch {
    /* fall through to recovery */
  }
  try {
    localStorage.setItem(CORRUPT_KEY, raw);
  } catch {
    /* ignore */
  }
  return {
    data: createSeedData(),
    warning: 'Saved data could not be read, so the sample roadmap was loaded. The unreadable data was kept as a backup in browser storage.',
    fresh: true,
  };
}

/** Returns an error message, or null on success. */
export function saveData(data: AppData): string | null {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return null;
  } catch {
    return 'Could not save to browser storage (it may be full or blocked). Export a JSON backup to avoid losing changes.';
  }
}

export function storageSizeKB(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? Math.round((raw.length * 2) / 1024) : 0;
  } catch {
    return 0;
  }
}

// ---------- JSON backup ----------
export function exportJSON(data: AppData): string {
  return JSON.stringify({ app: 'learning-tracker', exportedAt: new Date().toISOString(), ...data }, null, 2);
}

export type ImportResult = { ok: true; data: AppData } | { ok: false; error: string };

export function parseBackup(text: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: 'This file is not valid JSON.' };
  }
  const data = normalizeData(parsed);
  if (!data) return { ok: false, error: 'This file does not look like a Learning Tracker backup (no subjects list found).' };
  return { ok: true, data };
}
