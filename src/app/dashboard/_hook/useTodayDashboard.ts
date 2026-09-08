"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Deal, Organization, Activity, PipelineStage } from "@/types/crm";
import { SALES_STAGES } from "@/lib/mockData";
import { fetchCrmBootstrap } from "@/lib/api";
import { calculateTodayMetrics, calculateFunnelMetrics, getDaysSince } from "@/lib/analytics";
import {
  PriorityDealItem,
  MonthlyChartItem,
} from "../_lib/types";

export function useTodayDashboard() {
  const router = useRouter();

  // 1. Local Domain State (Independent of CRMContext)
  const [deals, setDeals] = useState<Deal[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [salesStages, setSalesStages] = useState<PipelineStage[]>(SALES_STAGES);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);

  // Fetch initial data directly from Spring Boot Backend
  const refreshFromBackend = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchCrmBootstrap();
      if (data) {
        if (data.salesStages?.length > 0) setSalesStages(data.salesStages);
        if (data.deals) setDeals(data.deals);
        if (data.organizations) setOrganizations(data.organizations);
        if (data.activities) setActivities(data.activities);
      }
    } catch (err) {
      console.info("Backend unreachable in today dashboard:", err);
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

  // 2. Calculate Today Metrics & Bottleneck directly in hook
  const todayMetrics = useMemo(() => {
    return calculateTodayMetrics(deals, organizations);
  }, [deals, organizations]);

  const bottleneck = useMemo(() => {
    return calculateFunnelMetrics(deals, [], salesStages).bottleneck;
  }, [deals, salesStages]);

  const [selectedMonth, setSelectedMonth] = useState("Last Month");
  const [activeBarIdx, setActiveBarIdx] = useState<number>(4);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 3;

  const handleCardClick = (
    path: "/dashboard/sales" | "/dashboard/customers",
    filter: "stagnant_7d" | "no_next_action" | "no_contact_30d" | "repurchase_this_month"
  ) => {
    router.push(`${path}?filter=${filter}`);
  };

  // 3. Compute Priority Deals (stagnant >= 7 days or no next action)
  const allPriorityDeals: PriorityDealItem[] = useMemo(() => {
    return deals
      .filter((d) => d.status === "open")
      .map((d) => {
        const dwellDays = getDaysSince(d.enteredCurrentStageAt);
        const isStagnant = dwellDays >= 7;
        const noNextAction = !d.nextAction;
        const org = getOrgById(d.organizationId);
        return { deal: d, org, dwellDays, isStagnant, noNextAction };
      });
  }, [deals, getOrgById]);

  const totalPages = Math.ceil(allPriorityDeals.length / pageSize) || 1;
  const priorityDeals = useMemo(() => {
    return allPriorityDeals.slice(
      (currentPage - 1) * pageSize,
      currentPage * pageSize
    );
  }, [allPriorityDeals, currentPage, pageSize]);

  // 4. Activity Feed (slice latest 4)
  const recentFeed = useMemo(() => activities.slice(0, 4), [activities]);

  // 5. Monthly Trend Chart
  const chartData: MonthlyChartItem[] = [
    { month: "Apr", value: 35, count: 70 },
    { month: "May", value: 50, count: 95 },
    { month: "Jun", value: 65, count: 110 },
    { month: "Jul", value: 55, count: 90 },
    { month: "Aug", value: 92, count: 120, active: true },
    { month: "Sep", value: 45, count: 85 },
    { month: "Oct", value: 55, count: 92 },
    { month: "Nov", value: 60, count: 100 },
  ];

  return {
    todayMetrics,
    bottleneck,
    selectedMonth,
    setSelectedMonth,
    activeBarIdx,
    setActiveBarIdx,
    currentPage,
    setCurrentPage,
    pageSize,
    totalPages,
    allPriorityDeals,
    priorityDeals,
    recentFeed,
    chartData,
    handleCardClick,
    getOrgById,
    selectedDealId,
    setSelectedDealId,
    selectedOrgId,
    setSelectedOrgId,
    setActiveFilter: (filter: string) => {
      // no-op or route if needed
    },
    navigate: (path: string) => router.push(path),
    refreshFromBackend,
    isLoading,
  };
}
