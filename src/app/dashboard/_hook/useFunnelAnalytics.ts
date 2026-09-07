"use client";

import { useMemo } from "react";
import { useCRM } from "@/context/CRMContext";
import { UseFunnelAnalyticsReturn } from "../_lib/types";

export function useFunnelAnalytics(): UseFunnelAnalyticsReturn {
  const { funnelMetrics, transitions, deals, getOrgById } = useCRM();

  const totalActiveDeals = useMemo(() => {
    return funnelMetrics.reduce((sum, m) => sum + m.count, 0);
  }, [funnelMetrics]);

  return {
    funnelMetrics,
    transitions,
    deals,
    getOrgById,
    totalActiveDeals,
  };
}
