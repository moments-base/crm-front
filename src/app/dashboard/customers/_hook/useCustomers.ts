"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import { INITIAL_CUSTOMERS } from "@/lib/mockData";
import type { CustomerResponse } from "@/types/crm";

type CustomerApiResponse =
  | CustomerResponse[]
  | { data?: CustomerResponse[]; content?: CustomerResponse[] };

function normalizeCustomers(response: CustomerApiResponse): CustomerResponse[] {
  if (Array.isArray(response)) return response;
  return response.data ?? response.content ?? [];
}

export function useCustomers() {
  const [customers, setCustomers] = useState<CustomerResponse[]>(INITIAL_CUSTOMERS);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  const loadCustomers = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await apiCaller.get<CustomerApiResponse>("/api/customers");
      setCustomers(normalizeCustomers(response));
      setIsOffline(false);
    } catch {
      setCustomers(INITIAL_CUSTOMERS);
      setIsOffline(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void loadCustomers());
  }, [loadCustomers]);

  const filteredCustomers = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return customers;

    return customers.filter((customer) =>
      [customer.name, customer.companyName, customer.email, customer.phone]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(keyword)),
    );
  }, [customers, query]);

  return {
    query,
    setQuery,
    filteredCustomers,
    isLoading,
    isOffline,
    loadCustomers
  };
}
