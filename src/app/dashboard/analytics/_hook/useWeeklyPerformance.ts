"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { ManageDailyPerformanceResponse } from "@/types/mail";

const MOBILE_QUERY = "(max-width: 767px)";
const MOBILE_PERIOD_DAYS = 7;
const DESKTOP_PERIOD_DAYS = 14;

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
  const [periodDays, setPeriodDays] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches
      ? MOBILE_PERIOD_DAYS
      : DESKTOP_PERIOD_DAYS,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const updatePeriodDays = () => {
      setPeriodDays(
        mediaQuery.matches ? MOBILE_PERIOD_DAYS : DESKTOP_PERIOD_DAYS,
      );
    };

    updatePeriodDays();
    mediaQuery.addEventListener("change", updatePeriodDays);

    return () => mediaQuery.removeEventListener("change", updatePeriodDays);
  }, []);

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
        { params: { teamId, days: periodDays } },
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
  }, [periodDays, teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadPerformance());
  }, [loadPerformance]);

  return { performance, isLoading, error, loadPerformance, periodDays };
}
