"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerFunnelRequest, CustomerFunnelResponse } from "@/types/funnel";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useUpdateCustomerFunnel(onSuccess: () => Promise<void>) {
  const { team } = useDashboard();
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  const updateFunnel = async (funnelId: string, request: CustomerFunnelRequest) => {
    if (!team) return false;
    setIsUpdating(true);
    setUpdateError("");

    try {
      await apiCaller.put<CustomerFunnelResponse, CustomerFunnelRequest>(
        `/api/customer-funnels/${funnelId}?teamId=${team.id}`,
        request
      );
      await onSuccess();
      return true;
    } catch {
      setUpdateError("고객 퍼널을 수정하지 못했습니다.");
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  return { updateFunnel, isUpdating, updateError };
}
