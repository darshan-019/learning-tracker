import { lazy, Suspense, useMemo } from 'react';
import { BookOpen, CheckCircle2, Clock, Flame, ListChecks, Target, Layers, CalendarDays } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { EmptyState, PageHeader, ProgressBar, StatCard, StatusBadge } from '../components/ui';
import { activityDates, computeStreak, overallStats, statsBySubject, weeklySeries, dailySeries } from '../utils/stats';
import { dayNumberFor, formatDate, todayStr } from '../utils/dates';
import { slotLabel } from '../data/schedule';

const SeriesBarChart = lazy(() => import('../components/charts/WeeklyChart'));

export default function Dashboard() {
  const { data, toggleTopic, toggleDayTask } = useStore();
  const today = todayStr();
  const todayDay = dayNumberFor(data.settings.roadmapStartDate, today);

  const overall = useMemo(() => overallStats(data.topics, data.subjects.length), [data.topics, data.subjects.length]);
  const stats = useMemo(() => statsBySubject(data), [data]);
  const streak = useMemo(() => computeStreak(activityDates(data)), [data]);
  const week = useMemo(() => dailySeries(data, 7), [data]);
  const weekly = useMemo(() => weeklySeries(data, 1)[0], [data]);

  const subjectName = (id: string) => data.subjects.find((s) => s.id === id)?.name ?? '';
  const todaysTopics = data.topics.filter((t) => t.day === todayDay).sort((a, b) => a.order - b.order);
  const todaysTasks = data.dayTasks.filter((t) => t.day === todayDay);
  const overdue = data.topics.filter((t) => !t.completed && t.day !== null && t.day < todayDay).length;
  const recent = useMemo(
    () =>
      data.topics
        .filter((t) => t.completed && t.completedAt)
        .sort((a, b) => (b.completedAt! > a.completedAt! ? 1 : b.completedAt! < a.completedAt! ? -1 : 0))
        .slice(0, 6),
    [data.topics],
  );

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle={`${formatDate(today)}${todayDay >= 1 ? ` · Roadmap day ${todayDay}` : ' · Roadmap has not started yet'}`}
      />

      <div className="stat-grid">
        <StatCard icon={BookOpen} label="Total subjects" value={overall.subjects} />
        <StatCard icon={Layers} label="Total topics" value={overall.total} />
        <StatCard icon={CheckCircle2} label="Completed topics" value={overall.completed} />
        <StatCard icon={Clock} label="Pending topics" value={overall.pending} />
        <StatCard icon={Target} label="Overall progress" value={`${overall.progress}%`} />
        <StatCard icon={Flame} label="Learning streak" value={`${streak} day${streak === 1 ? '' : 's'}`} hint={streak ? 'Keep it going' : 'Study today to start'} />
      </div>

      <div className="card overall-card">
        <div className="between">
          <strong>Overall progress</strong>
          <span className="muted">
            {overall.completed} of {overall.total} topics
          </span>
        </div>
        <ProgressBar value={overall.progress} />
      </div>

      <div className="two-col">
        <section className="card">
          <div className="between">
            <h3>Today's learning tasks</h3>
            <a href="#/roadmap" className="link small">
              Open roadmap
            </a>
          </div>
          {todaysTopics.length === 0 && todaysTasks.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="Nothing planned for today"
              text={todayDay < 1 ? 'Your roadmap starts later. Change the start date in Settings.' : 'Add tasks for today on the roadmap page.'}
            />
          ) : (
            <ul className="task-list">
              {todaysTopics.map((t) => (
                <li key={t.id}>
                  <label className="check">
                    <input type="checkbox" checked={t.completed} onChange={() => toggleTopic(t.id)} />
                    <span className={t.completed ? 'strike' : ''}>{t.title}</span>
                  </label>
                  <span className="muted small">{subjectName(t.subjectId)}</span>
                </li>
              ))}
              {todaysTasks.map((t) => (
                <li key={t.id}>
                  <label className="check">
                    <input type="checkbox" checked={t.done} onChange={() => toggleDayTask(t.id)} />
                    <span className={t.done ? 'strike' : ''}>{t.title}</span>
                  </label>
                  <span className="muted small">{t.slot ? slotLabel(t.slot) : 'Task'}</span>
                </li>
              ))}
            </ul>
          )}
          {overdue > 0 && (
            <p className="muted small">
              {overdue} earlier topic{overdue === 1 ? '' : 's'} not completed yet.
            </p>
          )}
        </section>

        <section className="card">
          <h3>Recently completed</h3>
          {recent.length === 0 ? (
            <EmptyState icon={ListChecks} title="No completed topics yet" text="Tick a topic as completed and it will show up here." />
          ) : (
            <ul className="task-list">
              {recent.map((t) => (
                <li key={t.id}>
                  <span>{t.title}</span>
                  <span className="muted small">{formatDate(t.completedAt!)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="card">
        <div className="between">
          <h3>Weekly learning progress</h3>
          <span className="muted small">
            This week: {weekly.topics} topic{weekly.topics === 1 ? '' : 's'} · {weekly.hours}h
          </span>
        </div>
        <Suspense fallback={<div className="chart-placeholder">Loading chart…</div>}>
          <SeriesBarChart series={week} keys={['topics', 'hours']} height={240} />
        </Suspense>
      </section>

      <section className="card">
        <div className="between">
          <h3>Subject-wise progress</h3>
          <a href="#/subjects" className="link small">
            Manage subjects
          </a>
        </div>
        {data.subjects.length === 0 ? (
          <EmptyState icon={BookOpen} title="No subjects yet" text="Add your first subject on the My Subjects page." />
        ) : (
          <div className="subject-progress-list">
            {data.subjects.map((s) => (
              <a key={s.id} href={`#/subjects/${s.id}`} className="subject-progress-row">
                <div className="between">
                  <span className="sp-name">{s.name}</span>
                  <span className="muted small">
                    {stats[s.id].completed}/{stats[s.id].total} · {stats[s.id].progress}%
                  </span>
                </div>
                <ProgressBar value={stats[s.id].progress} small />
                <StatusBadge status={stats[s.id].status} />
              </a>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
