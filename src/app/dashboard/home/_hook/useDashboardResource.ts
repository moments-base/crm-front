"use client";

import { useCallback, useEffect, useState } from "react";
import apiCaller from "@/lib/apiCaller";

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
      const response = await apiCaller.get<T[]>(endpoint);
      setItems(response);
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
