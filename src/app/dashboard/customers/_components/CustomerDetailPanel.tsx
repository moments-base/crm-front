"use client";

import { Building2, CalendarDays, Mail, Phone, UserRound, X } from "lucide-react";
import { useCustomersDetail } from "../_hook/useCustomerDetail";
import { useUpdateCustomer } from "../_hook/useUpdateCustomer";

interface CustomerDetailPanelProps {
  customerId: string;
  onClose: () => void;
  onUpdated: () => void;
}

export default function CustomerDetailPanel({
  customerId,
  onClose,
  onUpdated,
}: CustomerDetailPanelProps) {

  const { customer, isLoading } = useCustomersDetail({ customerId, onClose });
  const { updateCustomer, isSaving, error } = useUpdateCustomer(customerId);

  return (
    <>
      <button
        type="button"
        aria-label="고객 상세 정보 닫기"
        className="fixed inset-0 z-40 bg-primary/10"
        onClick={onClose}
      />
      <aside
        aria-label="고객 상세 정보"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-primary/10 bg-background text-foreground shadow-2xl"
      >
        <header className="flex items-start justify-between border-b border-primary/10 px-6 py-5">
          <div>
            <p className="text-[11px] font-medium text-foreground/45">고객 상세 정보</p>
            <h2 className="mt-1 text-lg font-semibold">고객 정보</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-md text-foreground/40 hover:bg-primary/5 hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {isLoading && <CustomerDetailSkeleton />}

          {!isLoading && customer && (
            <form
              className="space-y-6"
              onSubmit={async (event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const saved = await updateCustomer({
                  name: String(data.get("name") || "").trim(),
                  affiliation: String(data.get("affiliation") || "").trim(),
                  email: String(data.get("email") || "").trim(),
                  phoneNumber: String(data.get("phoneNumber") || "").trim(),
                  summary: String(data.get("summary") || "").trim(),
                });
                if (saved) onUpdated();
              }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
                  {customer.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <input
                    name="name"
                    required
                    defaultValue={customer.name}
                    aria-label="이름"
                    className="h-8 w-full rounded-md border border-transparent bg-transparent px-2 text-base font-semibold outline-none hover:border-primary/10 focus:border-primary/30"
                  />
                  <p className="mt-0.5 truncate text-xs text-foreground/45">
                    고객 정보를 수정한 뒤 저장하세요.
                  </p>
                </div>
              </div>

              <section className="rounded-lg border border-primary/10">
                <FieldRow icon={Building2} label="소속" name="affiliation" defaultValue={customer.affiliation} />
                <FieldRow icon={Mail} label="이메일" name="email" type="email" defaultValue={customer.email} />
                <FieldRow icon={Phone} label="전화번호" name="phoneNumber" type="tel" defaultValue={customer.phoneNumber} />
                <DetailRow
                  icon={CalendarDays}
                  label="등록일"
                  value={new Date(customer.createdAt).toLocaleDateString("ko-KR")}
                />
              </section>

              <section>
                <h4 className="mb-2 text-xs font-semibold">메모</h4>
                <textarea
                  name="summary"
                  defaultValue={customer.summary}
                  placeholder="등록된 메모가 없습니다."
                  className="min-h-28 w-full resize-y rounded-lg border border-primary/10 bg-primary/[0.02] p-4 text-[13px] leading-6 text-foreground outline-none focus:border-primary/30"
                />
              </section>

              {error && <p role="alert" className="text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={isSaving}
                className="h-9 w-full rounded-md bg-primary text-xs font-medium text-primary-foreground disabled:opacity-40"
              >
                {isSaving ? "저장 중..." : "변경사항 저장"}
              </button>

              <p className="break-all text-[10px] text-foreground/30">고객 ID: {customer.id}</p>
            </form>
          )}
        </div>
      </aside>
    </>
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
    <label className="flex min-h-12 items-center gap-3 border-b border-primary/10 px-4 last:border-b-0">
      <Icon className="h-4 w-4 shrink-0 text-foreground/35" />
      <span className="w-16 shrink-0 text-xs text-foreground/45">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="h-8 min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-2 text-[13px] outline-none hover:border-primary/10 focus:border-primary/30"
      />
    </label>
  );
}

interface DetailRowProps {
  icon: typeof UserRound;
  label: string;
  value?: string;
}

function DetailRow({ icon: Icon, label, value }: DetailRowProps) {
  return (
    <div className="flex min-h-12 items-center gap-3 border-b border-primary/10 px-4 last:border-b-0">
      <Icon className="h-4 w-4 shrink-0 text-foreground/35" />
      <span className="w-16 shrink-0 text-xs text-foreground/45">{label}</span>
      <span className="min-w-0 truncate text-[13px]">{value || "-"}</span>
    </div>
  );
}

function CustomerDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-label="고객 상세 정보 불러오는 중">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-full bg-primary/10" />
        <div className="space-y-2">
          <div className="h-4 w-28 rounded bg-primary/10" />
          <div className="h-3 w-20 rounded bg-primary/5" />
        </div>
      </div>
      <div className="h-48 rounded-lg bg-primary/5" />
      <div className="h-32 rounded-lg bg-primary/5" />
    </div>
  );
}
