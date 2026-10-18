import Link from "next/link";
import { CircleAlert, Clock3 } from "lucide-react";
import type { CustomerFunnelResponse } from "@/types/funnel";

export default function PriorityCustomers({ funnels }: { funnels: CustomerFunnelResponse[] }) {
  return (
    <section className="rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="mb-4 flex items-center justify-between"><div><h2 className="flex items-center gap-2 text-sm font-bold text-brand-deep"><CircleAlert className="h-4 w-4 text-brand-amber" />우선 확인할 고객</h2><p className="mt-1 text-[11px] text-brand-teal/60">우선순위가 높은 진행 건이에요.</p></div><span className="rounded-full bg-brand-amber/12 px-2.5 py-1 text-[10px] font-bold text-brand-amber">{funnels.length}건</span></div>
      <div className="space-y-1">{funnels.length ? funnels.map((funnel) => <Link key={funnel.id} href={`/dashboard/customer/funnels?funnelId=${encodeURIComponent(funnel.id)}`} className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-brand-amber/5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-amber/12 text-xs font-extrabold text-brand-amber">{funnel.customerName.slice(0, 1)}</span><div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-brand-deep">{funnel.customerName}</p><p className="mt-0.5 truncate text-[11px] text-brand-teal/60">{funnel.title}</p></div><div className="flex items-center gap-1 text-[10px] font-semibold text-brand-teal/55"><Clock3 className="h-3 w-3" />{funnel.targetDate || "기한 없음"}</div></Link>) : <p className="py-8 text-center text-xs text-brand-teal/55">긴급하게 확인할 고객이 없습니다.</p>}</div>
    </section>
  );
}
