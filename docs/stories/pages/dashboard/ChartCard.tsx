import { Tag } from "@moondesignsystem/react";

// Shared shell for the line and bar chart cards (Figma: "Chart card / Line"
// and "Chart card / Bar"). There is no chart component in Moon React, so the
// charts are plain SVG drawn with Moon colour tokens.

export const CHART_W = 340;
export const CHART_H = 140;

type ChartCardProps = {
  title: string;
  total: string;
  delta: string;
  positive: boolean;
  labels: string[];
  children: React.ReactNode;
};

export const Legend = () => (
  <div className="flex gap-space-16 text-12 leading-16 text-text-secondary">
    <span className="flex items-center gap-space-4">
      <span className="size-space-8 rounded-full bg-background-brand" /> This period
    </span>
    <span className="flex items-center gap-space-4">
      <span className="size-space-8 rounded-full bg-border-primary" /> Previous period
    </span>
  </div>
);

const ChartCard = ({ title, total, delta, positive, labels, children }: ChartCardProps) => (
  <section
    aria-label={title}
    className="flex min-w-0 flex-1 flex-col gap-space-16 rounded-16 border border-border-primary bg-background-primary p-space-24"
  >
    <header className="flex flex-col gap-space-4">
      <h3 className="text-14 leading-20 text-text-secondary">{title}</h3>
      <div className="flex items-center gap-space-8">
        <p className="text-24 font-semibold leading-32 text-text-primary">{total}</p>
        <Tag variant="soft" context={positive ? "positive" : "negative"}>
          {delta}
        </Tag>
      </div>
    </header>
    <div className="relative">{children}</div>
    <div className="flex justify-between text-10 leading-16 text-text-secondary">
      {labels.map((label) => (
        <span key={label}>{label}</span>
      ))}
    </div>
    <Legend />
  </section>
);

export const GridLines = () => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <line
        key={i}
        x1={0}
        x2={CHART_W}
        y1={(i * CHART_H) / 3}
        y2={(i * CHART_H) / 3}
        stroke="var(--color-border-primary)"
        strokeDasharray="4 4"
      />
    ))}
  </g>
);

export const Tooltip = ({ x, label, value }: { x: number; label: string; value: string }) => (
  <div
    role="status"
    className="pointer-events-none absolute -top-space-8 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-8 bg-background-inverse px-space-8 py-space-4 text-12 leading-16 text-text-inverse"
    style={{ left: `${(x / CHART_W) * 100}%` }}
  >
    <span className="opacity-70">{label}</span> · <strong>{value}</strong>
  </div>
);

export default ChartCard;
