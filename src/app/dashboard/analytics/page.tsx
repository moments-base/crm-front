"use client";

import React from "react";
import { History } from "lucide-react";
import { formatCurrencyKR } from "@/lib/analytics";
import { useFunnelAnalytics } from "../_hook";
import { BottleneckAnalysis } from "../_component";

export default function AnalyticsPage() {
  const { funnelMetrics, transitions, deals, getOrgById, totalActiveDeals } =
    useFunnelAnalytics();

  return (
    <div className="space-y-10 animate-fadeIn pb-16 bg-white">
      {/* Page Header */}
      <div className="p-7 rounded-2xl bg-white border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-medium text-neutral-900 tracking-tight flex items-center gap-2.5">
            <span>영업 퍼널 및 전환율 분석</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white border border-neutral-200 text-neutral-600 font-normal">
              StageTransition 실시간 집계
            </span>
          </h2>
          <p className="text-xs text-neutral-500 mt-1 font-normal">
            카드의 현재 상태뿐만 아니라 드래그앤드롭 이벤트를 분석하여 실제 진입 건수 대비 전환율을 계산합니다.
          </p>
        </div>
      </div>

      {/* Bottleneck Diagnosis Card */}
      <BottleneckAnalysis />

      {/* Interactive Funnel Visualization */}
      <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-6">
        <h3 className="text-sm font-medium text-neutral-900 flex items-center justify-between">
          <span>단계별 전환율 & 체류 기간 (평균 / 중앙값)</span>
          <span className="text-xs font-normal text-neutral-400">
            총 {totalActiveDeals}건의 활성 딜 분석
          </span>
        </h3>

        <div className="space-y-3">
          {funnelMetrics.map((metric, idx) => {
            const isWon = metric.stageId === "won";
            const isBottleneck = metric.stageId === "proposal";
            const barWidthPercent = Math.max(
              15,
              Math.min(100, Math.round((metric.enteredTotal / 45) * 100))
            );

            return (
              <div
                key={metric.stageId}
                className={`p-4 rounded-xl border transition-all bg-white ${
                  isBottleneck
                    ? "border-neutral-900"
                    : "border-neutral-200"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                  {/* Stage Info */}
                  <div className="flex items-center gap-3 w-full lg:w-56 shrink-0">
                    <span className="w-6 h-6 rounded-lg bg-white border border-neutral-200 text-neutral-700 text-xs font-normal flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-xs text-neutral-900 truncate">
                          {metric.stageName}
                        </span>
                        {isBottleneck && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-normal border border-neutral-300 text-neutral-700 shrink-0">
                            병목
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-neutral-400 font-normal truncate block">
                        현재 {metric.count}건 · 총 {metric.enteredTotal}건
                      </span>
                    </div>
                  </div>

                  {/* Funnel Bar */}
                  <div className="w-full lg:flex-1 py-1">
                    <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isBottleneck
                            ? "bg-amber-500"
                            : isWon
                            ? "bg-emerald-500"
                            : "bg-neutral-900"
                        }`}
                        style={{ width: `${barWidthPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex items-center justify-between lg:justify-end gap-6 text-xs font-normal w-full lg:w-auto shrink-0">
                    <div className="text-right w-16 sm:w-20 shrink-0">
                      <span className="text-neutral-400 block text-[11px]">
                        전환율
                      </span>
                      {isWon ? (
                        <span className="text-neutral-400 font-normal">-</span>
                      ) : (
                        <span
                          className={`font-normal ${
                            metric.conversionRate < 35
                              ? "text-rose-600"
                              : "text-neutral-900"
                          }`}
                        >
                          {metric.conversionRate}%
                        </span>
                      )}
                    </div>

                    <div className="text-right w-24 sm:w-28 shrink-0">
                      <span className="text-neutral-400 block text-[11px]">
                        체류 (평균/중앙)
                      </span>
                      <span className="text-neutral-700 font-normal">
                        {metric.avgDwellDays}일 / {metric.medianDwellDays}일
                      </span>
                    </div>

                    <div className="text-right w-24 sm:w-28 shrink-0">
                      <span className="text-neutral-400 block text-[11px]">
                        파이프라인 금액
                      </span>
                      <span className="font-normal text-neutral-900">
                        {formatCurrencyKR(metric.totalExpectedAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stage Transitions Event Audit Log */}
      <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-neutral-500" />
            <h3 className="text-sm font-medium text-neutral-900">
              실시간 단계 이동 이력 (StageTransition Logs)
            </h3>
          </div>
          <span className="text-xs text-neutral-400 font-normal">
            총 {transitions.length}건의 이벤트 기록됨
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs bg-white">
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-400 font-normal bg-white">
                <th className="py-2.5 px-3">시간</th>
                <th className="py-2.5 px-3">대상 딜</th>
                <th className="py-2.5 px-3">이전 단계</th>
                <th className="py-2.5 px-3">변경 단계</th>
                <th className="py-2.5 px-3">체류 기간</th>
                <th className="py-2.5 px-3">변경자</th>
                <th className="py-2.5 px-3">사유 / 추가 데이터</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 bg-white">
              {transitions.slice(0, 8).map((t) => {
                const deal = deals.find((d) => d.id === t.entityId);
                const org = deal ? getOrgById(deal.organizationId) : undefined;
                const durationDays = t.durationInPreviousStageSeconds
                  ? (t.durationInPreviousStageSeconds / 86400).toFixed(1)
                  : "-";

                return (
                  <tr
                    key={t.id}
                    className="hover:bg-neutral-50/50 transition-colors font-normal"
                  >
                    <td className="py-3 px-3 text-neutral-400 whitespace-nowrap">
                      {new Date(t.changedAt).toLocaleTimeString("ko-KR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="py-3 px-3 font-medium text-neutral-900">
                      {org?.name || deal?.name || t.entityId}
                    </td>
                    <td className="py-3 px-3 text-neutral-400">
                      {t.fromStageId || "-"}
                    </td>
                    <td className="py-3 px-3 font-medium text-neutral-900">
                      {t.toStageId}
                    </td>
                    <td className="py-3 px-3 text-neutral-600">
                      {durationDays !== "-" ? `${durationDays}일` : "-"}
                    </td>
                    <td className="py-3 px-3 text-neutral-400">{t.changedBy}</td>
                    <td className="py-3 px-3 text-neutral-500 truncate max-w-xs">
                      {t.reason ||
                        (t.extraData?.nextAction
                          ? `다음: ${t.extraData.nextAction}`
                          : "-")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
