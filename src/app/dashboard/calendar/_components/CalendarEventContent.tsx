interface CalendarEventContentProps {
  title: string;
  startTime: string;
  customerName?: string;
  active?: boolean;
  hasAiInfo?: boolean;
  isEmptyDay?: boolean;
}

export default function CalendarEventContent({
  title,
  startTime,
  customerName,
  active,
  hasAiInfo,
  isEmptyDay = false,
}: CalendarEventContentProps) {
  if (isEmptyDay) {
    return <div className="crm-calendar-empty-day">일정 없음</div>;
  }

  return (
    <div className={`crm-calendar-event w-full shadow-2xs ${active ? "bg-primary text-white" : "bg-slate-400 text-white"}`}>
      <span className="crm-calendar-event__dot" />
      {startTime && (
        <span className="shrink-0 text-[10px] font-semibold opacity-90">
          {startTime}
        </span>
      )}
      <span className="crm-calendar-event__title truncate">
        {customerName ? `[${customerName}] ` : ""}{title}
      </span>
      {hasAiInfo && (
        <span className="ml-auto flex shrink-0 items-center rounded bg-accent/40 px-1 text-[9px] font-bold text-white">
          AI
        </span>
      )}
    </div>
  );
}