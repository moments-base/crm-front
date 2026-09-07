"use client";

import React from "react";
import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="mt-auto border-t border-neutral-100 py-10 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-normal text-neutral-400">
        <div className="flex items-center gap-2">
          <span className="font-medium text-neutral-900">NextCRM</span>
          <span>·</span>
          <span>B2B 세일즈 & 고객 생애주기 관리 시스템</span>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="/blog"
            className="text-neutral-900 font-medium hover:text-neutral-600 transition-colors"
          >
            블로그
          </Link>
          <Link
            href="/dashboard"
            className="hover:text-neutral-900 transition-colors"
          >
            대시보드
          </Link>
          <Link
            href="/dashboard/sales"
            className="hover:text-neutral-900 transition-colors"
          >
            영업 퍼널
          </Link>
          <Link
            href="/dashboard/customers"
            className="hover:text-neutral-900 transition-colors"
          >
            고객 생애주기
          </Link>
          <Link
            href="/dashboard/analytics"
            className="hover:text-neutral-900 transition-colors"
          >
            퍼널 분석
          </Link>
        </div>
      </div>
    </footer>
  );
}
