"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function LandingHero() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative min-h-[calc(100dvh-4.5rem)] flex items-center justify-center py-12 lg:py-20 px-6 max-w-6xl mx-auto overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[360px] bg-accent/10 blur-[120px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[320px] h-[220px] bg-primary/10 blur-[90px] pointer-events-none -z-10 rounded-full" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center w-full">
        {/* Left Column: Copy & CTAs */}
        <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left space-y-6">
          <p className="inline-flex rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-bold text-primary">
            고객을 기억하는 무료 CRM 프로그램
          </p>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 leading-[1.2] break-keep">
            고객을 이해하는 CRM,{" "}
            <br className="hidden sm:inline" />
            <span className="text-primary">비즈니스는 성장</span>합니다.
          </h1>

          {/* Description */}
          <p className="max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            Moments Base는 간단한 입력만으로 고객을 자동으로 기억하는 고객관리프로그램입니다.<br />
            고객의 상태와 <strong className="font-semibold text-slate-800">다음에 해야 할 행동(Next Action)</strong>부터 영업 파이프라인 진단까지 한눈에 확인하세요.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
            <Link
              href={isAuthenticated ? "/dashboard/customers" : "/login"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary/90 transition-all shadow-md shadow-primary/20 group"
            >
              <span>무료 CRM 시작하기</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#philosophy"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-primary bg-white border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all shadow-2xs"
            >
              <span>철학 & 기능 보기</span>
              <ChevronRight className="w-4 h-4 text-sub" />
            </a>
          </div>
        </div>

        {/* Right Column: Hero Illustration & Micro Floating Badges */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-full max-w-[280px] sm:max-w-[380px] lg:max-w-full aspect-square flex items-center justify-center">
            {/* Handshake Image */}
            <Image
              src="/charactor/sales-handshake.png"
              alt="B2B 고객과의 신뢰와 소통을 상징하는 악수 일러스트"
              width={500}
              height={500}
              priority
              className="w-full h-auto object-contain drop-shadow-xl select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
