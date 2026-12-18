import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type {
  AppData,
  DayTaskInput,
  Settings,
  StudyLogInput,
  Subject,
  SubjectInput,
  ToolInput,
  Topic,
  TopicInput,
} from '../types';
import { createEmptyData, createSeedData } from '../data/seed';
import { loadData, saveData } from '../services/storage';
import { todayStr } from '../utils/dates';
import { uid } from '../utils/text';

interface StoreApi {
  data: AppData;
  warning: string | null;
  dismissWarning: () => void;
  saveError: string | null;

  addSubject: (input: SubjectInput) => Subject;
  updateSubject: (id: string, patch: Partial<SubjectInput>) => void;
  deleteSubject: (id: string) => void;

  addTopic: (input: TopicInput) => void;
  updateTopic: (id: string, patch: Partial<TopicInput>) => void;
  deleteTopic: (id: string) => void;
  toggleTopic: (id: string) => void;
  toggleChecklistItem: (topicId: string, itemId: string) => void;
  /** Swaps the manual order of two topics (used for move up / move down). */
  swapTopicOrder: (aId: string, bId: string) => void;

  addTool: (input: ToolInput) => void;
  updateTool: (id: string, patch: Partial<ToolInput>) => void;
  deleteTool: (id: string) => void;

  addDayTask: (input: DayTaskInput) => void;
  updateDayTask: (id: string, patch: Partial<DayTaskInput>) => void;
  deleteDayTask: (id: string) => void;
  toggleDayTask: (id: string) => void;

  addLog: (input: StudyLogInput, completeTopics: boolean) => void;
  updateLog: (id: string, input: StudyLogInput, completeTopics: boolean) => void;
  deleteLog: (id: string) => void;

  updateSettings: (patch: Partial<Settings>) => void;
  replaceAll: (data: AppData) => void;
  resetToSample: () => void;
  eraseAll: () => void;
}

const Ctx = createContext<StoreApi | null>(null);

