"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CalendarDays, Clock, FileText, Trash2, User, X } from "lucide-react";
import type {
  CalenderResponse,
  CalenderUpdateRequest,
} from "@/types/calender";
import type { CustomerListResponse } from "@/types/customer";
import CustomerIdentityRow from "@/app/dashboard/_components/CustomerIdentityRow";

interface CalenderUpdatePanelProps {
  calender: CalenderResponse;
  customers: CustomerListResponse[];
  isSaving: boolean;
  error: string;
  onClose: () => void;
  onUpdate: (
    calenderId: string,
    request: CalenderUpdateRequest,
  ) => Promise<boolean>;
  onDelete: (calenderId: string) => Promise<boolean>;
}

export default function CalenderUpdatePanel({
  calender,
  customers,
  isSaving,
  error,
  onClose,
  onUpdate,
  onDelete,
}: CalenderUpdatePanelProps) {
  const [time, setTime] = useState(() =>
    formatDateTime(calender.basicInfo.time),
  );
  const [endTime, setEndTime] = useState(() =>
    formatDateTime(calender.basicInfo.endTime),
  );
  const [selectedCustomerId, setSelectedCustomerId] = useState(
    calender.customerInfo?.customerId ?? "",
  );
  const selectedCustomer = customers.find(
    (customer) => customer.id === selectedCustomerId,
  );
  const customerName =
    selectedCustomer?.name || calender.customerInfo?.customerName;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const request: CalenderUpdateRequest = {
      time: normalizeDateTime(String(data.get("time") || "").trim()),
      endTime: optionalDateTime(data.get("endTime")),
      customerId: String(data.get("customerId") || "").trim() || null,
      title: String(data.get("title") || "").trim(),
      content: String(data.get("content") || "").trim(),
      result: String(data.get("result") || "").trim(),
    };
    if (await onUpdate(calender.id, request)) onClose();
  };

  const remove = async () => {
    if (!window.confirm("이 일정을 삭제하시겠습니까?")) return;
    if (await onDelete(calender.id)) onClose();
  };

  return (
    <>
      <button
        type="button"
        aria-label="일정 수정 패널 닫기"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
      />
      <aside className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-primary/15 bg-white shadow-2xl sm:w-[500px]">
        <PanelHeader title="일정 수정" onClose={onClose} />
        <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:space-y-5 sm:px-6 sm:py-6">
            {customerName && (
              <CustomerIdentityRow
                customerId={selectedCustomerId}
                name={customerName}
                affiliation={selectedCustomer?.affiliation}
              />
            )}

            <Field label="일정 제목" required icon={FileText}>
              <input
                name="title"
                required
                defaultValue={calender.basicInfo.title}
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
                onChange={(event) => setTime(event.target.value)}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="종료 일시 (선택)" icon={Clock}>
              <input
                name="endTime"
                type="datetime-local"
                value={endTime}
                onChange={(event) => setEndTime(event.target.value)}
                className={INPUT_CLASS}
              />
            </Field>

            <Field label="연결할 고객 (선택)" icon={User}>
              <select
                name="customerId"
                value={selectedCustomerId}
                onChange={(event) => setSelectedCustomerId(event.target.value)}
                className={INPUT_CLASS}
              >
                <option value="">고객을 연결하지 않음</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                    {customer.affiliation ? ` · ${customer.affiliation}` : ""}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="일정 목표" icon={FileText}>
              <textarea
                name="content"
                defaultValue={calender.basicInfo.content ?? ""}
                rows={4}
                placeholder="미팅 아젠다, 상담 내용, 준비 사항 등을 작성하세요."
                className={TEXTAREA_CLASS}
              />
            </Field>

            <Field label="일정 결과" icon={FileText}>
              <textarea
                name="result"
                defaultValue={calender.basicInfo.result ?? ""}
                rows={3}
                placeholder="예: 미팅 완료 후 견적서 전달"
                className={TEXTAREA_CLASS}
              />
            </Field>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50/70 p-3 text-xs text-red-700"
              >
                {error}
              </p>
            )}
          </div>
          <footer className="flex items-center gap-2 border-t border-primary/10 px-5 py-3.5 sm:px-6 sm:py-4">
            <button
              type="button"
              onClick={() => void remove()}
              disabled={isSaving}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/15 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
              aria-label="일정 삭제"
              title="일정 삭제"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-auto h-10 rounded-xl border border-primary/15 bg-white px-4 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="h-10 rounded-xl bg-primary px-5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-primary/90 disabled:opacity-40"
            >
              {isSaving ? "저장 중..." : "변경사항 저장"}
            </button>
          </footer>
        </form>
      </aside>
    </>
  );
}

function formatDateTime(value?: string | null) {
  return value ? value.replace("Z", "").slice(0, 16) : "";
}

function normalizeDateTime(value: string) {
  return value.length === 16 ? `${value}:00` : value;
}

function optionalDateTime(value: FormDataEntryValue | null) {
  const text = String(value || "").trim();
  return text ? normalizeDateTime(text) : null;
}

function PanelHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <header className="flex items-start justify-between border-b border-primary/10 px-5 py-4 sm:px-6 sm:py-5">
      <div>
        <p className="text-[10px] font-bold tracking-wider text-sub">
          CALENDAR SCHEDULE
        </p>
        <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
          {title}
        </h2>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="닫기"
        className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-primary"
      >
        <X className="h-4 w-4" />
      </button>
    </header>
  );
}

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-primary/15 bg-white px-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent";
const TEXTAREA_CLASS =
  "w-full resize-none rounded-xl border border-primary/15 bg-white p-3 text-[13px] leading-relaxed text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent";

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
