"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerListResponse } from "@/types/customer";
import type { CustomerFunnelResponse } from "@/types/funnel";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useCustomerFunnel() {
  const { team } = useDashboard();
  const [funnels, setFunnels] = useState<CustomerFunnelResponse[]>([]);
  const [customers, setCustomers] = useState<CustomerListResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadFunnels = useCallback(async () => {
    if (!team) {
      setFunnels([]);
      setCustomers([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const [funnelsResponse, customersResponse] = await Promise.all([
        apiCaller.get<CustomerFunnelResponse[]>(`/api/customer-funnels?teamId=${team.id}`),
        apiCaller.get<CustomerListResponse[]>(`/api/customers?teamId=${team.id}`),
      ]);
      setFunnels(funnelsResponse || []);
      setCustomers(customersResponse || []);
    } catch {
      setError("고객 퍼널 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, [team]);

  useEffect(() => {
    queueMicrotask(() => void loadFunnels());
  }, [loadFunnels]);

  return { funnels, customers, isLoading, error, loadFunnels };
}
