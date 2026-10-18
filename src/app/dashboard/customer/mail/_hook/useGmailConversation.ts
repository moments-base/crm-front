"use client";

import { useCallback, useEffect, useState } from "react";
import type { GmailConversationResponse } from "@/types/mail";
import {
  getGmailConversation,
  getGmailMessageErrorMessage,
} from "../_lib/gmailMessages";

export function useGmailConversation(messageId: string) {
  const [conversation, setConversation] =
    useState<GmailConversationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadConversation = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await getGmailConversation(messageId);
      setConversation(response);
    } catch (loadError) {
      setError(
        getGmailMessageErrorMessage(
          loadError,
          "메일 대화를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }, [messageId]);

  useEffect(() => {
    queueMicrotask(() => void loadConversation());
  }, [loadConversation]);

  return { conversation, isLoading, error, loadConversation };
}
