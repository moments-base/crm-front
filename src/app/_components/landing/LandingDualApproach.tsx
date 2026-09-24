"use client";

import { UserCheck, Activity, Zap, Target, MessageSquareText, ShieldAlert } from "lucide-react";

export function LandingDualApproach() {
  return (
    <section className="py-24 px-6 bg-white border-t border-primary/10 relative overflow-hidden">
      {/* Soft Background Accent (LandingPhilosophy와 동일한 톤앤매너) */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-sub text-xs font-bold uppercase tracking-wider border border-primary/10">
            <Target className="w-3.5 h-3.5 text-accent" />
            Dual-Core Intelligence
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight break-keep leading-snug">
            고객 한 명의 <span className="text-primary">깊은 이해</span>부터,{" "}
            <br className="hidden sm:inline" />
            전체 비즈니스의 <span className="text-sub">성장 진단</span>까지
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            개인 고객을 대할 때와 전체 고객 집단을 분석할 때 필요한 관점은 다릅니다.
            Moments Base는 두 가지 차원을 완벽하게 지원합니다.
          </p>
        </div>

        {/* 2 Main Approach Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* 1. Micro Level Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-background border border-slate-200/90 shadow-2xs hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col justify-between space-y-8 relative overflow-hidden group">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                  <UserCheck className="w-3.5 h-3.5" />
                  MICRO LEVEL · 개인 고객
                </div>
                <span className="text-xs font-semibold text-slate-400">01 / Next Action</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 break-keep">
                  "이 고객에게 지금 무엇을 해야 하는가?"
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed break-keep">
                  고객 기본 정보와 미팅 메모를 입력하면, 시스템이 고객의 현재 상태를 요약하고 <strong className="font-semibold text-primary">앞으로 취해야 할 최적의 행동(Next Action)</strong>을 즉시 도출합니다.
                </p>
              </div>

              {/* Visual Mockup Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-3.5 text-xs shadow-2xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                      김
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">김민준 팀장 (ABC 테크)</p>
                      <p className="text-[11px] text-slate-500">관심 고객 · 2차 미팅 완료</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-semibold text-[10px] border border-emerald-200">
                    전환 유력 (85%)
                  </span>
                </div>

                <div className="space-y-1.5 text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                    <MessageSquareText className="w-3 h-3 text-sub" />
                    <span>상태 요약</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600">
                    예산 승인 완료 상태이며, 타사 대비 데이터 연동 편의성에 높은 관심을 보임.
                  </p>
                </div>

                <div className="space-y-1.5 bg-highlight/10 p-3 rounded-xl border border-highlight/20 text-slate-800">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-highlight">
                    <Zap className="w-3.5 h-3.5 text-highlight" />
                    <span>추천 Next Action</span>
                  </div>
                  <p className="text-[11px] font-medium leading-relaxed">
                    👉 보안성 검토 자료 및 맞춤형 견적서 송부 후 목요일 오전 확인 전화
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/60 flex items-center text-xs text-slate-500 font-medium gap-2">
              <CheckCircleIcon />
              <span>사람의 기억과 수기 메모의 누락·실수를 완벽 방지</span>
            </div>
          </div>

          {/* 2. Macro Level Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-background border border-slate-200/90 shadow-2xs hover:border-sub/30 hover:shadow-lg hover:shadow-sub/5 transition-all flex flex-col justify-between space-y-8 relative overflow-hidden group">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sub/10 text-sub text-xs font-bold">
                  <Activity className="w-3.5 h-3.5" />
                  MACRO LEVEL · 전체 퍼널
                </div>
                <span className="text-xs font-semibold text-slate-400">02 / Funnel Health</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 break-keep">
                  "어느 단계에서 고객이 이탈하는가?"
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed break-keep">
                  전체 고객 집단이 어디서 멈추고 이탈하는지를 분석하여, <strong className="font-semibold text-sub">우리 제품이 고객의 문제를 제대로 해결하고 있는지</strong> 실시간으로 진단합니다.
                </p>
              </div>

              {/* Visual Mockup Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-3.5 text-xs shadow-2xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                  <span className="font-bold text-slate-900">고객 생애주기 퍼널 전환 현황</span>
                  <span className="text-[11px] text-slate-500">실시간 진단</span>
                </div>

                {/* Funnel Progress Bars */}
                <div className="space-y-2.5">
                  <div>
                    <div className="flex justify-between text-[11px] font-medium text-slate-600 mb-1">
                      <span>잠재 고객 (120명)</span>
                      <span>전환율 65%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-[65%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-medium text-slate-600 mb-1">
                      <span>관심 고객 (78명)</span>
                      <span className="text-amber-600 font-bold">이탈 집중 구간 ⚠️</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-highlight rounded-full w-[45%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] font-medium text-slate-600 mb-1">
                      <span>활성 및 충성 고객 (35명)</span>
                      <span>유지율 92%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full w-[92%]" />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-red-50/80 border border-red-200/60 rounded-xl text-[11px] text-red-900 flex items-start gap-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                  <p className="leading-tight">
                    <strong className="font-semibold">병목 진단:</strong> '관심 → 활성' 단계의 이탈률이 높습니다. 제품 온보딩 및 초기 데모 경험 개선이 필요합니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/60 flex items-center text-xs text-slate-500 font-medium gap-2">
              <CheckCircleIcon />
              <span>제품-시장 적합도(PMF)와 세일즈 병목 구간 즉시 파악</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckCircleIcon() {
  return (
    <svg className="w-4 h-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
