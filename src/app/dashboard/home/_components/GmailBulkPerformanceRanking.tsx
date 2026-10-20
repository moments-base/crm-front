import Link from "next/link";
import { Eye, MailCheck, Reply, Send, Trophy } from "lucide-react";
import type { GmailBulkPerformanceResponse } from "@/types/mail";

type GmailBulkPerformanceRankingProps = {
  rankings: GmailBulkPerformanceResponse[];
  isLoading: boolean;
  hasError: boolean;
};

function formatRate(value: number) {
  return `${value.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}%`;
}

export default function GmailBulkPerformanceRanking({
  rankings,
  isLoading,
  hasError,
}: GmailBulkPerformanceRankingProps) {
  return (
    <section className="rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-bold text-brand-deep">
            <Trophy className="h-4 w-4 text-brand-amber" />
            일괄 발송 실적 순위
          </h2>
          <p className="mt-1 text-[11px] text-brand-teal/60">
            열람과 답장 성과가 높은 Gmail 발송이에요.
          </p>
        </div>
        {!isLoading && !hasError && (
          <span className="rounded-full bg-brand-amber/12 px-2.5 py-1 text-[10px] font-bold text-brand-amber">
            {rankings.length}건
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-2" aria-label="Gmail 일괄 발송 실적을 불러오는 중">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-14 animate-pulse rounded-xl bg-brand-teal/5" />
          ))}
        </div>
      ) : hasError ? (
        <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
          <MailCheck className="mx-auto h-5 w-5 text-brand-teal/40" />
          <p className="mt-2 text-xs font-semibold text-brand-teal/65">
            발송 실적을 불러오지 못했어요.
          </p>
          <p className="mt-1 text-[11px] text-brand-teal/50">Gmail 연결 상태를 확인해 주세요.</p>
        </div>
      ) : rankings.length ? (
        <ol className="space-y-1">
          {rankings.map((performance) => (
            <li key={performance.bulkMessageId}>
              <Link
                href={`/dashboard/customer/mail?view=bulk&bulkMessageId=${encodeURIComponent(performance.bulkMessageId)}`}
                className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-brand-amber/5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-amber/12 text-xs font-extrabold text-brand-amber">
                  {performance.rank}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-brand-deep group-hover:text-brand-teal">
                    {performance.title || "제목 없는 일괄 발송"}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-medium text-brand-teal/55">
                    <span className="inline-flex items-center gap-1">
                      <Send className="h-3 w-3" /> {performance.totalSentCount.toLocaleString("ko-KR")}건 발송
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <Eye className="h-3 w-3" /> {formatRate(performance.openRate)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-brand-amber">
                      <Reply className="h-3 w-3" /> {formatRate(performance.replyRate)}
                    </span>
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block text-sm font-extrabold text-brand-deep">
                    {performance.performanceScore.toLocaleString("ko-KR", {
                      maximumFractionDigits: 1,
                    })}
                  </span>
                  <span className="block text-[9px] font-semibold text-brand-teal/45">성과 점수</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="rounded-xl bg-slate-50 px-4 py-8 text-center">
          <MailCheck className="mx-auto h-5 w-5 text-brand-teal/40" />
          <p className="mt-2 text-xs font-semibold text-brand-teal/65">
            아직 일괄 발송 실적이 없어요.
          </p>
          <p className="mt-1 text-[11px] text-brand-teal/50">일괄 메일을 보내면 순위가 표시됩니다.</p>
        </div>
      )}
    </section>
  );
}
