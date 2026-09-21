"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function LandingCta() {

  const { isAuthenticated } = useAuth();
  return (
    <section id="cta" className="relative py-24 px-6 bg-[#F8FAFB] border-t border-[#224248]/10 overflow-hidden">
      {/* Background Ambient Glow (Hero와 동일) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-[#44A1A4]/10 blur-[100px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[300px] h-[200px] bg-[#224248]/10 blur-[90px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#224248] via-[#1c363b] to-[#142629] p-8 sm:p-14 text-center text-white shadow-2xl shadow-[#224248]/20 space-y-7 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#44A1A4]/20 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FF9A00]/15 rounded-full blur-[90px] pointer-events-none" />

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#44A1A4] text-xs font-bold backdrop-blur-xs">
          지금 시작하여 세일즈 파이프라인을 체계화하세요
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight break-keep">
          지금 바로 당신의 비즈니스 퍼널을{' '}
          <br className="hidden sm:inline" />
          가장 직관적으로 관리해 보세요.
        </h2>

        <p className="text-xs sm:text-sm text-slate-300 font-normal max-w-xl mx-auto leading-relaxed break-keep">
          카드 이동, 고객 전환, 병목 진단까지 복잡한 설정 없이 브라우저에서 바로 경험할 수 있습니다.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href={isAuthenticated ? "/dashboard/customers" : "/login"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-[#FF9A00] hover:bg-[#e68b00] transition-all shadow-md shadow-[#FF9A00]/25 group"
          >
            <span>지금 시작하기</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
