"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";

type ListResponse<T> = T[] | { data?: T[]; content?: T[] };

function normalize<T>(response: ListResponse<T>): T[] {
  return Array.isArray(response) ? response : response.data ?? response.content ?? [];
}

export function useDashboardResource<T>(endpoint?: string) {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    if (!endpoint) {
      setItems([]);
      setIsLoading(false);
      setError(false);
      return;
    }

    setIsLoading(true);
    setError(false);
    try {
      const response = await apiCaller.get<ListResponse<T>>(endpoint);
      setItems(normalize(response));
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    queueMicrotask(() => void load());
  }, [load]);

  return { items, isLoading, error, load };
}
