import { useMemo, useRef, useState } from "react";
import FullCalendar, {
  type CalendarRef,
  type DatesSetInfo,
  type EventInput,
  type ListDayHeaderInnerInfo,
} from "@fullcalendar/react";
import interactionPlugin from "@fullcalendar/react/interaction";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import listPlugin from "@fullcalendar/react/list";
import koLocale from "@fullcalendar/react/locales/ko";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CalendarEventContent from "./CalendarEventContent";

interface CalendarMobileWeekListProps {
  events: EventInput[];
  onDateSelect: (date: string) => void;
}

function formatDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export default function CalendarMobileWeekList({ events, onDateSelect }: CalendarMobileWeekListProps) {
  const calendarRef = useRef<CalendarRef>(null);
  const [visibleWeekRange, setVisibleWeekRange] = useState<{ start: Date; end: Date } | null>(null);

  const handleDatesSet = (info: DatesSetInfo) => {
    setVisibleWeekRange({ start: info.start, end: info.end });
  };

  const visibleEvents = useMemo(() => {
    if (!visibleWeekRange) return events;

    const eventDates = new Set(events.map((event) => String(event.start).slice(0, 10)));
    const emptyDayEvents: EventInput[] = [];
    const date = new Date(visibleWeekRange.start);

    while (date < visibleWeekRange.end) {
      const dateString = formatDate(date);
      if (!eventDates.has(dateString)) {
        emptyDayEvents.push({
          id: `empty-day-${dateString}`,
          title: "일정 없음",
          start: dateString,
          allDay: true,
          extendedProps: { isEmptyDayMarker: true },
        });
      }
      date.setDate(date.getDate() + 1);
    }

    return [...events, ...emptyDayEvents];
  }, [events, visibleWeekRange]);

  return (
    <div>
      <div className="mb-3 flex items-center justify-end gap-2">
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
            aria-label="이전 주"
            onClick={() => calendarRef.current?.getApi().prev()}
            className="grid h-10 w-10 place-items-center text-white transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="다음 주"
            onClick={() => calendarRef.current?.getApi().next()}
            className="grid h-10 w-10 place-items-center border-l border-white/15 text-white transition-colors hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <FullCalendar
        ref={calendarRef}
        plugins={[listPlugin, interactionPlugin, classicThemePlugin]}
        initialView="listWeek"
        locale={koLocale}
        headerToolbar={false}
        datesSet={handleDatesSet}
        listDayFormat={{ weekday: "long", month: "long", day: "numeric" }}
        listDayAltFormat={false}
        listDayHeaderInnerClass={(info) => info.level === 1 ? "hidden" : ""}
        listDayHeaderClass={(info) =>
          `crm-calendar-list-day ${info.isToday ? "crm-calendar-list-today" : ""}`
        }
        listDayHeaderContent={(info: ListDayHeaderInnerInfo) => (
          <div className="flex items-center justify-between">
            <span>{info.text}</span>
          </div>
        )}
        contentHeight="auto"
        events={visibleEvents}
        eventClick={(info) => onDateSelect(info.event.startStr.slice(0, 10))}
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
              isEmptyDay={props.isEmptyDayMarker}
            />
          );
        }}
      />
    </div>
  );
}