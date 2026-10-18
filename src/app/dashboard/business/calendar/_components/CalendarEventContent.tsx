interface CalendarEventContentProps {
  title: string;
  startTime: string;
  customerName?: string;
}

export default function CalendarEventContent({
  title,
  startTime,
  customerName,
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
    </div>
  );
}
