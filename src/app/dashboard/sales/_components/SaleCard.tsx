import type { DragEvent } from "react";
import type { SalePriority, SaleResponse } from "@/types/sale";
import { CalendarDays, Check, FileText } from "lucide-react";

const PRIORITY_TAGS: Record<SalePriority, { label: string; className: string }> = {
  HIGH: { label: "높음", className: "bg-[#FF9A00]/15 text-[#b45309] border border-[#FF9A00]/30" },
  MEDIUM: { label: "보통", className: "bg-[#44A1A4]/15 text-[#224248] border border-[#44A1A4]/30" },
  LOW: { label: "낮음", className: "bg-slate-100 text-slate-600 border border-slate-200/60" },
};

const AVATAR_COLORS = [
  "bg-[#224248] text-white",
  "bg-[#325E6A] text-white",
  "bg-[#44A1A4] text-white",
  "bg-[#FF9A00] text-white",
  "bg-[#1b5e60] text-white",
  "bg-[#b45309] text-white",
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
      className={`group relative cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_4px_20px_rgba(34,66,72,0.055)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#325E6A]/40 hover:shadow-[0_8px_30px_rgba(34,66,72,0.1)] active:scale-[0.99] md:cursor-grab md:p-4 md:active:cursor-grabbing ${
        isDragging ? "opacity-30 scale-95" : ""
      }`}
    >
      {/* Top Title */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[13px] sm:text-[14px] font-bold text-[#224248] leading-snug tracking-tight group-hover:text-[#325E6A] transition-colors">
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
            <span className="rounded-lg bg-[#44A1A4]/15 px-2 py-0.5 text-[10px] font-bold text-[#224248] border border-[#44A1A4]/30 sm:px-2.5 sm:py-1 sm:text-[11px]">
              {formatCurrency(Number(sale.amount))}
            </span>
          ) : (
            <span className={`rounded-lg px-2 py-0.5 text-[10px] font-semibold sm:px-2.5 sm:py-1 sm:text-[11px] ${priority.className}`}>
              {priority.label}
            </span>
          )}
          {sale.customerAffiliation && (
            <span className="truncate rounded-lg bg-[#325E6A]/10 px-2 py-0.5 text-[10px] font-semibold text-[#224248] border border-[#325E6A]/20 max-w-[120px]">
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
            <span className="inline-flex items-center gap-0.5 text-[#325E6A]">
              <FileText className="h-3 w-3" />
            </span>
          )}
        </div>

        {isWon ? (
          <span className="inline-flex items-center gap-1 font-bold text-[#b45309]">
            <Check className="h-3.5 w-3.5 text-[#FF9A00]" strokeWidth={2.5} /> 계약 완료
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
