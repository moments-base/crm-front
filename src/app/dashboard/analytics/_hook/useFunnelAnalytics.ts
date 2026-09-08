"use client";

import { useMemo } from "react";
import { useCRM } from "@/context/CRMContext";

export function useFunnelAnalytics() {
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
