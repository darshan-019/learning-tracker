import { useMemo, useState } from 'react';
import { ArrowLeft, ListChecks, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { useTopicEditor } from '../hooks/useTopicEditor';
import { Modal } from '../components/Modal';
import { SubjectForm } from '../components/SubjectForm';
import { TopicItem } from '../components/TopicItem';
import { useConfirm } from '../components/ConfirmProvider';
import { EmptyState, PageHeader, ProgressBar, StatusBadge } from '../components/ui';
import { statsBySubject } from '../utils/stats';
import { formatDate } from '../utils/dates';
import { formatHours } from '../utils/text';
import { navigate } from '../hooks/useRoute';

export default function SubjectDetail({ subjectId }: { subjectId: string }) {
  const { data, updateSubject, deleteSubject, toggleTopic, toggleChecklistItem, updateTopic, swapTopicOrder } = useStore();
  const confirm = useConfirm();
  const editor = useTopicEditor();
  const [editingSubject, setEditingSubject] = useState(false);
  const [q, setQ] = useState('');
  const [module, setModule] = useState('all');
  const [status, setStatus] = useState<'all' | 'pending' | 'completed'>('all');

  const subject = data.subjects.find((s) => s.id === subjectId);
  const stats = useMemo(() => statsBySubject(data), [data]);

  const topics = useMemo(
    () => data.topics.filter((t) => t.subjectId === subjectId).sort((a, b) => a.order - b.order),
    [data.topics, subjectId],
  );
  const modules = useMemo(() => [...new Set(topics.map((t) => t.module).filter(Boolean))], [topics]);
  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return topics.filter(
      (t) =>
        (!needle ||
          t.title.toLowerCase().includes(needle) ||
          t.description.toLowerCase().includes(needle) ||
          t.notes.toLowerCase().includes(needle) ||
          t.subtopics.some((x) => x.toLowerCase().includes(needle))) &&
        (module === 'all' || t.module === module) &&
        (status === 'all' || (status === 'completed') === t.completed),
    );
  }, [topics, q, module, status]);

  if (!subject) {
    return (
      <EmptyState
        icon={ListChecks}
        title="Subject not found"
        text="It may have been deleted."
        action={
          <button className="btn btn-primary" onClick={() => navigate('subjects')}>
            Back to subjects
          </button>
        }
      />
    );
  }

  const st = stats[subject.id];
  const filtered = q !== '' || module !== 'all' || status !== 'all';

  const removeSubject = async () => {
    const ok = await confirm({
      title: 'Delete subject?',
      message: `"${subject.name}" and its ${st.total} topics (with notes) will be permanently deleted.`,
    });
    if (ok) {
      deleteSubject(subject.id);
      navigate('subjects');
    }
  };

  const move = (index: number, dir: -1 | 1) => {
    const other = visible[index + dir];
    if (other) swapTopicOrder(visible[index].id, other.id);
  };

  return (
    <>
      <a href="#/subjects" className="back-link">
        <ArrowLeft size={16} /> All subjects
      </a>
      <PageHeader
        title={subject.name}
        subtitle={subject.description || undefined}
        actions={
          <>
            <button className="btn" onClick={() => setEditingSubject(true)}>
              <Pencil size={16} /> Edit
            </button>
            <button className="btn btn-danger-outline" onClick={removeSubject}>
              <Trash2 size={16} /> Delete
            </button>
          </>
        }
      />

      <div className="card subject-summary">
        <div className="between">
          <div className="inline-gap">
            <span className="badge badge-gray">{subject.category}</span>
            <StatusBadge status={st.status} />
          </div>
          <strong>{st.progress}%</strong>
        </div>
        <ProgressBar value={st.progress} />
        <div className="summary-meta muted small">
          <span>
            {st.completed} completed · {st.pending} pending · {st.total} total
          </span>
          <span>{formatHours(st.remainingHours)} estimated remaining</span>
          <span>
            {formatDate(subject.startDate)} → {formatDate(subject.targetDate)}
          </span>
        </div>
      </div>

      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input className="input" placeholder="Search topics, subtopics, notes…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={module} onChange={(e) => setModule(e.target.value)} aria-label="Module">
          <option value="all">All modules</option>
          {modules.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value as 'all' | 'pending' | 'completed')} aria-label="Status">
          <option value="all">All topics</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <button className="btn btn-primary" onClick={() => editor.openAdd({ subjectId: subject.id, module: module !== 'all' ? module : '' })}>
          <Plus size={16} /> Add topic
        </button>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={ListChecks}
          title={topics.length === 0 ? 'No topics yet' : 'No topics match your filters'}
          text={topics.length === 0 ? 'Add the first topic for this subject.' : 'Try clearing the search or filters.'}
        />
      ) : (
        <div className="card topic-list">
          {visible.map((t, i) => (
            <TopicItem
              key={t.id}
              topic={t}
              toolNames={t.toolIds.map((id) => editor.toolNameById.get(id)).filter((n): n is string => Boolean(n))}
              onToggle={toggleTopic}
              onToggleChecklistItem={toggleChecklistItem}
              onEdit={editor.openEdit}
              onDelete={editor.requestDelete}
              onNotes={(id, notes) => updateTopic(id, { notes })}
              onMoveUp={() => move(i, -1)}
              onMoveDown={() => move(i, 1)}
              canMoveUp={i > 0}
              canMoveDown={i < visible.length - 1}
            />
          ))}
          {filtered && <p className="muted small pad">Showing {visible.length} of {topics.length} topics. Reordering moves a topic relative to the visible neighbour.</p>}
        </div>
      )}

      {editor.modal}
      {editingSubject && (
        <Modal title="Edit subject" onClose={() => setEditingSubject(false)}>
          <SubjectForm
            initial={subject}
            categories={[...new Set(data.subjects.map((s) => s.category))]}
            onCancel={() => setEditingSubject(false)}
            onSave={(input) => {
              updateSubject(subject.id, input);
              setEditingSubject(false);
            }}
          />
        </Modal>
      )}
    </>
  );
}
