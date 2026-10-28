"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { DailyPerformanceItem } from "@/types/mail";

type Metric = "sent" | "open" | "reply";

const CHART_CONFIG = {
  sent: {
    label: "발송 수",
    color: "var(--brand-teal)",
  },
  open: {
    label: "열람률",
    color: "var(--brand-cyan)",
  },
  reply: {
    label: "답장률",
    color: "var(--brand-amber)",
  },
} satisfies ChartConfig;

const METRIC_SUFFIX: Record<Metric, string> = {
  sent: "건",
  open: "%",
  reply: "%",
};

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("ko-KR", {
        month: "numeric",
        day: "numeric",
      }).format(date);
}

export default function WeeklyPerformanceChart({
  days,
}: {
  days: DailyPerformanceItem[];
}) {
  const chartData = [...days]
    .sort((left, right) => left.date.localeCompare(right.date))
    .map((day) => ({
      date: day.date,
      sent: day.totalSentCount,
      open: day.openRate,
      reply: day.replyRate,
    }));

  if (!days.length) {
    return (
      <div className="grid min-h-72 place-items-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 text-center">
        <div>
          <p className="text-sm font-bold text-brand-deep">
            아직 표시할 일별 성과가 없어요.
          </p>
          <p className="mt-1 text-xs text-brand-teal/55">
            이메일 발송을 시작하면 최근 14일의 변화가 표시됩니다.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ChartContainer
      config={CHART_CONFIG}
      className="h-[280px] w-full aspect-auto"
    >
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{ left: 12, right: 12, top: 12 }}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <YAxis yAxisId="sent" hide domain={[0, "auto"]} />
        <YAxis yAxisId="rate" hide domain={[0, 100]} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          interval={0}
          minTickGap={0}
          tickFormatter={(value: string) => formatDate(value)}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              indicator="line"
              className="border-brand-teal/25 bg-white text-brand-deep shadow-2xl"
              labelClassName="text-brand-deep"
              labelFormatter={(label) => formatDate(String(label))}
              formatter={(value, name) => {
                const metric = String(name) as Metric;
                const config = CHART_CONFIG[metric];

                return (
                  <div className="flex min-w-28 items-center justify-between gap-4">
                    <span className="font-semibold text-brand-teal">
                      {config?.label}
                    </span>
                    <span className="font-mono font-bold tabular-nums text-brand-deep">
                      {Number(value).toLocaleString("ko-KR", {
                        maximumFractionDigits: 1,
                      })}
                      {METRIC_SUFFIX[metric]}
                    </span>
                  </div>
                );
              }}
            />
          }
        />
        <Line
          yAxisId="sent"
          dataKey="sent"
          type="monotone"
          stroke="var(--color-sent)"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, stroke: "white", strokeWidth: 3 }}
        />
        <Line
          yAxisId="rate"
          dataKey="open"
          type="monotone"
          stroke="var(--color-open)"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, stroke: "white", strokeWidth: 3 }}
        />
        <Line
          yAxisId="rate"
          dataKey="reply"
          type="monotone"
          stroke="var(--color-reply)"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, stroke: "white", strokeWidth: 3 }}
        />
        <ChartLegend content={<ChartLegendContent />} />
      </LineChart>
    </ChartContainer>
  );
}
