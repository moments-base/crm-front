"use client";

import { useState } from "react";
import { updateCustomerFunnelStatus } from "@/lib/updateCustomerFunnelStatus";
import { useDashboard } from "@/app/dashboard/_context/DashboardContext";

export function useDeleteCustomerFunnel(onSuccess: () => Promise<void>) {
  const { team } = useDashboard();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const deleteFunnel = async (funnelId: string) => {
    if (!team) return false;
    setIsDeleting(true);
    setDeleteError("");

    try {
      await updateCustomerFunnelStatus(funnelId, team.id, "TEMPORARY");
      await onSuccess();
      return true;
    } catch {
      setDeleteError("고객을 퍼널에서 제외하지 못했습니다.");
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  return { deleteFunnel, isDeleting, deleteError };
}
