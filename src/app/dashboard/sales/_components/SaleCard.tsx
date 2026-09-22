import type { DragEvent } from "react";
import type { SalePriority, SaleResponse } from "@/types/sale";
import { CalendarDays, Check, FileText } from "lucide-react";

const PRIORITY_TAGS: Record<SalePriority, { label: string; className: string }> = {
  HIGH: { label: "높음", className: "bg-highlight/15 text-highlight border border-highlight/30" },
  MEDIUM: { label: "보통", className: "bg-accent/15 text-primary border border-accent/30" },
  LOW: { label: "낮음", className: "bg-slate-100 text-sub border border-slate-200/60" },
};

const AVATAR_COLORS = [
  "bg-primary text-white",
  "bg-sub text-white",
  "bg-accent text-white",
  "bg-highlight text-white",
  "bg-brand-deep text-white",
  "bg-brand-teal text-white",
];

function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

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
  const priority = PRIORITY_TAGS[sale.priority] || PRIORITY_TAGS.MEDIUM;
  const avatarColor = getAvatarColor(sale.customerName || "영업");
  const isWon = sale.status === "WON";

  return (
    <article
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onOpen}
      className={`group relative cursor-pointer rounded-2xl border border-primary/15 bg-white p-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sub/40 hover:shadow-sm active:scale-[0.99] md:cursor-grab md:p-4 md:active:cursor-grabbing ${
        isDragging ? "opacity-30 scale-95" : ""
      }`}
    >
      {/* Top Title */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[13px] sm:text-[14px] font-bold text-primary leading-snug tracking-tight group-hover:text-sub transition-colors">
          {sale.title}
        </h3>
      </div>

      {/* Description / Summary Note */}
      {sale.summary ? (
        <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-slate-600">
          {sale.summary}
        </p>
      ) : (
        <p className="mt-1.5 text-[12px] text-slate-400 italic">
          {sale.customerAffiliation ? `${sale.customerAffiliation} 연계 영업` : "영업 진행 중"}
        </p>
      )}

      {/* Middle Tag Badge & Avatar Row */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {sale.amount > 0 ? (
            <span className="rounded-lg bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-primary border border-accent/30 sm:px-2.5 sm:py-1 sm:text-[11px]">
              {formatCurrency(Number(sale.amount))}
            </span>
          ) : (
            <span className={`rounded-lg px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:py-1 sm:text-[11px] ${priority.className}`}>
              {priority.label}
            </span>
          )}
          {sale.customerAffiliation && (
            <span className="truncate rounded-lg bg-sub/10 px-2 py-0.5 text-[10px] font-semibold text-primary border border-sub/20 max-w-[120px]">
              {sale.customerAffiliation}
            </span>
          )}
        </div>

        {/* Right: Avatar Circle + Customer Name */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
          >
            {sale.customerName ? sale.customerName.slice(0, 1) : "영"}
          </span>
          <span className="truncate text-xs font-semibold text-slate-700 max-w-[90px]">
            {sale.customerName}
          </span>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-semibold text-slate-400">
            #{sale.id.slice(0, 4).toUpperCase()}
          </span>
          {sale.summary && (
            <span className="inline-flex items-center gap-0.5 text-sub">
              <FileText className="h-3 w-3" />
            </span>
          )}
        </div>

        {isWon ? (
          <span className="inline-flex items-center gap-1 font-bold text-highlight">
            <Check className="h-3.5 w-3.5 text-highlight" strokeWidth={2.5} /> 계약 완료
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 font-medium text-slate-500">
            <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
            {sale.deadline ? formatDate(sale.deadline) : formatDate(sale.createdAt)}
          </span>
        )}
      </div>
    </article>
  );
}

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("ko-KR", { month: "short", day: "numeric" }).format(
      new Date(value)
    );
  } catch {
    return value;
  }
}

function formatCurrency(amount: number): string {
  return amount
    ? `₩${Math.round(amount / 10000).toLocaleString("ko-KR")}만`
    : "₩0";
}
