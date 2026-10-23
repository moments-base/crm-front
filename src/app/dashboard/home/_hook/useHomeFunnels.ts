"use client";

import { useMemo } from "react";
import { customerToFunnel } from "@/lib/customerFunnel";
import type { CustomerListResponse } from "@/types/customer";
import type {
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";
import { DASHBOARD_FUNNEL_STAGES } from "../_constants/funnelStages";
import { useDashboardResource } from "./useDashboardResource";

export function useHomeFunnels(teamId?: string) {
  const resource = useDashboardResource<CustomerListResponse>(
    teamId ? `/api/customers?teamId=${encodeURIComponent(teamId)}` : undefined,
  );
  const funnels = useMemo(
    () =>
      resource.items
        .map(customerToFunnel)
        .filter((funnel): funnel is CustomerFunnelResponse => funnel !== null),
    [resource.items],
  );
  const stageCounts = useMemo(
    () =>
      Object.fromEntries(
        DASHBOARD_FUNNEL_STAGES.map((stage) => [
          stage.id,
          funnels.filter((item) => item.status === stage.id).length,
        ]),
      ) as Record<CustomerFunnelStatus, number>,
    [funnels],
  );
  const activeFunnels = useMemo(
    () =>
      funnels.filter((item) => !["LOYAL", "LOST"].includes(item.status)).length,
    [funnels],
  );
  const recentActiveFunnels = useMemo(
    () =>
      funnels
        .filter((item) => !["LOYAL", "LOST"].includes(item.status))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 4),
    [funnels],
  );
  const conversionRate = funnels.length
    ? Math.round(((stageCounts.LOYAL ?? 0) / funnels.length) * 100)
    : 0;

  return {
    funnelCount: funnels.length,
    activeFunnels,
    conversionRate,
    stageCounts,
    recentActiveFunnels,
    isLoading: resource.isLoading,
    hasError: resource.error,
    reload: resource.load,
  };
}
