import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { SeriesPoint } from '../../utils/stats';
import { useChartColors } from '../../hooks/useChartColors';

interface Props {
  series: SeriesPoint[];
  height?: number;
  /** which metrics to draw */
  keys?: ('topics' | 'tasks' | 'hours')[];
}

const NAMES = { topics: 'Topics completed', tasks: 'Tasks completed', hours: 'Hours studied' } as const;

export default function SeriesBarChart({ series, height = 260, keys = ['topics', 'hours'] }: Props) {
  const c = useChartColors();
  const colorFor = { topics: c.green, tasks: c.blue, hours: c.amber } as const;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={series} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <CartesianGrid stroke={c.grid} vertical={false} />
        <XAxis dataKey="label" tick={{ fill: c.text, fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fill: c.text, fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip
          cursor={{ fill: c.grid }}
          contentStyle={{ background: c.tooltipBg, border: `1px solid ${c.tooltipBorder}`, borderRadius: 8, color: c.text }}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: c.text }} />
        {keys.map((k) => (
          <Bar key={k} dataKey={k} name={NAMES[k]} fill={colorFor[k]} radius={[4, 4, 0, 0]} maxBarSize={28} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
