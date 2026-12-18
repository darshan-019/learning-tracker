import { useMemo, useState } from 'react';
import { CalendarCheck, Pencil, Trash2 } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { useConfirm } from '../components/ConfirmProvider';
import { Modal } from '../components/Modal';
import { StudyLogForm } from '../components/StudyLogForm';
import { EmptyState, PageHeader } from '../components/ui';
import { SCHEDULE, slotLabel } from '../data/schedule';
import { formatWeekday, todayStr } from '../utils/dates';
import { minutesToLabel } from '../utils/text';
import { subjectName } from '../utils/stats';
import type { StudyLog } from '../types';

export default function DailyTracker() {
  const { data, addLog, updateLog, deleteLog } = useStore();
  const confirm = useConfirm();
  const [editing, setEditing] = useState<StudyLog | null>(null);
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [from, setFrom] = useState('');

  const today = todayStr();
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const todayMinutes = data.logs.filter((l) => l.date === today).reduce((s, l) => s + l.minutes, 0);

  const logs = useMemo(
    () =>
      data.logs
        .filter((l) => (subjectFilter === 'all' || l.subjectId === subjectFilter) && (!from || l.date >= from))
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
    [data.logs, subjectFilter, from],
  );

  const topicTitle = (id: string) => data.topics.find((t) => t.id === id)?.title ?? 'Deleted topic';

  const remove = async (l: StudyLog) => {
    if (await confirm({ title: 'Delete study log?', message: `The ${formatWeekday(l.date)} entry (${minutesToLabel(l.minutes)}) will be permanently deleted.` })) {
      deleteLog(l.id);
    }
  };

  return (
    <>
      <PageHeader title="Daily Study Tracker" subtitle={`Today: ${minutesToLabel(todayMinutes)} logged`} />

      <section className="card">
        <h3>My daily schedule</h3>
        <div className="schedule">
          {SCHEDULE.map((s) => {
            const current = nowMin >= s.startMin && nowMin < s.endMin;
            return (
              <div key={s.id} className={`slot slot-${s.kind}${current ? ' slot-now' : ''}`}>
                <span className="slot-time">{s.time}</span>
                <span className="slot-label">{s.label}</span>
                {current && <span className="badge badge-green">Now</span>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="card">
        <h3>Log a study session</h3>
        {data.subjects.length === 0 ? (
          <p className="muted">Add a subject first so you can log what you studied.</p>
        ) : (
          <StudyLogForm subjects={data.subjects} topics={data.topics} submitLabel="Save session" onSave={(input, complete) => addLog(input, complete)} />
        )}
      </section>

      <section className="card">
        <div className="between wrap">
          <h3>Study history</h3>
          <div className="inline-gap">
            <select className="input" value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} aria-label="Subject filter">
              <option value="all">All subjects</option>
              {data.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <input className="input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From date" title="Show entries from this date" />
          </div>
        </div>
        {logs.length === 0 ? (
          <EmptyState icon={CalendarCheck} title="No study sessions logged" text="Sessions you save above will appear here." />
        ) : (
          <ul className="log-list">
            {logs.map((l) => (
              <li key={l.id} className="log-item">
                <div className="between">
                  <div>
                    <strong>{formatWeekday(l.date)}</strong>
                    <span className="muted small"> · {subjectName(data.subjects, l.subjectId) === 'Deleted subject' && !l.subjectId ? 'No subject' : subjectName(data.subjects, l.subjectId)}</span>
                    {l.slot && <span className="badge badge-gray">{slotLabel(l.slot)}</span>}
                  </div>
                  <div className="inline-gap">
                    <span className="badge badge-green">{minutesToLabel(l.minutes)}</span>
                    <button className="icon-btn" onClick={() => setEditing(l)} aria-label="Edit log">
                      <Pencil size={15} />
                    </button>
                    <button className="icon-btn icon-danger" onClick={() => remove(l)} aria-label="Delete log">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                {l.topicIds.length > 0 && <div className="small">Topics: {l.topicIds.map(topicTitle).join(', ')}</div>}
                {l.completedTasks.length > 0 && (
                  <ul className="plain-list small">
                    {l.completedTasks.map((t, i) => (
                      <li key={i}>✓ {t}</li>
                    ))}
                  </ul>
                )}
                {l.notes && <div className="muted small">{l.notes}</div>}
              </li>
            ))}
          </ul>
        )}
      </section>

      {editing && (
        <Modal title="Edit study session" onClose={() => setEditing(null)} wide>
          <StudyLogForm
            initial={editing}
            subjects={data.subjects}
            topics={data.topics}
            submitLabel="Save changes"
            onCancel={() => setEditing(null)}
            onSave={(input, complete) => {
              updateLog(editing.id, input, complete);
              setEditing(null);
            }}
          />
        </Modal>
      )}
    </>
  );
}
