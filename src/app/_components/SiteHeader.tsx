"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, LogOut, Menu, Settings, X } from "@/components/ui/icons";
import { useAuth } from "@/context/AuthContext";

interface ItemsType {
  href: string;
  title: string;
}

const items: ItemsType[] = [
  { href: "/#features", title: "주요 기능" },
  { href: "/#how-it-works", title: "연동 방법" },
  { href: "/#pricing", title: "요금제" },
  { href: "/blog", title: "인사이트" },
  { href: "/contact", title: "문의하기" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenu = useRef<HTMLDivElement>(null);
  const isLoginPage = pathname === "/login";

  useEffect(() => {
    if (!isProfileMenuOpen) return;

    function closeProfileMenu(event: PointerEvent) {
      if (profileMenu.current && !profileMenu.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    }

    function closeProfileMenuWithEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsProfileMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeProfileMenu);
    document.addEventListener("keydown", closeProfileMenuWithEscape);
    return () => {
      document.removeEventListener("pointerdown", closeProfileMenu);
      document.removeEventListener("keydown", closeProfileMenuWithEscape);
    };
  }, [isProfileMenuOpen]);

  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return null;
  }

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-primary/10 ${
        isLoginPage ? "hidden lg:block" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex flex-col">
            <span className="font-sans font-bold text-xl text-primary tracking-tight">
              MomentsBase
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
              <div ref={profileMenu} className="relative hidden sm:block">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isProfileMenuOpen}
                  aria-controls="header-profile-menu"
                  onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
                  className="flex items-center gap-2 rounded-xl border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs transition-colors hover:bg-primary/10"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={"/charactor/charactor.png"}
                    alt=""
                    className="h-5 w-5 rounded-full object-cover ring-1 ring-primary/20"
                  />
                  <span className="max-w-30 truncate font-semibold text-primary">
                    {user?.name || user?.email}
                  </span>
                </button>

                {isProfileMenuOpen && (
                  <div
                    id="header-profile-menu"
                    role="menu"
                    className="absolute top-full right-0 mt-2 w-40 overflow-hidden rounded-xl border border-primary/10 bg-white p-1.5 shadow-xl shadow-slate-900/10"
                  >
                    <Link
                      href="/dashboard/settings"
                      role="menuitem"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-primary/5 hover:text-primary"
                    >
                      <Settings className="h-4 w-4" aria-hidden="true" />
                      설정
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setIsProfileMenuOpen(false);
                        logout();
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-600 transition-colors hover:bg-primary/5 hover:text-primary"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      로그아웃
                    </button>
                  </div>
                )}
              </div>

              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary/90 transition-all shadow-md shadow-primary/20 group"
              >
                <span>대시보드</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary/90 transition-all shadow-md shadow-primary/20 group"
              >
                <span>시작하기</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </>
          )}

          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-600 hover:bg-primary/5 hover:text-primary transition-colors"
            aria-label={isMobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="md:hidden border-t border-primary/10 bg-white px-6 py-3 shadow-lg shadow-slate-900/5"
          aria-label="모바일 메뉴"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-primary/5 hover:text-primary ${
                  (item.href === "/blog" && pathname.startsWith("/blog")) ||
                  (item.href === "/contact" && pathname === "/contact")
                    ? "bg-primary/5 text-primary"
                    : "text-slate-600"
                }`}
              >
                {item.title}
              </Link>
            ))}

            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                }}
                className="mt-2 flex items-center gap-2 border-t border-slate-100 px-4 pt-4 pb-3 text-left text-sm font-semibold text-slate-500 transition-colors hover:text-primary"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                로그아웃
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-between gap-2 border-t border-slate-100 px-4 pt-4 pb-3 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                로그인
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
