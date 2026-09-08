"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Organization, FilterCriteria } from "@/types/crm";
import { getDaysSince, getDaysUntil } from "@/lib/analytics";

export interface UseCustomerFiltersParams {
  organizations: Organization[];
}

export function useCustomerFilters({ organizations }: UseCustomerFiltersParams) {
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<FilterCriteria>(() => {
    const urlFilter = searchParams.get("filter");
    if (urlFilter === "no_contact_30d" || urlFilter === "repurchase_this_month") {
      return urlFilter as FilterCriteria;
    }
    return "all";
  });

  // Filtered Customers based on activeFilter & searchQuery
  const filteredCustomers = useMemo(() => {
    const customers = organizations.filter((o) => o.lifecycleStage === "customer");
    return customers.filter((org) => {
      const matchesSearch =
        !searchQuery || org.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;

      if (activeFilter === "all") return true;
      if (activeFilter === "no_contact_30d") {
        const last = org.lastOutboundAt || org.lastInboundAt || org.lastMeetingAt;
        return !last || getDaysSince(last) >= 30;
      }
      if (activeFilter === "repurchase_this_month") {
        if (!org.renewalExpectedAt) return false;
        const diffDays = getDaysUntil(org.renewalExpectedAt);
        return diffDays >= -5 && diffDays <= 35;
      }
      return true;
    });
  }, [organizations, activeFilter, searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filteredCustomers,
  };
}
