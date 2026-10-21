"use client";

import { CircleAlert, Sparkles } from "lucide-react";
import DashboardHeader from "../_components/DashboardHeader";
import { useDashboard } from "../_context/DashboardContext";
import FunnelSummary from "./_components/FunnelSummary";
import GmailBulkPerformanceRanking from "./_components/GmailBulkPerformanceRanking";
import PendingGmailReplies from "./_components/PendingGmailReplies";
import TodayActionSummary from "./_components/TodayActionSummary";
import { useHomeFunnels } from "./_hook/useHomeFunnels";
import { useHomeGmailBulkPerformance } from "./_hook/useHomeGmailBulkPerformance";
import { useManageHome } from "./_hook/useManageHome";
import { formatDashboardDate } from "./_lib/dashboardFormatters";

export default function DashboardHomePage() {
  const { team } = useDashboard();
  const {
    funnelCount,
    activeFunnels,
    stageCounts,
    isLoading: areFunnelsLoading,
    hasError: hasFunnelsError,
  } = useHomeFunnels(team?.id);
  const { home, isLoading: isHomeLoading, error: homeError, loadHome } =
    useManageHome(team?.id);
  const {
    rankings: gmailBulkPerformanceRankings,
    isLoading: isGmailBulkPerformanceLoading,
    hasError: hasGmailBulkPerformanceError,
  } = useHomeGmailBulkPerformance(team?.id);
  const isLoading = areFunnelsLoading;
  const hasError = hasFunnelsError;
  const dateLabel = formatDashboardDate();
  return (
    <main className="w-full pb-10">
      <DashboardHeader
        eyebrow={<><Sparkles className="h-3.5 w-3.5" />오늘의 비즈니스 브리핑</>}
        title="오늘 할 일을 먼저 확인하세요."
        description={<><span suppressHydrationWarning>{dateLabel}</span> · {team?.name ?? "팀"}의 답장과 고객 관계를 정리했어요.</>}
      />

      {(hasError || homeError) && <div role="alert" className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"><CircleAlert className="h-4 w-4" />{homeError || "홈 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."}</div>}

      <TodayActionSummary
        home={home}
        isLoading={isHomeLoading}
        onRefresh={() => void loadHome()}
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <PendingGmailReplies
          replies={home.pendingReplies}
          isLoading={isHomeLoading}
          hasError={Boolean(homeError)}
        />
        <GmailBulkPerformanceRanking
          rankings={gmailBulkPerformanceRankings}
          isLoading={isGmailBulkPerformanceLoading}
          hasError={hasGmailBulkPerformanceError}
        />
      </div>

      <div className="mt-5">
        <FunnelSummary
          funnelCount={funnelCount}
          activeFunnels={activeFunnels}
          stageCounts={stageCounts}
          isLoading={isLoading}
        />
      </div>
    </main>
  );
}
