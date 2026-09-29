"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  CalendarDays,
  Clock,
  FileText,
  Trash2,
  User,
  X,
} from "lucide-react";
import type { CustomerListResponse } from "@/types/customer";
import type {
  CalenderCreateRequest,
  CalenderResponse,
  CalenderUpdateRequest,
} from "@/types/calender";
import CustomerIdentityRow from "../../_components/CustomerIdentityRow";

interface CalenderFormPanelProps {
  calender?: CalenderResponse | null;
  initialDate?: string; // YYYY-MM-DD
  customers: CustomerListResponse[];
  isSaving: boolean;
  error: string;
  onClose: () => void;
  onCreate: (request: CalenderCreateRequest) => Promise<boolean>;
  onUpdate: (calenderId: string, request: CalenderUpdateRequest) => Promise<boolean>;
  onDelete: (calenderId: string) => Promise<boolean>;
}

function formatToDateTimeLocal(dateStr?: string | null): string {
  if (!dateStr) return "";
  try {
    const cleaned = dateStr.replace("Z", "");
    return cleaned.slice(0, 16);
  } catch {
    return "";
  }
}

function getDefaultStartTime(initialDate?: string): string {
  if (initialDate) {
    return `${initialDate}T09:00`;
  }
  const now = new Date();
  now.setMinutes(0, 0, 0);
  now.setHours(now.getHours() + 1);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:00`;
}

function getDefaultEndTime(startTimeStr: string): string {
  try {
    const start = new Date(startTimeStr);
    start.setHours(start.getHours() + 1);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}T${pad(start.getHours())}:00`;
  } catch {
    return "";
  }
}

export default function CalenderFormPanel({
  calender,
  initialDate,
  customers,
  isSaving,
  error,
  onClose,
  onCreate,
  onUpdate,
  onDelete,
}: CalenderFormPanelProps) {
  const initialStartTime = calender?.basicInfo?.time
    ? formatToDateTimeLocal(calender.basicInfo.time)
    : getDefaultStartTime(initialDate);

  const initialEndTime = calender?.basicInfo?.endTime
    ? formatToDateTimeLocal(calender.basicInfo.endTime)
    : "";

  const [time, setTime] = useState<string>(initialStartTime);
  const [endTime, setEndTime] = useState<string>(initialEndTime);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(
    calender?.customerInfo?.customerId ?? ""
  );
  const selectedCustomer = customers.find((customer) => customer.id === selectedCustomerId);
  const customerDisplayName =
    selectedCustomer?.name || calender?.customerInfo?.customerName || "";
  const customerAffiliation = selectedCustomer?.affiliation;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const timeValue = String(data.get("time") || "").trim();
    const endTimeValue = String(data.get("endTime") || "").trim();
    const customerIdValue = String(data.get("customerId") || "").trim();
    const titleValue = String(data.get("title") || "").trim();
    const contentValue = String(data.get("content") || "").trim();

    const formattedTime = timeValue.length === 16 ? `${timeValue}:00` : timeValue;
    const formattedEndTime =
      endTimeValue ? (endTimeValue.length === 16 ? `${endTimeValue}:00` : endTimeValue) : null;

    if (calender) {
      const request: CalenderUpdateRequest = {
        time: formattedTime,
        endTime: formattedEndTime,
        customerId: customerIdValue || null,
        title: titleValue,
        content: contentValue,
      };
      const saved = await onUpdate(calender.id, request);
      if (saved) onClose();
    } else {
      const request: CalenderCreateRequest = {
        time: formattedTime,
        endTime: formattedEndTime,
        customerId: customerIdValue || null,
        title: titleValue,
        content: contentValue,
      };
      const saved = await onCreate(request);
      if (saved) onClose();
    }
  };

  const remove = async () => {
    if (!calender) return;
    if (window.confirm("이 일정을 삭제하시겠습니까?")) {
      if (await onDelete(calender.id)) onClose();
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="일정 입력 패널 닫기"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
      />
      <aside className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-primary/15 bg-white shadow-2xl sm:w-[500px]">
        <header className="flex items-start justify-between border-b border-primary/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-sub">CALENDAR SCHEDULE</p>
            <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
              {calender ? "일정 수정" : "새 일정 등록"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:space-y-5 sm:px-6 sm:py-6">
            {customerDisplayName && (
              <CustomerIdentityRow
                customerId={selectedCustomerId}
                name={customerDisplayName}
                affiliation={customerAffiliation}
              />
            )}
            <Field label="일정 제목" required icon={FileText}>
              <input
                name="title"
                required
                defaultValue={calender?.basicInfo?.title ?? ""}
                placeholder="예: 고객 미팅, 제품 온보딩 데모"
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="시작 일시" required icon={CalendarDays}>
              <input
                name="time"
                type="datetime-local"
                required
                value={time}
                onChange={(e) => {
                  setTime(e.target.value);
                  if (!endTime) {
                    setEndTime(getDefaultEndTime(e.target.value));
                  }
                }}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="종료 일시 (선택)" icon={Clock}>
              <input
                name="endTime"
                type="datetime-local"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="연결할 고객 (선택)" icon={User}>
              <select
                name="customerId"
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className={INPUT_CLASS}
              >
                <option value="">고객을 연결하지 않음</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                    {c.affiliation ? ` · ${c.affiliation}` : ""}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="일정 내용" required icon={FileText}>
              <textarea
                name="content"
                required
                defaultValue={calender?.basicInfo?.content ?? ""}
                rows={4}
                placeholder="미팅 아젠다, 상담 내용, 준비 사항 등을 작성하세요."
                className="w-full resize-none rounded-xl border border-primary/15 bg-white p-3 text-[13px] leading-relaxed text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
              />
            </Field>

            {error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50/70 p-3 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>

          <footer className="flex items-center gap-2 border-t border-primary/10 px-5 py-3.5 sm:px-6 sm:py-4">
            {calender && (
              <button
                type="button"
                onClick={() => void remove()}
                disabled={isSaving}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/15 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 transition-colors"
                aria-label="일정 삭제"
                title="일정 삭제"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto h-10 rounded-xl border border-primary/15 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="h-10 rounded-xl bg-primary px-5 text-xs font-semibold text-white hover:bg-primary/90 disabled:opacity-40 shadow-2xs transition-colors"
            >
              {isSaving ? "저장 중..." : calender ? "변경사항 저장" : "일정 등록"}
            </button>
          </footer>
        </form>
      </aside>
    </>
  );
}

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-primary/15 bg-white px-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent";

function Field({
  label,
  required = false,
  icon: Icon,
  children,
}: {
  label: string;
  required?: boolean;
  icon?: typeof User;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
        {Icon && <Icon className="h-3.5 w-3.5 text-sub" />}
        <span>{label}</span>
        {required && <span className="font-bold text-highlight">*</span>}
      </span>
      {children}
    </label>
  );
}
