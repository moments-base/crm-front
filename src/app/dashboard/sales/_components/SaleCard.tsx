import type { DragEvent } from "react";
import type { SalePriority, SaleResponse } from "@/types/sale";
import { CalendarDays, MoreHorizontal, UserRound } from "lucide-react";

const PRIORITY: Record<SalePriority, { label: string; className: string }> = {
    HIGH: { label: "높음", className: "bg-rose-50/70 text-rose-500" },
    MEDIUM: { label: "보통", className: "bg-amber-50/70 text-amber-600" },
    LOW: { label: "낮음", className: "bg-emerald-50/70 text-emerald-600" },
};

interface SaleCardProps {
    sale: SaleResponse;
    isDragging: boolean;
    onOpen: () => void;
    onDragStart: (event: DragEvent<HTMLElement>) => void;
    onDragEnd: () => void;
}

export default function SaleCard({
    sale,
    isDragging,
    onOpen,
    onDragStart,
    onDragEnd,
}: SaleCardProps) {
    const priority = PRIORITY[sale.priority];
    return (
        <article draggable onDragStart={onDragStart} onDragEnd={onDragEnd} onClick={onOpen} className={`group cursor-grab rounded-md border border-black/[0.08] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:border-black/15 hover:shadow-sm active:cursor-grabbing ${isDragging ? "opacity-40" : ""}`}>
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0"><h3 className="truncate text-[13px] font-semibold">{sale.title}</h3><p className="mt-1 truncate text-[11px] text-foreground/45">{sale.customerName}{sale.customerAffiliation ? ` · ${sale.customerAffiliation}` : ""}</p></div>
                <button
                    type="button"
                    aria-label={`${sale.title} 메뉴`}
                    onClick={(event) => event.stopPropagation()}
                    className="grid h-6 w-6 shrink-0 place-items-center rounded text-foreground/20 opacity-0 hover:bg-primary/5 hover:text-foreground group-hover:opacity-100"
                >
                    <MoreHorizontal className="h-3.5 w-3.5" />
                </button>
            </div>
            {sale.summary && <p className="mt-3 line-clamp-2 text-[11px] leading-4 text-foreground/50">{sale.summary}</p>}
            <div className="mt-3 flex items-center justify-between"><strong className="text-xs font-semibold">{formatCurrency(Number(sale.amount))}</strong><span className={`rounded px-1.5 py-0.5 text-[9px] font-semibold ${priority.className}`}>{priority.label}</span></div>
            <div className="mt-3 flex items-center justify-between border-t border-black/[0.05] pt-2.5 text-[10px] text-foreground/40"><span className="inline-flex items-center gap-1"><UserRound className="h-3 w-3" />{sale.customerName.slice(0, 5)}</span><span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" />{formatDate(sale.deadline)}</span></div>
        </article>
    );
}

function formatDate(value: string) { return new Intl.DateTimeFormat("ko-KR", { month: "short", day: "numeric" }).format(new Date(value)); }

function formatCurrency(amount: number) { return amount ? `₩${Math.round(amount / 10000).toLocaleString("ko-KR")}만` : "₩0"; }

