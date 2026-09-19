"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null;
  }
  return (
    <footer className="mt-auto border-t border-[#224248]/10 py-10 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-base text-[#224248]">Moments Base</span>
            <span className="text-slate-300">·</span>
            <span className="text-xs sm:text-sm font-medium text-slate-500">
              B2B 세일즈 & 고객 생애주기 관리 CRM
            </span>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-xs text-slate-500 font-normal">
          <div className="space-y-1.5 leading-relaxed">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>상호명: 미니스튜디오(mini studio)</span>
              <span className="text-slate-300">|</span>
              <span>대표자: 박건우</span>
              <span className="text-slate-300">|</span>
              <span>사업자등록번호: 725-05-03135</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href="mailto:ministudio1010@gmail.com"
                className="inline-flex items-center gap-1.5 text-slate-500 hover:text-[#224248] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>이메일: ministudio1010@gmail.com</span>
              </a>
              <span className="text-slate-300">|</span>
              <Link
                href="/terms"
                className="hover:text-[#224248] transition-colors"
              >
                이용약관
              </Link>
              <span className="text-slate-300">|</span>
              <Link
                href="/privacy"
                className="hover:text-[#224248] font-semibold text-slate-600 transition-colors"
              >
                개인정보 처리방침
              </Link>
            </div>
          </div>
          <p className="text-slate-400 text-xs sm:text-right shrink-0">
            © Moments Base. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
