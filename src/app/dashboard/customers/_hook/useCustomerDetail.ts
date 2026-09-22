"use client";

import apiCaller from "@/lib/apiCaller";
import type { CustomerResponse } from "@/types/customer";
import { useCallback, useEffect, useState } from "react";
import { useDashboard } from "../../_context/DashboardContext";

interface Prop {
    customerId: string;
    onClose: () => void;
}

export function useCustomersDetail({ customerId, onClose }: Prop) {
    const [customer, setCustomer] = useState<CustomerResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { team } = useDashboard();

    const loadCustomer = useCallback(async () => {
        if (!team) return null;
        try {
            const response = await apiCaller.get<CustomerResponse>(
                `/api/customers/${customerId}?teamId=${team.id}`,
            );
            if (response) {
                setCustomer(response);
            }
            return response;
        } catch {
            // 오류 표시는 추후 공통 처리에서 연결합니다.
            return null;
        } finally {
            setIsLoading(false);
        }
    }, [customerId, team]);

    useEffect(() => {
        queueMicrotask(() => void loadCustomer());
    }, [loadCustomer]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return { customer, isLoading, reloadCustomer: loadCustomer };
}
