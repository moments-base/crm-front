"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Trash2, X } from "lucide-react";
import type { CustomerListResponse } from "@/types/customer";
import type {
  SalePriority,
  SaleRequest,
  SaleResponse,
  SaleStatus,
} from "@/types/sale";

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

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const request: SaleRequest = {
      customerId: String(data.get("customerId")),
      title: String(data.get("title") || "").trim(),
      amount: Number(data.get("amount") || 0),
      currency: "KRW",
      deadline: String(data.get("deadline")),
      priority,
      status,
      summary: String(data.get("summary") || "").trim(),
    };

    const saved = sale
      ? await onUpdate(sale.id, request)
      : await onCreate(request);
    if (saved) onClose();
  };

  const remove = async () => {
    if (!sale) return;
    if (await onDelete(sale.id)) onClose();
  };

  return (
    <>
      <button type="button" aria-label="영업 기회 패널 닫기" onClick={onClose} className="fixed inset-0 z-40 bg-primary/15" />
      <aside className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-black/10 bg-background shadow-2xl">
        <header className="flex items-start justify-between border-b border-black/[0.07] px-6 py-5">
          <div>
            <p className="text-[10px] font-medium text-foreground/40">SALES OPPORTUNITY</p>
            <h2 className="mt-1 text-lg font-semibold">{sale ? "영업 기회 수정" : "새 영업 기회"}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="닫기" className="grid h-8 w-8 place-items-center rounded-md text-foreground/40 hover:bg-black/5 hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </header>

        <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            <Field label="영업 기회명" required>
              <input name="title" required defaultValue={sale?.title} placeholder="예: CRM 전사 도입" className={INPUT_CLASS} />
            </Field>

            <Field label="고객" required>
              <select name="customerId" required defaultValue={sale?.customerId ?? ""} className={INPUT_CLASS}>
                <option value="" disabled>고객을 선택하세요</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>{customer.name}{customer.affiliation ? ` · ${customer.affiliation}` : ""}</option>
                ))}
              </select>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="예상 계약 금액" required>
                <input name="amount" type="number" min="0" required defaultValue={sale?.amount ?? 0} className={INPUT_CLASS} />
              </Field>
              <Field label="마감 예정일" required>
                <input name="deadline" type="date" required defaultValue={sale?.deadline} className={INPUT_CLASS} />
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field label="영업 단계" required>
                <select value={status} onChange={(event) => setStatus(event.target.value as SaleStatus)} className={INPUT_CLASS}>
                  <option value="LEAD">신규 리드</option>
                  <option value="REVIEW">검토 중</option>
                  <option value="PROPOSAL_NEGOTIATION">제안 · 협상</option>
                  <option value="WON">계약 완료</option>
                </select>
              </Field>
              <Field label="우선순위" required>
                <select value={priority} onChange={(event) => setPriority(event.target.value as SalePriority)} className={INPUT_CLASS}>
                  <option value="HIGH">높음</option>
                  <option value="MEDIUM">보통</option>
                  <option value="LOW">낮음</option>
                </select>
              </Field>
            </div>

            <Field label="영업 요약">
              <textarea name="summary" defaultValue={sale?.summary} rows={5} placeholder="진행 상황과 다음 액션을 기록하세요." className={`${INPUT_CLASS} h-auto resize-y py-3`} />
            </Field>

            {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
          </div>

          <footer className="flex items-center gap-2 border-t border-black/[0.07] px-6 py-4">
            {sale && (
              <button type="button" onClick={() => void remove()} disabled={isSaving} className="grid h-9 w-9 place-items-center rounded-md border border-red-100 text-red-500 hover:bg-red-50 disabled:opacity-40" aria-label="영업 기회 삭제">
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            <button type="button" onClick={onClose} className="ml-auto h-9 rounded-md border border-black/10 px-4 text-xs font-medium hover:bg-black/[0.03]">취소</button>
            <button type="submit" disabled={isSaving || customers.length === 0} className="h-9 rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground disabled:opacity-40">
              {isSaving ? "저장 중..." : sale ? "변경사항 저장" : "영업 기회 등록"}
            </button>
          </footer>
        </form>
      </aside>
    </>
  );
}

const INPUT_CLASS = "h-10 w-full rounded-md border border-black/10 bg-background px-3 text-[13px] outline-none placeholder:text-foreground/30 focus:border-black/30";

function Field({ label, required = false, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground/55">{label}{required && <span className="ml-0.5 text-red-500">*</span>}</span>
      {children}
    </label>
  );
}
