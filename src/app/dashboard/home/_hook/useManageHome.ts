"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { ManageHomeResponse } from "@/types/mail";

const EMPTY_HOME: ManageHomeResponse = {
  timezone: "Asia/Seoul",
  periodStart: "",
  pendingReplyCount: 0,
  newReplyThreadCount: 0,
  newLeadCount: 0,
  pendingReplies: [],
};

export function useManageHome(teamId?: string) {
  const [home, setHome] = useState<ManageHomeResponse>(EMPTY_HOME);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHome = useCallback(async () => {
    if (!teamId) {
      setHome(EMPTY_HOME);
      setIsLoading(false);
      setError("");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const response = await apiCaller.get<ManageHomeResponse>(
        "/api/manage/home",
        {
          params: { teamId },
        },
      );
      setHome({
        timezone: response.timezone || "Asia/Seoul",
        periodStart: response.periodStart || "",
        pendingReplyCount: response.pendingReplyCount ?? 0,
        newReplyThreadCount: response.newReplyThreadCount ?? 0,
        newLeadCount: response.newLeadCount ?? 0,
        pendingReplies: Array.isArray(response.pendingReplies)
          ? response.pendingReplies
          : [],
      });
    } catch {
      setHome(EMPTY_HOME);
      setError("오늘 할 일을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsLoading(false);
    }
  }, [teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadHome());
  }, [loadHome]);

  return { home, isLoading, error, loadHome };
}
