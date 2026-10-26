"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Layers, Trash2, User, X } from "lucide-react";
import type { CustomerListResponse } from "@/types/customer";
import type {
  CustomerFunnelRequest,
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";
import CustomerIdentityRow from "@/app/dashboard/_components/CustomerIdentityRow";

interface CustomerFunnelFormPanelProps {
  funnel?: CustomerFunnelResponse | null;
  initialStatus: CustomerFunnelStatus;
  customers: CustomerListResponse[];
  isSaving: boolean;
  error: string;
  onClose: () => void;
  onCreate: (request: CustomerFunnelRequest) => Promise<boolean>;
  onUpdate: (
    funnelId: string,
    request: CustomerFunnelRequest,
  ) => Promise<boolean>;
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
  const [status, setStatus] = useState<CustomerFunnelStatus>(
    funnel?.status ?? initialStatus,
  );
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(
    funnel?.customerId ?? (customers[0]?.id || ""),
  );

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);
  const customerDisplayName =
    funnel?.customerName || selectedCustomer?.name || "고객";
  const customerAffiliation =
    funnel?.customerAffiliation || selectedCustomer?.affiliation;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const request: CustomerFunnelRequest = {
      customerId: selectedCustomerId,
      status,
    };

    const saved = funnel
      ? await onUpdate(funnel.id, request)
      : await onCreate(request);
    if (saved) onClose();
  };

  const remove = async () => {
    if (!funnel) return;
    if (
      window.confirm(
        "이 고객을 퍼널에서 제외하시겠습니까? 고객 정보는 삭제되지 않습니다.",
      )
    ) {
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
      <aside className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-primary/15 bg-white shadow-2xl sm:w-[500px]">
        {/* Header */}
        <header className="flex items-start justify-between border-b border-primary/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-mini font-bold tracking-wider text-sub">
              CUSTOMER FUNNEL
            </p>
            <h2 className="mt-0.5 text-base font-bold text-primary sm:mt-1 sm:text-lg">
              {funnel ? "고객 퍼널 상세 및 수정" : "새 고객 퍼널 등록"}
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

        <form
          onSubmit={submit}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:space-y-5 sm:px-6 sm:py-6">
            {/* Customer Profile Banner Card */}
            {(funnel || selectedCustomer) && (
              <CustomerIdentityRow
                customerId={selectedCustomerId}
                name={customerDisplayName}
                affiliation={customerAffiliation}
              />
            )}

            {/* Customer Selection */}
            <Field label="고객 선택" required icon={User}>
              <select
                name="customerId"
                required
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                disabled={Boolean(funnel)}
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

            <Field label="퍼널 단계" required icon={Layers}>
              <select
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as CustomerFunnelStatus)
                }
                className={INPUT_CLASS}
              >
                <option value="POTENTIAL">연락 · 첫 접점 생성</option>
                <option value="INTERESTED">답장 · 고객 반응 확인</option>
                <option value="ACTIVE">검토 · 도입 논의 진행</option>
                <option value="LOYAL">계약 · 관계 전환 완료</option>
                <option value="LOST">이탈 · 보류 또는 거절</option>
              </select>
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

          {/* Footer */}
          <footer className="flex items-center gap-2 border-t border-primary/10 px-5 py-3.5 sm:px-6 sm:py-4">
            {funnel && (
              <button
                type="button"
                onClick={() => void remove()}
                disabled={isSaving}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/15 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 transition-colors"
                aria-label="고객을 퍼널에서 제외"
                title="고객을 퍼널에서 제외"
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
              {isSaving
                ? "저장 중..."
                : funnel
                  ? "변경사항 저장"
                  : "고객 퍼널 등록"}
            </button>
          </footer>
        </form>
      </aside>
    </>
  );
}

const INPUT_CLASS =
  "h-10 w-full rounded-xl border border-primary/15 bg-white px-3 text-xs text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent";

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
