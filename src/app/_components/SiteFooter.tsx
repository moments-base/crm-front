"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "@/components/ui/icons";

export function SiteFooter() {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null;
  }
  return (
    <footer
      className={`mt-auto border-t border-primary/10 py-10 px-6 bg-white ${
        isLoginPage ? "hidden lg:block" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-base text-primary">
              MomentsBase
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-xs sm:text-sm font-medium text-slate-500">
              고객 문의를 한곳에 모으는 문의 관리 서비스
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
                className="inline-flex items-center gap-1.5 text-slate-500 hover:text-primary transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>이메일: ministudio1010@gmail.com</span>
              </a>
              <span className="text-slate-300">|</span>
              <Link
                href="/documents/terms"
                className="hover:text-primary transition-colors"
              >
                이용약관
              </Link>
              <span className="text-slate-300">|</span>
              <Link
                href="/documents/privacy"
                className="hover:text-primary font-semibold text-slate-600 transition-colors"
              >
                개인정보 처리방침
              </Link>
              <span className="text-slate-300">|</span>
              <Link
                href="/contact"
                className="hover:text-primary transition-colors"
              >
                사용 문의
              </Link>
            </div>
          </div>
          <p className="text-slate-400 text-xs sm:text-right shrink-0">
            © MomentsBase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
