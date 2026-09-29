import { ChevronRight, Clock, Plus, User } from "lucide-react";
import type { CalenderResponse } from "@/types/calender";

interface SelectedDateScheduleListProps {
  calenders: CalenderResponse[];
  dateLabel: string;
  onAddSchedule: () => void;
  onSelectSchedule: (calender: CalenderResponse) => void;
}

export default function SelectedDateScheduleList({
  calenders,
  dateLabel,
  onAddSchedule,
  onSelectSchedule,
}: SelectedDateScheduleListProps) {
  return (
    <section className="mt-5 overflow-hidden bg-slate-50/60">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 bg-white px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <div>
            <h2 className="text-sm font-extrabold text-primary sm:text-base">{dateLabel}</h2>
            <p className="mt-0.5 text-[11px] text-slate-400">
              {calenders.length > 0 ? `일정 ${calenders.length}개` : "등록된 일정이 없습니다"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onAddSchedule}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-primary/15 bg-white px-3.5 text-xs font-semibold text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50"
        >
          <Plus className="h-3.5 w-3.5" />
          이 날짜에 일정 추가
        </button>
      </header>

      {calenders.length > 0 ? (
        <div className="divide-y divide-slate-200/70">
          {calenders.map((calender) => {
            const start = new Date(calender.basicInfo.time);
            const end = calender.basicInfo.endTime
              ? new Date(calender.basicInfo.endTime)
              : null;
            const time = `${String(start.getHours()).padStart(2, "0")}:${String(start.getMinutes()).padStart(2, "0")}`;
            const endTime = end
              ? `${String(end.getHours()).padStart(2, "0")}:${String(end.getMinutes()).padStart(2, "0")}`
              : null;

            return (
              <button
                key={calender.id}
                type="button"
                onClick={() => onSelectSchedule(calender)}
                className="group flex w-full items-start gap-3 bg-white/70 px-4 py-4 text-left transition-colors hover:bg-white sm:px-5"
              >
                <div className="w-14 shrink-0 pt-0.5">
                  <p className="text-sm font-extrabold text-primary">{time}</p>
                  {endTime && <p className="mt-0.5 text-[10px] text-slate-400">~ {endTime}</p>}
                </div>
                <span className={`mt-1 h-9 w-1 shrink-0 rounded-full ${calender.basicInfo.active ? "bg-accent" : "bg-slate-300"}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-bold text-primary">{calender.basicInfo.title}</h3>
                    <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${calender.basicInfo.active ? "bg-accent/10 text-primary" : "bg-slate-100 text-slate-500"}`}>
                      {calender.basicInfo.active ? "진행 중" : "완료"}
                    </span>
                  </div>
                  {calender.customerInfo?.customerName && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <User className="h-3 w-3" />
                      {calender.customerInfo.customerName}
                    </p>
                  )}
                  {calender.basicInfo.content && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                      {calender.basicInfo.content}
                    </p>
                  )}
                </div>
                <ChevronRight className="mt-2 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="px-5 py-9 text-center">
          <Clock className="mx-auto h-5 w-5 text-slate-300" />
          <p className="mt-2 text-xs text-slate-400">
            위 캘린더에서 다른 날짜를 선택하거나 새 일정을 추가해 보세요.
          </p>
        </div>
      )}
    </section>
  );
}