"use client";

import { useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerAiSummaryResponse } from "@/types/customer";
import { useDashboard } from "../../_context/DashboardContext";

export function useCustomerAiSummary(customerId: string) {
  const { team } = useDashboard();
  const [summaries, setSummaries] = useState<CustomerAiSummaryResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [reloadTrigger, setReloadTrigger] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadSummaries() {
      if (!team) return;
      try {
        const response = await apiCaller.get<CustomerAiSummaryResponse[]>(
          `/api/customers/ai/${customerId}?teamId=${team.id}`
        );
        if (active) {
          setSummaries(response || []);
          setError("");
        }
      } catch {
        if (active) {
          setError("AI 요약 내역을 불러오지 못했습니다.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadSummaries();

    return () => {
      active = false;
    };
  }, [customerId, team, reloadTrigger]);

  const generateSummary = async () => {
    if (!team) return null;
    setIsGenerating(true);
    setError("");
    try {
      const response = await apiCaller.post<CustomerAiSummaryResponse>(
        `/api/customers/ai/${customerId}?teamId=${team.id}`
      );
      if (response) {
        setSummaries((prev) => [response, ...prev]);
        return response;
      }
      return null;
    } catch {
      setError("AI 요약 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const reload = () => {
    setIsLoading(true);
    setReloadTrigger((prev) => prev + 1);
  };

  return {
    summaries,
    latestSummary: summaries[0] || null,
    isLoading,
    isGenerating,
    error,
    generateSummary,
    reload,
  };
}
