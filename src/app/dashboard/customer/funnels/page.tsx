"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Plus, Search, TrendingUp, UserMinus } from "lucide-react";
import type {
  CustomerFunnelRequest,
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";
import CustomerFunnelBox from "./_components/CustomerFunnelBox";
import CustomerFunnelFormPanel from "./_components/CustomerFunnelFormPanel";
import LostCustomerFunnelPanel from "./_components/LostCustomerFunnelPanel";
import CustomerDetailPanel from "../_components/CustomerDetailPanel";
import { useCreateCustomerFunnel } from "./_hook/useCreateCustomerFunnel";
import { useDeleteCustomerFunnel } from "./_hook/useDeleteCustomerFunnel";
import { useCustomerFunnel } from "./_hook/useCustomerFunnel";
import { useUpdateCustomerFunnel } from "./_hook/useUpdateCustomerFunnel";
import DashboardHeader from "@/app/dashboard/_components/DashboardHeader";

export default function CustomerFunnelsPage() {
  return (
    <Suspense fallback={null}>
      <CustomerFunnelsPageContent />
    </Suspense>
  );
}

function CustomerFunnelsPageContent() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    funnels,
    customers,
    isLoading,
    error: queryError,
    loadFunnels,
  } = useCustomerFunnel();
  const { createFunnel, isCreating, createError } =
    useCreateCustomerFunnel(loadFunnels);
  const { updateFunnel, isUpdating, updateError } =
    useUpdateCustomerFunnel(loadFunnels);
  const { deleteFunnel, isDeleting, deleteError } =
    useDeleteCustomerFunnel(loadFunnels);

  const isSaving = isCreating || isUpdating || isDeleting;
  const error = createError || updateError || deleteError || queryError;
  const [query, setQuery] = useState("");
  const [formStatus, setFormStatus] = useState<CustomerFunnelStatus | null>(
    null,
  );
  const [isLostPanelOpen, setIsLostPanelOpen] = useState(false);

  const selectedFunnel = useMemo(() => {
    const funnelId = searchParams.get("funnelId");
    return funnelId
      ? (funnels.find((item) => item.id === funnelId) ?? null)
      : null;
  }, [funnels, searchParams]);
  const selectedCustomerId = selectedFunnel
    ? null
    : searchParams.get("customerId");

  const updateUrl = useCallback(
    (updates: Record<string, string | null>, replace = false) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) params.set(key, value);
        else params.delete(key);
      });
      const queryString = params.toString();
      const href = queryString ? `${pathname}?${queryString}` : pathname;
      if (replace) router.replace(href, { scroll: false });
      else router.push(href, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const filteredFunnels = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return funnels;
    return funnels.filter((funnel) =>
      [funnel.customerName, funnel.customerAffiliation || ""].some((value) =>
        value.toLowerCase().includes(keyword),
      ),
    );
  }, [funnels, query]);

  const lostFunnels = useMemo(
    () => funnels.filter((funnel) => funnel.status === "LOST"),
    [funnels],
  );

  const openCreate = (status: CustomerFunnelStatus = "POTENTIAL") => {
    setIsLostPanelOpen(false);
    setFormStatus(status);
    router.replace(pathname, { scroll: false });
  };

  const openCustomerDetail = (funnel: CustomerFunnelResponse) => {
    setIsLostPanelOpen(false);
    setFormStatus(null);
    updateUrl({ customerId: funnel.customerId, funnelId: null });
  };

  const closeCustomerDetail = () => {
    updateUrl({ customerId: null }, true);
  };

  const closeForm = () => {
    setFormStatus(null);
    router.replace(pathname, { scroll: false });
  };

  const openLostFunnels = () => {
    setFormStatus(null);
    setIsLostPanelOpen(true);
    router.replace(pathname, { scroll: false });
  };

  const moveFunnel = async (funnelId: string, status: CustomerFunnelStatus) => {
    const funnel = funnels.find((item) => item.id === funnelId);
    if (!funnel || funnel.status === status) return;

    const request: CustomerFunnelRequest = {
      customerId: funnel.customerId,
      status,
    };
    await updateFunnel(funnel.id, request);
  };

  return (
    <div className="min-h-screen">
      <main className="w-full">
        <DashboardHeader
          eyebrow={
            <>
              <TrendingUp className="h-3.5 w-3.5" />
              영업 파이프라인
            </>
          }
          title="고객 관계를 다음 단계로 이어가세요."
          description="연락, 답장, 검토, 계약의 흐름으로 진행 상태와 다음 행동을 확인하세요."
          actions={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openLostFunnels}
                aria-label={`이탈 고객 퍼널 ${lostFunnels.length}건 보기`}
                title="이탈 고객 보기"
                className="relative grid h-9 w-9 place-items-center rounded-xl border border-brand-teal/20 bg-white text-brand-teal shadow-2xs transition-colors hover:border-brand-cyan/50 hover:bg-brand-cyan/5 hover:text-brand-deep"
              >
                <UserMinus className="h-4 w-4" />
                {lostFunnels.length > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-brand-amber px-1 text-mini font-bold leading-none text-white">
                    {lostFunnels.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => openCreate()}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-deep px-3.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-brand-teal active:scale-95"
              >
                <Plus className="h-3.5 w-3.5" />
                관계 단계 추가
              </button>
            </div>
          }
        />

        {/* Search Filter */}
        <div className="mb-4 flex justify-end">
          <label className="relative block w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="퍼널 활동 또는 고객 검색"
              className="h-9 w-full rounded-xl border border-primary/15 bg-white pl-9 pr-3 text-xs text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
            />
          </label>
        </div>

        {error && !formStatus && !selectedFunnel && !isLostPanelOpen && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50/70 px-4 py-3 text-xs text-red-700"
          >
            {error}
          </p>
        )}

        <CustomerFunnelBox
          funnels={filteredFunnels}
          isLoading={isLoading}
          onSelectFunnel={openCustomerDetail}
          onOpenCreate={openCreate}
          onMoveFunnel={moveFunnel}
        />
      </main>

      {!selectedCustomerId && (formStatus || selectedFunnel) && (
        <CustomerFunnelFormPanel
          key={selectedFunnel?.id ?? formStatus}
          funnel={selectedFunnel}
          initialStatus={selectedFunnel?.status ?? formStatus ?? "POTENTIAL"}
          customers={customers}
          isSaving={isSaving}
          error={error}
          onClose={closeForm}
          onCreate={createFunnel}
          onUpdate={updateFunnel}
          onDelete={deleteFunnel}
        />
      )}

      {selectedCustomerId && (
        <CustomerDetailPanel
          key={selectedCustomerId}
          customerId={selectedCustomerId}
          onClose={closeCustomerDetail}
          onUpdated={loadFunnels}
        />
      )}

      {!selectedCustomerId &&
        !selectedFunnel &&
        !formStatus &&
        isLostPanelOpen && (
          <LostCustomerFunnelPanel
            funnels={lostFunnels}
            onClose={() => setIsLostPanelOpen(false)}
            onSelect={openCustomerDetail}
          />
        )}
    </div>
  );
}
