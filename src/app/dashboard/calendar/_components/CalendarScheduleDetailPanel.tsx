"use client";

import Link from "next/link";
import { CalendarDays, Clock, FileText, Sparkles, User, UserPlus, X } from "lucide-react";
import type { CalenderResponse } from "@/types/calender";

export interface CalendarScheduleDetailPanelProps {
  calender: CalenderResponse;
  onClose: () => void;
  onEditCalender: () => void;
}

function formatDateTimeRange(startStr: string, endStr?: string | null): string {
  try {
    const start = new Date(startStr);
    const date = `${start.getFullYear()}.${String(start.getMonth() + 1).padStart(2, "0")}.${String(start.getDate()).padStart(2, "0")}`;
    const time = `${String(start.getHours()).padStart(2, "0")}:${String(start.getMinutes()).padStart(2, "0")}`;
    if (!endStr) return `${date} ${time}`;

    const end = new Date(endStr);
    const endTime = `${String(end.getHours()).padStart(2, "0")}:${String(end.getMinutes()).padStart(2, "0")}`;
    const sameDay = start.toDateString() === end.toDateString();
    if (sameDay) return `${date} ${time} ~ ${endTime}`;

    const endDate = `${end.getFullYear()}.${String(end.getMonth() + 1).padStart(2, "0")}.${String(end.getDate()).padStart(2, "0")}`;
    return `${date} ${time} ~ ${endDate} ${endTime}`;
  } catch {
    return startStr;
  }
}

export default function CalendarScheduleDetailPanel({ calender, onClose, onEditCalender }: CalendarScheduleDetailPanelProps) {
  const customerId = calender.customerInfo?.customerId;

  return (
    <>
      <button type="button" aria-label="일정 상세 정보 닫기" className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]" onClick={onClose} />
      <div className="pointer-events-none fixed inset-y-0 right-0 z-50 flex items-stretch">
        <aside aria-label="일정 상세 정보" className="pointer-events-auto flex h-full w-full shrink-0 animate-slideLeft flex-col border-l border-primary/15 bg-white shadow-2xl sm:w-[500px]">
          <header className="flex items-start justify-between border-b border-primary/10 px-5 py-4 sm:px-6 sm:py-5">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-sub">CALENDAR SCHEDULE</p>
              <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">{calender.basicInfo.title}</h2>
            </div>
            <button type="button" onClick={onClose} aria-label="닫기" className="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-primary">
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
            <CalenderScheduleCard calender={calender} onEditCalender={onEditCalender} />

            {customerId ? (
              <div className="rounded-2xl border border-primary/15 bg-slate-50/70 p-4">
                <p className="text-[11px] font-bold tracking-wider text-sub">연결된 고객</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><User className="h-4 w-4" /></span>
                    <span className="truncate text-sm font-bold text-primary">{calender.customerInfo?.customerName || "고객 정보"}</span>
                  </div>
                  <Link href={{ pathname: "/dashboard/customers", query: { customerId } }} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-primary/90">
                    <span>고객 바로가기</span><span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
                <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 text-slate-500"><User className="h-5 w-5" /></div>
                <h4 className="text-sm font-bold text-slate-700">연결된 고객이 없는 일정입니다</h4>
                <p className="mt-1 text-xs text-slate-400">일정을 수정하여 관련 고객을 연결할 수 있습니다.</p>
                <button type="button" onClick={onEditCalender} className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-primary/90">
                  <UserPlus className="h-3.5 w-3.5" /><span>고객 연결 및 일정 수정</span>
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

function CalenderScheduleCard({ calender, onEditCalender }: { calender: CalenderResponse; onEditCalender: () => void }) {
  const { basicInfo, aiInfo, customerInfo } = calender;
  const timeFormatted = formatDateTimeRange(basicInfo.time, basicInfo.endTime);

  return (
    <div className="space-y-3 rounded-2xl border border-primary/15 bg-gradient-to-br from-slate-50 via-white to-slate-50/50 p-4.5 shadow-2xs">
      <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
        <CalendarDays className="h-4 w-4 text-accent" />
        <span>캘린더 등록 일정</span>
      </div>

      <div>
        <h3 className="text-sm font-bold text-primary sm:text-[15px]">{basicInfo.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500"><Clock className="h-3.5 w-3.5 text-slate-400" /><span className="font-semibold text-slate-700">{timeFormatted}</span></p>
        {customerInfo?.customerName && <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500"><User className="h-3.5 w-3.5 text-slate-400" /><span>연결 고객:</span><span className="font-semibold text-primary">{customerInfo.customerName}</span></p>}
      </div>

      {basicInfo.content && <div className="rounded-xl border border-slate-200/70 bg-white p-3 text-xs leading-relaxed text-slate-700"><p className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-sub"><FileText className="h-3 w-3" /> 일정 내용</p><p className="whitespace-pre-wrap">{basicInfo.content}</p></div>}

      {aiInfo && (aiInfo.summary || aiInfo.objectives || aiInfo.customerStatus) && (
        <div className="space-y-2 rounded-xl border border-accent/25 bg-accent/5 p-3 text-xs">
          <p className="flex items-center gap-1 text-[11px] font-bold text-primary"><Sparkles className="h-3 w-3 text-accent" /> AI 일정 분석</p>
          {aiInfo.summary && <AiInfo label="AI 요약" value={aiInfo.summary} />}
          {aiInfo.objectives && <AiInfo label="AI 목적" value={aiInfo.objectives} />}
          {aiInfo.customerStatus && <AiInfo label="AI 고객 상태" value={aiInfo.customerStatus} />}
        </div>
      )}

      <div className="flex justify-end border-t border-slate-100 pt-2">
        <button type="button" onClick={onEditCalender} className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-slate-100 hover:text-accent"><span>일정 내용 수정</span><span aria-hidden="true">&rarr;</span></button>
      </div>
    </div>
  );
}

function AiInfo({ label, value }: { label: string; value: string }) {
  return <div><span className="text-[10px] font-semibold text-sub">{label}</span><p className="text-xs leading-relaxed text-slate-700">{value}</p></div>;
}
