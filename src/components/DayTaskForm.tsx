import { useState, type FormEvent } from 'react';
import type { DayTask, DayTaskInput, Subject, Topic } from '../types';
import { STUDY_SLOTS } from '../data/schedule';
import { Field } from './ui';

interface Props {
  initial?: DayTask;
  defaultDay?: number;
  subjects: Subject[];
  topics: Topic[];
  onSave: (input: DayTaskInput) => void;
  onCancel: () => void;
}

export function DayTaskForm({ initial, defaultDay, subjects, topics, onSave, onCancel }: Props) {
  const [day, setDay] = useState(String(initial?.day ?? defaultDay ?? 1));
  const [title, setTitle] = useState(initial?.title ?? '');
  const [subjectId, setSubjectId] = useState(initial?.subjectId ?? '');
  const [topicId, setTopicId] = useState(initial?.topicId ?? '');
  const [slot, setSlot] = useState(initial?.slot ?? '');
  const [notes, setNotes] = useState(initial?.notes ?? '');
  const [error, setError] = useState('');

  const subjectTopics = topics.filter((t) => t.subjectId === subjectId);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const d = parseInt(day, 10);
    if (!Number.isInteger(d) || d < 1) return setError('Day must be a whole number, 1 or higher.');
    if (!title.trim()) return setError('Task title is required.');
    onSave({ day: d, title: title.trim(), subjectId, topicId, slot, notes: notes.trim(), done: initial?.done ?? false });
  };

  return (
    <form onSubmit={submit} className="form">
      <Field label="Task *">
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Solve 3 GROUP BY problems" autoFocus />
      </Field>
      <div className="form-row">
        <Field label="Day number">
          <input className="input" type="number" min={1} value={day} onChange={(e) => setDay(e.target.value)} />
        </Field>
        <Field label="Study slot">
          <select className="input" value={slot} onChange={(e) => setSlot(e.target.value)}>
            <option value="">Any time</option>
            {STUDY_SLOTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label} ({s.time})
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="form-row">
        <Field label="Subject (optional)">
          <select
            className="input"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value);
              setTopicId('');
            }}
          >
            <option value="">None</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Related topic (optional)">
          <select className="input" value={topicId} onChange={(e) => setTopicId(e.target.value)} disabled={!subjectId}>
            <option value="">None</option>
            {subjectTopics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Notes">
        <textarea className="input" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Field>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initial ? 'Save changes' : 'Add task'}
        </button>
      </div>
    </form>
  );
}
