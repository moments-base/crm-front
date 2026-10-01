"use client";

import { MessageSquareText, Zap, Users, Filter, CheckCircle2 } from "lucide-react";

export function LandingFeatures() {
  return (
    <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-t border-primary/10 relative overflow-hidden">
      {/* Soft Background Accent */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight break-keep leading-snug">
            고객의 목소리를 이해하는 <br className="sm:hidden" />
            <span className="text-primary">두 가지 관점</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            한 사람의 기록에서 고객의 현재 필요를 읽고, 전체 퍼널에서 비즈니스의 흐름을 확인하세요.
          </p>
        </div>

        {/* 2 Core Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {/* Feature 1: Customer Note & Next Action */}
          <div className="p-5 sm:p-7 md:p-8 rounded-2xl bg-background border border-slate-200/90 shadow-2xs hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all space-y-5 sm:space-y-6 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <MessageSquareText className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-400">01 / 상태 요약 & 할 일</span>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 leading-snug break-keep pt-0.5 sm:pt-1">
                  한 사람의 기록에서 고객의 현재 필요를 읽습니다
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed break-keep">
                  미팅이나 상담 후 기록을 남기면 고객의 현재 상황과 관심사를 한눈에 파악하도록 요약하고, <strong className="font-semibold text-primary">관계를 이어갈 다음 행동(Next Action)</strong>을 추천합니다.
                </p>
              </div>

              {/* Visual Mockup */}
              <div className="p-3.5 sm:p-4 md:p-5 rounded-xl bg-white border border-slate-200/80 space-y-2.5 sm:space-y-3 text-xs shadow-2xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[11px] sm:text-xs shrink-0">
                      김
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 text-xs sm:text-xs truncate">김민준 팀장 (ABC 테크)</p>
                      <p className="text-[10px] sm:text-[11px] text-slate-500">현재 상태: 관심 고객</p>
                    </div>
                  </div>
                </div>

                <div className="p-2 sm:p-2.5 rounded-lg bg-slate-50 border border-slate-200/60 text-slate-700">
                  <p className="text-[10px] sm:text-[11px] text-slate-500 font-semibold mb-0.5">최근 메모</p>
                  <p className="text-xs leading-relaxed break-keep">"보안성 검토 자료 요청 및 견적 확인 필요"</p>
                </div>

                <div className="p-2.5 sm:p-3 rounded-lg bg-highlight/10 border border-highlight/20 text-slate-900 flex items-start gap-2">
                  <Zap className="w-3.5 h-3.5 text-highlight shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] sm:text-[11px] font-bold text-highlight">Next Action</p>
                    <p className="text-xs font-medium text-slate-800 break-keep">맞춤 견적서 발송 후 목요일 오전 확인 연락</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200/60 pt-3.5 sm:pt-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal break-keep flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
              <span>고객이 남긴 맥락을 기억하고 다음 소통을 놓치지 않도록 가이드</span>
            </div>
          </div>

          {/* Feature 2: Funnel Overview */}
          <div className="p-5 sm:p-7 md:p-8 rounded-2xl bg-background border border-slate-200/90 shadow-2xs hover:border-sub/30 hover:shadow-lg hover:shadow-sub/5 transition-all space-y-5 sm:space-y-6 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-sub text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                  <Filter className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-slate-400">02 / 퍼널 단계 분석</span>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 leading-snug break-keep pt-0.5 sm:pt-1">
                  전체 퍼널에서 비즈니스의 방향을 확인합니다
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed break-keep">
                  잠재 고객부터 충성 고객까지 관계의 단계를 살펴보고, 고객이 어디에 머무르는지 파악해 우리가 개선할 지점을 확인합니다.
                </p>
              </div>

              {/* Visual Mockup */}
              <div className="p-3.5 sm:p-4 md:p-5 rounded-xl bg-white border border-slate-200/80 space-y-2.5 sm:space-y-3.5 text-xs shadow-2xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-slate-700">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Users className="w-3.5 h-3.5 text-sub" />
                    <span>고객 퍼널 단계</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-slate-400">단계별 분류 및 관리</span>
                </div>

                <div className="grid grid-cols-4 gap-1 sm:gap-2 text-center">
                  <div className="p-2 sm:p-3 rounded-lg bg-slate-50 border border-slate-200/60">
                    <p className="text-[9px] sm:text-[10px] text-slate-400">1단계</p>
                    <p className="font-bold text-slate-800 text-[11px] sm:text-xs tracking-tight truncate">잠재 고객</p>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-[9px] sm:text-[10px] text-primary font-bold">2단계</p>
                    <p className="font-bold text-primary text-[11px] sm:text-xs tracking-tight truncate">관심 고객</p>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg bg-slate-50 border border-slate-200/60">
                    <p className="text-[9px] sm:text-[10px] text-slate-400">3단계</p>
                    <p className="font-bold text-slate-800 text-[11px] sm:text-xs tracking-tight truncate">활성 고객</p>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg bg-slate-50 border border-slate-200/60">
                    <p className="text-[9px] sm:text-[10px] text-slate-400">4단계</p>
                    <p className="font-bold text-slate-800 text-[11px] sm:text-xs tracking-tight truncate">충성 고객</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200/60 pt-3.5 sm:pt-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal break-keep flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sub shrink-0" />
              <span>고객의 흐름을 통해 우리의 제안과 관계에서 개선할 지점을 확인</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
