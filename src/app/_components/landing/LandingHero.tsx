"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { HeroDots } from "./HeroDots";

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
          <div className="flex justify-center lg:justify-start">
            <HeroDots />
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-slate-900 leading-[1.2] break-keep">
            나의 비즈니스를 알고,{" "}
            <br className="hidden sm:inline" />
            <span className="text-primary">나의 고객을 이해</span>하세요.
          </h1>

          {/* Description */}
          <p className="max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base text-slate-600 font-normal leading-relaxed break-keep">
            MomentsBase는 고객의 기록과 목소리를 하나의 맥락으로 정리하는 프로그램입니다.<br />
            우리가 제공하는 가치와 <strong className="font-semibold text-slate-800">고객이 원하는 가치</strong>가 같은 방향을 향하고 있는지 확인하세요.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
            <Link
              href={isAuthenticated ? "/dashboard/home" : "/login"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary/90 transition-all shadow-md shadow-primary/20 group"
            >
              <span>무료로 시작하기</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/blog"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-primary bg-white border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all shadow-2xs"
            >
              <span>인사이트</span>
              <ChevronRight className="w-4 h-4 text-sub" />
            </Link>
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
