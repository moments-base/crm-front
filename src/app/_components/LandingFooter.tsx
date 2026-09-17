"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LandingFooter() {
  const pathname = usePathname();
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null;
  }
  return (
    <footer className="mt-auto border-t border-[#224248]/10 py-10 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded-md bg-[#224248] text-white flex items-center justify-center text-[10px] font-black">
            M
          </div>
          <span className="font-bold text-[#224248]">momentsBase</span>
          <span>·</span>
          <span>B2B 세일즈 & 고객 생애주기 관리 CRM</span>
        </div>
        <div className="flex items-center gap-6 text-slate-600">
          <Link
            href="/dashboard/sales"
            className="hover:text-[#224248] transition-colors font-semibold"
          >
            영업 퍼널
          </Link>
          <Link
            href="/dashboard/funnels"
            className="hover:text-[#224248] transition-colors font-semibold"
          >
            고객 퍼널
          </Link>
          <Link
            href="/dashboard/customers"
            className="hover:text-[#224248] transition-colors font-semibold"
          >
            고객 목록
          </Link>
        </div>
      </div>
    </footer>
  );
}
