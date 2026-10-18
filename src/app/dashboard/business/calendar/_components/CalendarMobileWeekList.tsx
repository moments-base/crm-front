import { useMemo } from "react";
import type { EventInput } from "@fullcalendar/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarMobileWeekListProps {
  events: EventInput[];
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

function formatDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const dateLabelFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  weekday: "long",
});

function getWeekStart(date: Date): Date {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  start.setDate(start.getDate() - start.getDay());
  return start;
}

function getEventDate(start: EventInput["start"]): string | null {
  if (typeof start === "string") return start.slice(0, 10);
  if (start instanceof Date) return formatDate(start);
  return null;
}

export default function CalendarMobileWeekList({
  events,
  selectedDate,
  onDateSelect,
}: CalendarMobileWeekListProps) {
  const weekStart = useMemo(
    () => getWeekStart(new Date(`${selectedDate}T00:00:00`)),
    [selectedDate],
  );

  const eventDates = useMemo(
    () => new Set(events.map((event) => getEventDate(event.start)).filter(Boolean)),
    [events],
  );
  const weekDates = useMemo(
    () => Array.from({ length: 7 }, (_, index) => {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + index);
      return date;
    }),
    [weekStart],
  );

  const moveWeek = (offset: number) => {
    const next = new Date(`${selectedDate}T00:00:00`);
    next.setDate(next.getDate() + offset * 7);
    onDateSelect(formatDate(next));
  };

  const goToToday = () => {
    onDateSelect(formatDate(new Date()));
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={goToToday}
          className="h-10 rounded-xl border border-primary/15 bg-white px-3.5 text-xs font-bold text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50"
        >
          오늘
        </button>
        <div className="flex overflow-hidden rounded-xl bg-primary shadow-2xs">
          <button
            type="button"
            aria-label="이전 주"
            onClick={() => moveWeek(-1)}
            className="grid h-10 w-10 place-items-center text-white transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="다음 주"
            onClick={() => moveWeek(1)}
            className="grid h-10 w-10 place-items-center border-l border-white/15 text-white transition-colors hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="crm-calendar-week-list">
        {weekDates.map((date) => {
          const dateString = formatDate(date);
          const isToday = dateString === formatDate(new Date());
          const hasEvents = eventDates.has(dateString);
          const isSelected = dateString === selectedDate;

          return (
            <button
              key={dateString}
              type="button"
              aria-label={`${dateLabelFormatter.format(date)}${hasEvents ? ", 일정 있음" : ""}${isToday ? ", 오늘" : ""}`}
              onClick={() => onDateSelect(dateString)}
              className={`crm-calendar-list-day ${isToday ? "crm-calendar-list-today" : ""} ${isSelected ? "crm-calendar-list-selected" : ""} flex w-full items-center justify-between px-3 py-3 text-left`}
            >
              <span>{dateLabelFormatter.format(date)}</span>
              <span className="flex items-center gap-2">
                {hasEvents && <span className="crm-calendar-list-event-dot" aria-hidden="true" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}