"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, LogIn, LogOut, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function SiteHeader() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#224248]/10">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 rounded-xl bg-[#224248] text-white flex items-center justify-center text-sm font-black transition-all group-hover:bg-[#1a3338] shadow-xs">
            M
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#44A1A4]" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-extrabold text-base text-[#224248] tracking-tight">
              momentsBase
            </span>
            <span className="text-[10px] font-semibold text-[#325E6A] tracking-wider uppercase">
              B2B CRM Platform
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-600">
          <Link
            href="/#pipeline"
            className="hover:text-[#224248] transition-colors"
          >
            영업 파이프라인
          </Link>
          <Link
            href="/#features"
            className="hover:text-[#224248] transition-colors"
          >
            핵심 기능
          </Link>
          <Link
            href="/#metrics"
            className="hover:text-[#224248] transition-colors"
          >
            성과 지표
          </Link>
          <Link
            href="/dashboard/sales"
            className="hover:text-[#224248] transition-colors"
          >
            영업 퍼널 체험
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#224248]/5 border border-[#224248]/15 text-xs">
                {user?.picture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-5 h-5 rounded-full object-cover ring-1 ring-[#224248]/20"
                  />
                ) : (
                  <User className="w-3.5 h-3.5 text-[#325E6A]" />
                )}
                <span className="font-semibold text-[#224248] max-w-[120px] truncate">
                  {user?.name || user?.email}
                </span>
              </div>

              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#224248] hover:bg-[#1a3338] transition-all shadow-xs"
              >
                <span>대시보드</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                onClick={logout}
                title="로그아웃"
                className="p-2 rounded-xl text-slate-400 hover:text-[#224248] hover:bg-slate-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#224248] hover:bg-[#224248]/5 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>로그인</span>
              </Link>

              <Link
                href="/dashboard/sales"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#224248] hover:bg-[#1a3338] transition-all shadow-xs"
              >
                <span>무료 체험하기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
