"use client";

import { useState } from "react";
import { updateCustomerFunnelStatus } from "@/lib/updateCustomerFunnelStatus";
import type { CustomerFunnelRequest } from "@/types/funnel";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useUpdateCustomerFunnel(onSuccess: () => Promise<void>) {
  const { team } = useDashboard();
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  const updateFunnel = async (
    _funnelId: string,
    request: CustomerFunnelRequest,
  ) => {
    if (!team) return false;
    setIsUpdating(true);
    setUpdateError("");

    try {
      await updateCustomerFunnelStatus(
        request.customerId,
        team.id,
        request.status,
      );
      await onSuccess();
      return true;
    } catch {
      setUpdateError("고객 퍼널 단계를 수정하지 못했습니다.");
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  return { updateFunnel, isUpdating, error: updateError };
}
