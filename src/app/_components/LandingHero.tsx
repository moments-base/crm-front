"use client";

import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function LandingHero() {

  const { isAuthenticated } = useAuth();

  return (
    <section className="relative min-h-[calc(100dvh-4.5rem)] flex flex-col justify-center items-center py-16 px-6 max-w-5xl mx-auto text-center space-y-8 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-[#44A1A4]/10 blur-[100px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[300px] h-[200px] bg-[#224248]/10 blur-[90px] pointer-events-none -z-10 rounded-full" />

      {/* Main Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-black leading-[1.18] break-keep">
        리드가 충성 고객으로 성장하는{' '}
        <br className="hidden sm:inline" />
        <span className="text-primary">모든 세일즈 여정</span>을 한눈에.
      </h1>

      {/* Description */}
      <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
        복잡하고 무거운 CRM은 이제 그만. 영업 파이프라인과 고객 생애주기를 관리하고, 전환율과 정체 병목을 실시간으로 진단하세요.
      </p>

      {/* Call to Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
        <Link
          href={isAuthenticated ? "/dashboard/customers" : "/login"}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#224248] hover:bg-[#1a3338] transition-all shadow-md shadow-[#224248]/20 group"
        >
          <span>시작하기</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <a
          href="#features"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-[#224248] bg-white border border-[#224248]/20 hover:border-[#224248]/40 hover:bg-[#224248]/5 transition-all shadow-2xs"
        >
          <TrendingUp className="w-4 h-4 text-[#325E6A]" />
          기능 보기
        </a>
      </div>
    </section>
  );
}
