"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerListResponse } from "@/types/customer";
import { useDashboard } from "../../_context/DashboardContext";

type CustomerApiResponse =
  | CustomerListResponse[]
  | { data?: CustomerListResponse[]; content?: CustomerListResponse[] };

function normalizeCustomers(response: CustomerApiResponse): CustomerListResponse[] {
  if (Array.isArray(response)) return response;
  return response.data ?? response.content ?? [];
}

export function useCustomers() {
  const [customers, setCustomers] = useState<CustomerListResponse[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { team, isTeamsLoading } = useDashboard();

  const loadCustomers = useCallback(async () => {
    if (isTeamsLoading) {
      setIsLoading(true);
      return;
    }
    if (!team) {
      setCustomers([]);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);

    try {
      const response = await apiCaller.get<CustomerApiResponse>(`/api/customers?teamId=${team.id}`);
      setCustomers(normalizeCustomers(response));
    } catch {
      setCustomers([]);
    } finally {
      setIsLoading(false);
    }
  }, [team, isTeamsLoading]);

  useEffect(() => {
    if (!isTeamsLoading) {
      queueMicrotask(() => void loadCustomers());
    }
  }, [loadCustomers, isTeamsLoading]);

  const filteredCustomers = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return customers;

    return customers.filter((customer) =>
      [customer.name, customer.affiliation, customer.email, customer.phoneNumber]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(keyword)),
    );
  }, [customers, query]);

  return {
    customers,
    query,
    setQuery,
    filteredCustomers,
    isLoading: isLoading || isTeamsLoading,
    loadCustomers,
    team,
    isTeamsLoading,
  };
}
