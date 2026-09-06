"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Kanban,
  Users,
  LineChart,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  FileSpreadsheet,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white flex flex-col font-sans">
      {/* 1. Header / Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200/80">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center text-sm font-normal">
              M
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-sm text-neutral-900 tracking-tight">
                NextCRM
              </span>
              <span className="text-[11px] text-neutral-400 font-normal">
                B2B Scaleup MVP
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-xs font-normal text-neutral-500">
            <a href="#pipeline" className="hover:text-neutral-900 transition-colors">
              영업 파이프라인
            </a>
            <a href="#lifecycle" className="hover:text-neutral-900 transition-colors">
              고객 생애주기
            </a>
            <a href="#analytics" className="hover:text-neutral-900 transition-colors">
              병목 분석
            </a>
            <a href="#features" className="hover:text-neutral-900 transition-colors">
              핵심 기능
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-xs"
            >
              <span>대시보드 바로가기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="pt-24 pb-20 px-6 max-w-5xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-xs text-neutral-600">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-normal">대표와 소규모 영업팀을 위한 간결한 B2B CRM</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-neutral-900 leading-[1.2]">
          리드가 충성 고객으로 성장하는<br className="hidden sm:inline" />
          모든 여정을 한눈에.
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-500 font-normal leading-relaxed">
          복잡하고 무거운 CRM은 이제 그만. 4단계 영업 파이프라인과 4단계 고객 생애주기를
          드래그앤드롭으로 관리하고, 전환율과 정체 병목을 자동으로 진단하세요.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all"
          >
            <span>지금 무료로 체험하기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#pipeline"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-normal text-neutral-700 bg-white border border-neutral-200 hover:border-neutral-900 transition-colors"
          >
            파이프라인 구조 살펴보기
          </a>
        </div>

        <div className="pt-4 flex items-center justify-center gap-6 text-xs text-neutral-400 font-normal">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
            설치 없는 즉시 체험
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
            CSV 백업 및 내보내기 지원
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
            순백색 미니멀 인터페이스
          </span>
        </div>
      </section>

      {/* 3. Interactive Visual Product Showcase */}
      <section className="pb-28 px-6 max-w-6xl mx-auto w-full">
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
            <div>
              <div className="text-xs font-normal text-neutral-400">Live Preview</div>
              <div className="text-base font-medium text-neutral-900">NextCRM 실시간 파이프라인 뷰</div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard/sales"
                className="px-3 py-1.5 text-xs font-normal text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors"
              >
                영업 칸반 열기 →
              </Link>
              <Link
                href="/dashboard/customers"
                className="px-3 py-1.5 text-xs font-normal text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors"
              >
                고객 생애주기 열기 →
              </Link>
            </div>
          </div>

          {/* 4-Stage Sales Preview */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-800">1. 영업 파이프라인 (Sales Funnel)</span>
              <span className="text-[11px] text-neutral-400 font-normal">신규 기회 발굴부터 첫 구매까지</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { stage: "신규 리드", deals: "3건", amount: "4,800만원", desc: "인바운드 및 추천 유입" },
                { stage: "제안", deals: "3건", amount: "6,400만원", desc: "제안서 발송 및 견적 조율" },
                { stage: "협상", deals: "1건", amount: "4,500만원", desc: "최종 SLA 및 단가 협의" },
                { stage: "첫 구매 (Won)", deals: "1건", amount: "1,800만원", desc: "계약 체결 및 고객 전환" },
              ].map((col, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-neutral-200 space-y-2 hover:border-neutral-400 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-neutral-900">{col.stage}</span>
                    <span className="text-[11px] text-neutral-400">{col.deals}</span>
                  </div>
                  <div className="text-sm font-medium text-neutral-900">{col.amount}</div>
                  <div className="text-[11px] text-neutral-400 font-normal">{col.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Stage Customer Lifecycle Preview */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-800">2. 고객 생애주기 (Customer Lifecycle)</span>
              <span className="text-[11px] text-neutral-400 font-normal">첫 구매 고객의 리텐션 및 충성도 확장</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { stage: "신규 고객", count: "1개사", revenue: "1,800만원", desc: "온보딩 및 초기 셋업 지원" },
                { stage: "이용 중", count: "3개사", revenue: "5,500만원", desc: "계약 사용 및 갱신 모니터링" },
                { stage: "반복 고객", count: "1개사", revenue: "4,200만원", desc: "추가 도입 및 재계약 완료" },
                { stage: "충성 고객", count: "1개사", revenue: "8,500만원", desc: "연간 LTV 극대화 VIP" },
              ].map((col, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-neutral-200 space-y-2 hover:border-neutral-400 transition-colors"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-neutral-900">{col.stage}</span>
                    <span className="text-[11px] text-neutral-400">{col.count}</span>
                  </div>
                  <div className="text-sm font-medium text-neutral-900">{col.revenue}</div>
                  <div className="text-[11px] text-neutral-400 font-normal">{col.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Features Section */}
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
            <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-4 hover:border-neutral-900 transition-colors">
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

      {/* 5. Metrics & Social Proof */}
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

      {/* 6. Call to Action Banner */}
      <section className="py-24 px-6 border-t border-neutral-100 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900 tracking-tight">
            지금 바로 당신의 영업 파이프라인을 체계화하세요.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-normal max-w-xl mx-auto">
            카드 이동, 고객 전환, 병목 진단까지 복잡한 설정 없이 브라우저에서 즉시 시작할 수 있습니다.
          </p>
          <div className="pt-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all"
            >
              <span>NextCRM 대시보드 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="mt-auto border-t border-neutral-100 py-10 px-6 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-normal text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="font-medium text-neutral-900">NextCRM</span>
            <span>·</span>
            <span>B2B 세일즈 & 고객 생애주기 관리 시스템</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="hover:text-neutral-900 transition-colors">
              대시보드
            </Link>
            <Link href="/dashboard/sales" className="hover:text-neutral-900 transition-colors">
              영업 퍼널
            </Link>
            <Link href="/dashboard/customers" className="hover:text-neutral-900 transition-colors">
              고객 생애주기
            </Link>
            <Link href="/dashboard/analytics" className="hover:text-neutral-900 transition-colors">
              퍼널 분석
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
