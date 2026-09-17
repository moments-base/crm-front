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
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200/80">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white flex items-center justify-center text-sm font-medium transition-transform group-hover:scale-105">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-neutral-900 tracking-tight">
              momentsBase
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
            href="/#features"
            className="hover:text-neutral-900 transition-colors"
          >
            핵심 기능
          </Link>
          <Link
            href="/dashboard/sales"
            className="hover:text-neutral-900 transition-colors"
          >
            영업 퍼널
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs">
                {user?.picture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-3.5 h-3.5 text-neutral-500" />
                )}
                <span className="font-medium text-neutral-800 max-w-[120px] truncate">
                  {user?.name || user?.email}
                </span>
              </div>

              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-xs"
              >
                <span>대시보드</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                onClick={logout}
                title="로그아웃"
                className="p-2 rounded-xl text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>로그인</span>
              </Link>

              <Link
                href="/dashboard/sales"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-normal text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-xs"
              >
                <span>영업 퍼널 바로가기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
