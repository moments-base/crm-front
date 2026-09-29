import { useRef, useState } from "react";
import FullCalendar, {
  type CalendarRef,
  type DateClickInfo,
  type DayCellInfo,
  type DatesSetInfo,
  type EventInput,
} from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import koLocale from "@fullcalendar/react/locales/ko";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CalendarEventContent from "./CalendarEventContent";

interface CalendarMonthGridProps {
  events: EventInput[];
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

export default function CalendarMonthGrid({
  events,
  selectedDate,
  onDateSelect,
}: CalendarMonthGridProps) {
  const calendarRef = useRef<CalendarRef>(null);
  const [visibleYear, setVisibleYear] = useState(() => new Date().getFullYear());
  const [visibleMonth, setVisibleMonth] = useState(() => new Date().getMonth() + 1);

  const moveToMonth = (year: number, month: number) => {
    calendarRef.current?.getApi().gotoDate(new Date(year, month - 1, 1));
  };

  const handleDatesSet = (info: DatesSetInfo) => {
    setVisibleYear(info.view.currentStart.getFullYear());
    setVisibleMonth(info.view.currentStart.getMonth() + 1);
  };

  const handleDateClick = (info: DateClickInfo) => {
    onDateSelect(info.dateStr.slice(0, 10));
  };

  const yearOptions = Array.from({ length: 21 }, (_, index) => visibleYear - 10 + index);

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="hidden items-center gap-2 sm:flex">
          <label className="sr-only" htmlFor="calendar-year">연도 선택</label>
          <select
            id="calendar-year"
            value={visibleYear}
            onChange={(event) => moveToMonth(Number(event.target.value), visibleMonth)}
            className="h-10 rounded-xl border border-primary/15 bg-white px-3 text-sm font-extrabold text-primary shadow-2xs outline-none transition-colors hover:border-primary/30 focus:border-accent"
          >
            {yearOptions.map((year) => <option key={year} value={year}>{year}년</option>)}
          </select>
          <label className="sr-only" htmlFor="calendar-month">월 선택</label>
          <select
            id="calendar-month"
            value={visibleMonth}
            onChange={(event) => moveToMonth(visibleYear, Number(event.target.value))}
            className="h-10 rounded-xl border border-primary/15 bg-white px-3 text-sm font-extrabold text-primary shadow-2xs outline-none transition-colors hover:border-primary/30 focus:border-accent"
          >
            {Array.from({ length: 12 }, (_, index) => index + 1).map((month) => (
              <option key={month} value={month}>{month}월</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => calendarRef.current?.getApi().today()}
            className="h-10 rounded-xl border border-primary/15 bg-white px-3.5 text-xs font-bold text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50"
          >
            오늘
          </button>
          <div className="flex overflow-hidden rounded-xl bg-primary shadow-2xs">
            <button
              type="button"
              aria-label="이전 달"
              onClick={() => calendarRef.current?.getApi().prev()}
              className="grid h-10 w-10 place-items-center text-white transition-colors hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="다음 달"
              onClick={() => calendarRef.current?.getApi().next()}
              className="grid h-10 w-10 place-items-center border-l border-white/15 text-white transition-colors hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, interactionPlugin, classicThemePlugin]}
        initialView="dayGridMonth"
        locale={koLocale}
        headerToolbar={false}
        datesSet={handleDatesSet}
        dayHeaderFormat={{ weekday: "short" }}
        fixedWeekCount={false}
        showNonCurrentDates
        dayMaxEvents={3}
        contentHeight={560}
        expandRows={false}
        dateClick={handleDateClick}
        eventClick={(info) => onDateSelect(info.event.startStr.slice(0, 10))}
        dayCellClass={(info: DayCellInfo) => {
          const pad = (value: number) => String(value).padStart(2, "0");
          const date = `${info.date.getFullYear()}-${pad(info.date.getMonth() + 1)}-${pad(info.date.getDate())}`;
          return [
            date === selectedDate ? "crm-calendar-day-selected" : "",
            info.isToday ? "crm-calendar-day-today" : "",
          ].filter(Boolean).join(" ");
        }}
        events={events}
        eventContent={(info) => {
          const props = info.event.extendedProps;
          const startTime =
            info.event.start && !info.event.allDay
              ? `${String(info.event.start.getHours()).padStart(2, "0")}:${String(
                  info.event.start.getMinutes()
                ).padStart(2, "0")}`
              : "";

          return (
            <CalendarEventContent
              title={info.event.title}
              startTime={startTime}
              customerName={props.customerName}
              active={props.active}
              hasAiInfo={props.hasAiInfo}
            />
          );
        }}
      />
    </>
  );
}