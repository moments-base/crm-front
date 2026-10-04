"use client";

import { useMemo } from "react";
import type { CustomerFunnelResponse, CustomerFunnelStatus } from "@/types/funnel";
import { DASHBOARD_FUNNEL_STAGES } from "../_constants/funnelStages";
import { useDashboardResource } from "./useDashboardResource";

export function useHomeFunnels(teamId?: string) {
  const resource = useDashboardResource<CustomerFunnelResponse>(
    teamId ? `/api/customer-funnels?teamId=${teamId}` : undefined,
  );
  const stageCounts = useMemo(
    () => Object.fromEntries(
      DASHBOARD_FUNNEL_STAGES.map((stage) => [
        stage.id,
        resource.items.filter((item) => item.status === stage.id).length,
      ]),
    ) as Record<CustomerFunnelStatus, number>,
    [resource.items],
  );
  const activeFunnels = useMemo(
    () => resource.items.filter((item) => !["LOYAL", "LOST"].includes(item.status)).length,
    [resource.items],
  );
  const urgentFunnels = useMemo(
    () => resource.items
      .filter((item) => item.priority === "HIGH" && !["LOYAL", "LOST"].includes(item.status))
      .sort((a, b) => (a.targetDate || "9999").localeCompare(b.targetDate || "9999"))
      .slice(0, 4),
    [resource.items],
  );
  const conversionRate = resource.items.length
    ? Math.round(((stageCounts.LOYAL ?? 0) / resource.items.length) * 100)
    : 0;

  return {
    funnelCount: resource.items.length,
    activeFunnels,
    conversionRate,
    stageCounts,
    urgentFunnels,
    isLoading: resource.isLoading,
    hasError: resource.error,
    reload: resource.load,
  };
}
