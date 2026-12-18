import { lazy, Suspense, useMemo } from 'react';
import { CheckCircle2, Clock, Hourglass, Target } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { PageHeader, StatCard } from '../components/ui';
import { overallStats, statsBySubject, totalHours } from '../utils/stats';
import { formatHours } from '../utils/text';

const AnalyticsCharts = lazy(() => import('../components/charts/AnalyticsCharts'));

export default function Analytics() {
  const { data } = useStore();
  const overall = useMemo(() => overallStats(data.topics, data.subjects.length), [data.topics, data.subjects.length]);
  const remaining = useMemo(() => Object.values(statsBySubject(data)).reduce((s, x) => s + x.remainingHours, 0), [data]);

  return (
    <>
      <PageHeader title="Progress Analytics" subtitle="Progress = completed topics ÷ total topics." />
      <div className="stat-grid">
        <StatCard icon={Target} label="Overall progress" value={`${overall.progress}%`} />
        <StatCard icon={CheckCircle2} label="Topics completed" value={`${overall.completed} / ${overall.total}`} />
        <StatCard icon={Clock} label="Total learning hours" value={formatHours(totalHours(data))} hint="From daily tracker logs" />
        <StatCard icon={Hourglass} label="Estimated hours left" value={formatHours(remaining)} hint="Pending topics" />
      </div>
      <Suspense fallback={<div className="chart-placeholder">Loading charts…</div>}>
        <AnalyticsCharts data={data} />
      </Suspense>
    </>
  );
}