function completeTopicsIn(topics: Topic[], ids: string[], date: string): Topic[] {
  if (ids.length === 0) return topics;
  const set = new Set(ids);
  return topics.map((t) =>
    set.has(t.id) && !t.completed
      ? {
          ...t,
          completed: true,
          completedAt: date,
          checklistItems: t.checklistItems.map((item) => ({ ...item, completed: true })),
        }
      : t,
  );
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const initial = useRef(loadData());
  const [data, setData] = useState<AppData>(initial.current.data);
  const [warning, setWarning] = useState<string | null>(initial.current.warning);
  const [saveError, setSaveError] = useState<string | null>(null);

  // ---------- persistence: save only after data changes (debounced), plus once on first run ----------
  const latest = useRef(data);
  latest.current = data;
  const dirty = useRef(initial.current.fresh);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      if (dirty.current) {
        setSaveError(saveData(latest.current));
        dirty.current = false;
      }
      return;
    }
    dirty.current = true;
    const t = window.setTimeout(() => {
      setSaveError(saveData(latest.current));
      dirty.current = false;
    }, 250);
    return () => window.clearTimeout(t);
  }, [data]);

  useEffect(() => {
    const flush = () => {
      if (dirty.current) {
        saveData(latest.current);
        dirty.current = false;
      }
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush());
    return () => window.removeEventListener('pagehide', flush);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = data.settings.theme;
  }, [data.settings.theme]);

  // ---------- actions ----------
  const addSubject = useCallback((input: SubjectInput): Subject => {
    const subject: Subject = { ...input, id: uid('s-'), createdAt: new Date().toISOString() };
    setData((d) => ({ ...d, subjects: [...d.subjects, subject] }));
    return subject;
  }, []);

  const updateSubject = useCallback((id: string, patch: Partial<SubjectInput>) => {
    setData((d) => ({ ...d, subjects: d.subjects.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));
  }, []);

  const deleteSubject = useCallback((id: string) => {
    setData((d) => {
      const removed = new Set(d.topics.filter((t) => t.subjectId === id).map((t) => t.id));
      return {
        ...d,
        subjects: d.subjects.filter((s) => s.id !== id),
        topics: d.topics.filter((t) => t.subjectId !== id),
        dayTasks: d.dayTasks
          .filter((t) => t.subjectId !== id)
          .map((t) => (removed.has(t.topicId) ? { ...t, topicId: '' } : t)),
        // keep study history (hours) but detach it from the deleted subject/topics
        logs: d.logs.map((l) =>
          l.subjectId === id ? { ...l, subjectId: '', topicIds: [] } : { ...l, topicIds: l.topicIds.filter((x) => !removed.has(x)) },
        ),
      };
    });
  }, []);

  const addTopic = useCallback((input: TopicInput) => {
    const id = uid('t-');
    setData((d) => {
      const maxOrder = d.topics.filter((t) => t.subjectId === input.subjectId).reduce((m, t) => Math.max(m, t.order), 0);
      const topic: Topic = {
        ...input,
        id,
        order: maxOrder + 1,
        completedAt: input.completed ? todayStr() : null,
      };
      return { ...d, topics: [...d.topics, topic] };
    });
  }, []);

  const updateTopic = useCallback((id: string, patch: Partial<TopicInput>) => {
    setData((d) => ({
      ...d,
      topics: d.topics.map((t) => {
        if (t.id !== id) return t;
        const next = { ...t, ...patch };
        if (patch.completed !== undefined && patch.completed !== t.completed) {
          next.completedAt = patch.completed ? todayStr() : null;
        }
        // moving a topic to another subject puts it at the end of that subject's manual order
        if (patch.subjectId && patch.subjectId !== t.subjectId) {
          next.order = d.topics.filter((x) => x.subjectId === patch.subjectId).reduce((m, x) => Math.max(m, x.order), 0) + 1;
        }
        return next;
      }),
    }));
  }, []);

  const deleteTopic = useCallback((id: string) => {
    setData((d) => ({
      ...d,
      topics: d.topics.filter((t) => t.id !== id),
      dayTasks: d.dayTasks.map((t) => (t.topicId === id ? { ...t, topicId: '' } : t)),
      logs: d.logs.map((l) => (l.topicIds.includes(id) ? { ...l, topicIds: l.topicIds.filter((x) => x !== id) } : l)),
    }));
  }, []);

  const toggleTopic = useCallback((id: string) => {
    setData((d) => ({
      ...d,
      topics: d.topics.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
              completedAt: t.completed ? null : todayStr(),
              checklistItems: t.checklistItems.map((item) => ({ ...item, completed: !t.completed })),
            }
          : t,
      ),
    }));
  }, []);

  const toggleChecklistItem = useCallback((topicId: string, itemId: string) => {
    setData((d) => ({
      ...d,
      topics: d.topics.map((topic) => {
        if (topic.id !== topicId) return topic;
        const checklistItems = topic.checklistItems.map((item) =>
          item.id === itemId ? { ...item, completed: !item.completed } : item,
        );
        const completed = checklistItems.length > 0 && checklistItems.every((item) => item.completed);
        return {
          ...topic,
          checklistItems,
          completed,
          completedAt: completed ? topic.completedAt ?? todayStr() : null,
        };
      }),
    }));
  }, []);

  const swapTopicOrder = useCallback((aId: string, bId: string) => {
    setData((d) => {
      const a = d.topics.find((t) => t.id === aId);
      const b = d.topics.find((t) => t.id === bId);
      if (!a || !b) return d;
      return {
        ...d,
        topics: d.topics.map((t) => (t.id === aId ? { ...t, order: b.order } : t.id === bId ? { ...t, order: a.order } : t)),
      };
    });
  }, []);

  const addTool = useCallback((input: ToolInput) => {
    const tool = { ...input, id: uid('tool-') };
    setData((d) => ({ ...d, tools: [...d.tools, tool] }));
  }, []);

  const updateTool = useCallback((id: string, patch: Partial<ToolInput>) => {
    setData((d) => ({ ...d, tools: d.tools.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));
  }, []);

  const deleteTool = useCallback((id: string) => {
    setData((d) => ({
      ...d,
      tools: d.tools.filter((t) => t.id !== id),
      topics: d.topics.map((t) => (t.toolIds.includes(id) ? { ...t, toolIds: t.toolIds.filter((x) => x !== id) } : t)),
    }));
  }, []);

  const addDayTask = useCallback((input: DayTaskInput) => {
    const task = { ...input, id: uid('dt-') };
    setData((d) => ({ ...d, dayTasks: [...d.dayTasks, task] }));
  }, []);

  const updateDayTask = useCallback((id: string, patch: Partial<DayTaskInput>) => {
    setData((d) => ({ ...d, dayTasks: d.dayTasks.map((t) => (t.id === id ? { ...t, ...patch } : t)) }));
  }, []);

  const deleteDayTask = useCallback((id: string) => {
    setData((d) => ({ ...d, dayTasks: d.dayTasks.filter((t) => t.id !== id) }));
  }, []);

  const toggleDayTask = useCallback((id: string) => {
    setData((d) => ({ ...d, dayTasks: d.dayTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
  }, []);

  const addLog = useCallback((input: StudyLogInput, completeTopics: boolean) => {
    const log = { ...input, id: uid('log-') };
    setData((d) => ({
      ...d,
      logs: [...d.logs, log],
      topics: completeTopics ? completeTopicsIn(d.topics, input.topicIds, input.date) : d.topics,
    }));
  }, []);

  const updateLog = useCallback((id: string, input: StudyLogInput, completeTopics: boolean) => {
    setData((d) => ({
      ...d,
      logs: d.logs.map((l) => (l.id === id ? { ...input, id } : l)),
      topics: completeTopics ? completeTopicsIn(d.topics, input.topicIds, input.date) : d.topics,
    }));
  }, []);

  const deleteLog = useCallback((id: string) => {
    setData((d) => ({ ...d, logs: d.logs.filter((l) => l.id !== id) }));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setData((d) => ({ ...d, settings: { ...d.settings, ...patch } }));
  }, []);

  const replaceAll = useCallback((next: AppData) => setData(next), []);
  const resetToSample = useCallback(() => {
    setData((d) => ({ ...createSeedData(d.settings.roadmapStartDate), settings: { ...d.settings } }));
  }, []);
  const eraseAll = useCallback(() => {
    setData((d) => ({ ...createEmptyData(), settings: { ...d.settings } }));
  }, []);

  const api = useMemo<StoreApi>(
    () => ({
      data,
      warning,
      dismissWarning: () => setWarning(null),
      saveError,
      addSubject,
      updateSubject,
      deleteSubject,
      addTopic,
      updateTopic,
      deleteTopic,
      toggleTopic,
      toggleChecklistItem,
      swapTopicOrder,
      addTool,
      updateTool,
      deleteTool,
      addDayTask,
      updateDayTask,
      deleteDayTask,
      toggleDayTask,
      addLog,
      updateLog,
      deleteLog,
      updateSettings,
      replaceAll,
      resetToSample,
      eraseAll,
    }),
    [
      data, warning, saveError, addSubject, updateSubject, deleteSubject, addTopic, updateTopic, deleteTopic, toggleTopic,
      swapTopicOrder, addTool, updateTool, deleteTool, addDayTask, updateDayTask, deleteDayTask, toggleDayTask, addLog,
      updateLog, deleteLog, updateSettings, replaceAll, resetToSample, eraseAll,
    ],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useStore(): StoreApi {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
