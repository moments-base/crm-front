"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import { INITIAL_CUSTOMERS } from "@/lib/mockData";
import type { CustomerCreateRequest, CustomerResponse } from "@/types/crm";

type CustomerApiResponse =
  | CustomerResponse[]
  | { data?: CustomerResponse[]; content?: CustomerResponse[] };

const EMPTY_FORM: CustomerCreateRequest = {
  name: "",
  companyName: "",
  email: "",
  phone: "",
  memo: "",
};

function normalizeCustomers(response: CustomerApiResponse): CustomerResponse[] {
  if (Array.isArray(response)) return response;
  return response.data ?? response.content ?? [];
}

export function useCustomers() {
  const [customers, setCustomers] = useState<CustomerResponse[]>(INITIAL_CUSTOMERS);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<CustomerCreateRequest>(EMPTY_FORM);

  const loadCustomers = useCallback(async () => {
    setIsLoading(true);
    setError(null);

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

  const updateForm = useCallback(
    <K extends keyof CustomerCreateRequest>(
      field: K,
      value: CustomerCreateRequest[K],
    ) => {
      setForm((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  const openCreateForm = useCallback(() => {
    setError(null);
    setIsCreateOpen(true);
  }, []);

  const closeCreateForm = useCallback(() => {
    setIsCreateOpen(false);
  }, []);

  const createCustomer = useCallback(async () => {
    const name = form.name.trim();
    if (!name) return;

    setIsSaving(true);
    setError(null);

    try {
      const created = await apiCaller.post<CustomerResponse, CustomerCreateRequest>(
        "/api/customers",
        { ...form, name },
      );
      setCustomers((current) => [created, ...current]);
      setForm(EMPTY_FORM);
      setIsCreateOpen(false);
      setIsOffline(false);
    } catch {
      setError("고객을 저장하지 못했습니다. 백엔드 연결 상태를 확인해 주세요.");
    } finally {
      setIsSaving(false);
    }
  }, [form]);

  return {
    query,
    setQuery,
    filteredCustomers,
    isLoading,
    isCreateOpen,
    isSaving,
    isOffline,
    error,
    form,
    loadCustomers,
    createCustomer,
    updateForm,
    openCreateForm,
    closeCreateForm,
  };
}
