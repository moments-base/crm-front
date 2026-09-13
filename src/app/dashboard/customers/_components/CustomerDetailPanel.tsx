"use client";

import { Building2, CalendarDays, Mail, Phone, UserRound, X } from "lucide-react";
import { useCustomersDetail } from "../_hook/useCustomerDetail";

interface CustomerDetailPanelProps {
  customerId: string;
  onClose: () => void;
}

export default function CustomerDetailPanel({
  customerId,
  onClose,
}: CustomerDetailPanelProps) {

  const { customer, isLoading } = useCustomersDetail({ customerId, onClose });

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
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-base font-semibold text-primary-foreground">
                  {customer.name.slice(0, 1)}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold">{customer.name}</h3>
                  <p className="mt-0.5 truncate text-xs text-foreground/45">
                    {customer.companyName || "소속 없음"}
                  </p>
                </div>
              </div>

              <section className="rounded-lg border border-primary/10">
                <DetailRow icon={Building2} label="소속" value={customer.companyName} />
                <DetailRow icon={Mail} label="이메일" value={customer.email} />
                <DetailRow icon={Phone} label="전화번호" value={customer.phone} />
                <DetailRow
                  icon={CalendarDays}
                  label="등록일"
                  value={new Date(customer.createdAt).toLocaleDateString("ko-KR")}
                />
              </section>

              <section>
                <h4 className="mb-2 text-xs font-semibold">메모</h4>
                <div className="min-h-28 rounded-lg border border-primary/10 bg-primary/[0.02] p-4 text-[13px] leading-6 text-foreground/65">
                  {customer.memo || "등록된 메모가 없습니다."}
                </div>
              </section>

              <p className="break-all text-[10px] text-foreground/30">고객 ID: {customer.id}</p>
            </div>
          )}
        </div>
      </aside>
    </>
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
