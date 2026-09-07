"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function SiteHeader() {
  const pathname = usePathname();
  const isBlog = pathname.startsWith("/blog");

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200/80">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center text-sm font-medium transition-transform group-hover:scale-105">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-neutral-900 tracking-tight">
              NextCRM
            </span>
            <span className="text-[11px] text-neutral-400 font-normal">
              B2B Scaleup MVP
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-xs font-normal text-neutral-500">
          <Link
            href="/#pipeline"
            className="hover:text-neutral-900 transition-colors"
          >
            영업 파이프라인
          </Link>
          <Link
            href="/#lifecycle"
            className="hover:text-neutral-900 transition-colors"
          >
            고객 생애주기
          </Link>
          <Link
            href="/#analytics"
            className="hover:text-neutral-900 transition-colors"
          >
            병목 분석
          </Link>
          <Link
            href="/#features"
            className="hover:text-neutral-900 transition-colors"
          >
            핵심 기능
          </Link>
          <Link
            href="/blog"
            className={`transition-colors flex items-center gap-1.5 ${
              isBlog
                ? "text-neutral-900 font-medium"
                : "text-neutral-700 hover:text-neutral-900 font-normal"
            }`}
          >
            <span>블로그</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-xs"
          >
            <span>대시보드 바로가기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
