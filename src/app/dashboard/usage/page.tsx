"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiCaller } from "@/lib/apiCaller";
import { Button } from "@/components/ui/button";

type Usage = { aiUsage?: number; aiUsageLimit?: number; contactCount?: number; contactLimit?: number };

export default function UsagePage() {
  const [data, setData] = useState<Usage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    apiCaller.get<Usage>("/api/manager/usage", { signal: controller.signal })
      .then((value) => { if (!controller.signal.aborted) setData(value); })
      .catch(() => { if (!controller.signal.aborted) setError("사용량을 불러오지 못했습니다. 다시 시도해 주세요."); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [revision]);

  useEffect(() => {
    const updateNow = () => setNow(Date.now());
    updateNow();
    const timer = window.setInterval(updateNow, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  function refresh() {
    setLoading(true);
    setError("");
    setRevision((value) => value + 1);
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-deep sm:text-3xl">사용량</h2>
          <p className="mt-2 text-sm text-brand-teal/60">AI 누적 사용량과 문의 저장 현황을 확인하세요.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={refresh} disabled={loading}>{loading ? "조회 중…" : "새로고침"}</Button>
          <Button asChild><Link href="/contact">업그레이드하기</Link></Button>
        </div>
      </header>
      {error && <p role="alert" className="rounded-xl bg-brand-amber/10 p-4 text-xs text-brand-deep">{error}{data && " 아래는 마지막 조회 결과입니다."}</p>}
      {loading && <p role="status" className="text-xs text-brand-teal">사용량을 불러오는 중입니다…</p>}
      {data && <div className="grid gap-6 lg:grid-cols-2" aria-busy={loading}>
        <UsageCard title="AI 사용량" description={formatWeeklyUsagePeriod(now)} used={data.aiUsage} limit={data.aiUsageLimit} token />
        <UsageCard title="문의 저장량" description="현재 저장된 문의 수와 저장 한도" used={data.contactCount} limit={data.contactLimit} />
      </div>}
    </div>
  );
}

function UsageCard({ title, description, used, limit, token = false }: {
  title: string; description: string; used?: number; limit?: number; token?: boolean;
}) {
  const valid = typeof used === "number" && Number.isFinite(used) && used >= 0;
  const hasLimit = typeof limit === "number" && Number.isFinite(limit) && limit >= 0;
  const ratio = valid && hasLimit && limit > 0 ? used / limit * 100 : null;
  const reached = valid && hasLimit && used >= limit;
  const warning = reached || (ratio !== null && ratio >= 80);
  const format = (value: number) => token
    ? new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 4 }).format(value) + " 토큰"
    : value.toLocaleString("ko-KR") + "건";

  return (
    <section className="rounded-3xl border border-brand-teal/10 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-bold text-brand-deep">{title}</h3>
        {warning && <span className="rounded-full bg-brand-amber/15 px-3 py-1 text-mini font-semibold text-brand-deep">{reached ? "한도 도달" : "한도에 가까워요"}</span>}
      </div>
      <p className="mt-2 text-xs text-brand-teal/60">{description}</p>
      <div className="mt-8 flex flex-wrap items-baseline gap-2">
        <span className="text-3xl font-bold tabular-nums text-brand-deep">{valid ? format(used) : "—"}</span>
        <span className="text-xs text-brand-teal/60">/ {hasLimit ? format(limit) : "한도 정보 없음"}</span>
      </div>
      <div className="mt-6 flex justify-between text-xs text-brand-teal"><span>사용률</span><span>{ratio === null ? "—" : (Math.round(ratio * 10) / 10).toLocaleString("ko-KR") + "%"}</span></div>
      <div role="progressbar" aria-label={title + " 사용률"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={ratio === null ? undefined : Math.min(100, ratio)} className="mt-2 h-2.5 overflow-hidden rounded-full bg-brand-teal/10">
        <div className={warning ? "h-full rounded-full bg-brand-amber" : "h-full rounded-full bg-brand-cyan"} style={{ width: (ratio === null ? 0 : Math.min(100, ratio)) + "%" }} />
      </div>
      <p className="mt-4 text-xs text-brand-teal/70">{valid && hasLimit ? "잔여 한도 " + format(Math.max(0, limit - used)) : "사용량 또는 한도 정보가 없습니다."}</p>
    </section>
  );
}

function formatWeeklyUsagePeriod(timestamp: number | null) {
  if (timestamp === null) return "AI 누적 사용량";

  const now = new Date(timestamp);
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const nextMonday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 7);
  const remainingMinutes = Math.max(0, Math.ceil((nextMonday.getTime() - timestamp) / 60_000));
  const days = Math.floor(remainingMinutes / 1_440);
  const hours = Math.floor((remainingMinutes % 1_440) / 60);
  const minutes = remainingMinutes % 60;
  const remaining = [days && `${days}일`, hours && `${hours}시간`, minutes && `${minutes}분`].filter(Boolean).join(" ") || "1분 미만";
  const dateFormat = new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" });

  return `AI 누적 사용량 · 남은 시간 ${remaining}`;
}
