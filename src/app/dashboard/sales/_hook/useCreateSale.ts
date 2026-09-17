"use client";

import { useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { SaleRequest, SaleResponse } from "@/types/sale";
import { useDashboard } from "../../_context/DashboardContext";

export function useCreateSale(onSuccess: () => Promise<void>) {
  const { team } = useDashboard();
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const createSale = async (request: SaleRequest) => {
    if (!team) return false;
    setIsCreating(true);
    setCreateError("");

    try {
      await apiCaller.post<SaleResponse, SaleRequest>(
        `/api/sales?teamId=${team.id}`,
        request
      );
      await onSuccess();
      return true;
    } catch {
      setCreateError("영업 기회를 등록하지 못했습니다.");
      return false;
    } finally {
      setIsCreating(false);
    }
  };

  return { createSale, isCreating, createError };
}
