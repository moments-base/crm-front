"use client";

import { useState } from "react";
import { updateCustomerFunnelStatus } from "@/lib/updateCustomerFunnelStatus";
import type { CustomerFunnelRequest } from "@/types/funnel";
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
      await updateCustomerFunnelStatus(
        request.customerId,
        team.id,
        request.status,
      );
      await onSuccess();
      return true;
    } catch {
      setCreateError("고객의 퍼널 단계를 설정하지 못했습니다.");
      return false;
    } finally {
      setIsCreating(false);
    }
  };

  return { createFunnel, isCreating, createError };
}
