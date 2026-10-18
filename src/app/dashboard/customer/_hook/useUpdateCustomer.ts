"use client";

import apiCaller from "@/lib/apiCaller";
import type { CustomerResponse, CustomerUpdateRequest } from "@/types/customer";
import { useState } from "react";
import { useDashboard } from "../../_context/DashboardContext";

export function useUpdateCustomer(customerId: string) {
  const { team } = useDashboard();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const updateCustomer = async (form: CustomerUpdateRequest) => {
    if (!team) return false;

    setIsSaving(true);
    setError("");

    try {
      await apiCaller.put<CustomerResponse, CustomerUpdateRequest>(
        `/api/customers/${customerId}?teamId=${team.id}`,
        form,
      );
      return true;
    } catch {
      setError("수정 내용을 저장하지 못했습니다.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return { updateCustomer, isSaving, error };
}
