"use client";

import React from "react";

export function LandingMetrics() {
  return (
    <section className="py-20 bg-white border-t border-neutral-100">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="text-3xl font-medium text-neutral-900">35%</div>
            <div className="text-xs text-neutral-400 font-normal">평균 영업 전환율 개선</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-medium text-neutral-900">0건</div>
            <div className="text-xs text-neutral-400 font-normal">후속 연락 누락 방지</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-medium text-neutral-900">2.4배</div>
            <div className="text-xs text-neutral-400 font-normal">고객 재구매율 증가</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-medium text-neutral-900">1분</div>
            <div className="text-xs text-neutral-400 font-normal">초기 셋업 소요 시간</div>
          </div>
        </div>
      </div>
    </section>
  );
}
