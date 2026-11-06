"use client";

import {
  LoaderCircle,
  RefreshCw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUsageMetrics } from "./_hook/useUsageMetrics";

const numberFormatter = new Intl.NumberFormat("ko-KR");

export default function UsagePage() {
  const {
    total,
    today,
    thisMonth,
    sourceCount,
    sources,
    daily,
    recentAverage,
    isLoading,
    loadError,
    lastUpdatedAt,
    loadUsage,
  } = useUsageMetrics();
  const maxDailyCount = Math.max(...daily.map((item) => item.count), 1);

  return (
    <div className="w-full">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="secondary" className="mb-3 rounded-full px-2.5 py-1">
            Contact API
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight text-brand-deep sm:text-3xl">사용량</h2>
          <p className="mt-2 max-w-2xl text-xs leading-6 text-brand-teal/60 sm:text-sm">
            Contact API를 통해 수집된 문의를 기준으로 사용 현황을 확인하세요.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {lastUpdatedAt && (
            <span className="text-[10px] text-brand-teal/40">
              {lastUpdatedAt.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })} 업데이트
            </span>
          )}
          <Button variant="outline" onClick={() => void loadUsage()} disabled={isLoading} className="rounded-xl">
            <RefreshCw className={isLoading ? "animate-spin" : undefined} /> 새로고침
          </Button>
        </div>
      </header>

      {loadError && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-100 bg-red-50 px-5 py-3">
          <p className="text-[11px] font-semibold text-red-700">{loadError}</p>
          <Button variant="outline" size="sm" onClick={() => void loadUsage()}>다시 시도</Button>
        </div>
      )}

      {isLoading && !lastUpdatedAt ? (
        <div className="flex min-h-80 items-center justify-center text-brand-teal/45">
          <LoaderCircle className="mr-2 size-4 animate-spin" />
          <span className="text-xs">사용량을 계산하는 중...</span>
        </div>
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="전체 문의" value={total} helper="누적 수집량" />
            <MetricCard label="이번 달" value={thisMonth} helper="이번 달 수집량" />
            <MetricCard label="오늘" value={today} helper="오늘 수집량" />
            <MetricCard label="활성 채널" value={sourceCount} helper="문의가 들어온 채널" />
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
            <Card className="rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
              <CardHeader className="flex-row items-start justify-between gap-4 border-b border-brand-teal/10 p-5 sm:p-6">
                <div>
                  <CardTitle>최근 7일 문의 추이</CardTitle>
                  <p className="mt-1 text-[11px] text-brand-teal/50">일평균 {recentAverage}건</p>
                </div>
              </CardHeader>
              <CardContent className="p-5 sm:p-6">
                <div className="grid h-64 grid-cols-7 items-end gap-2 sm:gap-4">
                  {daily.map((item) => {
                    const height = item.count ? Math.max((item.count / maxDailyCount) * 100, 8) : 2;

                    return (
                      <div key={item.key} className="flex h-full min-w-0 flex-col justify-end text-center">
                        <span className="mb-2 text-[10px] font-bold text-brand-deep">{numberFormatter.format(item.count)}</span>
                        <div className="flex h-44 items-end rounded-xl bg-brand-cyan/[0.055] p-1.5">
                          <div
                            className="w-full rounded-lg bg-brand-cyan transition-[height] duration-500"
                            style={{ height: `${height}%` }}
                            aria-label={`${item.label} ${item.count}건`}
                          />
                        </div>
                        <span className="mt-2 truncate text-[10px] font-semibold text-brand-teal/45">{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
              <CardHeader className="border-b border-brand-teal/10 p-5 sm:p-6">
                <CardTitle>채널별 사용량</CardTitle>
                <p className="mt-1 text-[11px] text-brand-teal/50">전체 수집 문의 기준</p>
              </CardHeader>
              <CardContent className="p-5 sm:p-6">
                {sources.length ? (
                  <div className="space-y-5">
                    {sources.map((source) => (
                      <div key={source.name}>
                        <div className="mb-2 flex items-center justify-between gap-3 text-[11px]">
                          <span className="truncate font-bold text-brand-deep">{source.name}</span>
                          <span className="shrink-0 text-brand-teal/50">
                            {numberFormatter.format(source.count)}건 · {source.percentage}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-brand-cyan/10">
                          <div className="h-full rounded-full bg-brand-cyan" style={{ width: `${source.percentage}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-52 flex-col items-center justify-center text-center">
                    <p className="text-xs font-bold text-brand-deep">아직 수집된 문의가 없습니다</p>
                    <p className="mt-1 text-[11px] text-brand-teal/45">문의가 들어오면 채널별 사용량이 표시됩니다.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </section>

          <div className="mt-6 rounded-2xl border border-brand-cyan/18 bg-brand-cyan/[0.055] px-5 py-4 text-[11px] leading-5 text-brand-teal/65">
            <strong className="font-bold text-brand-deep">집계 기준</strong>
            <span className="ml-2">현재 사용량은 Contact API에 저장된 문의 건수를 기준으로 계산합니다. 요금제 한도나 실패한 API 요청은 포함하지 않습니다.</span>
          </div>
        </>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: number;
  helper: string;
}) {
  return (
    <Card className="rounded-2xl border-brand-teal/12 shadow-[var(--shadow-card)]">
      <CardContent className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="text-[10px] font-bold tracking-wide text-brand-teal/45 uppercase">{label}</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-brand-deep">{numberFormatter.format(value)}</p>
          <p className="mt-1 text-[10px] text-brand-teal/45">{helper}</p>
        </div>
      </CardContent>
    </Card>
  );
}
