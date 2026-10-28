"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

interface TrialSubscriptionCtaProps {
  usableFrom: string;
  usableUntil: string;
  observedAt: number;
  onNavigate: () => void;
}

export default function TrialSubscriptionCta({
  usableFrom,
  usableUntil,
  observedAt,
  onNavigate,
}: TrialSubscriptionCtaProps) {
  const [currentTime, setCurrentTime] = useState(observedAt);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(Date.now()), 60_000);

    return () => window.clearInterval(timer);
  }, []);

  const startDate = new Date(usableFrom);
  const expiryDate = new Date(usableUntil);
  const hasValidPeriod =
    !Number.isNaN(startDate.getTime()) &&
    !Number.isNaN(expiryDate.getTime()) &&
    expiryDate > startDate;
  const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const startLabel = hasValidPeriod ? dateFormatter.format(startDate) : null;
  const expiryLabel = hasValidPeriod ? dateFormatter.format(expiryDate) : null;
  const trialProgress = hasValidPeriod
    ? Math.min(
        100,
        Math.max(
          0,
          ((currentTime - startDate.getTime()) /
            (expiryDate.getTime() - startDate.getTime())) *
            100,
        ),
      )
    : null;

  return (
    <div className="mx-3 mb-3 rounded-xl border border-brand-amber/30 bg-brand-amber/10 p-3">
      <div className="flex gap-2.5">
        <div className="min-w-0">
          <p className="text-xs font-bold text-brand-deep">무료 체험 중</p>
          <p className="mt-0.5 text-mini leading-4 text-brand-teal/75">
            계속 이용하려면 구독을 신청하세요.
          </p>
        </div>
      </div>
      {trialProgress !== null && startLabel && expiryLabel && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-mini font-medium text-brand-teal/80">
            <span>체험 기간</span>
            <span>{Math.round(trialProgress)}%</span>
          </div>
          <div
            className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-amber/20"
            role="progressbar"
            aria-label="체험 기간 진행률"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(trialProgress)}
          >
            <div
              className="h-full rounded-full bg-brand-amber transition-[width]"
              style={{ width: `${trialProgress}%` }}
            />
          </div>
          <p className="mt-1.5 text-mini leading-4 text-brand-teal/70">
            {expiryLabel} 만료
          </p>
        </div>
      )}
      <Link
        href="/contact"
        onClick={onNavigate}
        className="mt-3 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-brand-deep px-3 text-xs font-semibold text-white transition-colors hover:bg-brand-teal"
      >
        구독하기
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
      </Link>
    </div>
  );
}
