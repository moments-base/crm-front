"use client";

import {
  LayoutGrid,
  List,
  Plus,
  Search,
  UserMinus,
  Users,
} from "lucide-react";
import DashboardHeader from "@/app/dashboard/_components/DashboardHeader";

export type CustomerView = "list" | "funnel";

export type CustomerManagementHeaderProps = {
  view: CustomerView;
  lostCustomerCount: number;
  query: string;
  onViewChange: (view: CustomerView) => void;
  onOpenLostCustomers: () => void;
  onOpenCreate: () => void;
  onQueryChange: (query: string) => void;
};

export default function CustomerManagementHeader({
  view,
  lostCustomerCount,
  query,
  onViewChange,
  onOpenLostCustomers,
  onOpenCreate,
  onQueryChange,
}: CustomerManagementHeaderProps) {
  return (
    <>
      <DashboardHeader
        eyebrow={
          <>
            <Users className="h-3.5 w-3.5" />
            고객 관리
          </>
        }
        title="고객 관계를 한곳에서 관리하세요."
        description="고객 정보와 연락처, 상담 메모를 확인하고 지속적으로 관리하세요."
        actions={
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="고객 보기 방식"
              className="flex items-center rounded-xl border border-brand-teal/15 bg-white p-1 shadow-2xs"
            >
              <button
                type="button"
                onClick={() => onViewChange("list")}
                aria-label="리스트로 보기"
                title="리스트로 보기"
                aria-pressed={view === "list"}
                className={`grid h-7 w-7 place-items-center rounded-lg transition-colors ${
                  view === "list"
                    ? "bg-brand-deep text-white"
                    : "text-brand-teal/60 hover:bg-brand-cyan/5 hover:text-brand-deep"
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onViewChange("funnel")}
                aria-label="퍼널로 보기"
                title="퍼널로 보기"
                aria-pressed={view === "funnel"}
                className={`grid h-7 w-7 place-items-center rounded-lg transition-colors ${
                  view === "funnel"
                    ? "bg-brand-deep text-white"
                    : "text-brand-teal/60 hover:bg-brand-cyan/5 hover:text-brand-deep"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={onOpenLostCustomers}
              aria-label={`이탈 고객 ${lostCustomerCount}명 보기`}
              title="이탈 고객 보기"
              className="relative grid h-9 w-9 place-items-center rounded-xl border border-brand-teal/20 bg-white text-brand-teal shadow-2xs transition-colors hover:border-brand-cyan/50 hover:bg-brand-cyan/5 hover:text-brand-deep"
            >
              <UserMinus className="h-4 w-4" />
              {lostCustomerCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-brand-amber px-1 text-mini font-bold leading-none text-white">
                  {lostCustomerCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenCreate}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-deep px-3.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-brand-teal active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
              고객 추가
            </button>
          </div>
        }
      />

      <div className="mb-4 flex justify-end">
        <label className="relative block w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="고객 이름, 소속, 이메일 검색"
            className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
          />
        </label>
      </div>
    </>
  );
}
