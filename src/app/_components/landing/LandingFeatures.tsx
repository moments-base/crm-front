"use client";

import { MessageSquareText, Layers, Zap, ArrowRight, Kanban, Users } from "lucide-react";

export function LandingFeatures() {
  return (
    <section id="features" className="py-24 px-6 bg-white border-t border-primary/10 relative overflow-hidden">
      {/* Soft Background Accents */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/5 text-sub text-xs font-bold uppercase tracking-wider border border-primary/10">
            <Layers className="w-3.5 h-3.5 text-accent" />
            Core Features
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight break-keep leading-snug">
            고객을 이해하는 <span className="text-primary">두 가지 핵심 기능</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            개인 고객의 상태와 다음 할 일부터, 전체 고객과 세일즈의 흐름까지 한눈에 확인하세요.
          </p>
        </div>

        {/* 2 Core Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Feature 1: Customer Note & Next Action */}
          <div className="p-8 sm:p-10 rounded-3xl bg-background border border-slate-200/90 shadow-2xs hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xs">
                <MessageSquareText className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 break-keep">
                  메모를 남기면 상태와 다음 할 일을 알려줍니다
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed break-keep">
                  미팅이나 상담 후 간단한 메모를 남기면, 현재 고객의 상태를 정리하고 <strong className="font-semibold text-primary">앞으로 무엇을 해야 하는지(Next Action)</strong>를 명확히 제시합니다.
                </p>
              </div>
            </div>

            {/* Simple Visual Mockup */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-3 text-xs shadow-2xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    김
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">김민준 팀장 (ABC 테크)</p>
                    <p className="text-[11px] text-slate-500">현재 상태: 관심 고객</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary font-semibold text-[10px]">
                  상담 기록
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-slate-700">
                <p className="text-[11px] text-slate-500 font-semibold mb-0.5">최근 메모</p>
                <p className="text-xs leading-relaxed">"보안성 검토 자료 요청 및 견적 확인 필요"</p>
              </div>

              <div className="p-3 rounded-xl bg-highlight/10 border border-highlight/20 text-slate-900 flex items-start gap-2">
                <Zap className="w-4 h-4 text-highlight shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold text-highlight">앞으로 해야 할 일 (Next Action)</p>
                  <p className="text-xs font-medium">👉 맞춤 견적서 발송 후 목요일 오전 확인 연락</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2: Funnel & Pipeline Overview */}
          <div className="p-8 sm:p-10 rounded-3xl bg-background border border-slate-200/90 shadow-2xs hover:border-sub/30 hover:shadow-lg hover:shadow-sub/5 transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sub text-white flex items-center justify-center shadow-xs">
                <Kanban className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 break-keep">
                  퍼널과 파이프라인으로 고객의 전체 흐름을 봅니다
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed break-keep">
                  고객 퍼널과 영업 파이프라인을 지원하여, 큰 틀에서 고객이 어느 단계에 머무르고 어디서 이탈하는지 한눈에 파악합니다.
                </p>
              </div>
            </div>

            {/* Simple Visual Mockup */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-4 text-xs shadow-2xs">
              {/* Customer Funnel Flow */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-slate-700">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Users className="w-3.5 h-3.5 text-sub" />
                    <span>고객 퍼널</span>
                  </div>
                  <span className="text-[11px] text-slate-400">관계 단계 분류</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                    <p className="text-[10px] text-slate-400">1단계</p>
                    <p className="font-bold text-slate-800 text-[11px]">잠재 고객</p>
                  </div>
                  <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                    <p className="text-[10px] text-primary">2단계</p>
                    <p className="font-bold text-primary text-[11px]">관심 고객</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                    <p className="text-[10px] text-slate-400">3단계</p>
                    <p className="font-bold text-slate-800 text-[11px]">활성 고객</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                    <p className="text-[10px] text-slate-400">4단계</p>
                    <p className="font-bold text-slate-800 text-[11px]">충성 고객</p>
                  </div>
                </div>
              </div>

              {/* Sales Pipeline Flow */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-slate-700">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Kanban className="w-3.5 h-3.5 text-accent" />
                    <span>영업 파이프라인</span>
                  </div>
                  <span className="text-[11px] text-slate-400">칸반 딜 추적</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                    <p className="font-medium text-slate-700 text-[11px]">리드 발굴</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-50 border border-slate-200/60">
                    <p className="font-medium text-slate-700 text-[11px]">검토/미팅</p>
                  </div>
                  <div className="p-2 rounded-xl bg-highlight/10 border border-highlight/20">
                    <p className="font-bold text-highlight text-[11px]">제안/협상</p>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200/60">
                    <p className="font-bold text-emerald-700 text-[11px]">계약 완료</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
