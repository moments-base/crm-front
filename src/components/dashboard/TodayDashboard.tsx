"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCRM } from "@/context/CRMContext";
import {
  Clock,
  CalendarClock,
  AlertTriangle,
  Coins,
  ChevronDown,
  Filter,
  Calendar,
  CheckCircle2,
  User,
  FileText,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { formatCurrencyKR, getDaysSince } from "@/lib/analytics";

export function TodayDashboard() {
  const router = useRouter();
  const {
    todayMetrics,
    setActiveFilter,
    deals,
    activities,
    setSelectedDealId,
    setSelectedOrgId,
    bottleneck,
    getOrgById,
  } = useCRM();

  const [selectedMonth, setSelectedMonth] = useState("Last Month");
  const [activeBarIdx, setActiveBarIdx] = useState<number>(4);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 3;

  const handleCardClick = (
    path: "/dashboard/sales" | "/dashboard/customers",
    filter: "stagnant_7d" | "no_next_action" | "no_contact_30d" | "repurchase_this_month"
  ) => {
    setActiveFilter(filter);
    router.push(path);
  };

  const allPriorityDeals = deals
    .filter((d) => d.status === "open")
    .map((d) => {
      const dwellDays = getDaysSince(d.enteredCurrentStageAt);
      const isStagnant = dwellDays >= 7;
      const noNextAction = !d.nextAction;
      const org = getOrgById(d.organizationId);
      return { deal: d, org, dwellDays, isStagnant, noNextAction };
    });

  const totalPages = Math.ceil(allPriorityDeals.length / pageSize) || 1;
  const priorityDeals = allPriorityDeals.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const recentFeed = activities.slice(0, 4);

  const chartData = [
    { month: "Apr", value: 35, count: 70 },
    { month: "May", value: 50, count: 95 },
    { month: "Jun", value: 65, count: 110 },
    { month: "Jul", value: 55, count: 90 },
    { month: "Aug", value: 92, count: 120, active: true },
    { month: "Sep", value: 45, count: 85 },
    { month: "Oct", value: 55, count: 92 },
    { month: "Nov", value: 60, count: 100 },
  ];

  return (
    <div className="space-y-12 animate-fadeIn pb-16 bg-white">
      {/* 1. Welcome Greeting Row with Minimalist Typography */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-medium text-neutral-900 tracking-tight flex items-center gap-2.5">
            <span>Welcome, 김민우 대표님</span>
            <span className="text-xl">👋</span>
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 font-normal">
            신규 리드 관리, 단계별 전환율, 정체 고객과 재구매 현황을 한곳에서 파악하세요.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="p-2 rounded-xl bg-white border border-neutral-200 text-neutral-400">
            <Calendar className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* 2. Top Metric KPI Cards - Clean, Minimalist, White Background */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: 7일 이상 정체된 리드 */}
        <div
          onClick={() => handleCardClick("/dashboard/sales", "stagnant_7d")}
          className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-normal text-neutral-400">
              7일 이상 정체된 리드
            </span>
            <Clock className="w-3.5 h-3.5 text-neutral-400" />
          </div>

          <div className="text-2xl font-medium text-neutral-900 tracking-tight">
            {todayMetrics.stagnantLeadsCount}
            <span className="text-xs font-normal text-neutral-400 ml-1">개</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1 text-xs font-normal text-neutral-500">
              <span className="text-rose-600 font-normal">+21%</span>
              <span className="text-neutral-400">vs 지난달</span>
            </div>

            <svg className="w-16 h-5 stroke-neutral-400 fill-none" viewBox="0 0 60 20">
              <path
                d="M 2 15 Q 15 18, 25 10 T 45 12 T 58 4"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Card 2: 후속 일정이 없는 딜 */}
        <div
          onClick={() => handleCardClick("/dashboard/sales", "no_next_action")}
          className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-normal text-neutral-400">
              후속 일정이 없는 딜
            </span>
            <AlertTriangle className="w-3.5 h-3.5 text-neutral-400" />
          </div>

          <div className="text-2xl font-medium text-neutral-900 tracking-tight">
            {todayMetrics.noNextActionDealsCount}
            <span className="text-xs font-normal text-neutral-400 ml-1">개</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1 text-xs font-normal text-neutral-500">
              <span className="text-rose-600 font-normal">-12%</span>
              <span className="text-neutral-400">vs 지난달</span>
            </div>

            <svg className="w-16 h-5 stroke-neutral-400 fill-none" viewBox="0 0 60 20">
              <path
                d="M 2 6 Q 15 14, 25 8 T 45 15 T 58 12"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Card 3: 이번 달 재구매 예정 */}
        <div
          onClick={() => handleCardClick("/dashboard/customers", "repurchase_this_month")}
          className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-normal text-neutral-400">
              이번 달 재구매 예정
            </span>
            <CalendarClock className="w-3.5 h-3.5 text-neutral-400" />
          </div>

          <div className="text-2xl font-medium text-neutral-900 tracking-tight">
            {todayMetrics.repurchaseThisMonthCount}
            <span className="text-xs font-normal text-neutral-400 ml-1">개</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1 text-xs font-normal text-neutral-500">
              <span className="text-emerald-600 font-normal">+18%</span>
              <span className="text-neutral-400">vs 지난달</span>
            </div>

            <svg className="w-16 h-5 stroke-neutral-400 fill-none" viewBox="0 0 60 20">
              <path
                d="M 2 16 Q 15 14, 25 12 T 45 7 T 58 3"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Card 4: 위험 예상 매출 */}
        <div
          onClick={() => handleCardClick("/dashboard/sales", "stagnant_7d")}
          className="group p-6 rounded-2xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-normal text-neutral-400">
              위험 예상 매출
            </span>
            <Coins className="w-3.5 h-3.5 text-neutral-400" />
          </div>

          <div className="text-2xl font-medium text-neutral-900 tracking-tight truncate">
            {formatCurrencyKR(todayMetrics.atRiskRevenue)}
          </div>

          <div className="flex items-center justify-between pt-1 text-xs text-neutral-400 font-normal">
            <span>정체 딜 파이프라인</span>
            <span className="text-rose-600 font-normal text-[11px]">주의</span>
          </div>
        </div>
      </div>

      {/* 3. Middle Row: Overview Bar Chart & Buying History Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Overview Card */}
        <div className="lg:col-span-2 p-8 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-medium text-neutral-900">
                  Overview (월별 파이프라인 유입 & 전환 추이)
                </h3>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-xs text-neutral-400 font-normal">평균 월간 진입:</span>
                  <span className="text-sm font-medium text-neutral-900">
                    1,860만 / 45건
                  </span>
                  <span className="text-xs font-normal text-emerald-600">
                    50.2% ▲
                  </span>
                </div>
              </div>

              <div className="relative">
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-normal text-neutral-600 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors">
                  <span>{selectedMonth}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                </button>
              </div>
            </div>

            {/* Stylized Minimalist Bar Chart */}
            <div className="relative pt-12 pb-4">
              {/* Tooltip on Active Bar */}
              <div
                className="absolute z-10 -top-2 px-3 py-1.5 rounded-xl bg-neutral-900 text-white text-center shadow-lg transform -translate-x-1/2 pointer-events-none"
                style={{ left: "56%" }}
              >
                <div className="text-[10px] font-normal text-neutral-300">
                  8월 (제안 단계)
                </div>
                <div className="text-xs font-normal">120건 / 8,400만원</div>
                <div className="w-2 h-2 bg-neutral-900 rotate-45 mx-auto -mb-1.5 mt-1" />
              </div>

              {/* Bars Row */}
              <div className="flex items-end justify-between h-44 gap-4 px-4">
                {chartData.map((item, idx) => {
                  const isActive = idx === activeBarIdx;
                  return (
                    <div
                      key={item.month}
                      onClick={() => setActiveBarIdx(idx)}
                      className="flex-1 flex flex-col items-center gap-3 group cursor-pointer"
                    >
                      <div className="w-full max-w-[38px] h-36 flex items-end justify-center">
                        <div
                          className={`w-full rounded-t-lg transition-all duration-200 ${
                            isActive
                              ? "bg-neutral-900"
                              : "bg-white border border-neutral-200 group-hover:border-neutral-400"
                          }`}
                          style={{
                            height: `${item.value}%`,
                            backgroundImage: !isActive
                              ? "repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(0,0,0,0.03) 3px, rgba(0,0,0,0.03) 6px)"
                              : undefined,
                          }}
                        />
                      </div>
                      <span
                        className={`text-xs ${
                          isActive ? "text-neutral-900 font-medium" : "text-neutral-400 font-normal"
                        }`}
                      >
                        {item.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Bottleneck Message Note */}
          {bottleneck && (
            <div className="p-4 rounded-xl bg-white border border-neutral-200 flex items-center justify-between text-xs text-neutral-700">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                <span className="font-normal text-neutral-600">
                  <span className="font-medium text-neutral-900">{bottleneck.stageName} 단계 병목:</span> 체류 평균 {bottleneck.avgDwellDays}일, 영향 예상 매출 {formatCurrencyKR(bottleneck.impactedRevenue)}
                </span>
              </div>
              <button
                onClick={() => router.push("/dashboard/analytics")}
                className="font-normal text-neutral-900 underline hover:text-neutral-600 ml-2"
              >
                분석 리포트 &gt;
              </button>
            </div>
          )}
        </div>

        {/* Right: Buying History / Recent Activities */}
        <div className="p-8 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-medium text-neutral-900">
                Buying & Deal History
              </h3>
              <span className="text-xs text-neutral-400 font-normal">최근 업데이트</span>
            </div>

            <div className="space-y-3">
              {recentFeed.map((act) => {
                const org = getOrgById(act.organizationId);
                const isContract = act.type === "contract";
                const isMeeting = act.type === "meeting";

                return (
                  <div
                    key={act.id}
                    onClick={() => {
                      if (org) setSelectedOrgId(org.id);
                    }}
                    className="p-3.5 rounded-xl bg-white border border-neutral-200 hover:border-neutral-900 transition-colors cursor-pointer flex items-center gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200 flex items-center justify-center shrink-0 text-neutral-500">
                      {isContract ? (
                        <CheckCircle2 className="w-4 h-4 text-neutral-900" />
                      ) : isMeeting ? (
                        <User className="w-4 h-4 text-neutral-600" />
                      ) : (
                        <FileText className="w-4 h-4 text-neutral-600" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-normal text-neutral-900 truncate">
                          {org?.name || act.subject}
                        </span>
                        <span className="text-[11px] text-neutral-400 font-normal">
                          {isContract ? "첫 구매" : "진행 중"}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-xs truncate mt-0.5 font-normal">
                        {act.subject}
                      </p>
                      <div className="text-[11px] text-neutral-400 mt-1 flex justify-between font-normal">
                        <span>{act.createdBy}</span>
                        <span>
                          {new Date(act.occurredAt).toLocaleDateString("ko-KR", {
                            month: "numeric",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => router.push("/dashboard/sales")}
            className="w-full py-2.5 text-xs font-normal text-neutral-900 bg-white border border-neutral-200 hover:border-neutral-900 rounded-xl transition-colors text-center"
          >
            전체 영업 칸반 확인하기
          </button>
        </div>
      </div>

      {/* 4. Bottom Row: Upcoming Actions & Deals Table */}
      <div className="p-8 rounded-2xl bg-white border border-neutral-200 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-medium text-neutral-900">
              Upcoming Actions & Deals (우선 조치 영업 딜)
            </h3>
            <p className="text-xs text-neutral-400 mt-1 font-normal">
              후속 일정이 도래했거나 정체 기간이 길어 즉각적인 터치가 필요한 딜 목록입니다.
            </p>
          </div>

          <button
            onClick={() => {
              setActiveFilter("all");
              router.push("/dashboard/sales");
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-normal text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:border-neutral-900 transition-colors self-start sm:self-auto"
          >
            <Filter className="w-3.5 h-3.5 text-neutral-400" />
            <span>칸반에서 전체 보기</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs bg-white">
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-400 font-normal">
                <th className="py-3 px-4 w-10">
                  <input type="checkbox" className="rounded text-neutral-900" />
                </th>
                <th className="py-3 px-4">딜 ID</th>
                <th className="py-3 px-4">고객사 및 딜 이름</th>
                <th className="py-3 px-4">예상 금액</th>
                <th className="py-3 px-4">다음 행동 및 예정일</th>
                <th className="py-3 px-4">진행 상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {priorityDeals.map(({ deal, org, dwellDays, isStagnant, noNextAction }) => (
                <tr
                  key={deal.id}
                  onClick={() => {
                    setSelectedDealId(deal.id);
                    if (org) setSelectedOrgId(org.id);
                  }}
                  className="hover:bg-neutral-50/50 transition-colors cursor-pointer"
                >
                  <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" className="rounded text-neutral-900" />
                  </td>
                  <td className="py-4 px-4 font-mono text-neutral-400 font-normal">
                    #{deal.id.toUpperCase()}
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-normal text-neutral-900">{org?.name || "고객사"}</span>
                    <span className="block text-xs font-normal text-neutral-400 mt-0.5">
                      {deal.name}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-normal text-neutral-900">
                    {formatCurrencyKR(deal.expectedAmount || 0)}
                  </td>
                  <td className="py-4 px-4 text-neutral-600 font-normal">
                    {deal.nextAction ? (
                      <div>
                        <span>{deal.nextAction}</span>
                        <span className="block text-[11px] text-neutral-400 mt-0.5">
                          {deal.nextActionAt
                            ? new Date(deal.nextActionAt).toLocaleDateString("ko-KR")
                            : "일정 미지정"}
                        </span>
                      </div>
                    ) : (
                      <span className="text-neutral-400 font-normal">후속 일정 누락</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    {isStagnant ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-normal border border-neutral-200 text-neutral-600 bg-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span>{dwellDays}일 정체</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-normal border border-neutral-200 text-neutral-600 bg-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
                        <span>정상 진행</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-neutral-100 text-xs text-neutral-500 font-normal">
          <div>
            총 <span className="text-neutral-900 font-medium">{allPriorityDeals.length}</span>개 딜 중{" "}
            <span className="text-neutral-900 font-medium">
              {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, allPriorityDeals.length)}
            </span>
            번째 표시
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-200 transition-colors flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>이전</span>
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-7 h-7 rounded-lg text-xs transition-colors ${
                    currentPage === page
                      ? "bg-neutral-900 text-white font-medium"
                      : "bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-900"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-xl border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 disabled:opacity-30 disabled:hover:border-neutral-200 transition-colors flex items-center gap-1"
            >
              <span>다음</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
