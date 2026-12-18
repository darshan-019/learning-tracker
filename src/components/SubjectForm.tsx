import { useState, type FormEvent } from 'react';
import type { Subject, SubjectInput } from '../types';
import { todayStr, addDays } from '../utils/dates';
import { Field } from './ui';

interface Props {
  initial?: Subject;
  categories: string[];
  onSave: (input: SubjectInput) => void;
  onCancel: () => void;
}

export function SubjectForm({ initial, categories, onSave, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [category, setCategory] = useState(initial?.category ?? '');
  const [startDate, setStartDate] = useState(initial?.startDate ?? todayStr());
  const [targetDate, setTargetDate] = useState(initial?.targetDate ?? addDays(todayStr(), 30));
  const [error, setError] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Subject name is required.');
    if (!startDate || !targetDate) return setError('Start date and target date are required.');
    if (targetDate < startDate) return setError('Target completion date must be on or after the start date.');
    onSave({ name: name.trim(), description: description.trim(), category: category.trim() || 'General', startDate, targetDate });
  };

  return (
    <form onSubmit={submit} className="form">
      <Field label="Subject name *">
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
      </Field>
      <Field label="Description">
        <textarea className="input" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
      </Field>
      <Field label="Category">
        <input className="input" list="subject-categories" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. AI / ML" />
        <datalist id="subject-categories">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </Field>
      <div className="form-row">
        <Field label="Start date">
          <input type="date" className="input" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </Field>
        <Field label="Target completion date">
          <input type="date" className="input" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
        </Field>
      </div>
      <p className="field-hint">Progress and status (Not Started / In Progress / Completed) are calculated automatically from the topics.</p>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initial ? 'Save changes' : 'Add subject'}
        </button>
      </div>
    </form>
  );
}
