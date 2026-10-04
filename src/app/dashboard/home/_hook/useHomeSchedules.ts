"use client";

import { useMemo } from "react";
import type { CalenderResponse } from "@/types/calender";
import { getLocalDateKey } from "../_lib/dashboardFormatters";
import { useDashboardResource } from "./useDashboardResource";

export function useHomeSchedules(teamId?: string) {
  const resource = useDashboardResource<CalenderResponse>(
    teamId ? `/api/calenders?teamId=${teamId}` : undefined,
  );
  const todayKey = getLocalDateKey();
  const todaySchedules = useMemo(
    () => resource.items
      .filter((item) => item.basicInfo.time.slice(0, 10) === todayKey)
      .sort((a, b) => a.basicInfo.time.localeCompare(b.basicInfo.time)),
    [resource.items, todayKey],
  );

  return {
    todaySchedules,
    isLoading: resource.isLoading,
    hasError: resource.error,
    reload: resource.load,
  };
}
