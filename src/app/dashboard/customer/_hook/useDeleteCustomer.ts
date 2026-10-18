"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import { useDashboard } from "../../_context/DashboardContext";

export function useDeleteCustomer(customerId: string) {
  const { team } = useDashboard();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const deleteCustomer = async () => {
    if (!team) return false;

    setIsDeleting(true);
    setDeleteError("");

    try {
      await apiCaller.delete(
        `/api/customers/${customerId}?teamId=${team.id}`
      );
      return true;
    } catch {
      setDeleteError("고객을 삭제하지 못했습니다.");
      return false;
    } finally {
      setIsDeleting(false);
    }
  };

  return { deleteCustomer, isDeleting, deleteError };
}
