"use client";

import { useState } from "react";
import {
  Building2,
  CalendarDays,
  Clock,
  FileText,
  Mail,
  Phone,
  Sparkles,
  Trash2,
  User,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";
import CustomerMemoSection from "../../customers/_components/CustomerMemoSection";
import { useCustomersDetail } from "../../customers/_hook/useCustomerDetail";
import { useUpdateCustomer } from "../../customers/_hook/useUpdateCustomer";
import { useDeleteCustomer } from "../../customers/_hook/useDeleteCustomer";
import CharactorButton from "@/app/_components/CharactorButton";
import type { CalenderResponse } from "@/types/calender";

export interface CalendarScheduleDetailPanelProps {
  calender: CalenderResponse;
  onClose: () => void;
  onUpdated: () => void;
  onEditCalender: () => void;
}

function formatDateTimeRange(startStr: string, endStr?: string | null): string {
  try {
    const start = new Date(startStr);
    const dateFormatted = `${start.getFullYear()}.${String(start.getMonth() + 1).padStart(2, "0")}.${String(
      start.getDate()
    ).padStart(2, "0")}`;
    const startTime = `${String(start.getHours()).padStart(2, "0")}:${String(
      start.getMinutes()
    ).padStart(2, "0")}`;

    if (endStr) {
      const end = new Date(endStr);
      const isSameDay =
        start.getFullYear() === end.getFullYear() &&
        start.getMonth() === end.getMonth() &&
        start.getDate() === end.getDate();
      const endTime = `${String(end.getHours()).padStart(2, "0")}:${String(
        end.getMinutes()
      ).padStart(2, "0")}`;

      if (isSameDay) {
        return `${dateFormatted} ${startTime} ~ ${endTime}`;
      }
      const endDateFormatted = `${end.getFullYear()}.${String(end.getMonth() + 1).padStart(2, "0")}.${String(
        end.getDate()
      ).padStart(2, "0")}`;
      return `${dateFormatted} ${startTime} ~ ${endDateFormatted} ${endTime}`;
    }
    return `${dateFormatted} ${startTime}`;
  } catch {
    return startStr;
  }
}

export default function CalendarScheduleDetailPanel({
  calender,
  onClose,
  onUpdated,
  onEditCalender,
}: CalendarScheduleDetailPanelProps) {
  const customerId = calender.customerInfo?.customerId ?? "";

  return (
    <>
      <button
        type="button"
        aria-label="일정 및 고객 상세 정보 닫기"
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 z-50 flex items-stretch pointer-events-none">
        <aside
          aria-label="일정 및 고객 상세 정보"
          className="pointer-events-auto animate-slideLeft flex h-full w-full sm:w-[500px] shrink-0 flex-col border-l border-primary/15 bg-white shadow-2xl"
        >
          {customerId ? (
            <CustomerDetailWithCalender
              customerId={customerId}
              calender={calender}
              onClose={onClose}
              onUpdated={onUpdated}
              onEditCalender={onEditCalender}
            />
          ) : (
            <CalenderWithoutCustomer
              calender={calender}
              onClose={onClose}
              onEditCalender={onEditCalender}
            />
          )}
        </aside>
      </div>
    </>
  );
}

function CustomerDetailWithCalender({
  customerId,
  calender,
  onClose,
  onUpdated,
  onEditCalender,
}: {
  customerId: string;
  calender: CalenderResponse;
  onClose: () => void;
  onUpdated: () => void;
  onEditCalender: () => void;
}) {
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const { customer, isLoading, reloadCustomer } = useCustomersDetail({
    customerId,
    onClose,
  });
  const { updateCustomer, isSaving, error } = useUpdateCustomer(customerId);
  const { deleteCustomer, isDeleting, deleteError } = useDeleteCustomer(customerId);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!customer) return;
    const data = new FormData(event.currentTarget);
    const saved = await updateCustomer({
      name: String(data.get("name") || "").trim(),
      affiliation: String(data.get("affiliation") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phoneNumber: String(data.get("phoneNumber") || "").trim(),
      summary: customer.summary,
    });
    if (saved) onUpdated();
  };

  const handleDelete = async () => {
    if (!window.confirm("이 고객을 삭제하시겠습니까? 삭제한 고객은 복구할 수 없습니다.")) {
      return;
    }

    if (await deleteCustomer()) {
      await onUpdated();
      onClose();
    }
  };

  const handleMemoChanged = async () => {
    await reloadCustomer();
    if (onUpdated) onUpdated();
  };

  return (
    <>
      {isLoading && (
        <div className="p-8">
          <CustomerDetailSkeleton />
        </div>
      )}

      {!isLoading && (
        <div className="flex h-full flex-col overflow-hidden">
          <header className="flex items-start justify-between border-b border-primary/10 px-6 py-5 sm:px-7 sm:py-6">
            <div className="flex-1 mr-3">
              <p className="text-[10px] font-bold tracking-wider text-sub">CALENDAR SCHEDULE & CUSTOMER</p>
              <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
                {customer ? (
                  <input
                    name="name"
                    required
                    defaultValue={customer.name}
                    form="customer-info-form"
                    aria-label="고객명"
                    placeholder="고객명을 입력하세요"
                    className="h-8.5 w-full rounded-lg border border-transparent bg-transparent px-1.5 text-base font-bold text-primary outline-none hover:border-slate-200 focus:border-accent focus:bg-white transition-colors"
                  />
                ) : (
                  <span>{calender.customerInfo?.customerName || "고객 정보"}</span>
                )}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="grid h-8.5 w-8.5 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7 sm:py-7 space-y-6 sm:space-y-7">
            <CalenderScheduleCard calender={calender} onEditCalender={onEditCalender} />

            {customer ? (
              <>
                <div className="flex items-start gap-4 pt-1">
                  <div className="shrink-0 pt-0.5">
                    <CharactorButton
                      label={isSummaryOpen ? "간략히 보기" : "세부 내용 보기"}
                      width={56}
                      height={56}
                      onClick={() => setIsSummaryOpen((prev) => !prev)}
                    />
                  </div>
                  <div
                    className={`group relative min-w-0 flex-1 rounded-2xl border transition-all duration-200 ${
                      isSummaryOpen
                        ? "border-accent/40 bg-white p-5 shadow-md ring-1 ring-accent/10"
                        : "cursor-pointer border-primary/15 bg-slate-50/80 p-4 shadow-2xs hover:border-accent/40 hover:bg-white hover:shadow-xs"
                    }`}
                    onClick={() => {
                      if (!isSummaryOpen) setIsSummaryOpen(true);
                    }}
                  >
                    <span
                      className={`absolute -left-1.5 top-6 h-3 w-3 rotate-45 border-b border-l transition-colors duration-200 ${
                        isSummaryOpen
                          ? "border-accent/40 bg-white"
                          : "border-primary/15 bg-slate-50/80 group-hover:border-accent/40 group-hover:bg-white"
                      }`}
                    />

                    {!isSummaryOpen ? (
                      <div className="space-y-1.5">
                        <p className="text-[13px] leading-relaxed text-slate-700 line-clamp-3">
                          {customer?.aiSummary?.aiSummary ||
                            "아직 작성된 요약이 없습니다. 메모를 등록하면 AI 분석이 생성됩니다."}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3.5 animate-fadeIn">
                        <div className="pb-3">
                          <p className="mb-1 text-xs font-bold tracking-wider text-sub uppercase">전체 요약</p>
                          <p className="text-xs leading-relaxed text-slate-800">
                            {customer?.aiSummary?.aiSummary ||
                              "아직 작성된 요약이 없습니다. 메모를 작성하면 AI 분석이 생성됩니다."}
                          </p>
                        </div>

                        <div className="pb-3">
                          <div className="mb-1.5 flex items-center gap-1.5">
                            <h4 className="text-xs font-bold text-primary">고객 핵심 니즈</h4>
                          </div>
                          <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
                            {customer?.aiSummary?.aiSummaryKeyNeeds ||
                              "고객 니즈 분석 정보가 없습니다."}
                          </p>
                        </div>

                        <div className="pb-3">
                          <div className="mb-1.5 flex items-center gap-1.5">
                            <h4 className="text-xs font-bold text-primary">상담 및 진행 상황</h4>
                          </div>
                          <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
                            {customer?.aiSummary?.aiSummaryProgress ||
                              "진행 상황 분석 정보가 없습니다."}
                          </p>
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center gap-1.5">
                            <h4 className="text-xs font-bold text-primary">추천 다음 액션</h4>
                          </div>
                          <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
                            {customer?.aiSummary?.aiSummaryNextAction ||
                              "추천 액션 분석 정보가 없습니다."}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <form id="customer-info-form" onSubmit={handleSave} className="space-y-4">
                  <FieldRow
                    icon={Building2}
                    label="소속 / 회사"
                    name="affiliation"
                    defaultValue={customer.affiliation}
                  />
                  <FieldRow
                    icon={Mail}
                    label="이메일"
                    name="email"
                    type="email"
                    defaultValue={customer.email}
                  />
                  <FieldRow
                    icon={Phone}
                    label="연락처"
                    name="phoneNumber"
                    type="tel"
                    defaultValue={customer.phoneNumber}
                  />

                  {(error || deleteError) && (
                    <p role="alert" className="rounded-xl border border-red-200 bg-red-50/70 p-3.5 text-xs text-red-700">
                      {deleteError || error}
                    </p>
                  )}

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => void handleDelete()}
                      disabled={isSaving || isDeleting}
                      aria-label="고객 삭제"
                      title="고객 삭제"
                      className="grid h-10.5 w-10.5 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving || isDeleting}
                      className="h-10.5 flex-1 rounded-xl bg-primary px-4.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 disabled:opacity-40"
                    >
                      {isDeleting
                        ? "삭제 중..."
                        : isSaving
                          ? "저장 중..."
                          : "고객 정보 저장"}
                    </button>
                  </div>
                </form>

                <div className="border-t border-primary/10 pt-7">
                  <CustomerMemoSection
                    customerId={customer.id}
                    onMemoChanged={handleMemoChanged}
                  />
                </div>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center">
                <p className="text-sm font-semibold text-slate-600">연계된 고객 상세 정보를 찾을 수 없습니다.</p>
                <p className="text-xs text-slate-400 mt-1">고객이 삭제되었거나 존재하지 않는 고객입니다.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function CalenderWithoutCustomer({
  calender,
  onClose,
  onEditCalender,
}: {
  calender: CalenderResponse;
  onClose: () => void;
  onEditCalender: () => void;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <header className="flex items-start justify-between border-b border-primary/10 px-6 py-5 sm:px-7 sm:py-6">
        <div>
          <p className="text-[10px] font-bold tracking-wider text-sub">CALENDAR SCHEDULE</p>
          <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
            {calender.basicInfo.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="grid h-8.5 w-8.5 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors shrink-0"
        >
          <X className="h-4 w-4" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7 sm:py-7 space-y-6">
        <CalenderScheduleCard calender={calender} onEditCalender={onEditCalender} />

        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
          <div className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-xl bg-slate-200/70 text-slate-500">
            <User className="h-5 w-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-700">연결된 고객이 없는 일정입니다</h4>
          <p className="mt-1 text-xs text-slate-400">
            일정을 수정하여 관련 고객을 연결하면 고객 정보 및 AI 상담 요약을 함께 확인할 수 있습니다.
          </p>
          <button
            type="button"
            onClick={onEditCalender}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-2xs hover:bg-primary/90 transition-colors"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>고객 연결 및 일정 수정</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function CalenderScheduleCard({
  calender,
  onEditCalender,
}: {
  calender: CalenderResponse;
  onEditCalender: () => void;
}) {
  const { basicInfo, aiInfo, customerInfo } = calender;
  const timeFormatted = formatDateTimeRange(basicInfo.time, basicInfo.endTime);

  return (
    <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-slate-50 via-white to-slate-50/50 p-4.5 shadow-2xs space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
          <CalendarDays className="h-4 w-4 text-accent" />
          <span>캘린더 등록 일정</span>
        </div>
        <span
          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold border ${
            basicInfo.active
              ? "bg-accent/15 text-primary border-accent/30"
              : "bg-slate-100 text-slate-400 border-slate-200"
          }`}
        >
          {basicInfo.active ? "진행 중" : "완료됨"}
        </span>
      </div>

      <div>
        <h3 className="text-sm font-bold text-primary sm:text-[15px]">{basicInfo.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-slate-700">{timeFormatted}</span>
        </p>
        {customerInfo?.customerName && (
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
            <User className="h-3.5 w-3.5 text-slate-400" />
            <span>연결 고객:</span>
            <span className="font-semibold text-primary">{customerInfo.customerName}</span>
          </p>
        )}
      </div>

      {basicInfo.content && (
        <div className="rounded-xl border border-slate-200/70 bg-white p-3 text-xs leading-relaxed text-slate-700">
          <p className="font-semibold text-[11px] text-sub mb-1 flex items-center gap-1">
            <FileText className="h-3 w-3" /> 일정 내용
          </p>
          <p className="whitespace-pre-wrap">{basicInfo.content}</p>
        </div>
      )}

      {aiInfo && (aiInfo.summary || aiInfo.objectives || aiInfo.customerStatus) && (
        <div className="rounded-xl border border-accent/25 bg-accent/5 p-3 text-xs space-y-2">
          <p className="font-bold text-[11px] text-primary flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-accent" /> AI 일정 분석
          </p>
          {aiInfo.summary && (
            <div>
              <span className="text-[10px] font-semibold text-sub">AI 요약</span>
              <p className="text-slate-700 text-xs leading-relaxed">{aiInfo.summary}</p>
            </div>
          )}
          {aiInfo.objectives && (
            <div>
              <span className="text-[10px] font-semibold text-sub">AI 목적</span>
              <p className="text-slate-700 text-xs leading-relaxed">{aiInfo.objectives}</p>
            </div>
          )}
          {aiInfo.customerStatus && (
            <div>
              <span className="text-[10px] font-semibold text-sub">AI 고객 상태</span>
              <p className="text-slate-700 text-xs leading-relaxed">{aiInfo.customerStatus}</p>
            </div>
          )}
        </div>
      )}

      <div className="pt-2 border-t border-slate-100 flex justify-end">
        <button
          type="button"
          onClick={onEditCalender}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-primary hover:bg-slate-100 hover:text-accent transition-colors"
        >
          <span>일정 내용 수정</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
}

interface FieldRowProps {
  icon: typeof UserRound;
  label: string;
  name: string;
  defaultValue?: string;
  type?: "text" | "email" | "tel";
}

function FieldRow({ icon: Icon, label, name, defaultValue, type = "text" }: FieldRowProps) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
        {Icon && <Icon className="h-3.5 w-3.5 text-sub" />}
        {label}
      </span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={`${label}을(를) 입력하세요`}
        className="h-10.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
      />
    </label>
  );
}

function CustomerDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-5" aria-label="고객 상세 정보 불러오는 중">
      <div className="flex items-center gap-3.5 rounded-2xl bg-slate-100 p-4">
        <div className="h-12 w-12 rounded-2xl bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-28 rounded bg-slate-200" />
          <div className="h-3 w-40 rounded bg-slate-200" />
        </div>
      </div>
      <div className="h-36 rounded-2xl bg-slate-100" />
      <div className="h-32 rounded-2xl bg-slate-100" />
    </div>
  );
}
