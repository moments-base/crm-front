"use client";

import { useMemo } from "react";
import type { CustomerListResponse } from "@/types/customer";
import { useDashboardResource } from "./useDashboardResource";

export function useHomeCustomers(teamId?: string) {
  const resource = useDashboardResource<CustomerListResponse>(
    teamId ? `/api/customers?teamId=${teamId}` : undefined,
  );
  const recentCustomers = useMemo(
    () =>
      [...resource.items]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
    [resource.items],
  );

  return {
    customerCount: resource.items.length,
    recentCustomers,
    isLoading: resource.isLoading,
    hasError: resource.error,
    reload: resource.load,
  };
}
