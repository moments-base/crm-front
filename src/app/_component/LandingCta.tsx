"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function LandingCta() {
  return (
    <section className="py-24 px-6 border-t border-neutral-100 bg-white">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-medium text-neutral-900 tracking-tight">
          지금 바로 당신의 영업 파이프라인을 체계화하세요.
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 font-normal max-w-xl mx-auto">
          카드 이동, 고객 전환, 병목 진단까지 복잡한 설정 없이 브라우저에서 즉시 시작할 수 있습니다.
        </p>
        <div className="pt-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all"
          >
            <span>NextCRM 대시보드 시작하기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
