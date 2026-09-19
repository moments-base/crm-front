"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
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
  const [mobileActiveStage, setMobileActiveStage] = useState<SaleStatus | "ALL">("ALL");

  const handleDrop = async (status: SaleStatus) => {
    if (!draggedId) return;
    const targetId = draggedId;
    setDraggedId(null);
    setDropStage(null);
    await onMoveSale(targetId, status);
  };

  const visibleStages = mobileActiveStage === "ALL" 
    ? STAGES 
    : STAGES.filter((s) => s.id === mobileActiveStage);

  return (
    <>
      {/* Mobile Stage Selector Tabs (md:hidden) */}
      <div className="no-scrollbar -mx-4 mb-4 flex gap-1.5 overflow-x-auto px-4 pb-1 md:hidden">
        <button
          type="button"
          onClick={() => setMobileActiveStage("ALL")}
          className={`flex h-8 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-all ${
            mobileActiveStage === "ALL"
              ? "bg-[#224248] text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <span>전체</span>
          <span
            className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
              mobileActiveStage === "ALL" ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            {sales.length}
          </span>
        </button>

        {STAGES.map((stage) => {
          const count = sales.filter((item) => item.status === stage.id).length;
          const isActive = mobileActiveStage === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setMobileActiveStage(stage.id)}
              className={`flex h-8 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-all ${
                isActive
                  ? "bg-[#224248] text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span>{stage.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                  isActive ? "bg-white/20 text-white" : stage.pillClass
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Stage Cards View (md:hidden) */}
      <div className="space-y-6 md:hidden">
        {visibleStages.map((stage) => {
          const items = sales.filter((item) => item.status === stage.id);
          return (
            <div key={stage.id} className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3">
              {/* Stage Header */}
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${stage.lineClass}`} />
                  <h2 className="text-xs font-bold text-[#224248]">{stage.label}</h2>
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${stage.pillClass}`}>
                    {items.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCreate(stage.id)}
                  className="inline-flex h-7 items-center gap-1 rounded-lg bg-white px-2 text-[11px] font-semibold text-[#224248] border border-slate-200 shadow-2xs hover:bg-slate-50"
                >
                  <Plus className="h-3 w-3" /> 추가
                </button>
              </div>

              {/* Cards */}
              <div className="space-y-3">
                {items.map((sale) => (
                  <SaleCard
                    key={sale.id}
                    sale={sale}
                    isDragging={false}
                    onOpen={() => onSelectSale(sale)}
                    onDragStart={() => {}}
                    onDragEnd={() => {}}
                  />
                ))}

                {isLoading && (
                  <div className="h-28 animate-pulse rounded-2xl border border-slate-200/80 bg-white" />
                )}

                {!isLoading && items.length === 0 && (
                  <div className="rounded-xl border border-dashed border-slate-200 bg-white/60 px-3 py-8 text-center text-xs font-medium text-slate-400">
                    영업 기회가 없습니다
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop / Tablet Kanban Grid (hidden md:grid) */}
      <section className="mt-5 hidden min-h-[640px] grid-cols-1 items-start gap-5 pb-8 md:grid md:grid-cols-2 xl:grid-cols-4">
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
    </>
  );
}