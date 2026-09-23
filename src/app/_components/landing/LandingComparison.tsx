"use client";

import { Check, X, Sparkles, HelpCircle, FileSpreadsheet, ServerCrash } from "lucide-react";

export function LandingComparison() {
  return (
    <section className="py-24 px-6 bg-white border-t border-primary/10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-accent/5 blur-[120px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-sub text-xs font-bold uppercase tracking-wider border border-primary/10">
            <HelpCircle className="w-3.5 h-3.5 text-accent" />
            Why Moments Base?
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight break-keep leading-snug">
            왜 사람의 기억이나 엑셀로는 <br className="hidden sm:inline" />
            <span className="text-primary">고객을 온전히 관리하기 어려울까요?</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            고객이 늘어날수록 누락과 실수는 필연적으로 발생합니다. 가볍고 스마트한 고객 기억 시스템이 필요한 이유입니다.
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* Card 1: Excel & Memory */}
          <div className="p-7 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">사람의 기억 & 엑셀</h3>
                  <p className="text-xs text-slate-500">기존 수기 방식</p>
                </div>
              </div>

              <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>고객이 늘어날수록 후속 연락 누락 및 히스토리 분실 빈번</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>단순 텍스트 나열에 그쳐 "다음에 무엇을 해야 하는지" 가이드 부재</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>고객이 어느 단계에서 이탈하는지 데이터 기반 진단 불가</span>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-slate-200/60 text-slate-600 text-xs font-medium text-center">
              ⚠️ 비즈니스 성장에 따른 누락 위험 증가
            </div>
          </div>

          {/* Card 2: Heavy Enterprise Tools */}
          <div className="p-7 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                  <ServerCrash className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">복잡하고 무거운 도구</h3>
                  <p className="text-xs text-slate-500">기존의 복잡한 고객 관리 시스템</p>
                </div>
              </div>

              <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>너무 많은 필수 입력값과 복잡한 화면으로 입력 피로도 극심</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>높은 월 구독료와 복잡한 온보딩/학습 비용 발생</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>실제 실무에서 쓰지 않는 불필요한 기능 과다</span>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-slate-200/60 text-slate-600 text-xs font-medium text-center">
              ⚠️ 도입 후 방치되거나 사용 포기율 높음
            </div>
          </div>

          {/* Card 3: Moments Base (Highlighted) */}
          <div className="p-7 sm:p-8 rounded-2xl bg-gradient-to-b from-primary/5 via-white to-primary/5 border-2 border-primary shadow-xl shadow-primary/10 space-y-6 flex flex-col justify-between relative">
            <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-highlight" />
              <span>추천 솔루션</span>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-primary text-base">Moments Base</h3>
                  <p className="text-xs text-sub font-semibold">고객을 기억하는 스마트 솔루션</p>
                </div>
              </div>

              <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-800 font-medium">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>간단한 입력만으로 <strong>고객 자동 기억 & 핵심 요약</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>고객별 <strong>Next Action(다음 해야 할 행동)</strong> 즉각 제시</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>퍼널별 <strong>이탈 지점 분석으로 제품 만족도 & 병목 진단</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5 font-bold" />
                  <span>설치나 교육 없이 <strong>브라우저에서 바로 시작하는 경량 UI</strong></span>
                </li>
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-primary/10 text-primary text-xs font-bold text-center">
              ✨ 본질에 집중하여 고객을 깊이 이해하는 솔루션
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
