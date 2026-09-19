"use client";

import { Kanban, Users, Contact, Layers } from "lucide-react";

export function LandingFeatures() {
  return (
    <section id="features" className="py-24 border-t border-[#224248]/10 bg-white">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#224248]/5 text-[#325E6A] text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Core Features
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#224248] tracking-tight break-keep">
            B2B 세일즈 관리를 위한 3가지 핵심 기능
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-normal break-keep">
            영업 기회 추적부터 고객 상태 분류, 미팅 메모 기록까지 실제 업무에 필요한 기능만을 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#224248]/30 hover:shadow-lg hover:shadow-[#224248]/5 transition-all space-y-5 group">
            <div className="w-12 h-12 rounded-xl bg-[#224248] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Kanban className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#224248]">
                영업 파이프라인 관리
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                리드 발굴, 검토, 제안 및 협상, 계약 완료 4단계 칸반 보드를 통해 거래 금액, 마감일, 우선순위별로 영업 기회를 관리합니다.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#224248]/30 hover:shadow-lg hover:shadow-[#224248]/5 transition-all space-y-5 group">
            <div className="w-12 h-12 rounded-xl bg-[#325E6A] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#224248]">
                고객 퍼널 관리
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                잠재 고객, 관심 고객, 활성 고객, 충성 고객 4단계로 고객의 관계 단계를 분류하고, 목표 일정과 진행 상태를 추적합니다.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#224248]/30 hover:shadow-lg hover:shadow-[#224248]/5 transition-all space-y-5 group">
            <div className="w-12 h-12 rounded-xl bg-[#44A1A4] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Contact className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#224248]">
                고객 정보 및 메모 관리
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                고객명, 소속, 이메일, 전화번호 등 기본 정보를 등록하고, 미팅 및 상담 내용을 메모로 기록하여 고객별 히스토리를 관리합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
