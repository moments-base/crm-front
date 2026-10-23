"use client";

import { CalendarDays, ChevronRight, UserMinus, X } from "lucide-react";
import type { CustomerFunnelResponse } from "@/types/funnel";
import { getCustomerAvatarClass } from "@/app/dashboard/_lib/customerPresentation";

type LostCustomerFunnelPanelProps = {
  funnels: CustomerFunnelResponse[];
  onClose: () => void;
  onSelect: (funnel: CustomerFunnelResponse) => void;
};

export default function LostCustomerFunnelPanel({
  funnels,
  onClose,
  onSelect,
}: LostCustomerFunnelPanelProps) {
  return (
    <>
      <button
        type="button"
        aria-label="이탈 고객 목록 닫기"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px]"
      />
      <aside
        aria-label="이탈 고객 목록"
        className="animate-slideLeft fixed inset-y-0 right-0 z-50 flex w-full flex-col border-l border-brand-teal/15 bg-white shadow-2xl sm:w-[440px]"
      >
        <header className="flex items-start justify-between border-b border-brand-teal/10 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="flex items-center gap-1.5 text-mini font-bold tracking-wider text-brand-teal">
              <UserMinus className="h-3.5 w-3.5" /> LOST CUSTOMERS
            </p>
            <h2 className="mt-1 text-lg font-bold text-brand-deep">
              이탈 고객
            </h2>
            <p className="mt-1 text-xs text-brand-teal/65">
              이탈한 고객 퍼널을 확인하고 다시 수정할 수 있어요.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 place-items-center rounded-xl text-brand-teal/55 transition-colors hover:bg-brand-cyan/8 hover:text-brand-deep"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5">
          {funnels.length ? (
            <div className="space-y-2.5">
              {funnels.map((funnel) => (
                <button
                  key={funnel.id}
                  type="button"
                  onClick={() => onSelect(funnel)}
                  className="group flex w-full items-center gap-3 rounded-2xl border border-brand-teal/15 bg-white p-3.5 text-left shadow-2xs transition-all hover:border-brand-cyan/40 hover:bg-brand-cyan/5 hover:shadow-sm"
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ring-2 ring-white shadow-xs ${getCustomerAvatarClass(funnel.customerName || "고객")}`}
                  >
                    {funnel.customerName?.slice(0, 1) || "고"}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold text-brand-deep">
                      {funnel.customerName}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-brand-teal/65">
                      {funnel.customerAffiliation ||
                        funnel.customerEmail ||
                        "소속 정보 없음"}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1 text-mini font-medium text-brand-teal/50">
                      <CalendarDays className="h-3 w-3" />
                      {formatDate(funnel.createdAt)} 등록
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-brand-teal/30 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-deep" />
                </button>
              ))}
            </div>
          ) : (
            <div className="grid h-full min-h-72 place-items-center text-center">
              <div>
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-brand-teal/8 text-brand-teal/50">
                  <UserMinus className="h-5 w-5" />
                </span>
                <p className="mt-3 text-sm font-bold text-brand-deep">
                  이탈 고객이 없습니다
                </p>
                <p className="mt-1 text-xs text-brand-teal/60">
                  이탈 단계로 이동한 고객이 여기에 표시됩니다.
                </p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}
