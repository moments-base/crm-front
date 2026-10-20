"use client";

import { useCallback, useEffect, useState } from "react";
import type { GmailMessageListResponse } from "@/types/mail";
import {
  getGmailMessageErrorMessage,
  getSentGmailMessages,
} from "../_lib/gmailMessages";
import { useDashboard } from "../../../_context/DashboardContext";

export function useSentGmailMessages(refreshKey = 0) {
  const { team, isTeamsLoading } = useDashboard();
  const teamId = team?.id;
  const [messages, setMessages] = useState<GmailMessageListResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMessages = useCallback(async () => {
    if (!teamId) {
      setMessages([]);
      setIsLoading(isTeamsLoading);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await getSentGmailMessages(teamId);
      setMessages(Array.isArray(response) ? response : []);
    } catch (loadError) {
      setError(
        getGmailMessageErrorMessage(
          loadError,
          "보낸 메일을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }, [isTeamsLoading, teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadMessages());
  }, [loadMessages, refreshKey]);

  return { messages, isLoading, error, loadMessages };
}
