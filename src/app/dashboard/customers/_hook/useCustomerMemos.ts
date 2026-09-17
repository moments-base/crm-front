"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type {
  CustomerMemoRequest,
  CustomerMemoResponse,
} from "@/types/customer";
import { useDashboard } from "../../_context/DashboardContext";

export function useCustomerMemos(customerId: string) {
  const { team } = useDashboard();
  const [memos, setMemos] = useState<CustomerMemoResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);
  const [error, setError] = useState("");

  const collectionUrl = team
    ? `/api/customers/${customerId}/memos?teamId=${team.id}`
    : "";

  const memoUrl = (memoId: string) =>
    `/api/customers/${customerId}/memos/${memoId}?teamId=${team!.id}`;

  const loadMemos = useCallback(async () => {
    if (!collectionUrl) {
      setMemos([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await apiCaller.get<CustomerMemoResponse[]>(collectionUrl);
      setMemos(response);
    } catch {
      setError("메모를 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, [collectionUrl]);

  useEffect(() => {
    queueMicrotask(() => void loadMemos());
  }, [loadMemos]);

  const createMemo = async (content: string) => {
    if (!collectionUrl || !content.trim()) return false;

    setIsMutating(true);
    setError("");

    try {
      const created = await apiCaller.post<
        CustomerMemoResponse,
        CustomerMemoRequest
      >(collectionUrl, { content: content.trim() });
      setMemos((current) => [created, ...current]);
      return true;
    } catch {
      setError("메모를 등록하지 못했습니다.");
      return false;
    } finally {
      setIsMutating(false);
    }
  };

  const updateMemo = async (memoId: string, content: string) => {
    if (!team || !content.trim()) return false;

    setIsMutating(true);
    setError("");

    try {
      const updated = await apiCaller.put<
        CustomerMemoResponse,
        CustomerMemoRequest
      >(memoUrl(memoId), { content: content.trim() });
      setMemos((current) =>
        current.map((memo) => (memo.id === memoId ? updated : memo))
      );
      return true;
    } catch {
      setError("메모를 수정하지 못했습니다.");
      return false;
    } finally {
      setIsMutating(false);
    }
  };

  const deleteMemo = async (memoId: string) => {
    if (!team) return false;

    setIsMutating(true);
    setError("");

    try {
      await apiCaller.delete(memoUrl(memoId));
      setMemos((current) => current.filter((memo) => memo.id !== memoId));
      return true;
    } catch {
      setError("메모를 삭제하지 못했습니다.");
      return false;
    } finally {
      setIsMutating(false);
    }
  };

  return {
    memos,
    isLoading,
    isMutating,
    error,
    createMemo,
    updateMemo,
    deleteMemo,
  };
}
