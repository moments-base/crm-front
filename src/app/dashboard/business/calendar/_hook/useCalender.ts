"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerListResponse } from "@/types/customer";
import type { CalenderResponse } from "@/types/calender";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useCalender() {
  const { team } = useDashboard();
  const [calenders, setCalenders] = useState<CalenderResponse[]>([]);
  const [customers, setCustomers] = useState<CustomerListResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCalenders = useCallback(async () => {
    if (!team) {
      setCalenders([]);
      setCustomers([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const [calendersResponse, customersResponse] = await Promise.all([
        apiCaller.get<CalenderResponse[]>(`/api/calenders?teamId=${team.id}`),
        apiCaller.get<CustomerListResponse[]>(`/api/customers?teamId=${team.id}`),
      ]);
      setCalenders(calendersResponse || []);
      setCustomers(customersResponse || []);
    } catch {
      setError("일정 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, [team]);

  useEffect(() => {
    queueMicrotask(() => void loadCalenders());
  }, [loadCalenders]);

  return { calenders, customers, isLoading, error, loadCalenders };
}
