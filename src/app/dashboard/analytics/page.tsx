"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, CircleAlert, RefreshCw } from "lucide-react";
import DashboardHeader from "../_components/DashboardHeader";
import { useDashboard } from "../_context/DashboardContext";
import WeeklyPerformanceChart from "./_components/WeeklyPerformanceChart";
import { useWeeklyPerformance } from "./_hook/useWeeklyPerformance";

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

export default function AnalyticsPage() {
  const { team } = useDashboard();
  const { performance, isLoading, error, loadPerformance } =
    useWeeklyPerformance(team?.id);
  const latest = performance.days.at(-1);
  const previous = performance.days.at(-2);
  const sentChange =
    latest && previous ? latest.totalSentCount - previous.totalSentCount : null;
  const openChange =
    latest && previous ? latest.openRate - previous.openRate : null;
  const replyChange =
    latest && previous ? latest.replyRate - previous.replyRate : null;

  return (
    <main className="w-full pb-10">
      <DashboardHeader
        eyebrow={
          <>
            <BarChart3 className="h-3.5 w-3.5" />
            일별 성과
          </>
        }
        title="영업 방식의 변화를 확인하세요."
        description={`${formatRange(performance.from, performance.to)} · 발송 코호트 기준 · ${performance.timezone || "Asia/Seoul"}`}
        actions={
          <button
            type="button"
            onClick={() => void loadPerformance()}
            disabled={isLoading}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-brand-teal/15 bg-white px-3.5 text-xs font-bold text-brand-teal shadow-2xs hover:bg-brand-cyan/5 disabled:opacity-40"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`}
            />
            새로고침
          </button>
        }
      />

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
        >
          <CircleAlert className="h-4 w-4" />
          {error}
        </div>
      )}

      <section className="rounded-2xl border border-brand-teal/15 bg-white p-5 shadow-[0_4px_20px_rgba(34,66,72,0.05)] sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-brand-deep">
              최근 14일 성과
            </h2>
            <p className="mt-1 text-xs text-brand-teal/60">
              최근 14일의 발송 수, 열람률, 답장률을 함께 비교합니다.
            </p>
          </div>
          <span className="w-fit rounded-full bg-brand-cyan/10 px-3 py-1 text-mini font-bold text-brand-teal">
            월요일–일요일
          </span>
        </div>
        <div className="mt-6">
          {isLoading ? (
            <div className="h-72 animate-pulse rounded-2xl bg-slate-100" />
          ) : (
            <WeeklyPerformanceChart days={performance.days} />
          )}
        </div>
      </section>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Summary
          label="이번 주 발송"
          value={
            latest ? `${latest.totalSentCount.toLocaleString("ko-KR")}건` : "-"
          }
          change={
            sentChange === null
              ? "비교 데이터 없음"
              : `${sentChange >= 0 ? "+" : ""}${sentChange.toLocaleString("ko-KR")}건`
          }
        />
        <Summary
          label="이번 주 열람률"
          value={
            latest
              ? `${latest.openRate.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}%`
              : "-"
          }
          change={
            openChange === null
              ? "비교 데이터 없음"
              : `${openChange >= 0 ? "+" : ""}${openChange.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}%p`
          }
        />
        <Summary
          label="이번 주 답장률"
          value={
            latest
              ? `${latest.replyRate.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}%`
              : "-"
          }
          change={
            replyChange === null
              ? "비교 데이터 없음"
              : `${replyChange >= 0 ? "+" : ""}${replyChange.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}%p`
          }
        />
      </div>

      <section className="mt-5 rounded-2xl border border-brand-teal/10 bg-white p-5 text-xs leading-5 text-brand-teal/70">
        <h2 className="font-extrabold text-brand-deep">지표를 읽는 기준</h2>
        <ul className="mt-2 space-y-1.5">
          <li>발송 수는 성공적으로 발송된 수신자 수입니다.</li>
          <li>
            열람률은 이미지 차단이나 메일 프록시의 영향으로 실제 읽음과 다를 수
            있습니다.
          </li>
          <li>
            답장률은 성공 발송 수신자 대비 유효 답장 수신자의 비율이며, 발송
            코호트의 성과는 시간이 지나며 바뀔 수 있습니다.
          </li>
        </ul>
        <Link
          href="/dashboard/mail/campaigns"
          className="mt-4 inline-flex items-center gap-1.5 font-extrabold text-brand-teal hover:text-brand-deep"
        >
          캠페인별 성과 보기 <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </main>
  );
}

function Summary({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: string;
}) {
  return (
    <div className="rounded-2xl border border-brand-teal/10 bg-white p-4 shadow-[0_4px_18px_rgba(34,66,72,0.035)]">
      <p className="text-mini font-semibold text-brand-teal/60">{label}</p>
      <p className="mt-1 text-2xl font-black text-brand-deep">{value}</p>
      <p className="mt-2 text-mini font-semibold text-brand-teal/55">
        지난주 대비 {change}
      </p>
    </div>
  );
}
