import type { DragEvent } from "react";
import type { CustomerFunnelResponse } from "@/types/funnel";
import { CalendarDays, Check } from "lucide-react";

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
  const avatarColor = getAvatarColor(funnel.customerName || "고객");
  const isLoyal = funnel.status === "LOYAL";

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
      {/* Customer */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xs sm:text-sm font-bold text-primary leading-snug tracking-tight group-hover:text-sub transition-colors">
          {funnel.customerName}
        </h3>
      </div>

      {funnel.customerEmail ? (
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {funnel.customerEmail}
        </p>
      ) : (
        <p className="mt-1.5 text-xs text-slate-400 italic">
          {funnel.customerAffiliation
            ? `${funnel.customerAffiliation} 연계 고객`
            : "퍼널 진행 중"}
        </p>
      )}

      {/* Affiliation & Avatar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {funnel.customerAffiliation && (
            <span className="truncate rounded-lg bg-sub/10 px-2 py-0.5 text-mini font-semibold text-primary border border-sub/20 max-w-[120px]">
              {funnel.customerAffiliation}
            </span>
          )}
        </div>

        {/* Right: Avatar Circle + Customer Name */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-mini font-bold ring-2 ring-white shadow-xs ${avatarColor}`}
          >
            {funnel.customerName ? funnel.customerName.slice(0, 1) : "고"}
          </span>
          <span className="truncate text-xs font-semibold text-slate-700 max-w-[90px]">
            {funnel.customerPhoneNumber || "연락처 없음"}
          </span>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-mini text-slate-400">
        {isLoyal ? (
          <span className="inline-flex items-center gap-1 font-bold text-highlight">
            <Check className="h-3.5 w-3.5 text-highlight" strokeWidth={2.5} />{" "}
            계약 단계
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 font-medium text-slate-500">
            <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
            등록 {formatDate(funnel.createdAt)}
          </span>
        )}
      </div>
    </article>
  );
}

function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("ko-KR", {
      month: "short",
      day: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}
