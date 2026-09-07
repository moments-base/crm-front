"use client";

import React from "react";
import Link from "next/link";
import { Kanban, Users, LineChart, ChevronRight } from "lucide-react";

export function LandingFeatures() {
  return (
    <section id="features" className="py-20 border-t border-neutral-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900 tracking-tight">
            B2B 영업 성공을 위한 3가지 핵심 축
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-normal">
            복잡한 기능은 덜어내고, 매출을 만드는 핵심 흐름에만 집중했습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-4 hover:border-neutral-900 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-900">
              <Kanban className="w-5 h-5" />
            </div>
            <h3 className="text-base font-medium text-neutral-900">
              4단계 영업 파이프라인
            </h3>
            <p className="text-xs text-neutral-500 font-normal leading-relaxed">
              신규 리드, 제안, 협상, 첫 구매 4개 단계로 최적화되었습니다. 카드를 드래그하면 필수 정보 입력 모달과 이력이 자동으로 남습니다.
            </p>
            <Link
              href="/dashboard/sales"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-900 hover:underline pt-2 font-normal"
            >
              <span>영업 칸반 바로가기</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-4 hover:border-neutral-900 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-900">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-medium text-neutral-900">
              고객 생애주기 자동 연계
            </h3>
            <p className="text-xs text-neutral-500 font-normal leading-relaxed">
              첫 구매가 성사되면 고객 생애주기 칸반으로 자동 전환됩니다. 이용 중, 반복 고객, 충성 고객으로 단계별 업셀과 리텐션을 관리하세요.
            </p>
            <Link
              href="/dashboard/customers"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-900 hover:underline pt-2 font-normal"
            >
              <span>고객 생애주기 확인하기</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Feature 3 */}
          <div id="analytics" className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-4 hover:border-neutral-900 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-900">
              <LineChart className="w-5 h-5" />
            </div>
            <h3 className="text-base font-medium text-neutral-900">
              실시간 퍼널 & 병목 분석
            </h3>
            <p className="text-xs text-neutral-500 font-normal leading-relaxed">
              어느 단계에서 딜이 정체되고 있는지, 전환율이 급감한 구간은 어디인지 수학적 분석과 위험 신호(후속일정 누락, 체류일수 초과)로 감지합니다.
            </p>
            <Link
              href="/dashboard/analytics"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-900 hover:underline pt-2 font-normal"
            >
              <span>병목 분석 리포트 보기</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
