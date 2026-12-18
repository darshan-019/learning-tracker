import { useState, type FormEvent } from 'react';
import type { Tool, ToolInput } from '../types';
import { Field } from './ui';

interface Props {
  initial?: Tool;
  categories: string[];
  onSave: (input: ToolInput) => void;
  onCancel: () => void;
}

export function ToolForm({ initial, categories, onSave, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? '');
  const [category, setCategory] = useState(initial?.category ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [url, setUrl] = useState(initial?.url ?? '');
  const [error, setError] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Tool name is required.');
    const u = url.trim();
    if (u && !/^https?:\/\//i.test(u)) return setError('Link must start with http:// or https://');
    onSave({ name: name.trim(), category: category.trim() || 'Other', description: description.trim(), url: u });
  };

  return (
    <form onSubmit={submit} className="form">
      <Field label="Tool name *">
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
      </Field>
      <Field label="Category">
        <input className="input" list="tool-categories" value={category} onChange={(e) => setCategory(e.target.value)} />
        <datalist id="tool-categories">
          {categories.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </Field>
      <Field label="Description">
        <textarea className="input" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
      </Field>
      <Field label="Documentation link">
        <input className="input" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" />
      </Field>
      {error && <p className="form-error">{error}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initial ? 'Save changes' : 'Add tool'}
        </button>
      </div>
    </form>
  );
}
