import { CalendarDays, Mail, MoreHorizontal, Phone } from "lucide-react";
import type { CustomerListResponse } from "@/types/customer";

interface CustomerCardProps {
  customer: CustomerListResponse;
  onOpen: () => void;
}

export default function CustomerCard({ customer, onOpen }: CustomerCardProps) {
  return (
    <article onClick={onOpen} className="group cursor-pointer rounded-md border border-black/[0.08] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:-translate-y-0.5 hover:border-black/15 hover:shadow-sm">
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{customer.name.slice(0, 1)}</span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-[13px] font-semibold">{customer.name}</h2>
          <p className="mt-1 truncate text-[11px] text-foreground/45">{customer.affiliation || "소속 정보 없음"}</p>
        </div>
        <button type="button" aria-label={`${customer.name} 메뉴`} onClick={(event) => event.stopPropagation()} className="grid h-6 w-6 shrink-0 place-items-center rounded text-foreground/20 opacity-0 hover:bg-primary/5 hover:text-foreground group-hover:opacity-100">
          <MoreHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="mt-4 space-y-2 text-[11px] text-foreground/50">
        <p className="flex min-w-0 items-center gap-2"><Mail className="h-3.5 w-3.5 shrink-0 text-foreground/30" /><span className="truncate">{customer.email || "이메일 없음"}</span></p>
        <p className="flex min-w-0 items-center gap-2"><Phone className="h-3.5 w-3.5 shrink-0 text-foreground/30" /><span className="truncate">{customer.phoneNumber || "전화번호 없음"}</span></p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-black/[0.05] pt-3 text-[10px] text-foreground/35">
        <span>고객 정보</span>
        <time dateTime={customer.createdAt} className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" />{new Date(customer.createdAt).toLocaleDateString("ko-KR")}</time>
      </div>
    </article>
  );
}
