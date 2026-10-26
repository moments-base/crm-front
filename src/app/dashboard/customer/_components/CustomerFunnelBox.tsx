"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type {
  CustomerFunnelResponse,
  CustomerFunnelStatus,
} from "@/types/funnel";
import CustomerFunnelCard from "./CustomerFunnelCard";

interface StageDisplayConfig {
  id: CustomerFunnelStatus;
  label: string;
  lineClass: string;
  pillClass: string;
}

export const STAGES: StageDisplayConfig[] = [
  {
    id: "POTENTIAL",
    label: "연락",
    lineClass: "bg-primary",
    pillClass: "bg-primary/10 text-primary",
  },
  {
    id: "INTERESTED",
    label: "답장",
    lineClass: "bg-sub",
    pillClass: "bg-sub/10 text-sub",
  },
  {
    id: "ACTIVE",
    label: "검토",
    lineClass: "bg-accent",
    pillClass: "bg-accent/15 text-primary",
  },
  {
    id: "LOYAL",
    label: "계약",
    lineClass: "bg-highlight",
    pillClass: "bg-highlight/15 text-highlight",
  },
];

interface CustomerFunnelBoxProps {
  funnels: CustomerFunnelResponse[];
  isLoading?: boolean;
  onSelectFunnel: (funnel: CustomerFunnelResponse) => void;
  onOpenCreate: (status: CustomerFunnelStatus) => void;
  onMoveFunnel: (
    funnelId: string,
    status: CustomerFunnelStatus,
  ) => void | Promise<void>;
}

export default function CustomerFunnelBox({
  funnels,
  isLoading = false,
  onSelectFunnel,
  onOpenCreate,
  onMoveFunnel,
}: CustomerFunnelBoxProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropStage, setDropStage] = useState<CustomerFunnelStatus | null>(null);
  const [mobileActiveStage, setMobileActiveStage] = useState<
    CustomerFunnelStatus | "ALL"
  >("ALL");

  const handleDrop = async (status: CustomerFunnelStatus) => {
    if (!draggedId) return;
    const targetId = draggedId;
    setDraggedId(null);
    setDropStage(null);
    await onMoveFunnel(targetId, status);
  };

  const visibleStages =
    mobileActiveStage === "ALL"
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
              ? "bg-primary text-white shadow-xs"
              : "border border-primary/15 bg-white text-sub hover:bg-slate-50"
          }`}
        >
          <span>전체</span>
          <span
            className={`rounded-full px-1.5 py-0.2 text-mini font-extrabold ${
              mobileActiveStage === "ALL"
                ? "bg-white/20 text-white"
                : "bg-slate-100 text-sub"
            }`}
          >
            {funnels.length}
          </span>
        </button>

        {STAGES.map((stage) => {
          const count = funnels.filter(
            (item) => item.status === stage.id,
          ).length;
          const isActive = mobileActiveStage === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setMobileActiveStage(stage.id)}
              className={`flex h-8 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-all ${
                isActive
                  ? "bg-primary text-white shadow-xs"
                  : "border border-primary/15 bg-white text-sub hover:bg-slate-50"
              }`}
            >
              <span>{stage.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-mini font-extrabold ${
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
          const items = funnels.filter((item) => item.status === stage.id);
          return (
            <div
              key={stage.id}
              className="rounded-2xl border border-primary/10 bg-slate-50/50 p-3"
            >
              {/* Stage Header */}
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${stage.lineClass}`}
                  />
                  <h2 className="text-xs font-bold text-primary">
                    {stage.label}
                  </h2>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-mini font-bold ${stage.pillClass}`}
                  >
                    {items.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenCreate(stage.id)}
                  className="inline-flex h-7 items-center gap-1 rounded-lg bg-white px-2 text-mini font-semibold text-primary border border-primary/15 shadow-2xs hover:bg-slate-50"
                >
                  <Plus className="h-3 w-3" /> 추가
                </button>
              </div>

              {/* Cards */}
              <div className="space-y-3">
                {items.map((funnel) => (
                  <CustomerFunnelCard
                    key={funnel.id}
                    funnel={funnel}
                    isDragging={false}
                    onOpen={() => onSelectFunnel(funnel)}
                    onDragStart={() => {}}
                    onDragEnd={() => {}}
                  />
                ))}

                {isLoading && (
                  <div className="h-28 animate-pulse rounded-2xl border border-primary/10 bg-white" />
                )}

                {!isLoading && items.length === 0 && (
                  <div className="rounded-xl border border-dashed border-primary/15 bg-white/60 px-3 py-8 text-center text-xs font-medium text-slate-400">
                    해당 단계의 고객 퍼널이 없습니다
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
          const items = funnels.filter((item) => item.status === stage.id);

          return (
            <div
              key={stage.id}
              onDragOver={(event) => {
                event.preventDefault();
                setDropStage(stage.id);
              }}
              onDragLeave={(event) => {
                if (
                  !event.currentTarget.contains(event.relatedTarget as Node)
                ) {
                  setDropStage(null);
                }
              }}
              onDrop={() => void handleDrop(stage.id)}
              className={`flex min-w-0 flex-col rounded-2xl p-2 transition-all duration-200 ${
                dropStage === stage.id
                  ? "bg-accent/10 ring-2 ring-accent/60 ring-dashed"
                  : "bg-transparent"
              }`}
            >
              {/* Column Header */}
              <div className="mb-3 px-1">
                <div className="flex items-center justify-between pb-2">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
                      {stage.label}
                    </h2>
                    <span
                      className={`grid h-5 min-w-[20px] place-items-center rounded-full px-1.5 text-mini font-bold ${stage.pillClass}`}
                    >
                      {items.length}
                    </span>
                  </div>
                </div>

                {/* Color Accent Bar Line */}
                <div
                  className={`h-[3px] w-full rounded-full ${stage.lineClass}`}
                />
              </div>

              {/* Card List */}
              <div className="space-y-3.5">
                {items.map((funnel) => (
                  <CustomerFunnelCard
                    key={funnel.id}
                    funnel={funnel}
                    isDragging={draggedId === funnel.id}
                    onOpen={() => onSelectFunnel(funnel)}
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = "move";
                      setDraggedId(funnel.id);
                    }}
                    onDragEnd={() => {
                      setDraggedId(null);
                      setDropStage(null);
                    }}
                  />
                ))}

                {isLoading && (
                  <div className="h-32 animate-pulse rounded-2xl border border-primary/15 bg-white/70 shadow-xs" />
                )}

                {!isLoading && items.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-primary/20 bg-white/50 px-3 py-14 text-center text-xs font-medium text-slate-400">
                    해당 단계의 고객 퍼널이 없습니다
                  </div>
                )}
              </div>

              {/* Bottom Quick Add Button */}
              <button
                type="button"
                onClick={() => onOpenCreate(stage.id)}
                className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-primary/20 bg-white/70 text-xs font-medium text-sub shadow-2xs transition-all hover:border-primary/40 hover:bg-white hover:text-primary hover:shadow-xs"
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
