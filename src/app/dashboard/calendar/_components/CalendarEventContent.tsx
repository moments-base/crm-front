interface CalendarEventContentProps {
  title: string;
  startTime: string;
  customerName?: string;
  hasAiInfo?: boolean;
}

export default function CalendarEventContent({
  title,
  startTime,
  customerName,
  hasAiInfo,
}: CalendarEventContentProps) {
  return (
    <div className="crm-calendar-event w-full bg-primary text-white shadow-2xs">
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