"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { apiCaller } from "@/lib/apiCaller";
import type { ContactData, ContactResponse } from "@/types/contact";

const ALL_SOURCES = "전체";

export function getContactText(
  data: ContactData | undefined,
  keys: string[],
  fallback = "-",
) {
  for (const key of keys) {
    const value = data?.[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return fallback;
}

export function useInquiries() {
  const [inquiries, setInquiries] = useState<ContactResponse[]>([]);
  const [query, setQuery] = useState("");
  const [source, setSource] = useState(ALL_SOURCES);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [detail, setDetail] = useState<ContactResponse | null>(null);
  const [detailError, setDetailError] = useState("");
  const [detailLoading, setDetailLoading] = useState(false);

  const loadInquiries = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const response = await apiCaller.get<ContactResponse[]>("/api/contacts");
      setInquiries(response);
      setSelectedId((current) => current ?? response[0]?.id ?? null);
    } catch {
      setLoadError("문의 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void loadInquiries());
  }, [loadInquiries]);

  const sources = useMemo(
    () => [ALL_SOURCES, ...Array.from(new Set(inquiries.map((item) => item.source)))],
    [inquiries],
  );

  const filteredInquiries = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return inquiries.filter((inquiry) => {
      const name = getContactText(inquiry.customer, ["name", "customerName"]);
      const email = getContactText(inquiry.customer, ["email"]);
      const company = getContactText(inquiry.customer, ["company", "companyName"]);
      const subject = getContactText(
        inquiry.metadata,
        ["subject", "title"],
        inquiry.content,
      );
      const matchesSource = source === ALL_SOURCES || inquiry.source === source;
      const matchesQuery =
        !keyword ||
        [subject, inquiry.content, name, email, company, inquiry.externalId, inquiry.id]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(keyword);

      return matchesSource && matchesQuery;
    });
  }, [inquiries, query, source]);

  const selectedSummary =
    filteredInquiries.find((inquiry) => inquiry.id === selectedId) ??
    filteredInquiries[0] ??
    null;

  const detailId = selectedSummary?.id;
  useEffect(() => {
    if (!detailId) return;
    const controller = new AbortController();
    queueMicrotask(() => {
      if (controller.signal.aborted) return;
      setDetail(null);
      setDetailError("");
      setDetailLoading(true);
    });
    apiCaller.get<ContactResponse>(`/api/contacts/${encodeURIComponent(detailId)}`, { signal: controller.signal })
      .then((response) => { if (!controller.signal.aborted) setDetail(response); })
      .catch(() => { if (!controller.signal.aborted) setDetailError("문의 상세를 불러오지 못했습니다."); })
      .finally(() => { if (!controller.signal.aborted) setDetailLoading(false); });
    return () => controller.abort();
  }, [detailId, inquiries]);

  const selectedInquiry = detail?.id === detailId ? detail : null;

  return {
    inquiries,
    query,
    setQuery,
    source,
    setSource,
    selectedId,
    setSelectedId,
    isLoading,
    loadError,
    detailError: detailId ? detailError : "",
    detailLoading: Boolean(detailId) && detailLoading,
    sources,
    filteredInquiries,
    selectedInquiry,
    loadInquiries,
  };
}
