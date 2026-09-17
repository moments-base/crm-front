"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerListResponse } from "@/types/customer";
import type { SaleResponse } from "@/types/sale";
import { useDashboard } from "../../_context/DashboardContext";

export function useSalesQuery() {
  const { team } = useDashboard();
  const [sales, setSales] = useState<SaleResponse[]>([]);
  const [customers, setCustomers] = useState<CustomerListResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSales = useCallback(async () => {
    if (!team) {
      setSales([]);
      setCustomers([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const [salesResponse, customersResponse] = await Promise.all([
        apiCaller.get<SaleResponse[]>(`/api/sales?teamId=${team.id}`),
        apiCaller.get<CustomerListResponse[]>(`/api/customers?teamId=${team.id}`),
      ]);
      setSales(salesResponse);
      setCustomers(customersResponse);
    } catch {
      setError("영업 기회 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, [team]);

  useEffect(() => {
    queueMicrotask(() => void loadSales());
  }, [loadSales]);

  return { sales, customers, isLoading, error, loadSales };
}
