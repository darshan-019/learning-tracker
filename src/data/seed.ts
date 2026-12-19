import type { AppData, Subject, Tool, Topic } from '../types';
import { addDays, todayStr, weekOfDay } from '../utils/dates';
import { SEED_SUBJECTS, type SeedSubject } from './seedBank';
import { SEED_TOOLS } from './toolCatalog';
import { parseRoadmapSeed } from './roadmapSeed';

export const DATA_VERSION = 9;
const YEAR_DAYS = 365;

/** "A, B and C" or "Heading: A, B and C" -> ["A","B","C"]; titles that aren't lists return []. */
export function splitSubtopics(title: string): string[] {
  const colon = title.indexOf(':');
  const list = colon >= 0 ? title.slice(colon + 1) : title;
  if (!list.includes(',') && colon < 0) return [];
  const parts = list
    .split(/,\s*|\s+and\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length >= 2 ? parts : [];
}

function matchTools(title: string, base: string[]): string[] {
  const t = title.toLowerCase();
  const ids = new Set(base);
  for (const tool of SEED_TOOLS) if (tool.kw.some((k) => t.includes(k))) ids.add(tool.id);
  return [...ids];
}

/** Assigns a roadmap day to each topic: main subjects run one topic per day in sequence; DSA/English are spread across the year. */
function assignDays(subjects: SeedSubject[] = SEED_SUBJECTS): Map<string, number> {
  const days = new Map<string, number>();
  for (const s of subjects.filter((x) => x.track === 'main')) {
    if (!s) continue;
    s.modules.forEach(([module, titles], m) => {
      const weekMatch = module.match(/^Week (\d+)/);
      if (weekMatch) {
        const week = Number(weekMatch[1]);
        const firstDay = (week - 1) * 7 + 1;
        titles.forEach((_, i) => {
          const offset = titles.length === 1 ? 0 : Math.floor((i * 7) / titles.length);
          days.set(`${s.id}:${m}:${i}`, Math.min(firstDay + offset, YEAR_DAYS));
        });
      } else if (module.startsWith('Day 365')) {
        titles.forEach((_, i) => days.set(`${s.id}:${m}:${i}`, YEAR_DAYS));
      }
    });
  }
  for (const s of subjects.filter((x) => x.track === 'parallel')) {
    if (s.id === 'dsa-cpp' || s.id === 'english') {
      const modules = s.modules.filter(([, titles]) => titles.length > 0);
      modules.forEach(([,], m) => {
        const d = modules.length === 1 ? 1 : Math.round(1 + (m * (YEAR_DAYS - 1)) / (modules.length - 1));
        days.set(`${s.id}:${m}:0`, d);
      });
      continue;
    }
    const keys: string[] = [];
    s.modules.forEach(([, titles], m) => titles.forEach((_, i) => keys.push(`${s.id}:${m}:${i}`)));
    keys.forEach((k, idx) => {
      const d = keys.length === 1 ? 1 : Math.round(1 + (idx * (YEAR_DAYS - 1)) / (keys.length - 1));
      days.set(k, d);
    });
  }
  return days;
}

function buildSubject(
  s: SeedSubject,
  days: Map<string, number>,
  startDate: string,
  createdAt: string,
): { subject: Subject; topics: Topic[] } {
  const topics: Topic[] = [];
  let order = 0;
  if (s.id === 'dsa-cpp') {
    s.modules.forEach(([module, subtopics], m) => {
      if (subtopics.length === 0) return;
      order += 1;
      const title = module.replace(/^\d+\.\s*/, '');
      const day = days.get(`${s.id}:${m}:0`) ?? null;
      topics.push({
        id: `${s.id}-${order}`,
        subjectId: s.id,
        module: 'Daily DSA Roadmap',
        title,
        description: `Daily DSA roadmap: ${title}`,
        day,
        week: day ? weekOfDay(day) : null,
        objectives: [`Understand ${title}`, 'Explain the concepts and solve practice problems'],
        subtopics,
        checklistItems: subtopics.map((item, index) => ({
          id: `${s.id}-${order}-subtopic-${index + 1}`,
          title: item,
          completed: false,
        })),
        toolIds: matchTools(title, s.baseTools),
        exercises: [`Practise: ${title} (write the code or solve problems yourself)`],
        assignments: [],
        projects: [],
        estimatedHours: s.hoursPerTopic,
        completed: false,
        completedAt: null,
        notes: '',
        order,
      });
    });
  } else if (s.id === 'english') {
    s.modules.forEach(([module, subtopics], m) => {
      if (subtopics.length === 0) return;
      order += 1;
      const title = module;
      const dayMatch = module.match(/^Day (\d+)/);
      const day = dayMatch ? Number(dayMatch[1]) : (days.get(`${s.id}:${m}:0`) ?? null);
      topics.push({
        id: `${s.id}-${order}`,
        subjectId: s.id,
        module: '30-Day English Roadmap',
        title,
        description: `30-day English roadmap: ${module}`,
        day,
        week: day ? weekOfDay(day) : null,
        objectives: [`Understand ${title}`, 'Practise English through reading, writing, listening and speaking'],
        subtopics,
        checklistItems: subtopics.map((item, index) => ({
          id: `${s.id}-${order}-subtopic-${index + 1}`,
          title: item,
          completed: false,
        })),
        toolIds: [],
        exercises: ['Learn the topic', 'Write practice sentences', 'Speak and record the topic'],
        assignments: [],
        projects: [],
        estimatedHours: s.hoursPerTopic,
        completed: false,
        completedAt: null,
        notes: '',
        order,
      });
    });
  } else {
  s.modules.forEach(([module, titles], m) => {
    titles.forEach((title, i) => {
      order += 1;
      const isProject = /^project:/i.test(title);
      const projectName = title.replace(/^project:\s*/i, '');
      const day = days.get(`${s.id}:${m}:${i}`) ?? null;
      const checklistItems = (s.checklists?.[title] ?? []).map((item, index) => ({
        id: `${s.id}-${order}-check-${index + 1}`,
        title: item,
        completed: false,
      }));
      topics.push({
        id: `${s.id}-${order}`,
        subjectId: s.id,
        module,
        title,
        description: `${module}: ${title}`,
        day,
        week: day ? weekOfDay(day) : null,
        objectives: isProject
          ? ['Define the problem and collect or choose a dataset/spec', 'Build the solution end to end', 'Document it and publish it on GitHub']
          : [`Understand ${title}`, 'Explain it in your own words'],
        subtopics: isProject ? [] : splitSubtopics(title),
        checklistItems,
        toolIds: matchTools(title, s.baseTools),
        exercises: isProject ? [] : [`Practise: ${title} (write the code or solution yourself)`],
        assignments: [],
        projects: isProject ? [projectName] : [],
        estimatedHours: isProject ? s.hoursPerTopic * 2 : s.hoursPerTopic,
        completed: false,
        completedAt: null,
        notes: '',
        order,
      });
    });
  });
  }
  const dayList = topics.map((t) => t.day ?? 1);
  const first = Math.min(...dayList);
  const last = Math.max(...dayList);
  return {
    subject: {
      id: s.id,
      name: s.name,
      description: s.description,
      category: s.category,
      startDate: addDays(startDate, first - 1),
      targetDate: addDays(startDate, last - 1),
      createdAt,
    },
    topics,
  };
}

export function createSeedData(startDate: string = todayStr()): AppData {
  const roadmapSubjects = parseRoadmapSeed();
  const subjectsToSeed = roadmapSubjects.length > 0 ? roadmapSubjects : SEED_SUBJECTS;
  const days = assignDays(subjectsToSeed);
  const createdAt = new Date().toISOString();
  const subjects: Subject[] = [];
  const topics: Topic[] = [];
  for (const s of subjectsToSeed) {
    const built = buildSubject(s, days, startDate, createdAt);
    subjects.push(built.subject);
    topics.push(...built.topics);
  }
  const tools: Tool[] = SEED_TOOLS.map(({ kw: _kw, ...t }) => t);
  return {
    version: DATA_VERSION,
    subjects,
    topics,
    tools,
    dayTasks: [],
    logs: [],
    settings: { theme: 'light', roadmapStartDate: startDate },
  };
}

export function createEmptyData(): AppData {
  return {
    version: DATA_VERSION,
    subjects: [],
    topics: [],
    tools: [],
    dayTasks: [],
    logs: [],
    settings: { theme: 'light', roadmapStartDate: todayStr() },
  };
}
