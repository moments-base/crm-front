"use client";

import { useCallback, useState } from "react";
import apiCaller from "@/lib/apiCaller";
import type { CustomerCreateRequest, CustomerResponse } from "@/types/customer";
import { useDashboard } from "../../_context/DashboardContext";

const EMPTY_FORM: CustomerCreateRequest = {
    name: "",
    affiliation: "",
    email: "",
    phoneNumber: "",
    summary: "",
};

interface UseCreateCustomerFormOptions {
    callback: () => void;
    setOpenCreateForm: (value: boolean) => void;
}

export function useCreateCustomerForm({ callback, setOpenCreateForm }: UseCreateCustomerFormOptions) {
    const [form, setForm] = useState<CustomerCreateRequest>(EMPTY_FORM);
    const [isSaving, setIsSaving] = useState(false);
    const { team } = useDashboard();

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
        if (!team) return;

        const name = form.name.trim();
        if (!name) return;

        setIsSaving(true);

        try {
            await apiCaller.post<CustomerResponse, CustomerCreateRequest>(
                `/api/customers?teamId=${team.id}`,
                { ...form, name },
            );
            setForm(EMPTY_FORM);
            setOpenCreateForm(false);
            callback();
        } catch {
            // 오류 표시는 추후 공통 처리에서 연결합니다.
        } finally {
            setIsSaving(false);
        }
    }, [form, callback, setOpenCreateForm, team]);

    return {
        form,
        isSaving,
        updateForm,
        createCustomer,
    };
}
