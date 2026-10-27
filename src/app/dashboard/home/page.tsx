"use client";

import Link from "next/link";
import { CircleAlert, MailPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import DashboardHeader from "../_components/DashboardHeader";
import { useDashboard } from "../_context/DashboardContext";
import GmailBulkPerformanceRanking from "./_components/GmailBulkPerformanceRanking";
import PendingGmailReplies from "./_components/PendingGmailReplies";
import TodayActionSummary from "./_components/TodayActionSummary";
import WeeklyPerformanceOverview from "./_components/WeeklyPerformanceOverview";
import { useHomeFunnels } from "./_hook/useHomeFunnels";
import { useHomeGmailBulkPerformance } from "./_hook/useHomeGmailBulkPerformance";
import { useManageHome } from "./_hook/useManageHome";
import { useWeeklyPerformance } from "../analytics/_hook/useWeeklyPerformance";
import { formatDashboardDate } from "./_lib/dashboardFormatters";

export default function DashboardHomePage() {
  const { team } = useDashboard();
  const {
    activeFunnels,
    isLoading: areFunnelsLoading,
    hasError: hasFunnelsError,
  } = useHomeFunnels(team?.id);
  const {
    home,
    isLoading: isHomeLoading,
    error: homeError,
  } = useManageHome(team?.id);
  const {
    performance,
    isLoading: isPerformanceLoading,
    error: performanceError,
    periodDays,
  } = useWeeklyPerformance(team?.id);
  const {
    rankings,
    isLoading: areRankingsLoading,
    hasError: hasRankingsError,
  } = useHomeGmailBulkPerformance(team?.id);
  const areMetricsLoading = isHomeLoading || areFunnelsLoading;
  const hasError = hasFunnelsError;
  const dateLabel = formatDashboardDate();
  return (
    <main className="w-full pb-12">
      <DashboardHeader
        title="오늘 할 일"
        description={
          <>
            <span suppressHydrationWarning>{dateLabel}</span> ·{" "}
            {team?.name ?? "팀"}에서 지금 확인할 업무를 모았어요.
          </>
        }
        actions={
          <Button asChild>
            <Link href="/dashboard/mail/individual?compose=1">
              <MailPlus /> 새 이메일
            </Link>
          </Button>
        }
      />

      {(hasError || homeError || performanceError) && (
        <Card role="alert" className="mb-5">
          <CardContent className="flex items-center gap-2 px-4 py-3 text-xs text-red-700">
            <CircleAlert className="h-4 w-4 shrink-0" />
            {homeError ||
              performanceError ||
              "홈 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."}
          </CardContent>
        </Card>
      )}

      <TodayActionSummary
        home={home}
        isLoading={areMetricsLoading}
        activeFunnels={activeFunnels}
      />

      <div className="mt-5 grid items-stretch gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.45fr)]">
        <WeeklyPerformanceOverview
          performance={performance}
          isLoading={isPerformanceLoading}
          hasError={Boolean(performanceError)}
          periodDays={periodDays}
        />
        <PendingGmailReplies
          replies={home.pendingReplies}
          isLoading={isHomeLoading}
          hasError={Boolean(homeError)}
        />
      </div>

      <div className="mt-5">
        <GmailBulkPerformanceRanking
          rankings={rankings}
          isLoading={areRankingsLoading}
          hasError={hasRankingsError}
        />
      </div>
    </main>
  );
}
