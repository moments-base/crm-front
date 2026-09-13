"use client";

import { useCallback, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerCreateRequest, CustomerResponse } from "@/types/crm";

const EMPTY_FORM: CustomerCreateRequest = {
  name: "",
  companyName: "",
  email: "",
  phone: "",
  memo: "",
};

interface UseCreateCustomerFormOptions {
  callback: () => void;
  setOpenCreateForm: (value: boolean) => void;
}

export function useCreateCustomerForm({ callback, setOpenCreateForm }: UseCreateCustomerFormOptions) {
  const [form, setForm] = useState<CustomerCreateRequest>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateForm = useCallback(
    <K extends keyof CustomerCreateRequest>(
      field: K,
      value: CustomerCreateRequest[K],
    ) => {
      setForm((current) => ({ ...current, [field]: value }));
    },
    [],
  );

  const createCustomer = useCallback(async () => {
    const name = form.name.trim();
    if (!name) return;

    setIsSaving(true);
    setError(null);

    try {
      await apiCaller.post<CustomerResponse, CustomerCreateRequest>(
        "/api/customers",
        { ...form, name },
      );
      setForm(EMPTY_FORM);
      setOpenCreateForm(false);
      callback();
    } catch {
      setError("고객을 저장하지 못했습니다. 백엔드 연결 상태를 확인해 주세요.");
    } finally {
      setIsSaving(false);
    }
  }, [form, callback, setOpenCreateForm]);

  return {
    form,
    isSaving,
    error,
    updateForm,
    createCustomer,
  };
}
