"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, LogIn, LogOut, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface ItemsType {
  href: string;
  title: string;
}

const items: ItemsType[] = [
  { href: "/#features", title: "핵심 기능" },
  { href: "/#cta", title: "무료로 시작하기" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex flex-col">
            <span className="font-sans font-bold text-xl text-primary tracking-tight">
              Moments Base
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-primary transition-colors"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/5 border border-primary/15 text-xs">
                {user?.picture ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="w-5 h-5 rounded-full object-cover ring-1 ring-primary/20"
                  />
                ) : (
                  <User className="w-3.5 h-3.5 text-[#325E6A]" />
                )}
                <span className="font-semibold text-primary max-w-[120px] truncate">
                  {user?.name || user?.email}
                </span>
              </div>

              <Link
                href="/dashboard/customers"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#224248] hover:bg-[#1a3338] transition-all shadow-md shadow-[#224248]/20 group"
              >
                <span>대시보드</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                onClick={logout}
                title="로그아웃"
                className="p-2 rounded-xl text-slate-400 hover:text-primary hover:bg-slate-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#224248] hover:bg-[#1a3338] transition-all shadow-md shadow-[#224248]/20 group"
              >
                <span>시작하기</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
