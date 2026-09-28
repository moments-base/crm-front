"use client";

import { useMemo, useState } from "react";
import FullCalendar, {
  type EventClickInfo,
  type EventInput,
} from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import koLocale from "@fullcalendar/react/locales/ko";
import { CircleAlert, Plus, RefreshCw } from "lucide-react";
import type {
  CalenderCreateRequest,
  CalenderResponse,
  CalenderUpdateRequest,
} from "@/types/calender";
import CalendarScheduleDetailPanel from "./_components/CalendarScheduleDetailPanel";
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
  const { calenders, customers, isLoading, error: queryError, loadCalenders } = useCalender();
  const { createCalender, isCreating, createError } = useCreateCalender(loadCalenders);
  const { updateCalender, isUpdating, updateError } = useUpdateCalender(loadCalenders);
  const { deleteCalender, isDeleting, deleteError } = useDeleteCalender(loadCalenders);

  const [selectedCalender, setSelectedCalender] = useState<CalenderResponse | null>(null);
  const [isEditingCalender, setIsEditingCalender] = useState<boolean>(false);
  const [isCreatingCalender, setIsCreatingCalender] = useState<boolean>(false);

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

  const handleEventClick = (info: EventClickInfo) => {
    const calender = calenders.find((item: CalenderResponse) => item.id === info.event.id);
    if (calender) {
      setSelectedCalender(calender);
      setIsEditingCalender(false);
    }
  };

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
              onClick={() => setIsCreatingCalender(true)}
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
              <FullCalendar
                plugins={[dayGridPlugin, classicThemePlugin]}
                initialView="dayGridMonth"
                locale={koLocale}
                headerToolbar={{
                  start: "title",
                  end: "today prev,next",
                }}
                dayHeaderFormat={{ weekday: "short" }}
                fixedWeekCount={false}
                showNonCurrentDates
                dayMaxEvents={3}
                contentHeight={560}
                expandRows={false}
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
                eventClick={handleEventClick}
              />
            </div>
          )}
        </section>
      </main>

      {/* 캘린더 일정 클릭 시: 우측에서 일정 및 고객 정보 창 노출 */}
      {selectedCalender && !isEditingCalender && (
        <CalendarScheduleDetailPanel
          key={`detail-${selectedCalender.id}`}
          calender={selectedCalender}
          onClose={() => setSelectedCalender(null)}
          onUpdated={async () => {
            await loadCalenders();
          }}
          onEditCalender={() => setIsEditingCalender(true)}
        />
      )}

      {/* 일정 수정 모드일 때: CalenderFormPanel 노출 */}
      {selectedCalender && isEditingCalender && (
        <CalenderFormPanel
          key={`edit-${selectedCalender.id}`}
          calender={selectedCalender}
          customers={customers}
          isSaving={isSaving}
          error={error}
          onClose={() => setIsEditingCalender(false)}
          onCreate={createCalender}
          onUpdate={async (id: string, req: CalenderUpdateRequest) => {
            const ok = await updateCalender(id, req);
            if (ok) {
              await loadCalenders();
              setIsEditingCalender(false);
              setSelectedCalender(null);
            }
            return ok;
          }}
          onDelete={async (id: string) => {
            const ok = await deleteCalender(id);
            if (ok) {
              await loadCalenders();
              setIsEditingCalender(false);
              setSelectedCalender(null);
            }
            return ok;
          }}
        />
      )}

      {/* 새 일정 등록 모드일 때: CalenderFormPanel 노출 */}
      {isCreatingCalender && (
        <CalenderFormPanel
          key="create-calender"
          customers={customers}
          isSaving={isSaving}
          error={error}
          onClose={() => setIsCreatingCalender(false)}
          onCreate={async (req: CalenderCreateRequest) => {
            const ok = await createCalender(req);
            if (ok) {
              await loadCalenders();
              setIsCreatingCalender(false);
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
