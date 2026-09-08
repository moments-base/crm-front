"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { formatCurrencyKR, BottleneckDiagnosis } from "@/lib/analytics";
import {
  TrendingDown,
  Clock,
  Coins,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

import { useFunnelAnalytics } from "../_hook/useFunnelAnalytics";

export function BottleneckAnalysis({
  bottleneck: propBottleneck,
}: {
  bottleneck?: BottleneckDiagnosis | null;
} = {}) {
  const router = useRouter();
  const { bottleneck: hookBottleneck } = useFunnelAnalytics();
  const bottleneck =
    propBottleneck !== undefined ? propBottleneck : hookBottleneck;

  if (!bottleneck) return null;

  return (
    <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-normal text-neutral-400 uppercase tracking-wider">
                AI 퍼널 병목 자동 진단
              </span>
            </div>
            <h3 className="text-lg font-medium text-neutral-900 mt-0.5 tracking-tight">
              &lsquo;{bottleneck.stageName}&rsquo; 단계가 현재 가장 큰 병목입니다.
            </h3>
          </div>
        </div>

        <button
          onClick={() => {
            router.push("/dashboard/sales?filter=stagnant_7d");
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-colors self-start sm:self-auto"
        >
          <span>병목 딜 칸반에서 즉시 조치</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4 Key Bottleneck Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white border border-neutral-200">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-1 font-normal">
            <span>단계 전환율</span>
            <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
          </div>
          <div className="text-xl font-medium text-rose-600">
            {bottleneck.conversionRate}%
          </div>
          <span className="text-xs text-neutral-400 mt-1 block font-normal">
            전월 대비 {Math.abs(bottleneck.prevComparisonChange)}%p
          </span>
        </div>

        <div className="p-5 rounded-xl bg-white border border-neutral-200">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-1 font-normal">
            <span>평균 체류 기간</span>
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
          </div>
          <div className="text-xl font-medium text-neutral-900">
            {bottleneck.avgDwellDays}일
          </div>
          <span className="text-xs text-neutral-400 mt-1 block font-normal">
            기준 기간(10일) 초과
          </span>
        </div>

        <div className="p-5 rounded-xl bg-white border border-neutral-200">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-1 font-normal">
            <span>장기 정체 딜</span>
            <ShieldAlert className="w-3.5 h-3.5 text-neutral-400" />
          </div>
          <div className="text-xl font-medium text-neutral-900">
            {bottleneck.stagnantDealsCount}건
          </div>
          <span className="text-xs text-neutral-400 mt-1 block font-normal">
            10일 이상 정체
          </span>
        </div>

        <div className="p-5 rounded-xl bg-white border border-neutral-200">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-1 font-normal">
            <span>영향받는 파이프라인</span>
            <Coins className="w-3.5 h-3.5 text-neutral-400" />
          </div>
          <div className="text-lg font-medium text-neutral-900 truncate">
            {formatCurrencyKR(bottleneck.impactedRevenue)}
          </div>
          <span className="text-xs text-neutral-400 mt-1 block font-normal">
            제안 단계 묶인 매출
          </span>
        </div>
      </div>

      {/* Risk Signals */}
      <div className="p-5 rounded-xl bg-white border border-neutral-200 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-normal text-neutral-900">
            관찰된 공통 위험 신호 (주요 원인 분석)
          </h4>
          <span className="text-[11px] text-neutral-400 font-normal">
            * 실제 파이프라인 관찰 지표
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-white border border-neutral-100">
            <span className="text-neutral-400 block text-xs font-normal">
              다음 행동 없음
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-medium text-neutral-900">
                {bottleneck.riskSignals.noNextActionCount}
              </span>
              <span className="text-xs text-neutral-500 font-normal">건</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-white border border-neutral-100">
            <span className="text-neutral-400 block text-xs font-normal">
              고객 무응답 지속
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-medium text-neutral-900">
                {bottleneck.riskSignals.noCustomerResponseCount}
              </span>
              <span className="text-xs text-neutral-500 font-normal">건</span>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-white border border-neutral-100">
            <span className="text-neutral-400 block text-xs font-normal">
              의사결정권자 미등록
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-medium text-neutral-900">
                {bottleneck.riskSignals.noDecisionMakerCount}
              </span>
              <span className="text-xs text-neutral-500 font-normal">건</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
