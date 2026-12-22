import { useState } from "react";
import ChartCard, { CHART_H, CHART_W, GridLines, Tooltip } from "./ChartCard";

type LineChartProps = {
  title: string;
  total: string;
  delta: string;
  positive: boolean;
  labels: string[];
  current: number[];
  previous: number[];
  format?: (value: number) => string;
};

const toPoints = (values: number[], max: number) =>
  values.map((v, i) => [(i * CHART_W) / (values.length - 1), CHART_H - (v / max) * CHART_H] as const);

const LineChart = ({ current, previous, labels, format = String, ...card }: LineChartProps) => {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...current, ...previous) * 1.15;
  const cur = toPoints(current, max);
  const prev = toPoints(previous, max);
  const line = (pts: readonly (readonly [number, number])[]) => pts.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `M0,${CHART_H} L${cur.map(([x, y]) => `${x},${y}`).join(" L")} L${CHART_W},${CHART_H} Z`;
  const active = hover ?? current.indexOf(Math.max(...current));

  return (
    <ChartCard labels={labels} {...card}>
      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label={`${card.title} line chart`}
        onMouseLeave={() => setHover(null)}
      >
        <GridLines />
        <path d={area} fill="var(--color-background-brand-alpha)" />
        <polyline points={line(prev)} fill="none" stroke="var(--color-border-secondary)" strokeWidth={2} strokeDasharray="6 4" />
        <polyline points={line(cur)} fill="none" stroke="var(--color-background-brand)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={cur[active][0]} cy={cur[active][1]} r={5} fill="var(--color-background-primary)" stroke="var(--color-background-brand)" strokeWidth={2.5} />
        {cur.map(([x], i) => (
          <rect
            key={i}
            x={x - CHART_W / (cur.length - 1) / 2}
            y={0}
            width={CHART_W / (cur.length - 1)}
            height={CHART_H}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}
      </svg>
      {hover !== null && <Tooltip x={cur[hover][0]} label={labels[hover]} value={format(current[hover])} />}
    </ChartCard>
  );
};

export default LineChart;
