import { useMemo, useState } from 'react';
import { ExternalLink, Link2, Pencil, Plus, Search, Trash2, Wrench } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { useConfirm } from '../components/ConfirmProvider';
import { Modal } from '../components/Modal';
import { ToolForm } from '../components/ToolForm';
import { EmptyState, PageHeader } from '../components/ui';
import type { Tool } from '../types';

export default function Tools() {
  const { data, addTool, updateTool, deleteTool } = useStore();
  const confirm = useConfirm();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('all');
  const [editing, setEditing] = useState<Tool | 'new' | null>(null);
  const [viewing, setViewing] = useState<Tool | null>(null);

  const categories = useMemo(() => [...new Set(data.tools.map((t) => t.category))].sort(), [data.tools]);
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const t of data.topics) for (const id of t.toolIds) m.set(id, (m.get(id) ?? 0) + 1);
    return m;
  }, [data.topics]);

  const visible = data.tools.filter((t) => {
    const needle = q.trim().toLowerCase();
    return (
      (!needle || t.name.toLowerCase().includes(needle) || t.description.toLowerCase().includes(needle)) &&
      (category === 'all' || t.category === category)
    );
  });

  const remove = async (t: Tool) => {
    const n = counts.get(t.id) ?? 0;
    const ok = await confirm({
      title: 'Delete tool?',
      message: `"${t.name}" will be deleted${n ? ` and unlinked from ${n} topic${n === 1 ? '' : 's'}` : ''}.`,
    });
    if (ok) deleteTool(t.id);
  };

  const linkedTopics = viewing ? data.topics.filter((t) => t.toolIds.includes(viewing.id)).sort((a, b) => (a.day ?? 9999) - (b.day ?? 9999)) : [];
  const subjectName = (id: string) => data.subjects.find((s) => s.id === id)?.name ?? '';

  return (
    <>
      <PageHeader
        title="Tools & Technologies"
        subtitle={`${data.tools.length} tools. Link a tool to topics from the topic's edit form.`}
        actions={
          <button className="btn btn-primary" onClick={() => setEditing('new')}>
            <Plus size={16} /> Add tool
          </button>
        }
      />

      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input className="input" placeholder="Search tools…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={Wrench} title={data.tools.length === 0 ? 'No tools yet' : 'No tools match your search'} text="Add the tools and technologies you plan to learn." />
      ) : (
        <div className="card-grid card-grid-sm">
          {visible.map((t) => (
            <article key={t.id} className="card tool-card">
              <div className="between">
                <h3>{t.name}</h3>
                <span className="badge badge-gray">{t.category}</span>
              </div>
              <p className="muted clamp">{t.description || 'No description.'}</p>
              <div className="card-actions">
                <button className="btn btn-sm" onClick={() => setViewing(t)}>
                  <Link2 size={14} /> {counts.get(t.id) ?? 0} topics
                </button>
                {t.url && (
                  <a className="btn btn-sm" href={t.url} target="_blank" rel="noreferrer noopener">
                    <ExternalLink size={14} /> Docs
                  </a>
                )}
                <button className="icon-btn" onClick={() => setEditing(t)} aria-label={`Edit ${t.name}`}>
                  <Pencil size={15} />
                </button>
                <button className="icon-btn icon-danger" onClick={() => remove(t)} aria-label={`Delete ${t.name}`}>
                  <Trash2 size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {editing && (
        <Modal title={editing === 'new' ? 'Add tool' : 'Edit tool'} onClose={() => setEditing(null)}>
          <ToolForm
            initial={editing === 'new' ? undefined : editing}
            categories={categories}
            onCancel={() => setEditing(null)}
            onSave={(input) => {
              if (editing === 'new') addTool(input);
              else updateTool(editing.id, input);
              setEditing(null);
            }}
          />
        </Modal>
      )}

      {viewing && (
        <Modal title={`Topics using ${viewing.name}`} onClose={() => setViewing(null)}>
          {linkedTopics.length === 0 ? (
            <p className="muted">No topics are linked to this tool yet. Open a topic, choose Edit, and pick the tool.</p>
          ) : (
            <ul className="plain-list">
              {linkedTopics.map((t) => (
                <li key={t.id} className="between">
                  <span className={t.completed ? 'strike' : ''}>{t.title}</span>
                  <span className="muted small">{subjectName(t.subjectId)}</span>
                </li>
              ))}
            </ul>
          )}
        </Modal>
      )}
    </>
  );
}
