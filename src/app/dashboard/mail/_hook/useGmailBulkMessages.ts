"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  GmailBulkMessageDetail,
  GmailBulkMessageListItem,
} from "@/types/mail";
import {
  getGmailBulkMessageDetail,
  getGmailBulkMessages,
  getGmailMessageErrorMessage,
} from "../_lib/gmailMessages";
import { useDashboard } from "../../_context/DashboardContext";

export function useGmailBulkMessages(refreshKey = 0) {
  const { team, isTeamsLoading } = useDashboard();
  const teamId = team?.id;
  const [bulkMessages, setBulkMessages] = useState<GmailBulkMessageListItem[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBulkMessages = useCallback(async () => {
    if (!teamId) {
      setBulkMessages([]);
      setIsLoading(isTeamsLoading);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      setBulkMessages(await getGmailBulkMessages(teamId));
    } catch (loadError) {
      setError(
        getGmailMessageErrorMessage(
          loadError,
          "이메일 발송 내역을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }, [isTeamsLoading, teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadBulkMessages());
  }, [loadBulkMessages, refreshKey]);

  return { bulkMessages, isLoading, error, loadBulkMessages };
}

export function useGmailBulkMessageDetail(
  bulkMessageId: string,
  refreshKey = 0,
) {
  const { team } = useDashboard();
  const teamId = team?.id;
  const [detail, setDetail] = useState<GmailBulkMessageDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDetail = useCallback(async () => {
    if (!teamId) {
      setDetail(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      setDetail(await getGmailBulkMessageDetail(teamId, bulkMessageId));
    } catch (loadError) {
      setError(
        getGmailMessageErrorMessage(
          loadError,
          "수신자별 발송 내역을 불러오지 못했습니다.",
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }, [bulkMessageId, teamId]);

  useEffect(() => {
    queueMicrotask(() => void loadDetail());
  }, [loadDetail, refreshKey]);

  return { detail, isLoading, error, loadDetail };
}
