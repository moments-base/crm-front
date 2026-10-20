"use client";

import { useMemo } from "react";
import type { GmailBulkPerformanceResponse } from "@/types/mail";
import { useDashboardResource } from "./useDashboardResource";

export function useHomeGmailBulkPerformance(teamId?: string) {
  const resource = useDashboardResource<GmailBulkPerformanceResponse>(
    teamId
      ? `/api/mail/google/manage/bulk-performance?teamId=${encodeURIComponent(teamId)}`
      : undefined,
  );
  const rankings = useMemo(
    () => [...resource.items].sort((left, right) => left.rank - right.rank),
    [resource.items],
  );

  return {
    rankings,
    isLoading: resource.isLoading,
    hasError: resource.error,
  };
}
