"use client";

import { useState } from "react";
import { MoreHorizontal, Plus } from "lucide-react";
import type { SaleResponse, SaleStatus } from "@/types/sale";
import SaleCard from "./SaleCard";

export interface StageConfig {
  id: SaleStatus;
  label: string;
  color: string;
  badge: string;
}

export const STAGES: StageConfig[] = [
  { id: "LEAD", label: "신규 리드", color: "bg-slate-400/70", badge: "bg-white/70 text-slate-500" },
  { id: "REVIEW", label: "검토 중", color: "bg-violet-400/70", badge: "bg-white/70 text-violet-500" },
  { id: "PROPOSAL_NEGOTIATION", label: "제안 · 협상", color: "bg-blue-400/70", badge: "bg-white/70 text-blue-500" },
  { id: "WON", label: "계약 완료", color: "bg-emerald-400/70", badge: "bg-white/70 text-emerald-600" },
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
    <section className="mt-5 grid min-h-[620px] grid-cols-1 gap-3 pb-5 md:grid-cols-2 xl:grid-cols-4">
      {STAGES.map((stage) => {
        const items = sales.filter((sale) => sale.status === stage.id);
        const total = items.reduce((sum, sale) => sum + Number(sale.amount), 0);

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
            className={`min-w-0 rounded-lg border p-2.5 transition-colors ${
              dropStage === stage.id
                ? "border-blue-200 bg-blue-50/30"
                : "border-black/[0.055] bg-[#f3f4f5]"
            }`}
          >
            <div className="mb-2.5 flex items-center justify-between px-1 py-0.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${stage.color}`} />
                <h2 className="truncate text-xs font-semibold">{stage.label}</h2>
                <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${stage.badge}`}>
                  {items.length}
                </span>
              </div>
              <button
                type="button"
                aria-label={`${stage.label} 메뉴`}
                className="grid h-6 w-6 place-items-center rounded text-foreground/35 hover:bg-white"
              >
                <MoreHorizontal className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mb-2.5 flex items-center justify-between rounded-md bg-white/60 px-2.5 py-2 text-[10px] text-foreground/40">
              <span>단계 합계</span>
              <strong className="font-semibold text-foreground/60">{formatCurrency(total)}</strong>
            </div>

            <div className="space-y-2">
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
              {isLoading && <div className="h-24 animate-pulse rounded-md bg-white/70" />}
              {!isLoading && items.length === 0 && (
                <div className="rounded-md border border-dashed border-black/10 px-3 py-10 text-center text-[11px] text-foreground/35">
                  영업 기회가 없습니다.
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenCreate(stage.id)}
              className="mt-2.5 flex h-8 w-full items-center justify-center gap-1 rounded-md text-[11px] font-medium text-foreground/40 hover:bg-white hover:text-foreground/65"
            >
              <Plus className="h-3 w-3" />
              새 영업 기회
            </button>
          </div>
        );
      })}
    </section>
  );
}

function formatCurrency(amount: number): string {
  return amount
    ? `₩${Math.round(amount / 10000).toLocaleString("ko-KR")}만`
    : "₩0";
}