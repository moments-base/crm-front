"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import FullCalendar, {
  type DateClickInfo,
  type DayCellInfo,
  type DatesSetInfo,
  type EventInput,
  type CalendarRef,
} from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import koLocale from "@fullcalendar/react/locales/ko";
import { CalendarDays, ChevronLeft, ChevronRight, CircleAlert, Clock, Plus, RefreshCw, User } from "lucide-react";
import type {
  CalenderCreateRequest,
  CalenderResponse,
  CalenderUpdateRequest,
} from "@/types/calender";
import CalenderFormPanel from "./_components/CalenderFormPanel";
import { useCalender } from "./_hook/useCalender";
import { useCreateCalender } from "./_hook/useCreateCalender";
import { useDeleteCalender } from "./_hook/useDeleteCalender";
import { useUpdateCalender } from "./_hook/useUpdateCalender";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";
import "./calendar.css";

export default function CalendarPage() {
  const router = useRouter();
  const calendarRef = useRef<CalendarRef>(null);
  const { calenders, customers, isLoading, error: queryError, loadCalenders } = useCalender();
  const { createCalender, isCreating, createError } = useCreateCalender(loadCalenders);
  const { updateCalender, isUpdating, updateError } = useUpdateCalender(loadCalenders);
  const { deleteCalender, isDeleting, deleteError } = useDeleteCalender(loadCalenders);

  const [selectedCalender, setSelectedCalender] = useState<CalenderResponse | null>(null);
  const [isCreatingCalender, setIsCreatingCalender] = useState<boolean>(false);
  const [createInitialDate, setCreateInitialDate] = useState<string | undefined>();
  const [visibleYear, setVisibleYear] = useState(() => new Date().getFullYear());
  const [visibleMonth, setVisibleMonth] = useState(() => new Date().getMonth() + 1);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    const pad = (value: number) => String(value).padStart(2, "0");
    return `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  });

  useEffect(() => {
    const syncCalendarFromUrl = () => {
      const calendarId = new URLSearchParams(window.location.search).get("calendarId");
      const calendar = calendarId
        ? calenders.find((item) => item.id === calendarId) ?? null
        : null;
      setSelectedCalender(calendar);
    };
    const initialSync = window.setTimeout(syncCalendarFromUrl, 0);
    window.addEventListener("popstate", syncCalendarFromUrl);
    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("popstate", syncCalendarFromUrl);
    };
  }, [calenders]);

  const openCalendarDetail = (calender: CalenderResponse) => {
    setSelectedCalender(calender);
    router.push(`/dashboard/calendar?calendarId=${encodeURIComponent(calender.id)}`, {
      scroll: false,
    });
  };

  const closeCalendarDetail = () => {
    setSelectedCalender(null);
    router.replace("/dashboard/calendar", { scroll: false });
  };

  const events = useMemo<EventInput[]>(
    () =>
      calenders.map((item: CalenderResponse) => ({
        id: item.id,
        title: item.basicInfo.title,
        start: item.basicInfo.time,
        end: item.basicInfo.endTime || undefined,
        allDay: !item.basicInfo.time.includes("T") || item.basicInfo.time.endsWith("T00:00:00"),
        extendedProps: {
          calender: item,
          customerName: item.customerInfo?.customerName,
          active: item.basicInfo.active,
          hasAiInfo: Boolean(
            item.aiInfo?.summary || item.aiInfo?.objectives || item.aiInfo?.customerStatus
          ),
        },
      })),
    [calenders],
  );

  const handleDateClick = (info: DateClickInfo) => {
    setSelectedDate(info.dateStr.slice(0, 10));
  };

  const selectedDateCalenders = useMemo(
    () =>
      calenders
        .filter((item) => item.basicInfo.time.slice(0, 10) === selectedDate)
        .sort((a, b) => a.basicInfo.time.localeCompare(b.basicInfo.time)),
    [calenders, selectedDate],
  );

  const selectedDateLabel = new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(new Date(`${selectedDate}T00:00:00`));

  const moveToMonth = (year: number, month: number) => {
    calendarRef.current?.getApi().gotoDate(new Date(year, month - 1, 1));
  };

  const handleDatesSet = (info: DatesSetInfo) => {
    setVisibleYear(info.view.currentStart.getFullYear());
    setVisibleMonth(info.view.currentStart.getMonth() + 1);
  };

  const yearOptions = Array.from({ length: 21 }, (_, index) => visibleYear - 10 + index);

  const error = createError || updateError || deleteError || queryError;
  const isSaving = isCreating || isUpdating || isDeleting;

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-[1180px]">
        <header className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between px-2.5 sm:px-0">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-primary sm:text-[24px]">
              일정 캘린더
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-[13px]">
              고객 미팅 및 영업 일정을 관리하고 AI 분석 인사이트를 확인하세요.
            </p>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => void loadCalenders()}
              disabled={isLoading}
              aria-label="캘린더 새로고침"
              className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50 disabled:opacity-40"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => {
                setCreateInitialDate(undefined);
                setIsCreatingCalender(true);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
              일정 추가
            </button>
          </div>
        </header>

        {error && !selectedCalender && !isCreatingCalender && (
          <p role="alert" className="mb-4 flex items-center gap-2 px-4 py-3 text-xs text-red-700">
            <CircleAlert className="h-4 w-4 shrink-0" />
            {error}
          </p>
        )}

        <section className="p-2.5 sm:p-4 rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(34,66,72,0.055)]">
          {isLoading ? (
            <div className="grid min-h-[460px] place-items-center">
              <div className="text-center text-sm text-slate-400">
                <RefreshCw className="mx-auto mb-3 h-5 w-5 animate-spin text-accent" />
                일정을 불러오고 있습니다.
              </div>
            </div>
          ) : (
            <div className="crm-calendar">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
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
                    {Array.from({ length: 12 }, (_, index) => index + 1).map((month) => <option key={month} value={month}>{month}월</option>)}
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
                    <button type="button" aria-label="이전 달" onClick={() => calendarRef.current?.getApi().prev()} className="grid h-10 w-10 place-items-center text-white transition-colors hover:bg-white/10">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button type="button" aria-label="다음 달" onClick={() => calendarRef.current?.getApi().next()} className="grid h-10 w-10 place-items-center border-l border-white/15 text-white transition-colors hover:bg-white/10">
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
                dayCellClass={(info: DayCellInfo) => {
                  const pad = (value: number) => String(value).padStart(2, "0");
                  const date = `${info.date.getFullYear()}-${pad(info.date.getMonth() + 1)}-${pad(info.date.getDate())}`;
                  return date === selectedDate ? "crm-calendar-day-selected" : "";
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
                    <div
                      className={`crm-calendar-event w-full shadow-2xs ${
                        props.active ? "bg-primary text-white" : "bg-slate-400 text-white"
                      }`}
                    >
                      <span className="crm-calendar-event__dot" />
                      {startTime && (
                        <span className="text-[10px] font-semibold opacity-90 shrink-0">
                          {startTime}
                        </span>
                      )}
                      <span className="crm-calendar-event__title truncate">
                        {props.customerName ? `[${props.customerName}] ` : ""}{info.event.title}
                      </span>
                      {props.hasAiInfo && (
                        <span className="ml-auto shrink-0 flex items-center text-[9px] bg-accent/40 text-white rounded px-1 font-bold">
                          AI
                        </span>
                      )}
                    </div>
                  );
                }}
              />

              <section className="mt-5 overflow-hidden bg-slate-50/60">
                <header className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 bg-white px-4 py-4 sm:px-5">
                  <div className="flex items-center gap-3">
                    <div>
                      <h2 className="text-sm font-extrabold text-primary sm:text-base">
                        {selectedDateLabel}
                      </h2>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {selectedDateCalenders.length > 0
                          ? `일정 ${selectedDateCalenders.length}개`
                          : "등록된 일정이 없습니다"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCreateInitialDate(selectedDate);
                      setIsCreatingCalender(true);
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-primary/15 bg-white px-3.5 text-xs font-semibold text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    이 날짜에 일정 추가
                  </button>
                </header>

                {selectedDateCalenders.length > 0 ? (
                  <div className="divide-y divide-slate-200/70">
                    {selectedDateCalenders.map((calender) => {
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
                          onClick={() => openCalendarDetail(calender)}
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
            </div>
          )}
        </section>
      </main>

      {/* 캘린더 일정 클릭 시: 우측에서 일정 및 고객 정보 창 노출 */}

      {/* 일정 수정 모드일 때: CalenderFormPanel 노출 */}
      {selectedCalender && (
        <CalenderFormPanel
          key={`detail-${selectedCalender.id}`}
          calender={selectedCalender}
          customers={customers}
          isSaving={isSaving}
          error={error}
          onClose={closeCalendarDetail}
          onCreate={createCalender}
          onUpdate={async (id: string, req: CalenderUpdateRequest) => {
            const ok = await updateCalender(id, req);
            if (ok) {
              await loadCalenders();
              closeCalendarDetail();
            }
            return ok;
          }}
          onDelete={async (id: string) => {
            const ok = await deleteCalender(id);
            if (ok) {
              await loadCalenders();
              closeCalendarDetail();
            }
            return ok;
          }}
        />
      )}

      {/* 새 일정 등록 모드일 때: CalenderFormPanel 노출 */}
      {isCreatingCalender && (
        <CalenderFormPanel
          key="create-calender"
          initialDate={createInitialDate}
          customers={customers}
          isSaving={isSaving}
          error={error}
          onClose={() => {
            setIsCreatingCalender(false);
            setCreateInitialDate(undefined);
          }}
          onCreate={async (req: CalenderCreateRequest) => {
            const ok = await createCalender(req);
            if (ok) {
              await loadCalenders();
              setIsCreatingCalender(false);
              setCreateInitialDate(undefined);
            }
            return ok;
          }}
          onUpdate={updateCalender}
          onDelete={deleteCalender}
        />
      )}
    </div>
  );
}
