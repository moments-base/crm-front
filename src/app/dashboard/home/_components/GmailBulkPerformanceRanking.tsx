import Link from "next/link";
import {
  ArrowUpRight,
  Eye,
  Folder,
  MailCheck,
  Reply,
  Send,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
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
    <section>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-brand-deep">
            캠페인 성과
          </h2>
          <p className="mt-1 text-sm text-brand-teal/60">
            최근 일괄 발송의 고객 반응을 비교하세요.
          </p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href="/dashboard/mail/campaigns">
            전체 보기 <ArrowUpRight />
          </Link>
        </Button>
      </div>

      <div className="pt-4">
        {isLoading ? (
          <div
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
            aria-label="Gmail 캠페인 성과를 불러오는 중"
          >
            {[0, 1, 2, 3].map((item) => (
              <Skeleton key={item} className="h-[180px] rounded-lg" />
            ))}
          </div>
        ) : hasError ? (
          <EmptyState
            title="캠페인 성과를 불러오지 못했어요."
            description="Gmail 연결 상태를 확인해 주세요."
          />
        ) : rankings.length ? (
          <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {rankings.slice(0, 4).map((performance, index) => (
              <li key={performance.bulkMessageId}>
                <Link
                  href={`/dashboard/mail/campaigns?bulkMessageId=${encodeURIComponent(performance.bulkMessageId)}`}
                  className="group flex h-full min-h-[180px] flex-col rounded-lg border border-slate-200/90 bg-white p-4 transition hover:border-brand-teal/30 hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-brand-teal/8 text-brand-teal">
                      <Folder className="size-4" />
                    </span>
                    <Badge variant={index === 0 ? "warning" : "outline"}>
                      {performance.rank}위
                    </Badge>
                  </div>

                  <div className="mt-4 min-w-0">
                    <h3 className="truncate text-xs font-bold text-brand-deep">
                      {performance.title || "제목 없는 일괄 발송"}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-mini leading-4 text-brand-teal/55">
                      {performance.description || "캠페인 설명이 없습니다."}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-mini font-medium text-brand-teal/60">
                    <span className="inline-flex items-center gap-1">
                      <Send className="size-3" />
                      {performance.totalSentCount.toLocaleString("ko-KR")}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <Eye className="size-3" />
                      {formatRate(performance.openRate)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-amber-700">
                      <Reply className="size-3" />
                      {formatRate(performance.replyRate)}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState
            title="아직 캠페인 성과가 없어요."
            description="일괄 메일을 보내면 발송별 반응이 여기에 표시됩니다."
          />
        )}
      </div>
    </section>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center">
      <span className="mx-auto grid size-9 place-items-center rounded-md border border-slate-200 bg-white text-brand-teal/50">
        <MailCheck className="size-4" />
      </span>
      <p className="mt-3 text-xs font-bold text-brand-deep">{title}</p>
      <p className="mt-1 text-mini text-brand-teal/50">{description}</p>
    </div>
  );
}
