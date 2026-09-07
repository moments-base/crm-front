"use client";

import React from "react";
import Link from "next/link";

const SALES_STAGES = [
  { stage: "신규 리드", deals: "3건", amount: "4,800만원", desc: "인바운드 및 추천 유입" },
  { stage: "제안", deals: "3건", amount: "6,400만원", desc: "제안서 발송 및 견적 조율" },
  { stage: "협상", deals: "1건", amount: "4,500만원", desc: "최종 SLA 및 단가 협의" },
  { stage: "첫 구매 (Won)", deals: "1건", amount: "1,800만원", desc: "계약 체결 및 고객 전환" },
];

const LIFECYCLE_STAGES = [
  { stage: "신규 고객", count: "1개사", revenue: "1,800만원", desc: "온보딩 및 초기 셋업 지원" },
  { stage: "이용 중", count: "3개사", revenue: "5,500만원", desc: "계약 사용 및 갱신 모니터링" },
  { stage: "반복 고객", count: "1개사", revenue: "4,200만원", desc: "추가 도입 및 재계약 완료" },
  { stage: "충성 고객", count: "1개사", revenue: "8,500만원", desc: "연간 LTV 극대화 VIP" },
];

export function LandingShowcase() {
  return (
    <section id="pipeline" className="pb-28 px-6 max-w-6xl mx-auto w-full">
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
          <div>
            <div className="text-xs font-normal text-neutral-400">Live Preview</div>
            <div className="text-base font-medium text-neutral-900">NextCRM 실시간 파이프라인 뷰</div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard/sales"
              className="px-3 py-1.5 text-xs font-normal text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors"
            >
              영업 칸반 열기 →
            </Link>
            <Link
              href="/dashboard/customers"
              className="px-3 py-1.5 text-xs font-normal text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors"
            >
              고객 생애주기 열기 →
            </Link>
          </div>
        </div>

        {/* 4-Stage Sales Preview */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-800">1. 영업 파이프라인 (Sales Funnel)</span>
            <span className="text-[11px] text-neutral-400 font-normal">신규 기회 발굴부터 첫 구매까지</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {SALES_STAGES.map((col, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white border border-neutral-200 space-y-2 hover:border-neutral-400 transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-neutral-900">{col.stage}</span>
                  <span className="text-[11px] text-neutral-400">{col.deals}</span>
                </div>
                <div className="text-sm font-medium text-neutral-900">{col.amount}</div>
                <div className="text-[11px] text-neutral-400 font-normal">{col.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Stage Customer Lifecycle Preview */}
        <div id="lifecycle" className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-neutral-800">2. 고객 생애주기 (Customer Lifecycle)</span>
            <span className="text-[11px] text-neutral-400 font-normal">첫 구매 고객의 리텐션 및 충성도 확장</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {LIFECYCLE_STAGES.map((col, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white border border-neutral-200 space-y-2 hover:border-neutral-400 transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-neutral-900">{col.stage}</span>
                  <span className="text-[11px] text-neutral-400">{col.count}</span>
                </div>
                <div className="text-sm font-medium text-neutral-900">{col.revenue}</div>
                <div className="text-[11px] text-neutral-400 font-normal">{col.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
