"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Filter, Kanban, Sparkles } from "lucide-react";

const SALES_STAGES = [
  {
    step: 1,
    color: "#224248",
    stage: "신규 리드",
    deals: "3건",
    amount: "4,800만원",
    desc: "인바운드 및 추천 유입",
    sample: { title: "클라우드 보안 도입", company: "(주)알파테크", priority: "보통", priorityColor: "bg-slate-100 text-slate-700" }
  },
  {
    step: 2,
    color: "#325E6A",
    stage: "제안",
    deals: "3건",
    amount: "6,400만원",
    desc: "제안서 발송 및 견적 조율",
    sample: { title: "전사 ERP 연동 계약", company: "베타소프트", priority: "보통", priorityColor: "bg-[#44A1A4]/15 text-[#224248]" }
  },
  {
    step: 3,
    color: "#44A1A4",
    stage: "협상",
    deals: "1건",
    amount: "4,500만원",
    desc: "최종 SLA 및 단가 협의",
    sample: { title: "연간 라이선스 협상", company: "감마홀딩스", priority: "긴급", priorityColor: "bg-[#FF9A00]/15 text-[#b45309]" }
  },
  {
    step: 4,
    color: "#FF9A00",
    stage: "첫 구매 (Won)",
    deals: "1건",
    amount: "1,800만원",
    desc: "계약 체결 및 고객 전환",
    sample: { title: "파일럿 계약 완료", company: "델타커머스", priority: "완료", priorityColor: "bg-[#224248] text-white" }
  },
];

const LIFECYCLE_STAGES = [
  {
    step: 1,
    color: "#224248",
    stage: "신규 고객",
    count: "2개사",
    revenue: "2,400만원",
    desc: "온보딩 및 초기 셋업 지원",
    sample: { name: "김태진 대표", company: "(주)넥스트랩", note: "초기 킥오프 완료" }
  },
  {
    step: 2,
    color: "#325E6A",
    stage: "이용 중",
    count: "4개사",
    revenue: "6,800만원",
    desc: "계약 사용 및 갱신 모니터링",
    sample: { name: "이수민 이사", company: "하이퍼데이터", note: "기능 추가 문의" }
  },
  {
    step: 3,
    color: "#44A1A4",
    stage: "반복 고객",
    count: "3개사",
    revenue: "8,200만원",
    desc: "추가 라이선스 및 재계약",
    sample: { name: "박준호 팀장", company: "유니온솔루션", note: "3분기 라이선스 확장" }
  },
  {
    step: 4,
    color: "#FF9A00",
    stage: "충성 고객",
    count: "2개사",
    revenue: "1억 2,000만원",
    desc: "연간 LTV 극대화 VIP",
    sample: { name: "최원석 본부장", company: "글로벌네트웍스", note: "연간 VIP 전담 케어" }
  },
];

export function LandingShowcase() {
  const [activeTab, setActiveTab] = useState<"sales" | "customer">("sales");

  return (
    <section id="pipeline" className="pb-28 px-6 max-w-6xl mx-auto w-full">
      <div className="p-6 sm:p-9 rounded-3xl bg-white border border-[#224248]/15 shadow-xl shadow-[#224248]/5 space-y-7">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#325E6A]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9A00]" />
              <span>Interactive Live Preview</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#224248] tracking-tight">
              momentsBase 실시간 파이프라인 & 퍼널
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
              <button
                type="button"
                onClick={() => setActiveTab("sales")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === "sales"
                    ? "bg-[#224248] text-white shadow-2xs"
                    : "text-slate-600 hover:text-[#224248]"
                }`}
              >
                <Kanban className="w-3.5 h-3.5" />
                <span>영업 기회 칸반</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("customer")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === "customer"
                    ? "bg-[#224248] text-white shadow-2xs"
                    : "text-slate-600 hover:text-[#224248]"
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>고객 퍼널</span>
              </button>
            </div>

            <Link
              href="/dashboard/sales"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#224248] bg-[#224248]/5 border border-[#224248]/15 rounded-xl hover:bg-[#224248]/10 transition-colors"
            >
              <span>전체 대시보드</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Dynamic Board Preview */}
        {activeTab === "sales" ? (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#224248]">
                1. 4단계 세일즈 파이프라인 (Sales Funnel)
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                드래그앤드롭으로 계약 성사까지 단계 이동
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {SALES_STAGES.map((col) => (
                <div
                  key={col.step}
                  className="rounded-2xl bg-[#F8FAFB] border border-slate-200/80 p-4 space-y-3.5 hover:border-[#224248]/30 transition-all hover:shadow-sm"
                >
                  {/* Lane Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: col.color }}
                      />
                      <span className="text-xs font-extrabold text-[#224248]">
                        {col.stage}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 shadow-2xs">
                      {col.deals}
                    </span>
                  </div>

                  <div className="text-sm font-black text-[#224248]">
                    {col.amount}
                  </div>

                  {/* Sample Card */}
                  <div className="bg-white rounded-xl p-3 border border-slate-200/90 shadow-2xs space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#224248] truncate">
                        {col.sample.title}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${col.sample.priorityColor}`}
                      >
                        {col.sample.priority}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {col.sample.company}
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 font-normal leading-snug">
                    {col.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#224248]">
                2. 4단계 고객 생애주기 퍼널 (Customer Lifecycle)
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                첫 구매 고객의 리텐션 및 충성도 확장
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {LIFECYCLE_STAGES.map((col) => (
                <div
                  key={col.step}
                  className="rounded-2xl bg-[#F8FAFB] border border-slate-200/80 p-4 space-y-3.5 hover:border-[#224248]/30 transition-all hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: col.color }}
                      />
                      <span className="text-xs font-extrabold text-[#224248]">
                        {col.stage}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 shadow-2xs">
                      {col.count}
                    </span>
                  </div>

                  <div className="text-sm font-black text-[#224248]">
                    {col.revenue}
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-slate-200/90 shadow-2xs space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#224248]">
                        {col.sample.name}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {col.sample.company}
                      </span>
                    </div>
                    <div className="text-[10px] text-[#325E6A] font-semibold bg-[#224248]/5 px-2 py-1 rounded">
                      {col.sample.note}
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 font-normal leading-snug">
                    {col.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
