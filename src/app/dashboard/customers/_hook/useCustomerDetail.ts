import apiCaller from "@/lib/apiCaller";
import type { CustomerResponse } from "@/types/customer";
import { useEffect, useState } from "react";
import { useDashboard } from "../../_context/DashboardContext";

interface Prop {
    customerId: string;
    onClose: () => void;
}
export function useCustomersDetail({ customerId, onClose }: Prop) {
    const [customer, setCustomer] = useState<CustomerResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { team } = useDashboard();

    useEffect(() => {
        let active = true;
        async function loadCustomer() {
            if (!team) return;
            try {
                const response = await apiCaller.get<CustomerResponse>(
                    `/api/customers/${customerId}?teamId=${team.id}`,
                );
                if (active) setCustomer(response);
            } catch {
                // 오류 표시는 추후 공통 처리에서 연결합니다.
            } finally {
                if (active) setIsLoading(false);
            }
        }

        void loadCustomer();

        return () => {
            active = false;
        };
    }, [customerId, team]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return { customer, isLoading };
}
