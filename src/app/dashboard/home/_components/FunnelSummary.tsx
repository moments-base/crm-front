import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CustomerFunnelStatus } from "@/types/funnel";
import { DASHBOARD_FUNNEL_STAGES } from "../_constants/funnelStages";

type FunnelSummaryProps = { funnelCount: number; activeFunnels: number; stageCounts: Record<CustomerFunnelStatus, number>; isLoading: boolean };

export default function FunnelSummary({ funnelCount, activeFunnels, stageCounts, isLoading }: FunnelSummaryProps) {
  return (
    <section className="rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex items-center justify-between"><div><h2 className="text-sm font-bold text-brand-deep">고객 관계 단계</h2><p className="mt-1 text-[11px] text-brand-teal/60">연락부터 계약까지, 현재 관계의 진행 상태입니다.</p></div><Link href="/dashboard/customer/funnels" aria-label="고객 관계 단계 보기" className="grid h-8 w-8 place-items-center rounded-lg text-brand-teal/55 hover:bg-brand-cyan/8 hover:text-brand-deep"><ArrowRight className="h-4 w-4" /></Link></div>
      <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-brand-teal/10">{funnelCount > 0 && DASHBOARD_FUNNEL_STAGES.map((stage) => <span key={stage.id} className={stage.bar} style={{ width: `${((stageCounts[stage.id] ?? 0) / funnelCount) * 100}%` }} />)}</div>
      <div className="mt-5 grid grid-cols-5 gap-1">{DASHBOARD_FUNNEL_STAGES.map((stage) => <div key={stage.id} className="text-center"><p className={`text-lg font-extrabold ${stage.color}`}>{isLoading ? "-" : stageCounts[stage.id] ?? 0}</p><p className="mt-1 text-[10px] font-semibold text-brand-teal/55">{stage.label}</p></div>)}</div>
      <div className="mt-6 rounded-xl bg-brand-deep px-4 py-3.5 text-white"><p className="text-[11px] font-semibold text-white/60">현재 고객 관계</p><p className="mt-1 text-[13px] font-bold">{funnelCount ? `전체 ${funnelCount}명 중 ${activeFunnels}명의 관계가 진행 중이에요.` : "아직 진행 중인 고객 관계가 없어요."}</p></div>
    </section>
  );
}
