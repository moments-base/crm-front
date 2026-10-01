"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function LandingCta() {
  const { isAuthenticated } = useAuth();

  return (
    <section id="cta" className="relative py-24 px-6 bg-background border-t border-primary/10 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-accent/10 blur-[100px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[300px] h-[200px] bg-primary/10 blur-[90px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-primary via-primary/95 to-primary/90 p-8 sm:p-14 text-center text-white shadow-2xl shadow-primary/20 space-y-7 relative overflow-hidden">
        {/* Background glow highlights */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-highlight/15 rounded-full blur-[90px] pointer-events-none" />

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-accent text-xs font-bold backdrop-blur-xs border border-white/10">
          나의 비즈니스를 알고, 나의 고객을 이해하는 CRM
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug break-keep">
          고객의 목소리를 이해하고,{" "}
          <br className="hidden sm:inline" />
          비즈니스의 다음 방향을 발견하세요.
        </h2>

        <p className="text-xs sm:text-sm text-slate-300 font-normal max-w-xl mx-auto leading-relaxed break-keep">
          고객의 기록을 하나의 맥락으로 정리하고, 다음 행동과 전체 고객 흐름을 확인해 우리가 개선할 지점을 발견할 수 있습니다.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href={isAuthenticated ? "/dashboard/customers" : "/login"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-highlight hover:bg-highlight/90 transition-all shadow-md shadow-highlight/25 group"
          >
            <span>무료로 시작하기</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
