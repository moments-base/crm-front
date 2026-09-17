import type { DragEvent } from "react";
import type { CustomerFunnelPriority, CustomerFunnelResponse } from "@/types/funnel";
import { CalendarDays, Check, FileText, MoreHorizontal } from "lucide-react";

const PRIORITY_TAGS: Record<CustomerFunnelPriority, { label: string; className: string }> = {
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

interface CustomerFunnelCardProps {
  funnel: CustomerFunnelResponse;
  isDragging: boolean;
  onOpen: () => void;
  onDragStart: (event: DragEvent<HTMLElement>) => void;
  onDragEnd: () => void;
}

export default function CustomerFunnelCard({
  funnel,
  isDragging,
  onOpen,
  onDragStart,
  onDragEnd,
}: CustomerFunnelCardProps) {
  const priority = PRIORITY_TAGS[funnel.priority] || PRIORITY_TAGS.MEDIUM;
  const avatarColor = getAvatarColor(funnel.customerName || "고객");
  const isLoyal = funnel.status === "LOYAL";

  return (
    <article
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onOpen}
      className={`group relative cursor-grab rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_4px_20px_rgba(34,66,72,0.055)] transition-all duration-200 hover:-translate-y-1 hover:border-[#325E6A]/40 hover:shadow-[0_8px_30px_rgba(34,66,72,0.1)] active:cursor-grabbing ${
        isDragging ? "opacity-30 scale-95" : ""
      }`}
    >
      {/* Top Title & More Icon */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[14px] font-bold text-[#224248] leading-snug tracking-tight group-hover:text-[#325E6A] transition-colors">
          {funnel.title}
        </h3>
        <button
          type="button"
          aria-label={`${funnel.title} 메뉴`}
          onClick={(event) => event.stopPropagation()}
          className="grid h-6 w-6 shrink-0 place-items-center rounded-lg text-slate-300 opacity-0 transition-opacity hover:bg-slate-100 hover:text-[#224248] group-hover:opacity-100"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Description / Summary Note */}
      {funnel.summary ? (
        <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-slate-600">
          {funnel.summary}
        </p>
      ) : (
        <p className="mt-1.5 text-[12px] text-slate-400 italic">
          {funnel.customerAffiliation ? `${funnel.customerAffiliation} 연계 고객` : "퍼널 진행 중"}
        </p>
      )}

      {/* Middle Tag Badge & Avatar Row */}
      <div className="mt-3.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${priority.className}`}>
            {priority.label}
          </span>
          {funnel.customerAffiliation && (
            <span className="truncate rounded-lg bg-[#325E6A]/10 px-2 py-0.5 text-[10px] font-semibold text-[#224248] border border-[#325E6A]/20 max-w-[100px]">
              {funnel.customerAffiliation}
            </span>
          )}
        </div>

        {/* Right: Avatar Circle + Customer Name */}
        <div className="flex items-center gap-1.5">
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
          >
            {funnel.customerName ? funnel.customerName.slice(0, 1) : "고"}
          </span>
          <span className="truncate text-xs font-semibold text-slate-700 max-w-[80px]">
            {funnel.customerName}
          </span>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-semibold text-slate-400">
            #{funnel.id.slice(0, 4).toUpperCase()}
          </span>
          {funnel.summary && (
            <span className="inline-flex items-center gap-0.5 text-[#325E6A]">
              <FileText className="h-3 w-3" />
            </span>
          )}
        </div>

        {isLoyal ? (
          <span className="inline-flex items-center gap-1 font-bold text-[#b45309]">
            <Check className="h-3.5 w-3.5 text-[#FF9A00]" strokeWidth={2.5} /> 충성 고객
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 font-medium text-slate-500">
            <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
            {funnel.targetDate ? formatDate(funnel.targetDate) : formatDate(funnel.createdAt)}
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
