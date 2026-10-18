"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerFunnelRequest, CustomerFunnelResponse } from "@/types/funnel";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useCreateCustomerFunnel(onSuccess: () => Promise<void>) {
  const { team } = useDashboard();
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const createFunnel = async (request: CustomerFunnelRequest) => {
    if (!team) return false;
    setIsCreating(true);
    setCreateError("");

    try {
      await apiCaller.post<CustomerFunnelResponse, CustomerFunnelRequest>(
        `/api/customer-funnels?teamId=${team.id}`,
        request
      );
      await onSuccess();
      return true;
    } catch {
      setCreateError("고객 퍼널을 등록하지 못했습니다.");
      return false;
    } finally {
      setIsCreating(false);
    }
  };

  return { createFunnel, isCreating, createError };
}
