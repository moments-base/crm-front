"use client";

import { CircleAlert, Sparkles } from "lucide-react";
import DashboardHeader from "../_components/DashboardHeader";
import { useDashboard } from "../_context/DashboardContext";
import DashboardMetrics from "./_components/DashboardMetrics";
import FunnelSummary from "./_components/FunnelSummary";
import PriorityCustomers from "./_components/PriorityCustomers";
import RecentCustomers from "./_components/RecentCustomers";
import TodaySchedules from "./_components/TodaySchedules";
import { useHomeCustomers } from "./_hook/useHomeCustomers";
import { useHomeFunnels } from "./_hook/useHomeFunnels";
import { useHomeSchedules } from "./_hook/useHomeSchedules";
import { formatDashboardDate } from "./_lib/dashboardFormatters";

export default function DashboardHomePage() {
  const { team } = useDashboard();
  const {
    customerCount,
    recentCustomers,
    isLoading: areCustomersLoading,
    hasError: hasCustomersError,
  } = useHomeCustomers(team?.id);
  const {
    funnelCount,
    activeFunnels,
    conversionRate,
    stageCounts,
    urgentFunnels,
    isLoading: areFunnelsLoading,
    hasError: hasFunnelsError,
  } = useHomeFunnels(team?.id);
  const {
    todaySchedules,
    isLoading: areSchedulesLoading,
    hasError: hasSchedulesError,
  } = useHomeSchedules(team?.id);

  const isLoading = areCustomersLoading || areFunnelsLoading || areSchedulesLoading;
  const hasError = hasCustomersError || hasFunnelsError || hasSchedulesError;
  const dateLabel = formatDashboardDate();
  return (
    <main className="w-full pb-10">
      <DashboardHeader
        eyebrow={<><Sparkles className="h-3.5 w-3.5" />오늘의 비즈니스 브리핑</>}
        title="오늘의 비즈니스 흐름을 한눈에 확인하세요."
        description={<><span suppressHydrationWarning>{dateLabel}</span> · {team?.name ?? "팀"}의 고객, 퍼널, 일정을 정리했어요.</>}
      />

      {hasError && <div role="alert" className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"><CircleAlert className="h-4 w-4" />홈 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>}

      <DashboardMetrics
        customerCount={customerCount}
        activeFunnels={activeFunnels}
        conversionRate={conversionRate}
        scheduleCount={todaySchedules.length}
        isLoading={isLoading}
      />

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <TodaySchedules schedules={todaySchedules} isLoading={isLoading} />
        <FunnelSummary
          funnelCount={funnelCount}
          activeFunnels={activeFunnels}
          stageCounts={stageCounts}
          isLoading={isLoading}
        />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <PriorityCustomers funnels={urgentFunnels} />
        <RecentCustomers customers={recentCustomers} />
      </div>
    </main>
  );
}
