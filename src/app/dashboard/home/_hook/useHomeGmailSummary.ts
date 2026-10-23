"use client";

import { useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { GmailManageSummaryResponse } from "@/types/mail";

const EMPTY_SUMMARY: GmailManageSummaryResponse = {
  totalSentCount: 0,
  openedCount: 0,
  repliedCount: 0,
};

export function useHomeGmailSummary(teamId?: string) {
  const [summary, setSummary] =
    useState<GmailManageSummaryResponse>(EMPTY_SUMMARY);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadSummary() {
      if (!teamId) {
        setSummary({
          ...EMPTY_SUMMARY,
        });
        setIsLoading(false);
        setHasError(false);
        return;
      }

      setIsLoading(true);
      setHasError(false);

      try {
        const response = await apiCaller.get<GmailManageSummaryResponse>(
          "/api/mail/google/manage/summary",
          { params: { teamId } },
        );
        if (!active) return;
        setSummary({
          totalSentCount: response.totalSentCount ?? 0,
          openedCount: response.openedCount ?? 0,
          repliedCount: response.repliedCount ?? 0,
        });
      } catch {
        if (!active) return;
        setSummary({ ...EMPTY_SUMMARY });
        setHasError(true);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    queueMicrotask(() => void loadSummary());

    return () => {
      active = false;
    };
  }, [teamId]);

  return { summary, isLoading, hasError };
}
