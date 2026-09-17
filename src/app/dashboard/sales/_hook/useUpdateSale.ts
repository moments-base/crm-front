"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { SaleRequest, SaleResponse } from "@/types/sale";
import { useDashboard } from "../../_context/DashboardContext";

export function useUpdateSale(onSuccess: () => Promise<void>) {
  const { team } = useDashboard();
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");

  const updateSale = async (saleId: string, request: SaleRequest) => {
    if (!team) return false;
    setIsUpdating(true);
    setUpdateError("");

    try {
      await apiCaller.put<SaleResponse, SaleRequest>(
        `/api/sales/${saleId}?teamId=${team.id}`,
        request
      );
      await onSuccess();
      return true;
    } catch {
      setUpdateError("영업 기회를 수정하지 못했습니다.");
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  return { updateSale, isUpdating, updateError };
}
