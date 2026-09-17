"use client";

import React from "react";

const METRICS = [
  {
    value: "+35%",
    label: "평균 영업 전환율 개선",
    sub: "파이프라인 가시화 전후 대비",
    color: "text-[#44A1A4]",
  },
  {
    value: "0건",
    label: "후속 연락 누락 방지",
    sub: "단계별 리마인더 & 메모 동기화",
    color: "text-white",
  },
  {
    value: "2.4배",
    label: "고객 재구매 & LTV 증가",
    sub: "생애주기 단계별 맞춤 케어",
    color: "text-[#FF9A00]",
  },
  {
    value: "1분",
    label: "초기 셋업 소요 시간",
    sub: "설치 없이 브라우저 즉시 시작",
    color: "text-[#44A1A4]",
  },
];

export function LandingMetrics() {
  return (
    <section id="metrics" className="py-20 bg-[#224248] text-white relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#44A1A4]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#FF9A00]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 text-center">
          {METRICS.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${item.color}`}>
                {item.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-white/90">
                {item.label}
              </div>
              <div className="text-[11px] text-white/60 font-medium">
                {item.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
