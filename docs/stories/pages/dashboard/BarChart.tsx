import { useState } from "react";
import ChartCard, { CHART_H, CHART_W, GridLines, Tooltip } from "./ChartCard";

type BarChartProps = {
  title: string;
  total: string;
  delta: string;
  positive: boolean;
  labels: string[];
  current: number[];
  previous: number[];
  format?: (value: number) => string;
};

const BAR = 14;

const BarChart = ({ current, previous, labels, format = String, ...card }: BarChartProps) => {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...current, ...previous) * 1.1;
  const group = CHART_W / current.length;
  const height = (v: number) => (v / max) * CHART_H;

  return (
    <ChartCard labels={labels} {...card}>
      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label={`${card.title} bar chart`}
        onMouseLeave={() => setHover(null)}
      >
        <GridLines />
        {current.map((value, i) => {
          const x = i * group + group / 2 - BAR - 2;
          const dim = hover !== null && hover !== i;
          return (
            <g key={i} opacity={dim ? 0.4 : 1} onMouseEnter={() => setHover(i)}>
              <rect x={i * group} y={0} width={group} height={CHART_H} fill="transparent" />
              <rect x={x} y={CHART_H - height(previous[i])} width={BAR} height={height(previous[i])} rx={4} fill="var(--color-border-primary)" />
              <rect x={x + BAR + 4} y={CHART_H - height(value)} width={BAR} height={height(value)} rx={4} fill="var(--color-background-brand)" />
            </g>
          );
        })}
      </svg>
      {hover !== null && <Tooltip x={hover * group + group / 2} label={labels[hover]} value={format(current[hover])} />}
    </ChartCard>
  );
};

export default BarChart;
