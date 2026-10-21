import Link from "next/link";
import { ArrowUpRight, GitBranch, Inbox, Mail, RefreshCw, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { ManageHomeResponse } from "@/types/mail";

type TodayActionSummaryProps = {
  home: ManageHomeResponse;
  activeFunnels: number;
  isLoading: boolean;
  onRefresh: () => void;
};

function formatPeriodStart(value: string, timezone: string) {
  if (!value) return "오늘 0시 이후";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "오늘 집계";
  return `${new Intl.DateTimeFormat("ko-KR", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: timezone || "Asia/Seoul",
  }).format(date)} 이후`;
}

export default function TodayActionSummary({ home, activeFunnels, isLoading, onRefresh }: TodayActionSummaryProps) {
  const periodLabel = formatPeriodStart(home.periodStart, home.timezone);

  return (
    <section aria-label="오늘의 주요 지표">
      <div className="mb-2 flex items-center justify-end">
        <Button type="button" variant="ghost" size="sm" onClick={onRefresh} disabled={isLoading}>
          <RefreshCw className={isLoading ? "animate-spin" : ""} /> {periodLabel}
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="답장 대기"
          description="바로 확인할 고객 대화"
          value={home.pendingReplyCount}
          unit="건"
          icon={Mail}
          isLoading={isLoading}
          href="/dashboard/customer/mail?view=pending"
          accent="teal"
        />
        <MetricCard
          title="새로 도착한 답장"
          description="오늘 이어진 대화"
          value={home.newReplyThreadCount}
          unit="건"
          icon={Inbox}
          isLoading={isLoading}
          accent="cyan"
        />
        <MetricCard
          title="새 리드"
          description="오늘 추가된 잠재 고객"
          value={home.newLeadCount}
          unit="명"
          icon={UserPlus}
          isLoading={isLoading}
          accent="amber"
        />
        <MetricCard
          title="진행 중인 관계"
          description="현재 영업 퍼널"
          value={activeFunnels}
          unit="명"
          icon={GitBranch}
          isLoading={isLoading}
          accent="deep"
        />
      </div>
    </section>
  );
}

type MetricCardProps = {
  title: string;
  description: string;
  value: number;
  unit: string;
  icon: typeof Mail;
  isLoading: boolean;
  href?: string;
  accent: "teal" | "cyan" | "amber" | "deep";
};

const ACCENT_CLASS = {
  teal: "bg-brand-teal/10 text-brand-teal",
  cyan: "bg-brand-cyan/10 text-brand-cyan",
  amber: "bg-brand-amber/12 text-amber-700",
  deep: "bg-brand-deep/8 text-brand-deep",
};

function MetricCard({ title, description, value, unit, icon: Icon, isLoading, href, accent }: MetricCardProps) {
  const content = (
    <Card className="h-full transition-colors hover:border-brand-teal/25">
      <CardHeader className="flex-row items-start justify-between gap-3 p-4 pb-1">
        <div>
          <CardTitle className="text-xs">{title}</CardTitle>
          <CardDescription className="mt-0.5 leading-4">{description}</CardDescription>
        </div>
        <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${ACCENT_CLASS[accent]}`}>
          <Icon className="size-3.5" />
        </span>
      </CardHeader>
      <CardContent className="flex items-end justify-between p-4 pt-3">
        {isLoading ? <Skeleton className="h-8 w-20" /> : (
          <p className="text-2xl font-black tracking-[-0.03em] text-brand-deep">
            {value.toLocaleString("ko-KR")}<span className="ml-1 text-mini font-medium text-brand-teal/45">{unit}</span>
          </p>
        )}
        {href && <ArrowUpRight className="size-4 text-brand-teal/40" />}
      </CardContent>
    </Card>
  );

  return href ? <Link href={href} aria-label={`${title} ${value}${unit} 확인`}>{content}</Link> : content;
}
