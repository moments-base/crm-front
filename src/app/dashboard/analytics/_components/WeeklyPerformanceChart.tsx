"use client";

import { useState } from "react";
import type { WeeklyPerformanceItem } from "@/types/mail";

type Metric = "sent" | "open" | "reply";

const METRICS: Array<{ id: Metric; label: string; suffix: string }> = [
  { id: "sent", label: "발송 수", suffix: "건" },
  { id: "open", label: "열람률", suffix: "%" },
  { id: "reply", label: "답장률", suffix: "%" },
];

function valueFor(week: WeeklyPerformanceItem, metric: Metric) {
  if (metric === "sent") return week.totalSentCount;
  if (metric === "open") return week.openRate;
  return week.replyRate;
}

function formatWeek(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("ko-KR", { month: "numeric", day: "numeric" }).format(date);
}

export default function WeeklyPerformanceChart({ weeks, variant = "line" }: { weeks: WeeklyPerformanceItem[]; variant?: "line" | "bar" }) {
  const [metric, setMetric] = useState<Metric>("sent");
  const currentMetric = METRICS.find((item) => item.id === metric) ?? METRICS[0];
  const values = weeks.map((week) => valueFor(week, metric));
  const maxValue = Math.max(...values, metric === "sent" ? 1 : 100);
  const points = weeks.map((week, index) => {
    const value = values[index];

    return {
      week,
      value,
      x: ((index + 0.5) / weeks.length) * 100,
      y: 12 + (1 - value / maxValue) * 76,
    };
  });
  const linePoints = points.map(({ x, y }) => `${x},${y}`).join(" ");

  if (!weeks.length) {
    return (
      <div className="grid min-h-72 place-items-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 text-center">
        <div>
          <p className="text-sm font-bold text-brand-deep">아직 표시할 주간 성과가 없어요</p>
          <p className="mt-1 text-xs text-brand-teal/55">이메일 발송이 시작되면 최근 4주의 변화가 표시됩니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div role="tablist" aria-label="성과 지표 선택" className="inline-flex rounded-xl bg-slate-100 p-1">
        {METRICS.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={metric === item.id} onClick={() => setMetric(item.id)} className={`h-8 rounded-lg px-3 text-mini font-bold transition ${metric === item.id ? "bg-white text-brand-deep shadow-sm" : "text-brand-teal/60 hover:text-brand-deep"}`}>
            {item.label}
          </button>
        ))}
      </div>

      <div
        key={metric}
        role="img"
        aria-label={`최근 주간 ${currentMetric.label} 추이`}
        className="mt-7"
      >
        <div className="relative h-[220px] border-b border-slate-200">
          {[12, 31, 50, 69, 88].map((position) => (
            <span
              key={position}
              aria-hidden="true"
              className="absolute inset-x-0 border-t border-dashed border-slate-200/80"
              style={{ top: `${position}%` }}
            />
          ))}

          {variant === "line" && (
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <polyline
                points={linePoints}
                fill="none"
                stroke="var(--color-brand-teal)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}

          {points.map(({ week, value, x, y }) => (
            <div
              key={`${week.weekStart}-${metric}`}
              aria-hidden="true"
              className={variant === "bar" ? "absolute bottom-0 w-12 -translate-x-1/2" : "absolute -translate-x-1/2 -translate-y-1/2"}
              style={variant === "bar"
                ? { left: `${x}%`, height: `${Math.max((value / maxValue) * 76, value ? 3 : 0)}%` }
                : { left: `${x}%`, top: `${y}%` }}
            >
              <span className={variant === "bar" ? "absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap text-xs font-black text-brand-deep" : "absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-black text-brand-deep"}>
                {value.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}
                {currentMetric.suffix}
              </span>
              {variant === "bar" ? (
                <span className="block h-full w-full rounded-t-md bg-brand-teal/85 transition-[height]" />
              ) : (
                <span className="block h-3.5 w-3.5 rounded-full border-[3px] border-white bg-brand-cyan shadow-[0_0_0_2px_var(--color-brand-teal)]" />
              )}
            </div>
          ))}
        </div>

        <div className="grid" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
          {weeks.map((week) => (
            <span key={week.weekStart} className="mt-3 truncate text-center text-mini font-semibold text-brand-teal/60">
              {formatWeek(week.weekStart)} 주
            </span>
          ))}
        </div>

        <ol className="sr-only">
          {points.map(({ week, value }) => (
            <li key={week.weekStart}>{formatWeek(week.weekStart)} 주 {currentMetric.label} {value}{currentMetric.suffix}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
