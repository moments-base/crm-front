"use client";

import { useMemo, useState } from "react";
import { Plus, RefreshCw, Search } from "lucide-react";
import type {
  SalePriority,
  SaleRequest,
  SaleResponse,
  SaleStatus,
} from "@/types/sale";
import SaleBox from "./_components/SaleBox";
import SaleFormPanel from "./_components/SaleFormPanel";
import { useCreateSale } from "./_hook/useCreateSale";
import { useDeleteSale } from "./_hook/useDeleteSale";
import { useSalesQuery } from "./_hook/useSalesQuery";
import { useUpdateSale } from "./_hook/useUpdateSale";

export default function SalesPage() {
  const { sales, customers, isLoading, error: queryError, loadSales } =
    useSalesQuery();
  const { createSale, isCreating, createError } = useCreateSale(loadSales);
  const { updateSale, isUpdating, updateError } = useUpdateSale(loadSales);
  const { deleteSale, isDeleting, deleteError } = useDeleteSale(loadSales);

  const isSaving = isCreating || isUpdating || isDeleting;
  const error = createError || updateError || deleteError || queryError;
  const [query, setQuery] = useState("");
  const [selectedSale, setSelectedSale] = useState<SaleResponse | null>(null);
  const [formStatus, setFormStatus] = useState<SaleStatus | null>(null);

  const filteredSales = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return sales;
    return sales.filter((sale) =>
      [sale.title, sale.customerName, sale.customerAffiliation || ""].some(
        (value) => value.toLowerCase().includes(keyword)
      )
    );
  }, [sales, query]);

  const openCreate = (status: SaleStatus = "LEAD") => {
    setSelectedSale(null);
    setFormStatus(status);
  };

  const closeForm = () => {
    setSelectedSale(null);
    setFormStatus(null);
  };

  const moveSale = async (saleId: string, status: SaleStatus) => {
    const sale = sales.find((item) => item.id === saleId);
    if (!sale || sale.status === status) return;

    const request: SaleRequest = {
      customerId: sale.customerId,
      title: sale.title,
      amount: sale.amount,
      currency: sale.currency,
      deadline: sale.deadline,
      priority: sale.priority,
      status,
      summary: sale.summary,
    };
    await updateSale(sale.id, request);
  };

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-[1440px]">
        {/* Top Header */}
        <header className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#224248] sm:text-[24px]">
              영업
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 sm:mt-1 sm:text-[13px]">
              영업 기회와 진행 단계를 관리하세요.
            </p>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => void loadSales()}
              disabled={isLoading}
              aria-label="영업 기회 새로고침"
              className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white text-[#224248] shadow-2xs transition-colors hover:border-[#224248]/30 hover:bg-slate-50 disabled:opacity-40"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => openCreate()}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#224248] px-3.5 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-[#1a3338] active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
              영업 기회 추가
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
              placeholder="영업 기회 검색"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-[13px] text-slate-800 shadow-2xs outline-none placeholder:text-slate-400 focus:border-[#44A1A4]"
            />
          </label>
        </div>

        {error && !formStatus && !selectedSale && (
          <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50/70 px-4 py-3 text-xs text-red-700">
            {error}
          </p>
        )}

        <SaleBox
          sales={filteredSales}
          isLoading={isLoading}
          onSelectSale={setSelectedSale}
          onOpenCreate={openCreate}
          onMoveSale={moveSale}
        />
      </main>

      {(formStatus || selectedSale) && (
        <SaleFormPanel
          key={selectedSale?.id ?? formStatus}
          sale={selectedSale}
          initialStatus={selectedSale?.status ?? formStatus ?? "LEAD"}
          customers={customers}
          isSaving={isSaving}
          error={error}
          onClose={closeForm}
          onCreate={createSale}
          onUpdate={updateSale}
          onDelete={deleteSale}
        />
      )}
    </div>
  );
}
