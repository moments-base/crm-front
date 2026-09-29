"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, Search, Plus } from "lucide-react";
import type {
  CustomerFunnelRequest,
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";
import CustomerFunnelBox from "./_components/CustomerFunnelBox";
import CustomerFunnelFormPanel from "./_components/CustomerFunnelFormPanel";
import { useCreateCustomerFunnel } from "./_hook/useCreateCustomerFunnel";
import { useDeleteCustomerFunnel } from "./_hook/useDeleteCustomerFunnel";
import { useCustomerFunnel } from "./_hook/useCustomerFunnel";
import { useUpdateCustomerFunnel } from "./_hook/useUpdateCustomerFunnel";

export default function CustomerFunnelsPage() {
  const router = useRouter();
  const { funnels, customers, isLoading, error: queryError, loadFunnels } =
    useCustomerFunnel();
  const { createFunnel, isCreating, createError } =
    useCreateCustomerFunnel(loadFunnels);
  const { updateFunnel, isUpdating, updateError } =
    useUpdateCustomerFunnel(loadFunnels);
  const { deleteFunnel, isDeleting, deleteError } =
    useDeleteCustomerFunnel(loadFunnels);

  const isSaving = isCreating || isUpdating || isDeleting;
  const error = createError || updateError || deleteError || queryError;
  const [query, setQuery] = useState("");
  const [selectedFunnel, setSelectedFunnel] = useState<CustomerFunnelResponse | null>(null);
  const [formStatus, setFormStatus] = useState<CustomerFunnelStatus | null>(null);

  useEffect(() => {
    const syncFunnelFromUrl = () => {
      const funnelId = new URLSearchParams(window.location.search).get("funnelId");
      const funnel = funnelId ? funnels.find((item) => item.id === funnelId) ?? null : null;
      setSelectedFunnel(funnel);
      if (funnel) setFormStatus(null);
    };
    const initialSync = window.setTimeout(syncFunnelFromUrl, 0);
    window.addEventListener("popstate", syncFunnelFromUrl);
    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("popstate", syncFunnelFromUrl);
    };
  }, [funnels]);

  const filteredFunnels = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return funnels;
    return funnels.filter((funnel) =>
      [funnel.title, funnel.customerName, funnel.customerAffiliation || ""].some(
        (value) => value.toLowerCase().includes(keyword)
      )
    );
  }, [funnels, query]);

  const openCreate = (status: CustomerFunnelStatus = "POTENTIAL") => {
    setSelectedFunnel(null);
    setFormStatus(status);
    router.replace("/dashboard/funnels", { scroll: false });
  };

  const openFunnelDetail = (funnel: CustomerFunnelResponse) => {
    setSelectedFunnel(funnel);
    setFormStatus(null);
    router.push(`/dashboard/funnels?funnelId=${encodeURIComponent(funnel.id)}`, {
      scroll: false,
    });
  };

  const closeForm = () => {
    setSelectedFunnel(null);
    setFormStatus(null);
    router.replace("/dashboard/funnels", { scroll: false });
  };

  const moveFunnel = async (funnelId: string, status: CustomerFunnelStatus) => {
    const funnel = funnels.find((item) => item.id === funnelId);
    if (!funnel || funnel.status === status) return;

    const request: CustomerFunnelRequest = {
      customerId: funnel.customerId,
      title: funnel.title,
      targetDate: funnel.targetDate,
      priority: funnel.priority,
      status,
      summary: funnel.summary,
    };
    await updateFunnel(funnel.id, request);
  };

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-[1440px]">
        {/* Top Header */}
        <header className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-primary sm:text-[24px]">
              고객 퍼널
            </h1>
            <p className="mt-0.5 text-xs text-sub sm:mt-1 sm:text-[13px]">
              고객 라이프사이클과 퍼널 단계를 관리하세요.
            </p>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => void loadFunnels()}
              disabled={isLoading}
              aria-label="고객 퍼널 새로고침"
              className="grid h-9 w-9 place-items-center rounded-xl border border-primary/15 bg-white text-primary shadow-2xs transition-colors hover:border-primary/30 hover:bg-slate-50 disabled:opacity-40"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => openCreate()}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-primary/90 active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
              고객 퍼널 추가
            </button>
          </div>
        </header>

        {/* Search Filter */}
        <div className="mb-4 flex justify-end">
          <label className="relative block w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="퍼널 활동 또는 고객 검색"
              className="h-9 w-full rounded-xl border border-primary/15 bg-white pl-9 pr-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-accent"
            />
          </label>
        </div>

        {error && !formStatus && !selectedFunnel && (
          <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50/70 px-4 py-3 text-xs text-red-700">
            {error}
          </p>
        )}

        <CustomerFunnelBox
          funnels={filteredFunnels}
          isLoading={isLoading}
          onSelectFunnel={openFunnelDetail}
          onOpenCreate={openCreate}
          onMoveFunnel={moveFunnel}
        />
      </main>

      {(formStatus || selectedFunnel) && (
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
    </div>
  );
}
