import { useMemo, useState } from 'react';
import type { Tool } from '../types';

interface Props {
  tools: Tool[];
  selected: string[];
  onChange: (ids: string[]) => void;
}

export function ToolPicker({ tools, selected, onChange }: Props) {
  const [q, setQ] = useState('');
  const sel = useMemo(() => new Set(selected), [selected]);
  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return tools.filter((t) => sel.has(t.id) || !needle || t.name.toLowerCase().includes(needle) || t.category.toLowerCase().includes(needle));
  }, [tools, q, sel]);

  const toggle = (id: string) => onChange(sel.has(id) ? selected.filter((x) => x !== id) : [...selected, id]);

  return (
    <div className="tool-picker">
      <input className="input" placeholder="Search tools…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chip-grid">
        {visible.length === 0 && <span className="muted small">No tools found. Add tools on the Tools page.</span>}
        {visible.map((t) => (
          <button type="button" key={t.id} className={`chip${sel.has(t.id) ? ' chip-on' : ''}`} onClick={() => toggle(t.id)}>
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
