"use client";

import { useMemo, useState } from "react";
import {
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import type { SaleRequest, SaleResponse, SaleStatus } from "@/types/sale";
import SaleFormPanel from "./_components/SaleFormPanel";
import SaleCard from "./_components/SaleCard";
import { useCreateSale } from "./_hook/useCreateSale";
import { useDeleteSale } from "./_hook/useDeleteSale";
import { useSalesQuery } from "./_hook/useSalesQuery";
import { useUpdateSale } from "./_hook/useUpdateSale";

const STAGES: Array<{ id: SaleStatus; label: string; color: string; badge: string }> = [
  { id: "LEAD", label: "신규 리드", color: "bg-slate-400/70", badge: "bg-white/70 text-slate-500" },
  { id: "REVIEW", label: "검토 중", color: "bg-violet-400/70", badge: "bg-white/70 text-violet-500" },
  { id: "PROPOSAL_NEGOTIATION", label: "제안 · 협상", color: "bg-blue-400/70", badge: "bg-white/70 text-blue-500" },
  { id: "WON", label: "계약 완료", color: "bg-emerald-400/70", badge: "bg-white/70 text-emerald-600" },
];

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
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropStage, setDropStage] = useState<SaleStatus | null>(null);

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

  const moveSale = async (status: SaleStatus) => {
    const sale = sales.find((item) => item.id === draggedId);
    setDraggedId(null);
    setDropStage(null);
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

        <section className="mt-5 grid min-h-[620px] grid-cols-1 gap-3 pb-5 md:grid-cols-2 xl:grid-cols-4">
          {STAGES.map((stage) => {
            const items = filteredSales.filter((sale) => sale.status === stage.id);
            const total = items.reduce((sum, sale) => sum + Number(sale.amount), 0);
            return (
              <div
                key={stage.id}
                onDragOver={(event) => { event.preventDefault(); setDropStage(stage.id); }}
                onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDropStage(null); }}
                onDrop={() => void moveSale(stage.id)}
                className={`min-w-0 rounded-lg border p-2.5 transition-colors ${dropStage === stage.id ? "border-blue-200 bg-blue-50/30" : "border-black/[0.055] bg-[#f3f4f5]"}`}
              >
                <div className="mb-2.5 flex items-center justify-between px-1 py-0.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${stage.color}`} />
                    <h2 className="truncate text-xs font-semibold">{stage.label}</h2>
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${stage.badge}`}>{items.length}</span>
                  </div>
                  <button type="button" aria-label={`${stage.label} 메뉴`} className="grid h-6 w-6 place-items-center rounded text-foreground/35 hover:bg-white"><MoreHorizontal className="h-3.5 w-3.5" /></button>
                </div>

                <div className="mb-2.5 flex items-center justify-between rounded-md bg-white/60 px-2.5 py-2 text-[10px] text-foreground/40">
                  <span>단계 합계</span><strong className="font-semibold text-foreground/60">{formatCurrency(total)}</strong>
                </div>

                <div className="space-y-2">
                  {items.map((sale) => (
                    <SaleCard key={sale.id} sale={sale} isDragging={draggedId === sale.id} onOpen={() => setSelectedSale(sale)} onDragStart={(event) => { event.dataTransfer.effectAllowed = "move"; setDraggedId(sale.id); }} onDragEnd={() => { setDraggedId(null); setDropStage(null); }} />
                  ))}
                  {isLoading && <div className="h-24 animate-pulse rounded-md bg-white/70" />}
                  {!isLoading && items.length === 0 && <div className="rounded-md border border-dashed border-black/10 px-3 py-10 text-center text-[11px] text-foreground/35">영업 기회가 없습니다.</div>}
                </div>

                <button type="button" onClick={() => openCreate(stage.id)} className="mt-2.5 flex h-8 w-full items-center justify-center gap-1 rounded-md text-[11px] font-medium text-foreground/40 hover:bg-white hover:text-foreground/65"><Plus className="h-3 w-3" />새 영업 기회</button>
              </div>
            );
          })}
        </section>
      </main>

      {(formStatus || selectedSale) && <SaleFormPanel key={selectedSale?.id ?? formStatus} sale={selectedSale} initialStatus={selectedSale?.status ?? formStatus ?? "LEAD"} customers={customers} isSaving={isSaving} error={error} onClose={closeForm} onCreate={createSale} onUpdate={updateSale} onDelete={deleteSale} />}
    </div>
  );
}

function formatCurrency(amount: number): string {
  return amount
    ? `₩${Math.round(amount / 10000).toLocaleString("ko-KR")}만`
    : "₩0";
}
