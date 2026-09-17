"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";

export function LandingHero() {
  return (
    <section className="relative pt-24 pb-20 px-6 max-w-5xl mx-auto text-center space-y-8 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-[#44A1A4]/10 blur-[100px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[300px] h-[200px] bg-[#224248]/10 blur-[90px] pointer-events-none -z-10 rounded-full" />

      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#224248]/15 bg-white/80 backdrop-blur-xs text-xs font-semibold text-[#224248] shadow-2xs">
        <span className="w-2 h-2 rounded-full bg-[#44A1A4] animate-pulse" />
        <span className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#FF9A00]" />
          대표와 소규모 영업팀을 위한 직관적인 B2B CRM
        </span>
      </div>

      {/* Main Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#224248] leading-[1.18]">
        리드가 충성 고객으로 성장하는<br className="hidden sm:inline" />
        <span className="bg-gradient-to-r from-[#224248] via-[#325E6A] to-[#44A1A4] bg-clip-text text-transparent">
          모든 세일즈 여정
        </span>
        을 한눈에.
      </h1>

      {/* Description */}
      <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
        복잡하고 무거운 CRM은 이제 그만. 4단계 영업 파이프라인과 4단계 고객 생애주기를
        드래그앤드롭으로 관리하고, 전환율과 정체 병목을 실시간으로 진단하세요.
      </p>

      {/* Call to Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
        <Link
          href="/dashboard/sales"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#224248] hover:bg-[#1a3338] transition-all shadow-md shadow-[#224248]/20 group"
        >
          <span>지금 무료로 체험하기</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <a
          href="#pipeline"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-[#224248] bg-white border border-[#224248]/20 hover:border-[#224248]/40 hover:bg-[#224248]/5 transition-all shadow-2xs"
        >
          <TrendingUp className="w-4 h-4 text-[#325E6A]" />
          파이프라인 구조 살펴보기
        </a>
      </div>

      {/* Trust Badges */}
      <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-[#44A1A4]" />
          설치 없는 즉시 체험
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-[#44A1A4]" />
          고객 & 딜 드래그앤드롭 관리
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-[#FF9A00]" />
          실시간 전환율 & 병목 분석
        </span>
      </div>
    </section>
  );
}
