"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { ManageWeeklyPerformanceResponse } from "@/types/mail";

const EMPTY_PERFORMANCE: ManageWeeklyPerformanceResponse = {
  timezone: "Asia/Seoul",
  cohortType: "",
  from: "",
  to: "",
  weeks: [],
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
      const response = await apiCaller.get<ManageWeeklyPerformanceResponse>(
        "/api/manage/weekly-performance",
        { params: { teamId, weeks: 4 } },
      );
      setPerformance({
        timezone: response.timezone || "Asia/Seoul",
        cohortType: response.cohortType || "",
        from: response.from || "",
        to: response.to || "",
        weeks: Array.isArray(response.weeks) ? response.weeks : [],
      });
    } catch {
      setPerformance(EMPTY_PERFORMANCE);
      setError("주간 성과를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsLoading(false);
    }
  }, [teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadPerformance());
  }, [loadPerformance]);

  return { performance, isLoading, error, loadPerformance };
}
