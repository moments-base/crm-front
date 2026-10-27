"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const features = [
  "Gmail 계정 연동",
  "단건 및 일괄 메일 발송",
  "메일 열람률 및 답장률 확인",
  "캠페인별 성과 비교",
  "답장 확인 및 고객·영업 단계 관리",
];

export function LandingPricing() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-lg text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">
          Pricing
        </p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          간결한 하나의 플랜
        </h2>
        <div className="mt-10 rounded-2xl border-2 border-primary bg-white p-7 text-left shadow-xl shadow-primary/10 sm:p-8">
          <p className="font-bold text-primary">MomentsBase 기본 플랜</p>
          <p className="mt-3 text-4xl font-extrabold text-slate-950">
            월 14,900원
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            보낸 메일의 성과를 확인하고 영업 기회를 관리하세요.
          </p>
          <ul className="mt-7 space-y-3 text-sm text-slate-700">
            {features.map((feature) => (
              <li key={feature} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                {feature}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:bg-primary/90"
          >
            지금 시작하기 <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
