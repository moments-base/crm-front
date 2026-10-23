import Link from "next/link";
import { ArrowUpRight, GitBranch, Inbox, Mail, UserPlus } from "lucide-react";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { ManageHomeResponse } from "@/types/mail";

type TodayActionSummaryProps = {
  home: ManageHomeResponse;
  activeFunnels: number;
  isLoading: boolean;
};

export default function TodayActionSummary({
  home,
  activeFunnels,
  isLoading,
}: TodayActionSummaryProps) {
  return (
    <section aria-label="오늘의 주요 지표">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="답장 대기"
          description="바로 확인할 고객 대화"
          value={home.pendingReplyCount}
          unit="건"
          icon={Mail}
          isLoading={isLoading}
          href="/dashboard/mail/pending"
          accent="deep"
        />
        <MetricCard
          title="새로 도착한 답장"
          description="오늘 이어진 대화"
          value={home.newReplyThreadCount}
          unit="건"
          icon={Inbox}
          isLoading={isLoading}
          accent="teal"
          dividerClass="border-t border-brand-teal/10 sm:border-l sm:border-t-0"
        />
        <MetricCard
          title="새 리드"
          description="오늘 추가된 잠재 고객"
          value={home.newLeadCount}
          unit="명"
          icon={UserPlus}
          isLoading={isLoading}
          accent="cyan"
          dividerClass="border-t border-brand-teal/10 xl:border-l xl:border-t-0"
        />
        <MetricCard
          title="진행 중인 관계"
          description="현재 영업 퍼널"
          value={activeFunnels}
          unit="명"
          icon={GitBranch}
          isLoading={isLoading}
          accent="amber"
          dividerClass="border-t border-brand-teal/10 sm:border-l xl:border-t-0"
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
  dividerClass?: string;
};

const ACCENT_CLASS = {
  teal: "bg-brand-teal/10 text-brand-teal",
  cyan: "bg-brand-cyan/10 text-brand-cyan",
  amber: "bg-brand-amber/12 text-amber-700",
  deep: "bg-brand-deep/8 text-brand-deep",
};

function MetricCard({
  title,
  description,
  value,
  unit,
  icon: Icon,
  isLoading,
  href,
  accent,
  dividerClass = "",
}: MetricCardProps) {
  const content = (
    <article className={`h-full ${dividerClass}`}>
      <CardHeader className="flex-row items-start justify-between gap-3 p-4 pb-1">
        <div>
          <CardTitle className="text-sm">{title}</CardTitle>
          <CardDescription className="mt-0.5 text-xs leading-4">
            {description}
          </CardDescription>
        </div>
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-lg ${ACCENT_CLASS[accent]}`}
        >
          <Icon className="size-3.5" />
        </span>
      </CardHeader>
      <CardContent className="flex items-end justify-between p-4 pt-3">
        {isLoading ? (
          <Skeleton className="h-8 w-20" />
        ) : (
          <p className="text-2xl font-black tracking-[-0.03em] text-brand-deep">
            {value.toLocaleString("ko-KR")}
            <span className="ml-1 text-mini font-medium text-brand-teal/45">
              {unit}
            </span>
          </p>
        )}
        {href && <ArrowUpRight className="size-4 text-brand-teal/40" />}
      </CardContent>
    </article>
  );

  return href ? (
    <Link
      href={href}
      aria-label={`${title} ${value}${unit} 확인`}
      className="block h-full"
    >
      {content}
    </Link>
  ) : (
    content
  );
}
