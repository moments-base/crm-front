"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import { useDashboard } from "../../_context/DashboardContext";

export function useDeleteSale(onSuccess: () => Promise<void>) {
  const { team } = useDashboard();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const deleteSale = async (saleId: string) => {
    if (!team) return false;
    setIsDeleting(true);
    setDeleteError("");

    try {
      await apiCaller.delete(`/api/sales/${saleId}?teamId=${team.id}`);
      await onSuccess();
      return true;
    } catch {
      setDeleteError("영업 기회를 삭제하지 못했습니다.");
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  return { deleteSale, isDeleting, deleteError };
}
