import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { AppData } from '../../types';
import { dailySeries, monthlySeries, overallStats, statsBySubject, weeklySeries } from '../../utils/stats';
import { useChartColors } from '../../hooks/useChartColors';
import SeriesBarChart from './WeeklyChart';

export default function AnalyticsCharts({ data }: { data: AppData }) {
  const c = useChartColors();
  const overall = overallStats(data.topics, data.subjects.length);
  const stats = statsBySubject(data);
  const subjectRows = data.subjects.map((s) => ({
    name: s.name.length > 24 ? `${s.name.slice(0, 23)}…` : s.name,
    progress: stats[s.id].progress,
    completed: stats[s.id].completed,
    total: stats[s.id].total,
  }));
  const donut = [
    { name: 'Completed', value: overall.completed },
    { name: 'Pending', value: overall.pending },
  ];
  const tooltipStyle = { background: c.tooltipBg, border: `1px solid ${c.tooltipBorder}`, borderRadius: 8, color: c.text };

  return (
    <div className="analytics-grid">
      <section className="card">
        <h3>Completed vs pending</h3>
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={donut} dataKey="value" innerRadius={70} outerRadius={100} paddingAngle={overall.total ? 2 : 0} stroke="none">
                <Cell fill={c.green} />
                <Cell fill={c.track} />
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center">
            <strong>{overall.progress}%</strong>
            <span>
              {overall.completed} / {overall.total}
            </span>
          </div>
        </div>
      </section>

      <section className="card">
        <h3>Weekly progress (last 8 weeks)</h3>
        <SeriesBarChart series={weeklySeries(data, 8)} keys={['topics', 'hours']} />
      </section>

      <section className="card">
        <h3>Monthly progress (last 6 months)</h3>
        <SeriesBarChart series={monthlySeries(data, 6)} keys={['topics', 'hours']} />
      </section>

      <section className="card">
        <h3>Daily completed tasks (last 14 days)</h3>
        <SeriesBarChart series={dailySeries(data, 14)} keys={['topics', 'tasks']} />
      </section>

      <section className="card card-wide">
        <h3>Subject-wise progress</h3>
        <ResponsiveContainer width="100%" height={Math.max(240, subjectRows.length * 30 + 30)}>
          <BarChart data={subjectRows} layout="vertical" margin={{ top: 0, right: 24, left: 8, bottom: 0 }}>
            <CartesianGrid stroke={c.grid} horizontal={false} />
            <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fill: c.text, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" width={170} tick={{ fill: c.text, fontSize: 12 }} axisLine={false} tickLine={false} interval={0} />
            <Tooltip
              cursor={{ fill: c.grid }}
              contentStyle={tooltipStyle}
              formatter={(value, _name, item) => [`${value}% (${item.payload.completed}/${item.payload.total} topics)`, 'Progress']}
            />
            <Bar dataKey="progress" fill={c.green} radius={[0, 4, 4, 0]} barSize={14} />
          </BarChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}
