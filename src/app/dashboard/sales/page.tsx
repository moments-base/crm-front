"use client";

import { useMemo, useState } from "react";
import { RefreshCw, Search, Plus } from "lucide-react";
import type { SaleRequest, SaleResponse, SaleStatus } from "@/types/sale";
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
      [sale.title, sale.customerName, sale.customerAffiliation || ""].some((value) =>
        value.toLowerCase().includes(keyword)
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
      amount: Number(sale.amount),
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
        <header className="mb-7 flex items-center justify-between">
          <div>
            <h1 className="text-[25px] font-semibold tracking-tight">영업</h1>
            <p className="mt-1 text-[13px] text-foreground/50">영업 기회와 진행 단계를 관리하세요.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadSales()}
              disabled={isLoading}
              aria-label="영업 기회 새로고침"
              className="grid h-8 w-8 place-items-center rounded-md border border-primary/10 bg-white text-foreground/50 transition-colors hover:bg-primary/5 hover:text-foreground disabled:opacity-40"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
            <button type="button" onClick={() => openCreate()} className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-85"><Plus className="h-3.5 w-3.5" />영업 기회 추가</button>
          </div>
        </header>

        <div className="mb-4 flex justify-end">
          <label className="relative block w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-foreground/35" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="영업 기회 검색" className="h-8 w-full rounded-md border border-primary/10 bg-white pl-8 pr-3 text-[13px] outline-none placeholder:text-foreground/35 focus:border-primary/30" />
          </label>
        </div>

        {error && !formStatus && !selectedSale && <p role="alert" className="mt-4 rounded-md bg-red-50 px-4 py-3 text-xs text-red-600">{error}</p>}

        <SaleBox
          sales={filteredSales}
          isLoading={isLoading}
          onSelectSale={setSelectedSale}
          onOpenCreate={openCreate}
          onMoveSale={moveSale}
        />
      </main>

      {(formStatus || selectedSale) && <SaleFormPanel key={selectedSale?.id ?? formStatus} sale={selectedSale} initialStatus={selectedSale?.status ?? formStatus ?? "LEAD"} customers={customers} isSaving={isSaving} error={error} onClose={closeForm} onCreate={createSale} onUpdate={updateSale} onDelete={deleteSale} />}
    </div>
  );
}

