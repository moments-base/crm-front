"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCRM } from "@/context/CRMContext";
import { getDaysSince } from "@/lib/analytics";
import {
  UseTodayDashboardReturn,
  PriorityDealItem,
  MonthlyChartItem,
} from "../_lib/types";

export function useTodayDashboard(): UseTodayDashboardReturn {
  const router = useRouter();
  const {
    todayMetrics,
    setActiveFilter,
    deals,
    activities,
    setSelectedDealId,
    setSelectedOrgId,
    bottleneck,
    getOrgById,
  } = useCRM();

  const [selectedMonth, setSelectedMonth] = useState("Last Month");
  const [activeBarIdx, setActiveBarIdx] = useState<number>(4);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 3;

  const handleCardClick = (
    path: "/dashboard/sales" | "/dashboard/customers",
    filter: "stagnant_7d" | "no_next_action" | "no_contact_30d" | "repurchase_this_month"
  ) => {
    setActiveFilter(filter);
    router.push(path);
  };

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

  const recentFeed = useMemo(() => activities.slice(0, 4), [activities]);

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
    setSelectedDealId,
    setSelectedOrgId,
    setActiveFilter,
    navigate: (path: string) => router.push(path),
  };
}
