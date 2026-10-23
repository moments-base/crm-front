"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerListResponse } from "@/types/customer";
import { useDashboard } from "../../_context/DashboardContext";

export function useCustomers() {
  const [customers, setCustomers] = useState<CustomerListResponse[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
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
    setError("");

    try {
      const response = await apiCaller.get<CustomerListResponse[]>(
        `/api/customers?teamId=${encodeURIComponent(team.id)}`,
      );
      setCustomers(response);
    } catch {
      setCustomers([]);
      setError("고객 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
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
      [
        customer.name,
        customer.affiliation,
        customer.email,
        customer.phoneNumber,
      ]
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
    error,
  };
}
