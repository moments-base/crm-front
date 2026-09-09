"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function LandingHero() {
  return (
    <section className="pt-24 pb-20 px-6 max-w-5xl mx-auto text-center space-y-8">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-xs text-neutral-600">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-normal">대표와 소규모 영업팀을 위한 간결한 B2B CRM</span>
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-neutral-900 leading-[1.2]">
        리드가 충성 고객으로 성장하는<br className="hidden sm:inline" />
        모든 여정을 한눈에.
      </h1>

      <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-500 font-normal leading-relaxed">
        복잡하고 무거운 CRM은 이제 그만. 4단계 영업 파이프라인과 4단계 고객 생애주기를
        드래그앤드롭으로 관리하고, 전환율과 정체 병목을 자동으로 진단하세요.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <Link
          href="/dashboard/sales"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all"
        >
          <span>지금 무료로 체험하기</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href="#pipeline"
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-normal text-neutral-700 bg-white border border-neutral-200 hover:border-neutral-900 transition-colors"
        >
          파이프라인 구조 살펴보기
        </a>
      </div>

      <div className="pt-4 flex items-center justify-center gap-6 text-xs text-neutral-400 font-normal">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
          설치 없는 즉시 체험
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
          CSV 백업 및 내보내기 지원
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900" />
          순백색 미니멀 인터페이스
        </span>
      </div>
    </section>
  );
}
