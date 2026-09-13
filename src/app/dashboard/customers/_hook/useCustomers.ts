"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import { INITIAL_CUSTOMERS } from "@/lib/mockData";
import type { CustomerListResponse } from "@/types/crm";

type CustomerApiResponse =
  | CustomerListResponse[]
  | { data?: CustomerListResponse[]; content?: CustomerListResponse[] };

function normalizeCustomers(response: CustomerApiResponse): CustomerListResponse[] {
  if (Array.isArray(response)) return response;
  return response.data ?? response.content ?? [];
}

export function useCustomers() {
  const [customers, setCustomers] = useState<CustomerListResponse[]>(INITIAL_CUSTOMERS);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const loadCustomers = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await apiCaller.get<CustomerApiResponse>("/api/customers");
      setCustomers(normalizeCustomers(response));
    } catch {
      setCustomers(INITIAL_CUSTOMERS);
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
      [customer.name, customer.affiliation, customer.email, customer.phoneNumber]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(keyword)),
    );
  }, [customers, query]);

  return {
    query,
    setQuery,
    filteredCustomers,
    isLoading,
    loadCustomers,
  };
}
