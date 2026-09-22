"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  CalendarDays,
  Coins,
  FileText,
  Flag,
  Layers,
  Trash2,
  User,
  X,
} from "lucide-react";
import type { CustomerListResponse } from "@/types/customer";
import type {
  SalePriority,
  SaleRequest,
  SaleResponse,
  SaleStatus,
} from "@/types/sale";

const AVATAR_COLORS = [
  "bg-primary text-white",
  "bg-sub text-white",
  "bg-accent text-white",
  "bg-highlight text-white",
  "bg-brand-deep text-white",
  "bg-brand-teal text-white",
];

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface SaleFormPanelProps {
  sale?: SaleResponse | null;
  initialStatus: SaleStatus;
  customers: CustomerListResponse[];
  isSaving: boolean;
  error: string;
  onClose: () => void;
  onCreate: (request: SaleRequest) => Promise<boolean>;
  onUpdate: (saleId: string, request: SaleRequest) => Promise<boolean>;
  onDelete: (saleId: string) => Promise<boolean>;
}

export default function SaleFormPanel({
  sale,
  initialStatus,
  customers,
  isSaving,
  error,
  onClose,
  onCreate,
  onUpdate,
  onDelete,
}: SaleFormPanelProps) {
  const [status, setStatus] = useState<SaleStatus>(sale?.status ?? initialStatus);
  const [priority, setPriority] = useState<SalePriority>(sale?.priority ?? "MEDIUM");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(
    sale?.customerId ?? (customers[0]?.id || "")
  );

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);
  const customerDisplayName = sale?.customerName || selectedCustomer?.name || "영업";
  const avatarColor = getAvatarColor(customerDisplayName);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const deadlineValue = String(data.get("deadline") || "").trim();

    const request: SaleRequest = {
      customerId: selectedCustomerId || String(data.get("customerId")),
      title: String(data.get("title") || "").trim(),
      amount: Number(data.get("amount") || 0),
      currency: "KRW",
      deadline: deadlineValue || undefined,
      priority,
      status,
      summary: String(data.get("summary") || "").trim() || undefined,
    };

    const saved = sale
      ? await onUpdate(sale.id, request)
      : await onCreate(request);
    if (saved) onClose();
  };

  const remove = async () => {
    if (!sale) return;
    if (window.confirm("이 영업 기회를 삭제하시겠습니까?")) {
      if (await onDelete(sale.id)) onClose();
    }
  };

  return (
    <>
      <button
        type="button"
        aria-label="영업 기회 패널 닫기"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
      />
      <aside className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full sm:max-w-md flex-col border-l border-primary/15 bg-white shadow-2xl">
        <header className="flex items-start justify-between border-b border-primary/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[10px] font-bold tracking-wider text-sub">SALES OPPORTUNITY</p>
            <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
              {sale ? "영업 기회 상세 및 수정" : "새 영업 기회 등록"}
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
            {/* Customer Profile Banner Card */}
            {(sale || selectedCustomer) && (
              <div className="flex items-center gap-3 rounded-2xl border border-sub/15 bg-sub/5 p-3 sm:p-3.5">
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
                >
                  {customerDisplayName.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold text-primary">
                      {customerDisplayName}
                    </p>
                    {(sale?.customerAffiliation || selectedCustomer?.affiliation) && (
                      <span className="truncate rounded-md bg-sub/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary border border-sub/20 max-w-[120px]">
                        {sale?.customerAffiliation || selectedCustomer?.affiliation}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    {sale ? `영업 ID #${sale.id.slice(0, 6).toUpperCase()}` : "연계 고객"}
                  </p>
                </div>
              </div>
            )}

            <Field label="영업 기회명 / 안건" required icon={FileText}>
              <input
                name="title"
                required
                defaultValue={sale?.title ?? ""}
                placeholder="예: 클라우드 CRM 연간 구독 계약"
                className={INPUT_CLASS}
              />
            </Field>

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

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="예상 계약 금액 (KRW)" icon={Coins}>
                <input
                  name="amount"
                  type="number"
                  min="0"
                  step="10000"
                  defaultValue={sale?.amount ?? 0}
                  placeholder="예: 5000000"
                  className={INPUT_CLASS}
                />
              </Field>
              <Field label="마감 목표일" icon={CalendarDays}>
                <input
                  name="deadline"
                  type="date"
                  defaultValue={sale?.deadline ?? undefined}
                  className={INPUT_CLASS}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="진행 단계" required icon={Layers}>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as SaleStatus)}
                  className={INPUT_CLASS}
                >
                  <option value="LEAD">신규 리드</option>
                  <option value="REVIEW">검토 중</option>
                  <option value="PROPOSAL_NEGOTIATION">제안 · 협상</option>
                  <option value="WON">계약 완료</option>
                  <option value="LOST">실패</option>
                </select>
              </Field>

              <Field label="우선순위" required icon={Flag}>
                <select
                  value={priority}
                  onChange={(event) => setPriority(event.target.value as SalePriority)}
                  className={INPUT_CLASS}
                >
                  <option value="HIGH">높음 (High)</option>
                  <option value="MEDIUM">보통 (Medium)</option>
                  <option value="LOW">낮음 (Low)</option>
                </select>
              </Field>
            </div>

            <Field label="영업 상세 내용 및 메모" icon={FileText}>
              <textarea
                name="summary"
                defaultValue={sale?.summary ?? ""}
                rows={4}
                placeholder="고객 요청사항, 견적 내용, 협상 현황 등을 입력하세요."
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
            {sale && (
              <button
                type="button"
                onClick={() => void remove()}
                disabled={isSaving}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/15 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 transition-colors"
                aria-label="영업 기회 삭제"
                title="영업 기회 삭제"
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
              disabled={isSaving || customers.length === 0}
              className="h-10 rounded-xl bg-primary px-5 text-xs font-semibold text-white hover:bg-primary/90 disabled:opacity-40 shadow-2xs transition-colors"
            >
              {isSaving ? "저장 중..." : sale ? "변경사항 저장" : "영업 기회 등록"}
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
