import Link from "next/link";
import { ArrowRight, Eye, Reply, Send } from "lucide-react";
import type { GmailManageSummaryResponse } from "@/types/mail";

type EmailActivitySummaryProps = {
  summary: GmailManageSummaryResponse;
  isLoading: boolean;
  hasError: boolean;
};

export default function EmailActivitySummary({
  summary,
  isLoading,
  hasError,
}: EmailActivitySummaryProps) {
  const metrics = [
    {
      label: "발송된 이메일",
      value: summary.totalSentCount,
      icon: Send,
      tone: "bg-brand-deep/8 text-brand-deep",
    },
    {
      label: "열람된 이메일",
      value: summary.openedCount,
      icon: Eye,
      tone: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "답장받은 이메일",
      value: summary.repliedCount,
      icon: Reply,
      tone: "bg-brand-amber/12 text-brand-amber",
    },
  ];

  return (
    <section className="mb-5 rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-brand-deep">이메일 성과</h2>
          <p className="mt-1 text-mini text-brand-teal/60">
            Gmail 발송 이후 고객 반응을 한눈에 확인하세요.
          </p>
        </div>
        <Link
          href="/dashboard/mail/individual"
          aria-label="이메일 관리 보기"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-brand-teal/55 transition-colors hover:bg-brand-cyan/8 hover:text-brand-deep"
        >
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {hasError ? (
        <p
          role="alert"
          className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-xs text-brand-teal/65"
        >
          이메일 통계를 불러오지 못했어요. Gmail 연결 상태를 확인해 주세요.
        </p>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {metrics.map(({ label, value, icon: Icon, tone }) => (
            <div
              key={label}
              className="rounded-xl border border-brand-teal/10 bg-slate-50/55 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-brand-teal/75">
                  {label}
                </p>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${tone}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-extrabold tracking-tight text-brand-deep">
                {isLoading ? (
                  <span className="inline-block h-7 w-14 animate-pulse rounded bg-brand-teal/10" />
                ) : (
                  <>
                    {value.toLocaleString("ko-KR")}
                    <span className="ml-1 text-xs font-semibold text-brand-teal/55">
                      건
                    </span>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
