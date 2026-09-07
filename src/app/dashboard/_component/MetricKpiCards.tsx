"use client";

import React from "react";
import { Clock, AlertTriangle, CalendarClock, Coins } from "lucide-react";
import { formatCurrencyKR, TodayDashboardMetrics } from "@/lib/analytics";

interface MetricKpiCardsProps {
  todayMetrics: TodayDashboardMetrics;
  handleCardClick: (
    path: "/dashboard/sales" | "/dashboard/customers",
    filter: "stagnant_7d" | "no_next_action" | "no_contact_30d" | "repurchase_this_month"
  ) => void;
}

export function MetricKpiCards({
  todayMetrics,
  handleCardClick,
}: MetricKpiCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Card 1: 7일 이상 정체된 리드 */}
      <div
        onClick={() => handleCardClick("/dashboard/sales", "stagnant_7d")}
        className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-normal text-neutral-400">
            7일 이상 정체된 리드
          </span>
          <Clock className="w-3.5 h-3.5 text-neutral-400" />
        </div>

        <div className="text-2xl font-medium text-neutral-900 tracking-tight">
          {todayMetrics.stagnantLeadsCount}
          <span className="text-xs font-normal text-neutral-400 ml-1">개</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1 text-xs font-normal text-neutral-500">
            <span className="text-rose-600 font-normal">+21%</span>
            <span className="text-neutral-400">vs 지난달</span>
          </div>

          <svg className="w-16 h-5 stroke-neutral-400 fill-none" viewBox="0 0 60 20">
            <path
              d="M 2 15 Q 15 18, 25 10 T 45 12 T 58 4"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Card 2: 후속 일정이 없는 딜 */}
      <div
        onClick={() => handleCardClick("/dashboard/sales", "no_next_action")}
        className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-normal text-neutral-400">
            후속 일정이 없는 딜
          </span>
          <AlertTriangle className="w-3.5 h-3.5 text-neutral-400" />
        </div>

        <div className="text-2xl font-medium text-neutral-900 tracking-tight">
          {todayMetrics.noNextActionDealsCount}
          <span className="text-xs font-normal text-neutral-400 ml-1">개</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1 text-xs font-normal text-neutral-500">
            <span className="text-rose-600 font-normal">-12%</span>
            <span className="text-neutral-400">vs 지난달</span>
          </div>

          <svg className="w-16 h-5 stroke-neutral-400 fill-none" viewBox="0 0 60 20">
            <path
              d="M 2 6 Q 15 14, 25 8 T 45 15 T 58 12"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Card 3: 이번 달 재구매 예정 */}
      <div
        onClick={() =>
          handleCardClick("/dashboard/customers", "repurchase_this_month")
        }
        className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-normal text-neutral-400">
            이번 달 재구매 예정
          </span>
          <CalendarClock className="w-3.5 h-3.5 text-neutral-400" />
        </div>

        <div className="text-2xl font-medium text-neutral-900 tracking-tight">
          {todayMetrics.repurchaseThisMonthCount}
          <span className="text-xs font-normal text-neutral-400 ml-1">개</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1 text-xs font-normal text-neutral-500">
            <span className="text-emerald-600 font-normal">+18%</span>
            <span className="text-neutral-400">vs 지난달</span>
          </div>

          <svg className="w-16 h-5 stroke-neutral-400 fill-none" viewBox="0 0 60 20">
            <path
              d="M 2 16 Q 15 14, 25 12 T 45 7 T 58 3"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Card 4: 위험 예상 매출 */}
      <div
        onClick={() => handleCardClick("/dashboard/sales", "stagnant_7d")}
        className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-normal text-neutral-400">
            위험 예상 매출
          </span>
          <Coins className="w-3.5 h-3.5 text-neutral-400" />
        </div>

        <div className="text-2xl font-medium text-neutral-900 tracking-tight truncate">
          {formatCurrencyKR(todayMetrics.atRiskRevenue)}
        </div>

        <div className="flex items-center justify-between pt-1 text-xs text-neutral-400 font-normal">
          <span>정체 딜 파이프라인</span>
          <span className="text-rose-600 font-normal text-[11px]">주의</span>
        </div>
      </div>
    </div>
  );
}
