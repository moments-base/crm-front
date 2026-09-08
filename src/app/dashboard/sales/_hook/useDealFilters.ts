"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Deal, Organization, PipelineStage, FilterCriteria } from "@/types/crm";
import { getDaysSince } from "@/lib/analytics";

export interface UseDealFiltersParams {
  deals: Deal[];
  salesStages: PipelineStage[];
  getOrgById: (id?: string) => Organization | undefined;
}

export function useDealFilters({ deals, salesStages, getOrgById }: UseDealFiltersParams) {
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<FilterCriteria>(() => {
    const urlFilter = searchParams.get("filter");
    if (urlFilter === "stagnant_7d" || urlFilter === "no_next_action") {
      return urlFilter as FilterCriteria;
    }
    return "all";
  });

  // Filtered Deals based on activeFilter & searchQuery
  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const org = getOrgById(deal.organizationId);
      const matchesSearch =
        !searchQuery ||
        deal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        org?.name.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (activeFilter === "all") return true;
      if (activeFilter === "stagnant_7d") {
        return getDaysSince(deal.enteredCurrentStageAt) >= 7;
      }
      if (activeFilter === "no_next_action") {
        return !deal.nextAction || deal.nextAction.trim() === "";
      }
      return true;
    });
  }, [deals, getOrgById, activeFilter, searchQuery]);

  // Pipeline Financial Totals
  const totalPipelineAmount = useMemo(() => {
    return filteredDeals.reduce((sum, d) => sum + (d.expectedAmount || 0), 0);
  }, [filteredDeals]);

  const totalWeightedAmount = useMemo(() => {
    return filteredDeals.reduce((sum, d) => {
      const stage = salesStages.find((s) => s.id === d.stageId);
      const prob = stage?.defaultProbability || 0;
      return sum + (d.expectedAmount || 0) * prob;
    }, 0);
  }, [filteredDeals, salesStages]);

  return {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filteredDeals,
    totalPipelineAmount,
    totalWeightedAmount,
  };
}
