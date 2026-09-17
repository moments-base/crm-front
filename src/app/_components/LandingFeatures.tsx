"use client";

import React from "react";
import Link from "next/link";
import { Kanban, Users, LineChart, ChevronRight, Layers, ArrowUpRight } from "lucide-react";

export function LandingFeatures() {
  return (
    <section id="features" className="py-24 border-t border-[#224248]/10 bg-gradient-to-b from-white to-[#F8FAFB]">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#224248]/5 text-[#325E6A] text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3 h-3" />
            Core Features
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#224248] tracking-tight">
            B2B 영업 성공을 위한 3가지 핵심 축
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-normal">
            복잡하고 불필요한 기능은 덜어내고, 실제 매출을 만드는 핵심 프로세스에만 집중했습니다.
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
                4단계 영업 파이프라인
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                신규 리드, 제안, 협상, 첫 구매 4개 단계로 최적화되었습니다. 카드를 드래그하면 필수 정보 입력 모달과 이력이 자동으로 안전하게 기록됩니다.
              </p>
            </div>
            <Link
              href="/dashboard/sales"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#325E6A] hover:text-[#224248] pt-1 group-hover:translate-x-0.5 transition-all"
            >
              <span>영업 칸반 바로가기</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#224248]/30 hover:shadow-lg hover:shadow-[#224248]/5 transition-all space-y-5 group">
            <div className="w-12 h-12 rounded-xl bg-[#325E6A] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#224248]">
                고객 생애주기 자동 연계
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                첫 구매가 성사되면 고객 생애주기 칸반으로 자동 전환됩니다. 이용 중, 반복 고객, 충성 고객으로 단계별 업셀과 리텐션을 원활히 관리하세요.
              </p>
            </div>
            <Link
              href="/dashboard/funnels"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#325E6A] hover:text-[#224248] pt-1 group-hover:translate-x-0.5 transition-all"
            >
              <span>고객 퍼널 확인하기</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Feature 3 */}
          <div id="analytics" className="p-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#224248]/30 hover:shadow-lg hover:shadow-[#224248]/5 transition-all space-y-5 group">
            <div className="w-12 h-12 rounded-xl bg-[#44A1A4] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <LineChart className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#224248]">
                실시간 퍼널 & 병목 분석
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                어느 단계에서 딜이 정체되고 있는지, 전환율이 급감한 구간은 어디인지 수학적 분석과 위험 신호(후속일정 누락, 체류일수 초과)로 감지합니다.
              </p>
            </div>
            <Link
              href="/dashboard/customers"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#325E6A] hover:text-[#224248] pt-1 group-hover:translate-x-0.5 transition-all"
            >
              <span>고객 목록에서 확인</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
