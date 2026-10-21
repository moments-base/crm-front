"use client";

import { useMemo } from "react";
import type { GmailPendingReplyResponse } from "@/types/mail";
import { useDashboardResource } from "./useDashboardResource";

export function useHomeGmailPendingReplies(teamId?: string) {
  const resource = useDashboardResource<GmailPendingReplyResponse>(
    teamId
      ? `/api/mail/google/manage/pending-replies?teamId=${encodeURIComponent(teamId)}`
      : undefined,
  );
  const pendingReplies = useMemo(
    () =>
      [...resource.items].sort((left, right) =>
        right.receivedAt.localeCompare(left.receivedAt),
      ),
    [resource.items],
  );

  return {
    pendingReplies,
    isLoading: resource.isLoading,
    hasError: resource.error,
    reload: resource.load,
  };
}
