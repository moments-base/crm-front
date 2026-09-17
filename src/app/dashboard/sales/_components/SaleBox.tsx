"use client";

import { useState } from "react";
import { MoreHorizontal, Plus } from "lucide-react";
import type { SaleResponse, SaleStatus } from "@/types/sale";
import SaleCard from "./SaleCard";

interface StageDisplayConfig {
  id: SaleStatus;
  label: string;
  lineClass: string;
  pillClass: string;
}

export const STAGES: StageDisplayConfig[] = [
  { id: "LEAD", label: "신규 리드", lineClass: "bg-[#224248]", pillClass: "bg-[#224248]/10 text-[#224248]" },
  { id: "REVIEW", label: "검토 중", lineClass: "bg-[#325E6A]", pillClass: "bg-[#325E6A]/10 text-[#325E6A]" },
  { id: "PROPOSAL_NEGOTIATION", label: "제안 · 협상", lineClass: "bg-[#44A1A4]", pillClass: "bg-[#44A1A4]/15 text-[#224248]" },
  { id: "WON", label: "계약 완료", lineClass: "bg-[#FF9A00]", pillClass: "bg-[#FF9A00]/15 text-[#b45309]" },
];

interface SaleBoxProps {
  sales: SaleResponse[];
  isLoading?: boolean;
  onSelectSale: (sale: SaleResponse) => void;
  onOpenCreate: (status: SaleStatus) => void;
  onMoveSale: (saleId: string, status: SaleStatus) => void | Promise<void>;
}

export default function SaleBox({
  sales,
  isLoading = false,
  onSelectSale,
  onOpenCreate,
  onMoveSale,
}: SaleBoxProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropStage, setDropStage] = useState<SaleStatus | null>(null);

  const handleDrop = async (status: SaleStatus) => {
    if (!draggedId) return;
    const targetId = draggedId;
    setDraggedId(null);
    setDropStage(null);
    await onMoveSale(targetId, status);
  };

  return (
    <section className="mt-5 grid min-h-[640px] grid-cols-1 items-start gap-5 pb-8 md:grid-cols-2 xl:grid-cols-4">
      {STAGES.map((stage) => {
        const items = sales.filter((item) => item.status === stage.id);

        return (
          <div
            key={stage.id}
            onDragOver={(event) => {
              event.preventDefault();
              setDropStage(stage.id);
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setDropStage(null);
              }
            }}
            onDrop={() => void handleDrop(stage.id)}
            className={`flex min-w-0 flex-col rounded-2xl p-2 transition-all duration-200 ${
              dropStage === stage.id
                ? "bg-[#44A1A4]/10 ring-2 ring-[#44A1A4]/60 ring-dashed"
                : "bg-transparent"
            }`}
          >
            {/* Column Header */}
            <div className="mb-3 px-1">
              <div className="flex items-center justify-between pb-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#224248]">
                    {stage.label}
                  </h2>
                  <span className={`grid h-5 min-w-[20px] place-items-center rounded-full px-1.5 text-[11px] font-bold ${stage.pillClass}`}>
                    {items.length}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`${stage.label} 메뉴`}
                  className="grid h-6 w-6 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/60 hover:text-[#224248]"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>

              {/* Colored Line Bar */}
              <div className={`h-[3px] w-full rounded-full ${stage.lineClass}`} />
            </div>

            {/* Card List */}
            <div className="space-y-3.5">
              {items.map((sale) => (
                <SaleCard
                  key={sale.id}
                  sale={sale}
                  isDragging={draggedId === sale.id}
                  onOpen={() => onSelectSale(sale)}
                  onDragStart={(event) => {
                    event.dataTransfer.effectAllowed = "move";
                    setDraggedId(sale.id);
                  }}
                  onDragEnd={() => {
                    setDraggedId(null);
                    setDropStage(null);
                  }}
                />
              ))}

              {isLoading && (
                <div className="h-32 animate-pulse rounded-2xl border border-slate-200/80 bg-white/70 shadow-xs" />
              )}

              {!isLoading && items.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-200/90 bg-white/50 px-3 py-14 text-center text-xs font-medium text-slate-400">
                  영업 기회가 없습니다
                </div>
              )}
            </div>

            {/* Bottom Quick Add Button */}
            <button
              type="button"
              onClick={() => onOpenCreate(stage.id)}
              className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300/80 bg-white/70 text-xs font-medium text-slate-500 shadow-2xs transition-all hover:border-[#224248]/40 hover:bg-white hover:text-[#224248] hover:shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </section>
  );
}