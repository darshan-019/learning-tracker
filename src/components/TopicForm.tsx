import { useRef, useState, type FormEvent } from 'react';
import type { Subject, Tool, Topic, TopicInput } from '../types';
import { arrToLines, linesToArr } from '../utils/text';
import { weekOfDay } from '../utils/dates';
import { Field } from './ui';
import { ToolPicker } from './ToolPicker';

interface Props {
  initial?: Topic;
  defaults?: Partial<TopicInput>;
  subjects: Subject[];
  tools: Tool[];
  modules: (subjectId: string) => string[];
  onSave: (input: TopicInput) => void;
  onCancel: () => void;
}

export function TopicForm({ initial, defaults, subjects, tools, modules, onSave, onCancel }: Props) {
  const src = initial ?? defaults ?? {};
  const [subjectId, setSubjectId] = useState(src.subjectId ?? subjects[0]?.id ?? '');
  const [title, setTitle] = useState(src.title ?? '');
  const [module, setModule] = useState(src.module ?? '');
  const [description, setDescription] = useState(src.description ?? '');
  const [day, setDay] = useState(src.day ? String(src.day) : '');
  const [week, setWeek] = useState(src.week ? String(src.week) : '');
  const weekTouched = useRef(Boolean(src.week));
  const [hours, setHours] = useState(String(src.estimatedHours ?? 2));
  const [completed, setCompleted] = useState(src.completed ?? false);
  const [objectives, setObjectives] = useState(arrToLines(src.objectives ?? []));
  const [subtopics, setSubtopics] = useState(arrToLines(src.subtopics ?? []));
  const [exercises, setExercises] = useState(arrToLines(src.exercises ?? []));
  const [assignments, setAssignments] = useState(arrToLines(src.assignments ?? []));
  const [projects, setProjects] = useState(arrToLines(src.projects ?? []));
  const [toolIds, setToolIds] = useState<string[]>(src.toolIds ?? []);
  const [notes, setNotes] = useState(src.notes ?? '');
  const [error, setError] = useState('');

  const onDay = (v: string) => {
    setDay(v);
    if (!weekTouched.current) {
      const n = parseInt(v, 10);
      setWeek(n >= 1 ? String(weekOfDay(n)) : '');
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return setError('Topic title is required.');
    if (!subjectId) return setError('Choose a subject (add one first on the My Subjects page).');
    const d = day.trim() === '' ? null : parseInt(day, 10);
    const w = week.trim() === '' ? null : parseInt(week, 10);
    if (d !== null && (!Number.isInteger(d) || d < 1)) return setError('Day must be a whole number, 1 or higher.');
    if (w !== null && (!Number.isInteger(w) || w < 1)) return setError('Week must be a whole number, 1 or higher.');
    const h = parseFloat(hours);
    if (!Number.isFinite(h) || h < 0) return setError('Estimated hours must be 0 or more.');
    onSave({
      subjectId,
      title: title.trim(),
      module: module.trim(),
      description: description.trim(),
      day: d,
      week: w,
      objectives: linesToArr(objectives),
      subtopics: linesToArr(subtopics),
      checklistItems: src.checklistItems ?? [],
      toolIds,
      exercises: linesToArr(exercises),
      assignments: linesToArr(assignments),
      projects: linesToArr(projects),
      estimatedHours: h,
      completed,
      notes,
    });
  };

  return (
    <form onSubmit={submit} className="form">
      <Field label="Topic title *">
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
      </Field>
      <div className="form-row">
        <Field label="Subject *">
          <select className="input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
            {subjects.length === 0 && <option value="">No subjects yet</option>}
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Module / section">
          <input className="input" list="topic-modules" value={module} onChange={(e) => setModule(e.target.value)} placeholder="e.g. Data cleaning" />
          <datalist id="topic-modules">
            {modules(subjectId).map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </Field>
      </div>
      <Field label="Description">
        <textarea className="input" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
      </Field>
      <div className="form-row form-row-3">
        <Field label="Day number">
          <input className="input" type="number" min={1} value={day} onChange={(e) => onDay(e.target.value)} placeholder="e.g. 12" />
        </Field>
        <Field label="Week number">
          <input
            className="input"
            type="number"
            min={1}
            value={week}
            onChange={(e) => {
              weekTouched.current = true;
              setWeek(e.target.value);
            }}
            placeholder="auto"
          />
        </Field>
        <Field label="Estimated hours">
          <input className="input" type="number" min={0} step={0.5} value={hours} onChange={(e) => setHours(e.target.value)} />
        </Field>
      </div>
      <Field label="Learning objectives" hint="One per line">
        <textarea className="input" rows={3} value={objectives} onChange={(e) => setObjectives(e.target.value)} />
      </Field>
      <Field label="Subtopics" hint="One per line">
        <textarea className="input" rows={3} value={subtopics} onChange={(e) => setSubtopics(e.target.value)} />
      </Field>
      <Field label="Tools and technologies">
        <ToolPicker tools={tools} selected={toolIds} onChange={setToolIds} />
      </Field>
      <Field label="Practical exercises" hint="One per line">
        <textarea className="input" rows={2} value={exercises} onChange={(e) => setExercises(e.target.value)} />
      </Field>
      <Field label="Coding assignments" hint="One per line">
        <textarea className="input" rows={2} value={assignments} onChange={(e) => setAssignments(e.target.value)} />
      </Field>
      <Field label="Projects or tasks" hint="One per line">
        <textarea className="input" rows={2} value={projects} onChange={(e) => setProjects(e.target.value)} />
      </Field>
      <Field label="Personal notes">
        <textarea className="input" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Field>
      <label className="check">
        <input type="checkbox" checked={completed} onChange={(e) => setCompleted(e.target.checked)} />
        <span>Mark as completed</span>
      </label>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initial ? 'Save changes' : 'Add topic'}
        </button>
      </div>
    </form>
  );
}
