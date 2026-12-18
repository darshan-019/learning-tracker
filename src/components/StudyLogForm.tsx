import { useMemo, useState, type FormEvent } from 'react';
import type { StudyLog, StudyLogInput, Subject, Topic } from '../types';
import { STUDY_SLOTS } from '../data/schedule';
import { todayStr } from '../utils/dates';
import { arrToLines, linesToArr } from '../utils/text';
import { Field } from './ui';

interface Props {
  initial?: StudyLog;
  subjects: Subject[];
  topics: Topic[];
  submitLabel: string;
  onSave: (input: StudyLogInput, completeTopics: boolean) => void;
  onCancel?: () => void;
}

export function StudyLogForm({ initial, subjects, topics, submitLabel, onSave, onCancel }: Props) {
  const [date, setDate] = useState(initial?.date ?? todayStr());
  const [slot, setSlot] = useState(initial?.slot ?? '');
  const [subjectId, setSubjectId] = useState(initial?.subjectId ?? '');
  const [topicIds, setTopicIds] = useState<string[]>(initial?.topicIds ?? []);
  const [hours, setHours] = useState(initial ? String(Math.floor(initial.minutes / 60)) : '1');
  const [mins, setMins] = useState(initial ? String(initial.minutes % 60) : '0');
  const [tasks, setTasks] = useState(arrToLines(initial?.completedTasks ?? []));
  const [notes, setNotes] = useState(initial?.notes ?? '');
  const [complete, setComplete] = useState(false);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');

  const subjectTopics = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return topics
      .filter((t) => t.subjectId === subjectId && (!needle || t.title.toLowerCase().includes(needle)))
      .sort((a, b) => Number(a.completed) - Number(b.completed) || a.order - b.order);
  }, [topics, subjectId, q]);

  const toggleTopic = (id: string) => setTopicIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!date) return setError('Choose a date.');
    if (!subjectId) return setError('Choose the subject you studied.');
    const h = parseInt(hours || '0', 10);
    const m = parseInt(mins || '0', 10);
    if (!Number.isFinite(h) || !Number.isFinite(m) || h < 0 || m < 0 || m > 59) return setError('Time spent: hours ≥ 0 and minutes between 0 and 59.');
    const minutes = h * 60 + m;
    const completedTasks = linesToArr(tasks);
    if (minutes === 0 && topicIds.length === 0 && completedTasks.length === 0) return setError('Add the time spent, a topic or a completed task.');
    onSave({ date, slot, subjectId, topicIds, minutes, completedTasks, notes: notes.trim() }, complete);
    if (!initial) {
      setTopicIds([]);
      setTasks('');
      setNotes('');
      setComplete(false);
      setError('');
    }
  };

  return (
    <form onSubmit={submit} className="form">
      <div className="form-row form-row-3">
        <Field label="Date">
          <input className="input" type="date" value={date} max={todayStr()} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <Field label="Session">
          <select className="input" value={slot} onChange={(e) => setSlot(e.target.value)}>
            <option value="">Any session</option>
            {STUDY_SLOTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Subject studied *">
          <select
            className="input"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              setTopicIds([]);
            }}
          >
            <option value="">Select…</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Topics studied" hint={subjectId ? `${topicIds.length} selected` : 'Pick a subject first'}>
        <div className="topic-select">
          {subjectId && <input className="input" placeholder="Filter topics…" value={q} onChange={(e) => setQ(e.target.value)} />}
          <div className="topic-select-list">
            {subjectTopics.map((t) => (
              <label key={t.id} className="check check-row">
                <input type="checkbox" checked={topicIds.includes(t.id)} onChange={() => toggleTopic(t.id)} />
                <span className={t.completed ? 'strike' : ''}>{t.title}</span>
              </label>
            ))}
            {subjectId && subjectTopics.length === 0 && <span className="muted small">No matching topics.</span>}
          </div>
        </div>
      </Field>

      <div className="form-row">
        <Field label="Time spent">
          <div className="time-inputs">
            <input className="input" type="number" min={0} value={hours} onChange={(e) => setHours(e.target.value)} aria-label="Hours" />
            <span>h</span>
            <input className="input" type="number" min={0} max={59} value={mins} onChange={(e) => setMins(e.target.value)} aria-label="Minutes" />
            <span>m</span>
          </div>
        </Field>
        <label className="check check-align">
          <input type="checkbox" checked={complete} onChange={(e) => setComplete(e.target.checked)} disabled={topicIds.length === 0} />
          <span>Mark selected topics as completed</span>
        </label>
      </div>

      <Field label="Completed tasks" hint="One per line">
        <textarea className="input" rows={2} value={tasks} onChange={(e) => setTasks(e.target.value)} />
      </Field>
      <Field label="Daily notes">
        <textarea className="input" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Field>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
