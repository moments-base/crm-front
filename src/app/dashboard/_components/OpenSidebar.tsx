"use client";

import Link from "next/link";
import { LogOut, X } from "lucide-react";
import { getActiveSidebarHref, SidebarItems } from "./SidebarItem";
import { usePathname } from "next/navigation";

interface OpenSidebarProps {
  closeMobileSidebar: () => void;
}

export default function OpenSidebar({ closeMobileSidebar }: OpenSidebarProps) {
  const pathname = usePathname();
  const activeHref = getActiveSidebarHref(pathname);

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col text-brand-deep">
      {/* Brand Header */}
      <div className="mx-3 mt-3 flex min-h-14 items-center justify-between px-3 py-2.5">
        <Link
          href="/dashboard/home"
          onClick={closeMobileSidebar}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex items-center gap-1.5">
            <h2 className="font-sans text-base font-extrabold tracking-tight text-primary">
              MomentsBase
            </h2>
          </div>
        </Link>

        <button
          type="button"
          onClick={closeMobileSidebar}
          className="grid h-8 w-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-primary transition-colors lg:hidden"
          aria-label="사이드바 닫기"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="h-4" />

      {/* Navigation List */}
      <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-3 pb-4">
        {SidebarItems.map((group) => (
          <section key={group.label || "personal"}>
            {group.label && (
              <div className="mb-1 flex items-center justify-between px-2.5">
                <p className="text-mini font-semibold tracking-wide text-brand-teal/55">
                  {group.label}
                </p>
              </div>
            )}
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const hasChildren = "items" in item;
                const active = hasChildren
                  ? item.items.some((child) => child.href === activeHref)
                  : item.href === activeHref;

                return (
                  <div key={`${group.label}-${item.label}`}>
                    <Link
                      href={item.href}
                      onClick={closeMobileSidebar}
                      aria-current={active ? "page" : undefined}
                      className={`flex h-9 w-full items-center rounded-lg px-2.5 text-sm font-medium transition-all ${
                        active
                          ? "bg-brand-deep font-semibold text-white shadow-sm"
                          : "text-brand-teal hover:bg-brand-cyan/8 hover:text-brand-deep"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? "text-white" : "text-brand-teal/60"
                          }`}
                          strokeWidth={active ? 2.2 : 1.8}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                    </Link>

                    {hasChildren && (
                      <div className="ml-4 border-l border-brand-teal/15 py-1 pl-2">
                        {item.items.map((child) => {
                          const childActive = child.href === activeHref;

                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={closeMobileSidebar}
                              aria-current={childActive ? "page" : undefined}
                              className={`flex h-8 items-center gap-2 rounded-md px-2 text-xm font-medium transition-colors ${
                                childActive
                                  ? "bg-brand-cyan/12 text-brand-deep"
                                  : "text-brand-teal/75 hover:bg-brand-cyan/8 hover:text-brand-deep"
                              }`}
                            >
                              <span className="truncate">{child.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </section>
        ))}
      </div>

      {/* 하단 나가기 버튼 */}
      <div className="border-t border-brand-teal/10 p-3">
        <Link
          href="/"
          onClick={closeMobileSidebar}
          className="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-brand-teal/10 bg-white/80 px-3 text-xs font-medium text-brand-deep/70 shadow-[0_1px_4px_rgba(34,66,72,0.03)] transition-all hover:bg-white hover:text-brand-deep"
        >
          <LogOut
            className="h-3.5 w-3.5 shrink-0 text-brand-teal/65"
            strokeWidth={1.8}
          />
          <span>나가기</span>
        </Link>
      </div>
    </div>
  );
}
