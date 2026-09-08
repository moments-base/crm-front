"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Deal, StageTransition, PipelineStage, Organization } from "@/types/crm";
import { SALES_STAGES } from "@/lib/mockData";
import { fetchCrmBootstrap } from "@/lib/api";
import { calculateFunnelMetrics } from "@/lib/analytics";

export function useFunnelAnalytics() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [transitions, setTransitions] = useState<StageTransition[]>([]);
  const [salesStages, setSalesStages] = useState<PipelineStage[]>(SALES_STAGES);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch initial data directly from Spring Boot Backend
  const refreshFromBackend = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchCrmBootstrap();
      if (data) {
        if (data.salesStages?.length > 0) setSalesStages(data.salesStages);
        if (data.deals) setDeals(data.deals);
        if (data.transitions) setTransitions(data.transitions);
        if (data.organizations) setOrganizations(data.organizations);
      }
    } catch (err) {
      console.info("Backend unreachable in analytics:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshFromBackend();
  }, [refreshFromBackend]);

  const getOrgById = useCallback(
    (id?: string) => organizations.find((o) => o.id === id),
    [organizations]
  );

  // Calculate Funnel Metrics and Bottleneck Diagnosis directly in hook
  const { metrics: funnelMetrics, bottleneck } = useMemo(() => {
    return calculateFunnelMetrics(deals, transitions, salesStages);
  }, [deals, transitions, salesStages]);

  const totalActiveDeals = useMemo(() => {
    return funnelMetrics.reduce((sum, m) => sum + m.count, 0);
  }, [funnelMetrics]);

  return {
    funnelMetrics,
    bottleneck,
    transitions,
    deals,
    organizations,
    salesStages,
    isLoading,
    getOrgById,
    totalActiveDeals,
    refreshFromBackend,
  };
}
