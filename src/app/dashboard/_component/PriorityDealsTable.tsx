"use client";

import React from "react";
import { Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";
import { FilterCriteria } from "@/types/crm";
import { PriorityDealItem } from "../_lib/types";

interface PriorityDealsTableProps {
  priorityDeals: PriorityDealItem[];
  allPriorityDeals: PriorityDealItem[];
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  totalPages: number;
  setSelectedDealId: (id: string | null) => void;
  setSelectedOrgId: (id: string | null) => void;
  setActiveFilter: (filter: FilterCriteria) => void;
  navigate: (path: string) => void;
}

export function PriorityDealsTable({
  priorityDeals,
  allPriorityDeals,
  currentPage,
  setCurrentPage,
  pageSize,
  totalPages,
  setSelectedDealId,
  setSelectedOrgId,
  setActiveFilter,
  navigate,
}: PriorityDealsTableProps) {
  return (
    <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-medium text-neutral-900">
            Upcoming Actions & Deals (우선 조치 영업 딜)
          </h3>
          <p className="text-xs text-neutral-400 mt-1 font-normal">
            후속 일정이 도래했거나 정체 기간이 길어 즉각적인 터치가 필요한 딜 목록입니다.
          </p>
        </div>

        <button
          onClick={() => {
            setActiveFilter("all");
            navigate("/dashboard/sales");
          }}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-normal text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors self-start sm:self-auto"
        >
          <Filter className="w-3.5 h-3.5 text-neutral-400" />
          <span>칸반에서 전체 보기</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs bg-white">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-400 font-normal">
              <th className="py-3 px-4 w-10">
                <input type="checkbox" className="rounded text-neutral-900" />
              </th>
              <th className="py-3 px-4">딜 ID</th>
              <th className="py-3 px-4">고객사 및 딜 이름</th>
              <th className="py-3 px-4">예상 금액</th>
              <th className="py-3 px-4">다음 행동 및 예정일</th>
              <th className="py-3 px-4">진행 상태</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {priorityDeals.map(({ deal, org, dwellDays, isStagnant }) => (
              <tr
                key={deal.id}
                onClick={() => {
                  setSelectedDealId(deal.id);
                  if (org) setSelectedOrgId(org.id);
                }}
                className="hover:bg-neutral-50/50 transition-colors cursor-pointer"
              >
                <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                  <input type="checkbox" className="rounded text-neutral-900" />
                </td>
                <td className="py-4 px-4 font-mono text-neutral-400 font-normal">
                  #{deal.id.toUpperCase()}
                </td>
                <td className="py-4 px-4">
                  <span className="font-normal text-neutral-900">
                    {org?.name || "고객사"}
                  </span>
                  <span className="block text-xs font-normal text-neutral-400 mt-0.5">
                    {deal.name}
                  </span>
                </td>
                <td className="py-4 px-4 font-normal text-neutral-900">
                  {formatCurrencyKR(deal.expectedAmount || 0)}
                </td>
                <td className="py-4 px-4 text-neutral-600 font-normal">
                  {deal.nextAction ? (
                    <div>
                      <span>{deal.nextAction}</span>
                      <span className="block text-[11px] text-neutral-400 mt-0.5">
                        {deal.nextActionAt
                          ? new Date(deal.nextActionAt).toLocaleDateString("ko-KR")
                          : "일정 미지정"}
                      </span>
                    </div>
                  ) : (
                    <span className="text-neutral-400 font-normal">
                      후속 일정 누락
                    </span>
                  )}
                </td>
                <td className="py-4 px-4">
                  {isStagnant ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-normal border border-neutral-200 text-neutral-600 bg-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>{dwellDays}일 정체</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-normal border border-neutral-200 text-neutral-600 bg-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                      <span>정상 진행</span>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-neutral-100 text-xs text-neutral-500 font-normal">
        <div>
          총 <span className="text-neutral-900 font-medium">{allPriorityDeals.length}</span>
          개 딜 중{" "}
          <span className="text-neutral-900 font-medium">
            {(currentPage - 1) * pageSize + 1} -{" "}
            {Math.min(currentPage * pageSize, allPriorityDeals.length)}
          </span>
          번째 표시
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-200 transition-colors flex items-center gap-1"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>이전</span>
          </button>
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-7 h-7 rounded-lg text-xs transition-colors ${
                  currentPage === page
                    ? "bg-neutral-900 text-white font-medium"
                    : "bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-900"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-200 transition-colors flex items-center gap-1"
          >
            <span>다음</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
