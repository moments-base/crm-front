"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Boxes,
  ChevronDown,
  CircleHelp,
  Code2,
  Inbox,
  KeyRound,
  LoaderCircle,
  LogOut,
  Menu,
  Settings,
  X,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { AgentChat } from "./AgentChat";

const navigation = [
  {
    label: "워크스페이스",
    items: [
      { label: "문의 조회", href: "/dashboard/inquiries", icon: Inbox },
      { label: "사용량", href: "/dashboard/usage", icon: BarChart3 },
    ],
  },
  {
    label: "개발자",
    items: [
      { label: "문의 키", href: "/dashboard", icon: KeyRound },
      { label: "연동", href: "/dashboard/integrations", icon: Boxes },
      { label: "API 문서", href: "/dashboard/docs", icon: Code2 },
    ],
  },
];

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-brand-deep text-white">
      <div className="flex h-20 items-center border-b border-white/10 px-6">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex flex-col"
        >
          <span className="text-sm font-bold tracking-tight">MomentBase</span>
          <span className="text-mini font-medium text-white/45">Dashboard Console</span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-6" aria-label="대시보드 메뉴">
        <div className="space-y-7">
          {navigation.map((group) => (
            <section key={group.label}>
              <p className="mb-2 px-3 text-mini font-bold tracking-[0.16em] text-white/35 uppercase">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive =
                    item.label === "문의 키"
                      ? pathname === "/dashboard"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;

                  return (
                    <Link
                      key={`${group.label}-${item.label}`}
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors",
                        isActive
                          ? "bg-white/12 text-white shadow-sm"
                          : "text-white/55 hover:bg-white/7 hover:text-white",
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-4.5",
                          isActive ? "text-brand-cyan" : "text-white/45",
                        )}
                        aria-hidden="true"
                      />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          href="/contact"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold text-white/55 transition-colors hover:bg-white/7 hover:text-white"
        >
          <CircleHelp className="size-4.5" aria-hidden="true" />
          도움말 및 문의
        </Link>
        <Link
          href="/dashboard/settings"
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors",
            pathname.startsWith("/dashboard/settings")
              ? "bg-white/12 text-white"
              : "text-white/55 hover:bg-white/7 hover:text-white",
          )}
        >
          <Settings className="size-4.5" aria-hidden="true" />
          설정
        </Link>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenu = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const pageTitle = pathname.startsWith("/dashboard/inquiries")
    ? "문의 조회"
    : pathname.startsWith("/dashboard/usage")
      ? "사용량"
    : pathname.startsWith("/dashboard/integrations")
      ? "연동"
      : pathname.startsWith("/dashboard/docs")
        ? "API 문서"
        : pathname.startsWith("/dashboard/settings")
          ? "설정"
          : "문의 키 관리";

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, isLoading, router]);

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

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f6f8f8] text-brand-teal/55">
        <LoaderCircle className="mr-2 size-5 animate-spin" />
        <span className="text-xs font-semibold">로그인 정보를 확인하는 중...</span>
      </div>
    );
  }

  const initials = (user?.name || user?.email || "MB").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-[#f6f8f8] text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 lg:block">
        <SidebarContent />
      </aside>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-brand-deep/45 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
            aria-label="메뉴 닫기"
          />
          <aside className="relative h-full w-[min(18rem,86vw)] shadow-2xl">
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-5 right-4 z-10 flex size-9 items-center justify-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white"
              aria-label="메뉴 닫기"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <SidebarContent onNavigate={() => setIsMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-brand-teal/10 bg-white/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="flex size-10 items-center justify-center rounded-xl border border-brand-teal/10 text-brand-deep lg:hidden"
              aria-label="메뉴 열기"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
            <div>
              <p className="text-mini font-semibold text-brand-teal/55">
                Dashboard Console
              </p>
              <h1 className="text-base font-bold tracking-tight text-brand-deep">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div ref={profileMenu} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={isProfileMenuOpen}
              aria-controls="dashboard-profile-menu"
              onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
              className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-brand-cyan/5 sm:px-3"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-cyan/14 text-xs font-bold text-brand-deep">
                {initials}
              </span>
              <span className="hidden sm:block">
                <span className="block text-xs font-bold text-brand-deep">
                  {user?.name || "사용자"}
                </span>
                <span className="block max-w-40 truncate text-mini text-brand-teal/50">
                  {user?.email || "계정 설정"}
                </span>
              </span>
              <ChevronDown className="hidden size-4 text-brand-teal/45 sm:block" />
            </button>

            {isProfileMenuOpen && (
              <div
                id="dashboard-profile-menu"
                role="menu"
                className="absolute top-full right-0 mt-2 w-40 overflow-hidden rounded-xl border border-brand-teal/10 bg-white p-1.5 shadow-xl shadow-brand-deep/10"
              >
                <Link
                  href="/dashboard/settings"
                  role="menuitem"
                  onClick={() => setIsProfileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-brand-teal transition-colors hover:bg-brand-cyan/5 hover:text-brand-deep"
                >
                  <Settings className="size-4" aria-hidden="true" />
                  설정
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsProfileMenuOpen(false);
                    logout();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-brand-teal transition-colors hover:bg-brand-cyan/5 hover:text-brand-deep"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  로그아웃
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[96rem] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          {children}
        </main>
      </div>
      {(user?.id || user?.email) && <AgentChat key={user.id || user.email} userId={(user.id || user.email)!} />}
    </div>
  );
}
