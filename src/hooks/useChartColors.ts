import { useStore } from './useStore';

export interface ChartColors {
  green: string;
  greenLight: string;
  blue: string;
  amber: string;
  track: string;
  grid: string;
  text: string;
  tooltipBg: string;
  tooltipBorder: string;
}

const LIGHT: ChartColors = {
  green: '#16a34a', greenLight: '#86efac', blue: '#3b82f6', amber: '#f59e0b',
  track: '#e5e7eb', grid: '#eceff3', text: '#5b6678', tooltipBg: '#ffffff', tooltipBorder: '#e4e7ec',
};
const DARK: ChartColors = {
  green: '#4ade80', greenLight: '#166534', blue: '#60a5fa', amber: '#fbbf24',
  track: '#2a3441', grid: '#232d3a', text: '#9aa7b8', tooltipBg: '#171e27', tooltipBorder: '#2a3441',
};

export function useChartColors(): ChartColors {
  return useStore().data.settings.theme === 'dark' ? DARK : LIGHT;
}
