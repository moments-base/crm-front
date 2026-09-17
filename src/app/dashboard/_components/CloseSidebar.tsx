"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, PanelLeftOpen } from "lucide-react";
import { SidebarItems } from "./SidebarItem";

interface CloseSidebarProps {
  closeMobileSidebar: () => void;
  setIsOpen: (isOpen: boolean) => void;
  logout?: () => void;
}

export default function CloseSidebar({
  closeMobileSidebar,
  setIsOpen,
}: CloseSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-[60px] shrink-0 flex-col items-center bg-white py-4 text-slate-800 border-r border-[#224248]/10">
      <Link
        href="/dashboard/customers"
        onClick={closeMobileSidebar}
        aria-label="momentsBase 홈"
        className="grid h-9 w-9 place-items-center rounded-xl bg-[#224248] text-white shadow-xs hover:bg-[#1a3338] transition-colors"
      >
        <span className="text-sm font-black">M</span>
      </Link>

      <button
        type="button"
        onClick={() => setIsOpen(false)}
        aria-label="사이드바 펼치기"
        title="사이드바 펼치기"
        className="mt-4 grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-[#224248] transition-colors"
      >
        <PanelLeftOpen className="h-4 w-4" strokeWidth={1.8} />
      </button>

      <nav className="mt-5 flex flex-1 flex-col gap-1.5 px-2">
        {SidebarItems.map((group) => (
          <div key={group.label || "personal"} className="space-y-1.5">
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
                  title={item.label}
                  aria-label={item.label}
                  className={`grid h-9 w-9 place-items-center rounded-xl transition-all ${
                    active
                      ? "bg-[#224248] text-white shadow-xs"
                      : "text-slate-400 hover:bg-slate-100 hover:text-[#224248]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      active ? "text-white" : "text-slate-400"
                    }`}
                    strokeWidth={active ? 2.2 : 1.8}
                  />
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <Link
        href="/"
        onClick={closeMobileSidebar}
        aria-label="나가기"
        title="나가기"
        className="mt-auto grid h-9 w-9 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-[#224248] transition-colors"
      >
        <LogOut className="h-4 w-4" strokeWidth={1.8} />
      </Link>
    </div>
  );
}
