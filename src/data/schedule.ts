export interface ScheduleSlot {
  id: string;
  label: string;
  time: string;
  startMin: number; // minutes after midnight
  endMin: number;
  kind: 'work' | 'travel' | 'study' | 'meal' | 'sleep';
}

export const SCHEDULE: ScheduleSlot[] = [
  { id: 'internship', label: 'Internship', time: '9 AM – 4 PM', startMin: 540, endMin: 960, kind: 'work' },
  { id: 'travel', label: 'Travelling', time: '4 PM – 5:30 PM', startMin: 960, endMin: 1050, kind: 'travel' },
  { id: 'main', label: 'Main study session', time: '5:30 PM – 8 PM', startMin: 1050, endMin: 1200, kind: 'study' },
  { id: 'dinner', label: 'Dinner', time: '8 PM – 9 PM', startMin: 1200, endMin: 1260, kind: 'meal' },
  { id: 'practical', label: 'Practical study', time: '9 PM – 11 PM', startMin: 1260, endMin: 1380, kind: 'study' },
  { id: 'english', label: 'English practice', time: '11 PM – 12 AM', startMin: 1380, endMin: 1440, kind: 'study' },
  { id: 'dsa', label: 'DSA', time: '12 AM – 1 AM', startMin: 0, endMin: 60, kind: 'study' },
  { id: 'sleep', label: 'Sleep', time: '1 AM – 8 AM', startMin: 60, endMin: 480, kind: 'sleep' },
];

export const STUDY_SLOTS = SCHEDULE.filter((s) => s.kind === 'study');

export const slotLabel = (id: string): string => {
  const s = SCHEDULE.find((x) => x.id === id);
  return s ? s.label : '';
};
