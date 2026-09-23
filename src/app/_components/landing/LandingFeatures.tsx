"use client";

import { Kanban, Users, Brain, Layers, CheckCircle2, ArrowRight } from "lucide-react";

export function LandingFeatures() {
  return (
    <section id="features" className="py-24 border-t border-primary/10 bg-white relative">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-sub text-xs font-bold uppercase tracking-wider border border-primary/10">
            <Layers className="w-3.5 h-3.5" />
            Core Features
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight break-keep">
            고객을 이해하고 성장시키는 3가지 핵심 도구
          </h2>
          <p className="text-xs sm:text-base text-slate-600 font-normal break-keep">
            복잡하고 무거운 설정 없이, 고객 기억부터 퍼널 이탈 진단까지 직관적인 인터페이스로 제공합니다.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all space-y-5 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-sub uppercase tracking-wider">Memory & Next Action</span>
                <h3 className="text-lg font-bold text-slate-900">
                  지능형 고객 기억 & Next Action
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  고객 기본 정보와 미팅 메모를 입력하면 히스토리를 자동으로 정리하고, 현재 관계 상태와 <strong className="font-semibold text-slate-800">다음에 취해야 할 행동</strong>을 도출하여 엑셀 누락과 실수를 방지합니다.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-primary">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>자동 요약 & 후속 액션 가이드</span>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-sub/30 hover:shadow-lg hover:shadow-sub/5 transition-all space-y-5 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-sub text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-sub uppercase tracking-wider">Customer Lifecycle</span>
                <h3 className="text-lg font-bold text-slate-900">
                  고객 퍼널 & 제품 만족도 진단
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  잠재, 관심, 활성, 충성 고객 4단계로 고객 관계를 분류하고, 단계별 전환율과 <strong className="font-semibold text-slate-800">이탈 지점을 분석하여 우리 제품이 고객의 문제를 제대로 해결하는지</strong> 진단합니다.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-sub">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>4단계 생애주기 & 이탈률 추적</span>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all space-y-5 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-accent text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                <Kanban className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-accent uppercase tracking-wider">Sales Pipeline</span>
                <h3 className="text-lg font-bold text-slate-900">
                  영업 파이프라인 관리
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  리드 발굴, 검토, 제안/협상, 계약 완료 4단계 칸반 보드를 통해 거래 금액, 마감일, 우선순위별로 영업 기회를 관리하고 세일즈 병목을 해소합니다.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-accent">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>직관적인 드래그 앤 드롭 딜 관리</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
