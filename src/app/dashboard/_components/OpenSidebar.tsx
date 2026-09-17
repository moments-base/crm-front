"use client";

import Link from "next/link";
import { LogOut, PanelLeftClose, X } from "lucide-react";
import { SidebarItems } from "./SidebarItem";
import { usePathname } from "next/navigation";

interface OpenSidebarProps {
  closeMobileSidebar: () => void;
  setIsCollapsed: (isCollapsed: boolean) => void;
}

export default function OpenSidebar({
  closeMobileSidebar,
  setIsCollapsed,
}: OpenSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col bg-white text-slate-800 border-r border-[#224248]/10">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 pt-6 pb-2">
        <Link
          href="/dashboard/customers"
          onClick={closeMobileSidebar}
          className="flex items-center gap-2.5 group"
        >
          <div className="grid h-8 w-8 place-items-center rounded-xl bg-[#224248] text-white shadow-xs group-hover:bg-[#1a3338] transition-colors">
            <span className="text-sm font-black">M</span>
          </div>
          <div className="flex items-center gap-1.5">
            <h2 className="font-sans text-[18px] font-extrabold tracking-tight text-[#224248]">
              momentsBase
            </h2>
          </div>
        </Link>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsCollapsed(true)}
            className="hidden h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-[#224248] transition-colors lg:grid"
            aria-label="사이드바 접기"
            title="사이드바 접기"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={closeMobileSidebar}
            className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-[#224248] transition-colors lg:hidden"
            aria-label="사이드바 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="px-3 py-2" />

      {/* Navigation List */}
      <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-5 space-y-5">
        {SidebarItems.map((group) => (
          <section key={group.label || "personal"}>
            {group.label && (
              <div className="mb-1.5 flex items-center justify-between px-2">
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#325E6A]">
                  {group.label}
                </p>
                <span className="text-[10px] text-slate-300">−</span>
              </div>
            )}
            <nav className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = Boolean(
                  item.href &&
                  (pathname === item.href || pathname.startsWith(`${item.href}/`))
                );

                return (
                  <Link
                    key={`${group.label}-${item.label}`}
                    href={item.href}
                    onClick={closeMobileSidebar}
                    className={`flex h-10 w-full items-center justify-between rounded-xl px-3 text-[13px] font-semibold transition-all ${active
                        ? "bg-[#224248] text-white shadow-xs font-bold"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-[#224248]"
                      }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-white" : "text-slate-400"
                        }`}
                        strokeWidth={active ? 2.2 : 1.8}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white opacity-90" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </section>
        ))}
      </div>

      {/* 하단 나가기 버튼 */}
      <div className="border-t border-[#224248]/10 p-3">
        <Link
          href="/"
          onClick={closeMobileSidebar}
          className="flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:border-[#224248]/30 hover:bg-slate-50 hover:text-[#224248]"
        >
          <LogOut className="h-4 w-4 shrink-0 text-[#325E6A]" strokeWidth={1.8} />
          <span>나가기</span>
        </Link>
      </div>
    </div>
  );
}
