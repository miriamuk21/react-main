import { useEffect, useRef, useState } from "react";
import { Button, IconButton } from "@moondesignsystem/react";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "./icons";

// Date range picker. Moon React has no date picker, so this is built from the
// Moon "Date Picker" example frames (Figma: "Date picker" + "Date picker / Day")
// using Moon Button, IconButton and Moon colour tokens.

export type DateRange = { start: Date; end: Date };

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const sameDay = (a?: Date | null, b?: Date | null) =>
  !!a && !!b && a.toDateString() === b.toDateString();
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const formatRange = ({ start, end }: DateRange) => {
  const short = (d: Date) => d.toLocaleDateString("en-GB", { month: "short", day: "numeric" }).replace(/(\d+) (\w+)/, "$2 $1");
  return `${short(start)} – ${short(end)}, ${end.getFullYear()}`;
};

const buildMonth = (month: Date) => {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // Monday-first
  const cells: Date[] = [];
  for (let i = -offset; cells.length < 42; i++) {
    cells.push(new Date(month.getFullYear(), month.getMonth(), 1 + i));
  }
  // trim trailing weeks that are entirely in the next month
  while (cells.length > 35 && cells.slice(-7).every((d) => d.getMonth() !== month.getMonth())) cells.splice(-7);
  return cells;
};

type CalendarProps = {
  value: DateRange;
  onApply: (range: DateRange) => void;
  onCancel: () => void;
};

const Calendar = ({ value, onApply, onCancel }: CalendarProps) => {
  const [month, setMonth] = useState(new Date(value.start.getFullYear(), value.start.getMonth(), 1));
  const [start, setStart] = useState<Date | null>(value.start);
  const [end, setEnd] = useState<Date | null>(value.end);
  const [hover, setHover] = useState<Date | null>(null);

  const pick = (day: Date) => {
    if (!start || end) {
      setStart(day);
      setEnd(null);
    } else if (day < start) {
      setEnd(start);
      setStart(day);
    } else {
      setEnd(day);
    }
  };

  const rangeEnd = end ?? hover;
  const inRange = (d: Date) => !!start && !!rangeEnd && d > start && d < rangeEnd;
  const title = month.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <div
      role="dialog"
      aria-label="Choose date range"
      className="flex w-max flex-col gap-space-12 rounded-12 bg-background-primary p-space-16 shadow-[0_0_1px_rgb(0_0_0/0.4),0_8px_24px_-6px_rgb(0_0_0/0.16)]"
    >
      <div className="flex items-center justify-between">
        <IconButton variant="ghost" size="sm" context="neutral" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>
          <ChevronLeftIcon />
        </IconButton>
        <p className="text-16 font-semibold leading-24 text-text-primary" aria-live="polite">{title}</p>
        <IconButton variant="ghost" size="sm" context="neutral" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>
          <ChevronRightIcon />
        </IconButton>
      </div>

      <div className="grid grid-cols-7 gap-y-space-4" onMouseLeave={() => setHover(null)}>
        {WEEKDAYS.map((d) => (
          <span key={d} className="flex h-space-24 items-center justify-center text-12 leading-16 text-text-secondary">
            {d}
          </span>
        ))}
        {buildMonth(month).map((day) => {
          const outside = day.getMonth() !== month.getMonth();
          const selected = sameDay(day, start) || sameDay(day, end);
          const between = inRange(day);
          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={outside}
              aria-pressed={selected}
              aria-label={day.toDateString()}
              onClick={() => pick(day)}
              onMouseEnter={() => start && !end && setHover(day)}
              className={[
                "flex size-[36px] items-center justify-center text-14 leading-20 transition-colors",
                outside && "cursor-default text-border-secondary",
                !outside && !selected && "text-text-primary",
                between && "bg-background-brand-alpha",
                selected && "rounded-full bg-background-brand font-semibold text-text-on-brand",
                !outside && !selected && !between && "rounded-full hover:bg-background-hover",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      <div className="flex justify-end gap-space-8">
        <Button variant="ghost" size="sm" context="neutral" onClick={onCancel}>
          Cancel
        </Button>
        <Button size="sm" disabled={!start || !end} onClick={() => start && end && onApply({ start, end })}>
          Apply
        </Button>
      </div>
    </div>
  );
};

type DateRangePickerProps = {
  value: DateRange;
  onChange: (range: DateRange) => void;
  defaultOpen?: boolean;
};

const DateRangePicker = ({ value, onChange, defaultOpen = false }: DateRangePickerProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={[
          "flex h-space-40 w-[240px] items-center gap-space-8 rounded-8 bg-background-primary px-space-12 text-14 leading-20 text-text-primary transition-shadow",
          open ? "shadow-[inset_0_0_0_1px_var(--color-border-brand)]" : "shadow-[inset_0_0_0_1px_var(--color-border-primary)] hover:shadow-[inset_0_0_0_1px_var(--color-border-secondary)]",
        ].join(" ")}
      >
        <CalendarIcon className="text-text-secondary" />
        {formatRange(value)}
      </button>
      {open && (
        <div className="absolute right-0 top-full z-10 mt-space-8">
          <Calendar
            value={value}
            onCancel={() => setOpen(false)}
            onApply={(range) => {
              onChange({ start: startOfDay(range.start), end: startOfDay(range.end) });
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;
