"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { apiCaller } from "@/lib/apiCaller";
import type { ContactResponse } from "@/types/contact";

const TIME_ZONE = "Asia/Seoul";

function getDateKey(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${values.year}-${values.month}-${values.day}`;
}

function getMonthKey(date: Date) {
  return getDateKey(date).slice(0, 7);
}

export function useUsageMetrics() {
  const [contacts, setContacts] = useState<ContactResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);

  const loadUsage = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const response = await apiCaller.get<ContactResponse[]>("/api/contacts");
      setContacts(response);
      setLastUpdatedAt(new Date());
    } catch {
      setLoadError("사용량 정보를 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void loadUsage());
  }, [loadUsage]);

  const metrics = useMemo(() => {
    const now = new Date();
    const todayKey = getDateKey(now);
    const monthKey = getMonthKey(now);
    const dailyKeys = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(now);
      date.setDate(now.getDate() - (6 - index));
      return {
        key: getDateKey(date),
        label: new Intl.DateTimeFormat("ko-KR", {
          timeZone: TIME_ZONE,
          weekday: "short",
        }).format(date),
        count: 0,
      };
    });
    const dailyMap = new Map(dailyKeys.map((item) => [item.key, item]));
    const sourceCounts = new Map<string, number>();
    let today = 0;
    let thisMonth = 0;

    for (const contact of contacts) {
      const createdAt = new Date(contact.createdAt);
      if (Number.isNaN(createdAt.getTime())) continue;

      const dateKey = getDateKey(createdAt);
      if (dateKey === todayKey) today += 1;
      if (dateKey.startsWith(monthKey)) thisMonth += 1;

      const dailyItem = dailyMap.get(dateKey);
      if (dailyItem) dailyItem.count += 1;

      const source = contact.source.trim() || "UNKNOWN";
      sourceCounts.set(source, (sourceCounts.get(source) ?? 0) + 1);
    }

    const sources = Array.from(sourceCounts, ([name, count]) => ({
      name,
      count,
      percentage: contacts.length ? Math.round((count / contacts.length) * 100) : 0,
    })).sort((a, b) => b.count - a.count);
    const recentTotal = dailyKeys.reduce((sum, item) => sum + item.count, 0);

    return {
      total: contacts.length,
      today,
      thisMonth,
      sourceCount: sources.length,
      sources,
      daily: dailyKeys,
      recentAverage: Math.round((recentTotal / 7) * 10) / 10,
    };
  }, [contacts]);

  return {
    ...metrics,
    isLoading,
    loadError,
    lastUpdatedAt,
    loadUsage,
  };
}
