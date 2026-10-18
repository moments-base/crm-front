"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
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
      await apiCaller.delete(`/api/customer-funnels/${funnelId}?teamId=${team.id}`);
      await onSuccess();
      return true;
    } catch {
      setDeleteError("고객 퍼널을 삭제하지 못했습니다.");
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  return { deleteFunnel, isDeleting, deleteError };
}
