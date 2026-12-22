import { useState } from "react";
import { Button, LinearProgress, Pagination, SegmentedControl } from "@moondesignsystem/react";
import BarChart from "./BarChart";
import DateRangePicker from "./DateRangePicker";
import type { DateRange } from "./DateRangePicker";
import LineChart from "./LineChart";
import { performance, ranges, teamHealth } from "./data";

const TOTAL_WEEKS = 12;

const TeamHealth = () => (
  <section
    aria-label="Team health"
    className="flex w-[300px] shrink-0 flex-col gap-space-16 rounded-16 border border-border-primary bg-background-primary p-space-24"
  >
    <header>
      <h3 className="text-16 font-semibold leading-24 text-text-primary">Team health</h3>
      <p className="text-12 leading-16 text-text-secondary">Data for the selected period</p>
    </header>
    {teamHealth.map((metric) => (
      <div key={metric.label} className="flex flex-col gap-space-8">
        <div className="flex justify-between text-14 leading-24">
          <span className="font-semibold text-text-primary">{metric.label}</span>
          <span className="text-text-secondary">{metric.value}%</span>
        </div>
        <LinearProgress value={metric.value} />
        <p className="text-12 leading-16 text-text-secondary">{metric.caption}</p>
      </div>
    ))}
  </section>
);

type PerformanceProps = {
  /** Opens the date range picker on first render (used by the Figma-matching story). */
  datePickerOpen?: boolean;
};

const Performance = ({ datePickerOpen = false }: PerformanceProps) => {
  const [rangeIndex, setRangeIndex] = useState(1);
  const [dates, setDates] = useState<DateRange>({ start: new Date(2025, 2, 13), end: new Date(2025, 2, 19) });
  const [week, setWeek] = useState(1);
  const data = performance[ranges[rangeIndex]];

  return (
    <section
      aria-labelledby="performance-title"
      className="flex flex-col gap-space-24 rounded-16 border border-border-primary bg-background-primary p-space-24"
    >
      <header className="flex items-center gap-space-12">
        <div className="flex-1">
          <h2 id="performance-title" className="text-24 font-semibold leading-32 text-text-primary">
            Performance
          </h2>
          <p className="text-14 leading-24 text-text-secondary">Team output and revenue for the selected period.</p>
        </div>
        <DateRangePicker value={dates} onChange={setDates} defaultOpen={datePickerOpen} />
        <SegmentedControl activeIndex={rangeIndex} setActiveIndex={setRangeIndex} className="w-auto">
          {ranges.map((range) => (
            <SegmentedControl.Item key={range} className="px-space-12">
              {range}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
      </header>

      <div className="flex gap-space-16">
        <LineChart
          title="Revenue"
          total={data.revenue.total}
          delta={data.revenue.delta}
          positive={data.revenue.positive}
          labels={data.labels}
          current={data.revenue.current}
          previous={data.revenue.previous}
          format={(v) => `€${v}k`}
        />
        <BarChart
          title="Orders"
          total={data.orders.total}
          delta={data.orders.delta}
          positive={data.orders.positive}
          labels={data.labels}
          current={data.orders.current}
          previous={data.orders.previous}
        />
        <TeamHealth />
      </div>

      <footer className="flex items-center justify-between">
        <p className="text-14 leading-24 text-text-secondary">
          Showing week {week + 1} of {TOTAL_WEEKS}
        </p>
        <Pagination length={TOTAL_WEEKS} activePage={week} onPageChange={setWeek} hasControls />
        <Button variant="outline" size="sm" context="neutral">
          Export report
        </Button>
      </footer>
    </section>
  );
};

export default Performance;
