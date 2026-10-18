import Link from "next/link";
import { CalendarDays, CheckCircle2, ChevronRight } from "lucide-react";
import type { CalenderResponse } from "@/types/calender";
import { formatScheduleTime } from "../_lib/dashboardFormatters";

export default function TodaySchedules({ schedules, isLoading }: { schedules: CalenderResponse[]; isLoading: boolean }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-brand-teal/15 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex items-center justify-between border-b border-brand-teal/10 px-5 py-4">
        <div><h2 className="flex items-center gap-2 text-sm font-bold text-brand-deep"><CalendarDays className="h-4 w-4 text-brand-cyan" />오늘 일정</h2><p className="mt-1 text-[11px] text-brand-teal/60">놓치지 말아야 할 미팅과 업무예요.</p></div>
        <Link href="/dashboard/business/calendar" className="flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-brand-deep">캘린더 보기<ChevronRight className="h-3.5 w-3.5" /></Link>
      </div>
      <div className="min-h-[275px] p-3">
        {isLoading ? <div className="space-y-2">{[1, 2, 3].map((item) => <div key={item} className="h-16 animate-pulse rounded-xl bg-brand-teal/5" />)}</div> : schedules.length ? (
          <div className="space-y-1.5">{schedules.map((schedule) => (
            <Link key={schedule.id} href={`/dashboard/business/calendar?calendarId=${encodeURIComponent(schedule.id)}`} className="group flex items-center gap-4 rounded-xl px-3 py-3 transition hover:bg-brand-cyan/5">
              <div className="w-14 shrink-0 text-center"><p className="text-xs font-bold text-brand-deep">{formatScheduleTime(schedule.basicInfo.time)}</p>{schedule.basicInfo.endTime && <p className="mt-0.5 text-[10px] text-brand-teal/55">~ {formatScheduleTime(schedule.basicInfo.endTime)}</p>}</div>
              <span className="h-9 w-1 rounded-full bg-brand-cyan/70" /><div className="min-w-0 flex-1"><p className="truncate text-[13px] font-bold text-brand-deep">{schedule.basicInfo.title}</p><p className="mt-1 truncate text-[11px] text-brand-teal/60">{schedule.customerInfo?.customerName ?? schedule.basicInfo.content ?? "고객 미지정"}</p></div><ChevronRight className="h-4 w-4 text-brand-teal/30 transition group-hover:translate-x-0.5 group-hover:text-brand-deep" />
            </Link>
          ))}</div>
        ) : <div className="grid min-h-[250px] place-items-center text-center"><div><CheckCircle2 className="mx-auto h-8 w-8 text-brand-cyan" /><p className="mt-3 text-sm font-bold text-brand-deep">오늘은 예정된 일정이 없어요</p><p className="mt-1 text-xs text-brand-teal/60">여유롭게 고객을 살펴보거나 새 일정을 등록해 보세요.</p></div></div>}
      </div>
    </section>
  );
}
