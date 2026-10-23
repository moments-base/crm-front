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
  const [isMutating] = useState(false);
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
      const response =
        await apiCaller.get<CustomerMemoResponse[]>(collectionUrl);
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
    const trimmed = content.trim();
    if (!collectionUrl || !trimmed) return false;

    const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const now = new Date().toISOString();
    const optimisticMemo: CustomerMemoResponse = {
      id: tempId,
      customerId,
      content: trimmed,
      createdAt: now,
      updatedAt: now,
    };

    // 1. Optimistically display new memo in UI immediately
    setMemos((current) => [optimisticMemo, ...current]);
    setError("");

    try {
      const created = await apiCaller.post<
        CustomerMemoResponse,
        CustomerMemoRequest
      >(collectionUrl, { content: trimmed });

      // 2. Replace optimistic memo with real server response
      setMemos((current) =>
        current.map((memo) => (memo.id === tempId ? created : memo)),
      );
      return true;
    } catch {
      // 3. Rollback if server call fails
      setMemos((current) => current.filter((memo) => memo.id !== tempId));
      setError("메모를 등록하지 못했습니다.");
      return false;
    }
  };

  const updateMemo = async (memoId: string, content: string) => {
    const trimmed = content.trim();
    if (!team || !trimmed) return false;

    const prevMemos = memos;
    const updatedAt = new Date().toISOString();

    // Optimistically update memo in UI
    setMemos((current) =>
      current.map((memo) =>
        memo.id === memoId ? { ...memo, content: trimmed, updatedAt } : memo,
      ),
    );
    setError("");

    try {
      const updated = await apiCaller.put<
        CustomerMemoResponse,
        CustomerMemoRequest
      >(memoUrl(memoId), { content: trimmed });
      setMemos((current) =>
        current.map((memo) => (memo.id === memoId ? updated : memo)),
      );
      return true;
    } catch {
      setMemos(prevMemos);
      setError("메모를 수정하지 못했습니다.");
      return false;
    }
  };

  const deleteMemo = async (memoId: string) => {
    if (!team) return false;

    const prevMemos = memos;

    // Optimistically remove from UI
    setMemos((current) => current.filter((memo) => memo.id !== memoId));
    setError("");

    try {
      await apiCaller.delete(memoUrl(memoId));
      return true;
    } catch {
      setMemos(prevMemos);
      setError("메모를 삭제하지 못했습니다.");
      return false;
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
