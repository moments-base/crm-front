"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { EventInput } from "@fullcalendar/react";
import { CircleAlert, Plus, RefreshCw } from "lucide-react";
import type {
  CalenderCreateRequest,
  CalenderResponse,
  CalenderUpdateRequest,
} from "@/types/calender";
import CalendarMobileWeekList from "./_components/CalendarMobileWeekList";
import CalendarMonthGrid from "./_components/CalendarMonthGrid";
import CalenderFormPanel from "./_components/CalenderFormPanel";
import SelectedDateScheduleList from "./_components/SelectedDateScheduleList";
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
  const { calenders, customers, isLoading, error: queryError, loadCalenders } = useCalender();
  const { createCalender, isCreating, createError } = useCreateCalender(loadCalenders);
  const { updateCalender, isUpdating, updateError } = useUpdateCalender(loadCalenders);
  const { deleteCalender, isDeleting, deleteError } = useDeleteCalender(loadCalenders);

  const [selectedCalender, setSelectedCalender] = useState<CalenderResponse | null>(null);
  const [isCreatingCalender, setIsCreatingCalender] = useState<boolean>(false);
  const [createInitialDate, setCreateInitialDate] = useState<string | undefined>();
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
          hasAiInfo: Boolean(
            item.aiInfo?.summary || item.aiInfo?.objectives || item.aiInfo?.customerStatus
          ),
        },
      })),
    [calenders],
  );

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
          <div className="hidden items-center gap-2 self-end sm:flex sm:self-auto">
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
              <div className="hidden sm:block">
                <CalendarMonthGrid
                  events={events}
                  selectedDate={selectedDate}
                  onDateSelect={setSelectedDate}
                />
              </div>
              <div className="sm:hidden">
                <CalendarMobileWeekList
                  events={events}
                  selectedDate={selectedDate}
                  onDateSelect={setSelectedDate}
                />
              </div>
              <SelectedDateScheduleList
                calenders={selectedDateCalenders}
                dateLabel={selectedDateLabel}
                onAddSchedule={() => {
                  setCreateInitialDate(selectedDate);
                  setIsCreatingCalender(true);
                }}
                onSelectSchedule={openCalendarDetail}
              />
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
