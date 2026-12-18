export type SubjectStatus = 'Not Started' | 'In Progress' | 'Completed';
export type ThemeMode = 'light' | 'dark';

export interface Subject {
  id: string;
  name: string;
  description: string;
  category: string;
  startDate: string; // YYYY-MM-DD
  targetDate: string; // YYYY-MM-DD
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface Topic {
  id: string;
  subjectId: string;
  module: string;
  title: string;
  description: string;
  day: number | null;
  week: number | null;
  objectives: string[];
  subtopics: string[];
  checklistItems: ChecklistItem[];
  toolIds: string[];
  exercises: string[]; // practical exercises
  assignments: string[]; // coding assignments
  projects: string[]; // projects or tasks
  estimatedHours: number;
  completed: boolean;
  completedAt: string | null; // YYYY-MM-DD
  notes: string;
  order: number;
}

export interface Tool {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
}

/** A user-created task attached to a day of the roadmap. */
export interface DayTask {
  id: string;
  day: number;
  title: string;
  subjectId: string;
  topicId: string;
  slot: string;
  notes: string;
  done: boolean;
}

export interface StudyLog {
  id: string;
  date: string;
  slot: string;
  subjectId: string;
  topicIds: string[];
  minutes: number;
  completedTasks: string[];
  notes: string;
}

export interface Settings {
  theme: ThemeMode;
  roadmapStartDate: string;
}

export interface AppData {
  version: number;
  subjects: Subject[];
  topics: Topic[];
  tools: Tool[];
  dayTasks: DayTask[];
  logs: StudyLog[];
  settings: Settings;
}

export type SubjectInput = Omit<Subject, 'id' | 'createdAt'>;
export type TopicInput = Omit<Topic, 'id' | 'order' | 'completedAt'>;
export type ToolInput = Omit<Tool, 'id'>;
export type DayTaskInput = Omit<DayTask, 'id'>;
export type StudyLogInput = Omit<StudyLog, 'id'>;

export interface SubjectStats {
  total: number;
  completed: number;
  pending: number;
  progress: number;
  status: SubjectStatus;
  estHours: number;
  remainingHours: number;
}
