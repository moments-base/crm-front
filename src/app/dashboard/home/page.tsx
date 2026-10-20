"use client";

import { CircleAlert, Sparkles } from "lucide-react";
import DashboardHeader from "../_components/DashboardHeader";
import BusinessInformationSection from "../business/_components/BusinessInformationSection";
import { useDashboard } from "../_context/DashboardContext";
import EmailActivitySummary from "./_components/EmailActivitySummary";
import FunnelSummary from "./_components/FunnelSummary";
import GmailBulkPerformanceRanking from "./_components/GmailBulkPerformanceRanking";
import PendingGmailReplies from "./_components/PendingGmailReplies";
import { useHomeFunnels } from "./_hook/useHomeFunnels";
import { useHomeGmailBulkPerformance } from "./_hook/useHomeGmailBulkPerformance";
import { useHomeGmailPendingReplies } from "./_hook/useHomeGmailPendingReplies";
import { useHomeGmailSummary } from "./_hook/useHomeGmailSummary";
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
  const {
    summary: gmailSummary,
    isLoading: isGmailSummaryLoading,
    hasError: hasGmailSummaryError,
  } = useHomeGmailSummary(team?.id);
  const {
    rankings: gmailBulkPerformanceRankings,
    isLoading: isGmailBulkPerformanceLoading,
    hasError: hasGmailBulkPerformanceError,
  } = useHomeGmailBulkPerformance(team?.id);
  const {
    pendingReplies: gmailPendingReplies,
    isLoading: isGmailPendingRepliesLoading,
    hasError: hasGmailPendingRepliesError,
  } = useHomeGmailPendingReplies(team?.id);
  const isLoading = areFunnelsLoading;
  const hasError = hasFunnelsError;
  const dateLabel = formatDashboardDate();
  return (
    <main className="w-full pb-10">
      <DashboardHeader
        eyebrow={<><Sparkles className="h-3.5 w-3.5" />오늘의 비즈니스 브리핑</>}
        title="오늘의 비즈니스 흐름을 한눈에 확인하세요."
        description={<><span suppressHydrationWarning>{dateLabel}</span> · {team?.name ?? "팀"}의 고객과 퍼널을 정리했어요.</>}
      />

      {hasError && <div role="alert" className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"><CircleAlert className="h-4 w-4" />홈 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>}

      <EmailActivitySummary
        summary={gmailSummary}
        isLoading={isGmailSummaryLoading}
        hasError={hasGmailSummaryError}
      />
      
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <GmailBulkPerformanceRanking
          rankings={gmailBulkPerformanceRankings}
          isLoading={isGmailBulkPerformanceLoading}
          hasError={hasGmailBulkPerformanceError}
        />
        <PendingGmailReplies
          replies={gmailPendingReplies}
          isLoading={isGmailPendingRepliesLoading}
          hasError={hasGmailPendingRepliesError}
        />
      </div>

      <BusinessInformationSection />
    </main>
  );
}
