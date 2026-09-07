"use client";

import React from "react";
import { Calendar } from "lucide-react";
import { useTodayDashboard } from "./_hook";
import {
  MetricKpiCards,
  MonthlyPerformanceChart,
  ActivityTimelineFeed,
  PriorityDealsTable,
} from "./_component";

export default function DashboardPage() {
  const {
    todayMetrics,
    bottleneck,
    selectedMonth,
    activeBarIdx,
    setActiveBarIdx,
    currentPage,
    setCurrentPage,
    pageSize,
    totalPages,
    allPriorityDeals,
    priorityDeals,
    recentFeed,
    chartData,
    handleCardClick,
    getOrgById,
    setSelectedDealId,
    setSelectedOrgId,
    setActiveFilter,
    navigate,
  } = useTodayDashboard();

  return (
    <div className="space-y-12 animate-fadeIn pb-16 bg-white">
      {/* 1. Welcome Greeting Row */}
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

      {/* 2. Top Metric KPI Cards */}
      <MetricKpiCards
        todayMetrics={todayMetrics}
        handleCardClick={handleCardClick}
      />

      {/* 3. Middle Row: Overview Bar Chart & Buying History Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <MonthlyPerformanceChart
          chartData={chartData}
          selectedMonth={selectedMonth}
          activeBarIdx={activeBarIdx}
          setActiveBarIdx={setActiveBarIdx}
          bottleneck={bottleneck}
          navigate={navigate}
        />

        <ActivityTimelineFeed
          recentFeed={recentFeed}
          getOrgById={getOrgById}
          setSelectedOrgId={setSelectedOrgId}
          navigate={navigate}
        />
      </div>

      {/* 4. Bottom Row: Priority Deals Table with Pagination */}
      <PriorityDealsTable
        priorityDeals={priorityDeals}
        allPriorityDeals={allPriorityDeals}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        totalPages={totalPages}
        setSelectedDealId={setSelectedDealId}
        setSelectedOrgId={setSelectedOrgId}
        setActiveFilter={setActiveFilter}
        navigate={navigate}
      />
    </div>
  );
}
