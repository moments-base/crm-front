"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  CalendarDays,
  FileText,
  Flag,
  Layers,
  Trash2,
  User,
  X,
} from "lucide-react";
import type { CustomerListResponse } from "@/types/customer";
import type {
  CustomerFunnelPriority,
  CustomerFunnelRequest,
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";

const AVATAR_COLORS = [
  "bg-[#224248] text-white",
  "bg-[#325E6A] text-white",
  "bg-[#44A1A4] text-white",
  "bg-[#FF9A00] text-white",
  "bg-[#1b5e60] text-white",
  "bg-[#b45309] text-white",
];

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface CustomerFunnelFormPanelProps {
  funnel?: CustomerFunnelResponse | null;
  initialStatus: CustomerFunnelStatus;
  customers: CustomerListResponse[];
  isSaving: boolean;
  error: string;
  onClose: () => void;
  onCreate: (request: CustomerFunnelRequest) => Promise<boolean>;
  onUpdate: (funnelId: string, request: CustomerFunnelRequest) => Promise<boolean>;
  onDelete: (funnelId: string) => Promise<boolean>;
}

export default function CustomerFunnelFormPanel({
  funnel,
  initialStatus,
  customers,
  isSaving,
  error,
  onClose,
  onCreate,
  onUpdate,
  onDelete,
}: CustomerFunnelFormPanelProps) {
  const [status, setStatus] = useState<CustomerFunnelStatus>(funnel?.status ?? initialStatus);
  const [priority, setPriority] = useState<CustomerFunnelPriority>(
    funnel?.priority ?? "MEDIUM"
  );
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(
    funnel?.customerId ?? (customers[0]?.id || "")
  );

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);
  const customerDisplayName = funnel?.customerName || selectedCustomer?.name || "고객";
  const avatarColor = getAvatarColor(customerDisplayName);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const targetDateValue = String(data.get("targetDate") || "").trim();

    const request: CustomerFunnelRequest = {
      customerId: selectedCustomerId || String(data.get("customerId")),
      title: String(data.get("title") || "").trim(),
      targetDate: targetDateValue || undefined,
      priority,
      status,
      summary: String(data.get("summary") || "").trim() || undefined,
    };

    const saved = funnel
      ? await onUpdate(funnel.id, request)
      : await onCreate(request);
    if (saved) onClose();
  };

  const remove = async () => {
    if (!funnel) return;
    if (window.confirm("이 고객 퍼널을 삭제하시겠습니까?")) {
      if (await onDelete(funnel.id)) onClose();
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="고객 퍼널 패널 닫기"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
      />
      <aside className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full sm:max-w-md flex-col border-l border-[#224248]/15 bg-white shadow-2xl">
        {/* Header */}
        <header className="flex items-start justify-between border-b border-[#224248]/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-[#325E6A]">CUSTOMER FUNNEL</p>
            <h2 className="mt-0.5 text-base font-bold text-[#224248] sm:mt-1 sm:text-lg">
              {funnel ? "고객 퍼널 상세 및 수정" : "새 고객 퍼널 등록"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-[#224248] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:space-y-5 sm:px-6 sm:py-6">
            {/* Customer Profile Banner Card */}
            {(funnel || selectedCustomer) && (
              <div className="flex items-center gap-3 rounded-2xl border border-[#325E6A]/15 bg-[#325E6A]/5 p-3 sm:p-3.5">
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
                >
                  {customerDisplayName.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold text-[#224248]">
                      {customerDisplayName}
                    </p>
                    {(funnel?.customerAffiliation || selectedCustomer?.affiliation) && (
                      <span className="truncate rounded-md bg-[#325E6A]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#224248] border border-[#325E6A]/20 max-w-[120px]">
                        {funnel?.customerAffiliation || selectedCustomer?.affiliation}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    {funnel ? `퍼널 ID #${funnel.id.slice(0, 6).toUpperCase()}` : "연계 고객"}
                  </p>
                </div>
              </div>
            )}

            {/* Title / Goal */}
            <Field label="퍼널 활동 / 목표명" required icon={FileText}>
              <input
                name="title"
                required
                defaultValue={funnel?.title}
                placeholder="예: 신규 엔터프라이즈 온보딩"
                className={INPUT_CLASS}
              />
            </Field>

            {/* Customer Selection */}
            <Field label="고객 선택" required icon={User}>
              <select
                name="customerId"
                required
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className={INPUT_CLASS}
              >
                <option value="" disabled>
                  고객을 선택하세요
                </option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                    {customer.affiliation ? ` · ${customer.affiliation}` : ""}
                  </option>
                ))}
              </select>
            </Field>

            {/* Target Date */}
            <Field label="전환 목표일" icon={CalendarDays}>
              <input
                name="targetDate"
                type="date"
                defaultValue={funnel?.targetDate}
                className={INPUT_CLASS}
              />
            </Field>

            {/* Status & Priority */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="퍼널 단계" required icon={Layers}>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as CustomerFunnelStatus)}
                  className={INPUT_CLASS}
                >
                  <option value="POTENTIAL">신규 · 잠재 고객</option>
                  <option value="INTERESTED">관심 고객</option>
                  <option value="ACTIVE">활성 고객</option>
                  <option value="LOYAL">충성 고객</option>
                  <option value="LOST">이탈 고객</option>
                </select>
              </Field>

              <Field label="우선순위" required icon={Flag}>
                <select
                  value={priority}
                  onChange={(event) =>
                    setPriority(event.target.value as CustomerFunnelPriority)
                  }
                  className={INPUT_CLASS}
                >
                  <option value="HIGH">높음 (High)</option>
                  <option value="MEDIUM">보통 (Medium)</option>
                  <option value="LOW">낮음 (Low)</option>
                </select>
              </Field>
            </div>

            {/* Summary & Notes */}
            <Field label="퍼널 진행 메모 및 요약" icon={FileText}>
              <textarea
                name="summary"
                defaultValue={funnel?.summary}
                rows={4}
                placeholder="고객 현황, 전환 계획, 다음 상담 액션을 기록하세요."
                className="w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-[13px] leading-relaxed text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#44A1A4]"
              />
            </Field>

            {error && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50/70 p-3 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>

          {/* Footer */}
          <footer className="flex items-center gap-2 border-t border-[#224248]/10 px-5 py-3.5 sm:px-6 sm:py-4">
            {funnel && (
              <button
                type="button"
                onClick={() => void remove()}
                disabled={isSaving}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 transition-colors"
                aria-label="고객 퍼널 삭제"
                title="고객 퍼널 삭제"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto h-10 rounded-xl border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isSaving || customers.length === 0}
              className="h-10 rounded-xl bg-[#224248] px-5 text-xs font-semibold text-white hover:bg-[#1a3338] disabled:opacity-40 shadow-2xs transition-colors"
            >
              {isSaving ? "저장 중..." : funnel ? "변경사항 저장" : "고객 퍼널 등록"}
            </button>
          </footer>
        </form>
      </aside>
    </>
  );
}

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#44A1A4]";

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
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#224248]">
        {Icon && <Icon className="h-3.5 w-3.5 text-[#325E6A]" />}
        <span>{label}</span>
        {required && <span className="font-bold text-[#FF9A00]">*</span>}
      </span>
      {children}
    </label>
  );
}
