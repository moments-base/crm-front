import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { CustomerFunnelStatus } from "@/types/funnel";
import { DASHBOARD_FUNNEL_STAGES } from "../_constants/funnelStages";

type FunnelSummaryProps = {
  funnelCount: number;
  activeFunnels: number;
  stageCounts: Record<CustomerFunnelStatus, number>;
  isLoading: boolean;
};

export default function FunnelSummary({
  funnelCount,
  activeFunnels,
  stageCounts,
  isLoading,
}: FunnelSummaryProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <GitBranch className="size-4 text-brand-cyan" />
            <CardTitle>고객 단계</CardTitle>
          </div>
          <CardDescription className="mt-1">
            현재 관계 분포를 확인하세요.
          </CardDescription>
        </div>
        <Button
          asChild
          variant="ghost"
          size="icon"
          aria-label="고객 관계 단계 보기"
        >
          <Link href="/dashboard/customer?view=funnel">
            <ArrowUpRight />
          </Link>
        </Button>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="border-b border-slate-100 pb-5">
          <p className="text-mini font-medium text-brand-teal/55">
            전체 고객 관계
          </p>
          {isLoading ? (
            <Skeleton className="mt-2 h-9 w-20" />
          ) : (
            <p className="mt-1 text-3xl font-black tracking-[-0.04em] text-brand-deep">
              {funnelCount.toLocaleString("ko-KR")}
              <span className="ml-1 text-mini font-medium text-brand-teal/45">
                명
              </span>
            </p>
          )}
          <p className="mt-1 text-mini text-brand-teal/55">
            진행 중 {activeFunnels.toLocaleString("ko-KR")}명
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {DASHBOARD_FUNNEL_STAGES.map((stage) => {
            const count = stageCounts[stage.id] ?? 0;
            const percentage = funnelCount ? (count / funnelCount) * 100 : 0;

            return (
              <div key={stage.id}>
                <div className="mb-1.5 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-mini font-semibold text-brand-deep">
                    <span className={`size-2 rounded-full ${stage.bar}`} />
                    {stage.label}
                  </span>
                  <span className="text-mini font-bold text-brand-teal/65">
                    {isLoading ? "-" : count}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${stage.bar}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
