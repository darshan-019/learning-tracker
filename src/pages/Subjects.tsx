import { useMemo, useState } from 'react';
import { BookOpen, Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { Modal } from '../components/Modal';
import { SubjectForm } from '../components/SubjectForm';
import { useConfirm } from '../components/ConfirmProvider';
import { EmptyState, PageHeader, ProgressBar, StatusBadge } from '../components/ui';
import { statsBySubject } from '../utils/stats';
import { formatDate } from '../utils/dates';
import { navigate } from '../hooks/useRoute';
import type { Subject, SubjectStatus } from '../types';

export default function Subjects() {
  const { data, addSubject, updateSubject, deleteSubject } = useStore();
  const confirm = useConfirm();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState<'all' | SubjectStatus>('all');
  const [editing, setEditing] = useState<Subject | 'new' | null>(null);

  const stats = useMemo(() => statsBySubject(data), [data]);
  const categories = useMemo(() => [...new Set(data.subjects.map((s) => s.category))].sort(), [data.subjects]);

  const visible = data.subjects.filter((s) => {
    const needle = q.trim().toLowerCase();
    return (
      (!needle || s.name.toLowerCase().includes(needle) || s.description.toLowerCase().includes(needle)) &&
      (category === 'all' || s.category === category) &&
      (status === 'all' || stats[s.id].status === status)
    );
  });

  const remove = async (s: Subject) => {
    const st = stats[s.id];
    const ok = await confirm({
      title: 'Delete subject?',
      message: `"${s.name}" and its ${st.total} topic${st.total === 1 ? '' : 's'} (with notes) will be permanently deleted. Your logged study hours are kept.`,
    });
    if (ok) deleteSubject(s.id);
  };

  return (
    <>
      <PageHeader
        title="My Subjects"
        subtitle={`${data.subjects.length} subject${data.subjects.length === 1 ? '' : 's'}`}
        actions={
          <button className="btn btn-primary" onClick={() => setEditing('new')}>
            <Plus size={16} /> Add subject
          </button>
        }
      />

      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input className="input" placeholder="Search subjects…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value as 'all' | SubjectStatus)} aria-label="Status">
          <option value="all">All statuses</option>
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title={data.subjects.length === 0 ? 'No subjects yet' : 'No subjects match your filters'}
          text={data.subjects.length === 0 ? 'Add a subject to start building your roadmap.' : 'Try clearing the search or filters.'}
          action={
            data.subjects.length === 0 && (
              <button className="btn btn-primary" onClick={() => setEditing('new')}>
                <Plus size={16} /> Add subject
              </button>
            )
          }
        />
      ) : (
        <div className="card-grid">
          {visible.map((s) => {
            const st = stats[s.id];
            return (
              <article key={s.id} className="card subject-card">
                <div className="between">
                  <span className="badge badge-gray">{s.category}</span>
                  <StatusBadge status={st.status} />
                </div>
                <h3>
                  <a href={`#/subjects/${s.id}`}>{s.name}</a>
                </h3>
                <p className="muted clamp">{s.description || 'No description.'}</p>
                <div>
                  <div className="between small">
                    <span>
                      {st.completed}/{st.total} topics
                    </span>
                    <strong>{st.progress}%</strong>
                  </div>
                  <ProgressBar value={st.progress} />
                </div>
                <div className="muted small">
                  {formatDate(s.startDate)} → {formatDate(s.targetDate)}
                </div>
                <div className="card-actions">
                  <button className="btn btn-sm" onClick={() => navigate(`subjects/${s.id}`)}>
                    <Eye size={14} /> View
                  </button>
                  <button className="btn btn-sm" onClick={() => setEditing(s)}>
                    <Pencil size={14} /> Edit
                  </button>
                  <button className="btn btn-sm btn-danger-outline" onClick={() => remove(s)}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {editing && (
        <Modal title={editing === 'new' ? 'Add subject' : 'Edit subject'} onClose={() => setEditing(null)}>
          <SubjectForm
            initial={editing === 'new' ? undefined : editing}
            categories={categories}
            onCancel={() => setEditing(null)}
            onSave={(input) => {
              if (editing === 'new') {
                const s = addSubject(input);
                setEditing(null);
                navigate(`subjects/${s.id}`);
              } else {
                updateSubject(editing.id, input);
                setEditing(null);
              }
            }}
          />
        </Modal>
      )}
    </>
  );
}
