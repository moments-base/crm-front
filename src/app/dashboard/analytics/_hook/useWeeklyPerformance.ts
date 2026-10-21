"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { ManageDailyPerformanceResponse } from "@/types/mail";

const EMPTY_PERFORMANCE: ManageDailyPerformanceResponse = {
  timezone: "Asia/Seoul",
  cohortType: "",
  from: "",
  to: "",
  days: [],
};

export function useWeeklyPerformance(teamId?: string) {
  const [performance, setPerformance] = useState(EMPTY_PERFORMANCE);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPerformance = useCallback(async () => {
    if (!teamId) {
      setPerformance(EMPTY_PERFORMANCE);
      setIsLoading(false);
      setError("");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const response = await apiCaller.get<ManageDailyPerformanceResponse>(
        "/api/manage/daily-performance",
        { params: { teamId, days: 14 } },
      );
      setPerformance({
        timezone: response.timezone || "Asia/Seoul",
        cohortType: response.cohortType || "",
        from: response.from || "",
        to: response.to || "",
        days: Array.isArray(response.days) ? response.days : [],
      });
    } catch {
      setPerformance(EMPTY_PERFORMANCE);
      setError("일별 성과를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsLoading(false);
    }
  }, [teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadPerformance());
  }, [loadPerformance]);

  return { performance, isLoading, error, loadPerformance };
}
