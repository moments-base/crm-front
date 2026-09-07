"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { formatCurrencyKR, BottleneckDiagnosis } from "@/lib/analytics";
import { MonthlyChartItem } from "../_lib/types";

interface MonthlyPerformanceChartProps {
  chartData: MonthlyChartItem[];
  selectedMonth: string;
  activeBarIdx: number;
  setActiveBarIdx: (idx: number) => void;
  bottleneck: BottleneckDiagnosis | null;
  navigate: (path: string) => void;
}

export function MonthlyPerformanceChart({
  chartData,
  selectedMonth,
  activeBarIdx,
  setActiveBarIdx,
  bottleneck,
  navigate,
}: MonthlyPerformanceChartProps) {
  return (
    <div className="lg:col-span-2 p-8 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between space-y-6">
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-medium text-neutral-900">
              Overview (월별 파이프라인 유입 & 전환 추이)
            </h3>
            <div className="flex items-baseline gap-2.5 mt-1">
              <span className="text-xs text-neutral-400 font-normal">
                평균 월간 진입:
              </span>
              <span className="text-sm font-medium text-neutral-900">
                1,860만 / 45건
              </span>
              <span className="text-xs font-normal text-emerald-600">
                50.2% ▲
              </span>
            </div>
          </div>

          <div className="relative">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-normal text-neutral-600 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors">
              <span>{selectedMonth}</span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </button>
          </div>
        </div>

        {/* Stylized Minimalist Bar Chart */}
        <div className="relative pt-12 pb-4">
          {/* Tooltip on Active Bar */}
          <div
            className="absolute z-10 -top-2 px-3 py-1.5 rounded-xl bg-neutral-900 text-white text-center shadow-lg transform -translate-x-1/2 pointer-events-none"
            style={{ left: "56%" }}
          >
            <div className="text-[10px] font-normal text-neutral-300">
              8월 (제안 단계)
            </div>
            <div className="text-xs font-normal">120건 / 8,400만원</div>
            <div className="w-2 h-2 bg-neutral-900 rotate-45 mx-auto -mb-1.5 mt-1" />
          </div>

          {/* Bars Row */}
          <div className="flex items-end justify-between h-44 gap-4 px-4">
            {chartData.map((item, idx) => {
              const isActive = idx === activeBarIdx;
              return (
                <div
                  key={item.month}
                  onClick={() => setActiveBarIdx(idx)}
                  className="flex-1 flex flex-col items-center gap-3 group cursor-pointer"
                >
                  <div className="w-full max-w-[38px] h-36 flex items-end justify-center">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-200 ${
                        isActive
                          ? "bg-neutral-900"
                          : "bg-white border border-neutral-200 group-hover:border-neutral-400"
                      }`}
                      style={{
                        height: `${item.value}%`,
                        backgroundImage: !isActive
                          ? "repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(0,0,0,0.03) 3px, rgba(0,0,0,0.03) 6px)"
                          : undefined,
                      }}
                    />
                  </div>
                  <span
                    className={`text-xs ${
                      isActive
                        ? "text-neutral-900 font-medium"
                        : "text-neutral-400 font-normal"
                    }`}
                  >
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Bottleneck Message Note */}
      {bottleneck && (
        <div className="p-4 rounded-xl bg-white border border-neutral-200 flex items-center justify-between text-xs text-neutral-700">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
            <span className="font-normal text-neutral-600">
              <span className="font-medium text-neutral-900">
                {bottleneck.stageName} 단계 병목:
              </span>{" "}
              체류 평균 {bottleneck.avgDwellDays}일, 영향 예상 매출{" "}
              {formatCurrencyKR(bottleneck.impactedRevenue)}
            </span>
          </div>
          <button
            onClick={() => navigate("/dashboard/analytics")}
            className="font-normal text-neutral-900 underline hover:text-neutral-600 ml-2"
          >
            분석 리포트 &gt;
          </button>
        </div>
      )}
    </div>
  );
}
