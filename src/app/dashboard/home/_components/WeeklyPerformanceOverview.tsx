import Link from "next/link";
import { ArrowUpRight, BarChart3 } from "lucide-react";
import WeeklyPerformanceChart from "../../analytics/_components/WeeklyPerformanceChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { ManageDailyPerformanceResponse } from "@/types/mail";

type WeeklyPerformanceOverviewProps = {
  performance: ManageDailyPerformanceResponse;
  isLoading: boolean;
  hasError: boolean;
};

function formatRange(from: string, to: string) {
  if (!from || !to) return "최근 14일";
  const formatter = new Intl.DateTimeFormat("ko-KR", {
    month: "short",
    day: "numeric",
  });
  const start = new Date(`${from}T00:00:00`);
  const end = new Date(`${to}T00:00:00`);

  return Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())
    ? `${from} ~ ${to}`
    : `${formatter.format(start)} ~ ${formatter.format(end)}`;
}

export default function WeeklyPerformanceOverview({
  performance,
  isLoading,
  hasError,
}: WeeklyPerformanceOverviewProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-teal/10 text-brand-teal">
            <BarChart3 className="size-4" />
          </span>
          <div>
            <CardTitle>최근 14일 영업 성과</CardTitle>
            <CardDescription className="mt-1">
              발송 수, 열람률, 답장률의 일별 변화를 비교하세요.
            </CardDescription>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Badge variant="outline">
            {formatRange(performance.from, performance.to)}
          </Badge>
          <Button
            asChild
            variant="ghost"
            size="icon"
            aria-label="성과 분석 상세 보기"
          >
            <Link href="/dashboard/analytics">
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {isLoading ? (
          <Skeleton className="h-[300px] rounded-lg" />
        ) : hasError ? (
          <div className="grid h-[300px] place-items-center rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-6 text-center">
            <div>
              <p className="text-sm font-bold text-brand-deep">
                성과 데이터를 불러오지 못했어요
              </p>
              <p className="mt-1 text-mini text-brand-teal/55">
                잠시 후 성과 분석 화면에서 다시 확인해 주세요.
              </p>
            </div>
          </div>
        ) : (
          <WeeklyPerformanceChart days={performance.days} />
        )}
      </CardContent>
    </Card>
  );
}
