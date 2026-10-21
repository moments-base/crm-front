import Link from "next/link";
import { ArrowRight, Inbox, RefreshCw, Sparkles, UserPlus } from "lucide-react";
import type { ManageHomeResponse } from "@/types/mail";

type TodayActionSummaryProps = {
  home: ManageHomeResponse;
  isLoading: boolean;
  onRefresh: () => void;
};

function formatPeriodStart(value: string, timezone: string) {
  if (!value) return "오늘 0시 이후";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "오늘 집계";
  return `${new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: timezone || "Asia/Seoul",
  }).format(date)} 이후`;
}

export default function TodayActionSummary({
  home,
  isLoading,
  onRefresh,
}: TodayActionSummaryProps) {
  const periodLabel = formatPeriodStart(home.periodStart, home.timezone);

  return (
    <section aria-labelledby="today-action-title" className="overflow-hidden rounded-[24px] border border-brand-deep/10 bg-white shadow-[0_18px_50px_rgba(34,66,72,0.08)]">
      <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
        <div className="relative overflow-hidden bg-brand-deep px-6 py-7 text-white sm:px-8 sm:py-9">
          <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[42px] border-brand-cyan/10" />
          <div className="relative">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-cyan">
              <Sparkles className="h-4 w-4" />
              지금 가장 먼저 할 일
            </div>
            <p className="mt-5 text-sm font-medium text-white/65">답장해야 하는 이메일</p>
            <div className="mt-1 flex items-end gap-2">
              {isLoading ? (
                <span className="h-14 w-28 animate-pulse rounded-xl bg-white/10" />
              ) : (
                <>
                  <strong id="today-action-title" className="text-5xl font-black tracking-[-0.05em] sm:text-6xl">
                    {home.pendingReplyCount.toLocaleString("ko-KR")}
                  </strong>
                  <span className="pb-1.5 text-lg font-bold text-white/75">건</span>
                </>
              )}
            </div>
            <p className="mt-3 max-w-xl text-xs leading-5 text-white/60">
              최근 메시지가 고객에게서 온 대화만 집계합니다. 답장을 보내면 목록과 건수가 갱신됩니다.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link href="/dashboard/customer/mail?view=pending" className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-extrabold text-brand-deep shadow-lg shadow-black/10 transition hover:bg-brand-cyan/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                답장하기 <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/dashboard/customer/mail?compose=1" className="inline-flex h-11 items-center rounded-xl border border-white/20 px-4 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                이메일 보내기
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <Metric icon={Inbox} label="새로 도착한 답장" value={home.newReplyThreadCount} isLoading={isLoading} />
            <Metric icon={UserPlus} label="새 리드" value={home.newLeadCount} isLoading={isLoading} />
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-[11px] text-brand-teal/60">
            <span>{periodLabel} · {home.timezone || "Asia/Seoul"}</span>
            <button type="button" onClick={onRefresh} disabled={isLoading} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-brand-teal transition hover:bg-brand-cyan/8 hover:text-brand-deep disabled:opacity-40" aria-label="오늘 할 일 새로고침">
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ icon: Icon, label, value, isLoading }: { icon: typeof Inbox; label: string; value: number; isLoading: boolean }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-brand-teal/10 bg-slate-50/70 p-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-cyan/10 text-brand-teal"><Icon className="h-4 w-4" /></span>
      <div>
        <p className="text-[11px] font-semibold text-brand-teal/65">{label}</p>
        {isLoading ? <span className="mt-1 block h-6 w-14 animate-pulse rounded bg-brand-teal/10" /> : <p className="mt-0.5 text-xl font-black text-brand-deep">{value.toLocaleString("ko-KR")}<span className="ml-1 text-xs font-semibold text-brand-teal/55">건</span></p>}
      </div>
    </div>
  );
}
