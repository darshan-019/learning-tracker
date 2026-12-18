import { Fragment, useMemo, useState } from 'react';
import { CalendarPlus, ChevronLeft, ChevronRight, ListPlus, Map as MapIcon, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { useTopicEditor } from '../hooks/useTopicEditor';
import { useConfirm } from '../components/ConfirmProvider';
import { Modal } from '../components/Modal';
import { DayTaskForm } from '../components/DayTaskForm';
import { TopicItem } from '../components/TopicItem';
import { EmptyState, PageHeader } from '../components/ui';
import { dateForDay, dayNumberFor, formatWeekday, todayStr, weekOfDay } from '../utils/dates';
import { slotLabel } from '../data/schedule';
import type { DayTask, Topic } from '../types';

type WeekFilter = 'all' | 'unscheduled' | number;
type TaskModal = { mode: 'add'; day: number } | { mode: 'edit'; task: DayTask } | null;

export default function Roadmap() {
  const { data, toggleTopic, toggleChecklistItem, updateTopic, addDayTask, updateDayTask, deleteDayTask, toggleDayTask } = useStore();
  const confirm = useConfirm();
  const editor = useTopicEditor();
  const start = data.settings.roadmapStartDate;
  const todayDay = dayNumberFor(start, todayStr());

  const maxDay = useMemo(() => {
    let m = 7;
    for (const t of data.topics) if (t.day && t.day > m) m = t.day;
    for (const t of data.dayTasks) if (t.day > m) m = t.day;
    return m;
  }, [data.topics, data.dayTasks]);
  const maxWeek = weekOfDay(maxDay);

  const [week, setWeek] = useState<WeekFilter>(() => (todayDay >= 1 && weekOfDay(todayDay) <= maxWeek ? weekOfDay(todayDay) : 1));
  const [subjectId, setSubjectId] = useState('all');
  const [status, setStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const [q, setQ] = useState('');
  const [taskModal, setTaskModal] = useState<TaskModal>(null);

  const subjectName = (id: string) => data.subjects.find((s) => s.id === id)?.name ?? '';

  const { days, unscheduled } = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const topicOk = (t: Topic) =>
      (subjectId === 'all' || t.subjectId === subjectId) &&
      (status === 'all' || (status === 'completed') === t.completed) &&
      (!needle ||
        t.title.toLowerCase().includes(needle) ||
        t.objectives.some((o) => o.toLowerCase().includes(needle)) ||
        t.exercises.some((o) => o.toLowerCase().includes(needle)));
    const taskOk = (t: DayTask) =>
      (subjectId === 'all' || t.subjectId === subjectId) &&
      (status === 'all' || (status === 'completed') === t.done) &&
      (!needle || t.title.toLowerCase().includes(needle));

    const map = new Map<number, { topics: Topic[]; tasks: DayTask[] }>();
    const slot = (d: number) => {
      let e = map.get(d);
      if (!e) map.set(d, (e = { topics: [], tasks: [] }));
      return e;
    };
    const loose: Topic[] = [];
    for (const t of data.topics) {
      if (!topicOk(t)) continue;
      if (t.day) slot(t.day).topics.push(t);
      else loose.push(t);
    }
    for (const t of data.dayTasks) if (taskOk(t)) slot(t.day).tasks.push(t);
    for (const e of map.values()) e.topics.sort((a, b) => a.order - b.order);

    let list = [...map.entries()].sort((a, b) => a[0] - b[0]).map(([day, v]) => ({ day, ...v }));
    if (typeof week === 'number') {
      // single-week view: show all 7 days so any day can receive a new task
      const first = (week - 1) * 7 + 1;
      list = Array.from({ length: 7 }, (_, i) => {
        const day = first + i;
        const e = map.get(day);
        return { day, topics: e?.topics ?? [], tasks: e?.tasks ?? [] };
      });
    } else if (week === 'unscheduled') {
      list = [];
    }
    return { days: list, unscheduled: week === 'all' || week === 'unscheduled' ? loose : [] };
  }, [data.topics, data.dayTasks, subjectId, status, q, week]);

  const removeTask = async (t: DayTask) => {
    if (await confirm({ title: 'Delete task?', message: `"${t.title}" will be permanently deleted.` })) deleteDayTask(t.id);
  };

  const topicRow = (t: Topic, showSubject = true) => (
    <TopicItem
      key={t.id}
      topic={t}
      subjectName={showSubject ? subjectName(t.subjectId) : undefined}
      toolNames={t.toolIds.map((id) => editor.toolNameById.get(id)).filter((n): n is string => Boolean(n))}
      onToggle={toggleTopic}
      onToggleChecklistItem={toggleChecklistItem}
      onEdit={editor.openEdit}
      onDelete={editor.requestDelete}
      onNotes={(id, notes) => updateTopic(id, { notes })}
    />
  );

  const nothing = days.every((d) => d.topics.length === 0 && d.tasks.length === 0) && unscheduled.length === 0;
  const weekNum = typeof week === 'number' ? week : null;
  const shiftWeek = (delta: number) => weekNum !== null && setWeek(Math.min(maxWeek, Math.max(1, weekNum + delta)));
  let lastWeekHeading = 0;

  return (
    <>
      <PageHeader
        title="Learning Roadmap"
        subtitle={`Day 1 = ${formatWeekday(start)}. Change the start date in Settings. ${todayDay >= 1 ? `Today is day ${todayDay}.` : ''}`}
        actions={
          <>
            <button className="btn" onClick={() => setTaskModal({ mode: 'add', day: todayDay >= 1 ? todayDay : 1 })}>
              <CalendarPlus size={16} /> Add daily task
            </button>
            <button className="btn btn-primary" onClick={() => editor.openAdd(subjectId !== 'all' ? { subjectId } : undefined)}>
              <Plus size={16} /> Add topic
            </button>
          </>
        }
      />

      <div className="toolbar">
        <div className="week-nav">
          <button className="icon-btn" onClick={() => shiftWeek(-1)} disabled={weekNum === null || weekNum <= 1} aria-label="Previous week">
            <ChevronLeft size={18} />
          </button>
          <select
            className="input"
            value={String(week)}
            onChange={(e) => {
              const v = e.target.value;
              setWeek(v === 'all' || v === 'unscheduled' ? v : Number(v));
            }}
            aria-label="Week"
          >
            <option value="all">All weeks</option>
            <option value="unscheduled">Unscheduled topics</option>
            {Array.from({ length: maxWeek }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                Week {i + 1}
                {i + 1 === weekOfDay(todayDay) ? ' (this week)' : ''}
              </option>
            ))}
          </select>
          <button className="icon-btn" onClick={() => shiftWeek(1)} disabled={weekNum === null || weekNum >= maxWeek} aria-label="Next week">
            <ChevronRight size={18} />
          </button>
        </div>
        <select className="input" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} aria-label="Subject">
          <option value="all">All subjects</option>
          {data.subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value as 'all' | 'pending' | 'completed')} aria-label="Status">
          <option value="all">Any status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <div className="search">
          <Search size={16} />
          <input className="input" placeholder="Search roadmap…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      {nothing ? (
        <EmptyState
          icon={MapIcon}
          title="Nothing to show"
          text="No topics or daily tasks match this view. Try another week or clear the filters."
        />
      ) : (
        <div className="roadmap">
          {days.map((d) => {
            const wk = weekOfDay(d.day);
            const showHeading = week === 'all' && wk !== lastWeekHeading;
            if (showHeading) lastWeekHeading = wk;
            const isToday = d.day === todayDay;
            const done = d.topics.filter((t) => t.completed).length + d.tasks.filter((t) => t.done).length;
            const total = d.topics.length + d.tasks.length;
            return (
              <Fragment key={d.day}>
                {showHeading && <h2 className="week-heading">Week {wk}</h2>}
                <section className={`card day-block${isToday ? ' day-today' : ''}`}>
                  <header className="day-head">
                    <div>
                      <strong>Day {d.day}</strong>
                      <span className="muted small"> · Week {wk} · {formatWeekday(dateForDay(start, d.day))}</span>
                      {isToday && <span className="badge badge-green">Today</span>}
                    </div>
                    <div className="inline-gap">
                      {total > 0 && (
                        <span className="muted small">
                          {done}/{total} done
                        </span>
                      )}
                      <button className="btn btn-sm" onClick={() => setTaskModal({ mode: 'add', day: d.day })}>
                        <ListPlus size={14} /> Task
                      </button>
                      <button
                        className="btn btn-sm"
                        onClick={() => editor.openAdd({ day: d.day, week: wk, ...(subjectId !== 'all' ? { subjectId } : {}) })}
                      >
                        <Plus size={14} /> Topic
                      </button>
                    </div>
                  </header>
                  {total === 0 && <p className="muted small pad">Nothing planned. Add a task or topic for this day.</p>}
                  {d.topics.map((t) => topicRow(t))}
                  {d.tasks.map((t) => (
                    <div key={t.id} className={`topic task-row${t.done ? ' topic-done' : ''}`}>
                      <div className="topic-row">
                        <input type="checkbox" className="topic-check" checked={t.done} onChange={() => toggleDayTask(t.id)} aria-label={`Toggle "${t.title}"`} />
                        <div className="topic-main static">
                          <span className="topic-title">{t.title}</span>
                          {t.notes && <span className="muted small"> — {t.notes}</span>}
                        </div>
                        <div className="topic-meta">
                          <span className="badge badge-outline">My task</span>
                          {t.slot && <span className="badge badge-gray">{slotLabel(t.slot)}</span>}
                          {t.subjectId && <span className="badge badge-gray">{subjectName(t.subjectId)}</span>}
                        </div>
                        <div className="row-actions">
                          <button className="icon-btn" onClick={() => setTaskModal({ mode: 'edit', task: t })} aria-label="Edit task">
                            <Pencil size={15} />
                          </button>
                          <button className="icon-btn icon-danger" onClick={() => removeTask(t)} aria-label="Delete task">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              </Fragment>
            );
          })}

          {unscheduled.length > 0 && (
            <section className="card day-block">
              <header className="day-head">
                <strong>Unscheduled topics</strong>
                <span className="muted small">Edit a topic and give it a day number to place it on the roadmap</span>
              </header>
              {unscheduled.map((t) => topicRow(t))}
            </section>
          )}
        </div>
      )}

      {editor.modal}
      {taskModal && (
        <Modal title={taskModal.mode === 'add' ? 'Add daily task' : 'Edit daily task'} onClose={() => setTaskModal(null)}>
          <DayTaskForm
            initial={taskModal.mode === 'edit' ? taskModal.task : undefined}
            defaultDay={taskModal.mode === 'add' ? taskModal.day : undefined}
            subjects={data.subjects}
            topics={data.topics}
            onCancel={() => setTaskModal(null)}
            onSave={(input) => {
              if (taskModal.mode === 'edit') updateDayTask(taskModal.task.id, input);
              else addDayTask(input);
              setTaskModal(null);
            }}
          />
        </Modal>
      )}
    </>
  );
}
